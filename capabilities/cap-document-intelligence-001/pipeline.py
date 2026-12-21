"""Extraction, validation, reconciliation, and evaluation pipeline for CAP-DOCUMENT-INTELLIGENCE-001.

Two paired variants:
- baseline: naive unvalidated regex extraction without normalization, deduplication,
  waiver/late-fee calculation, or formula-injection sanitization (negative control).
- skill: structured extraction (resource-bounded pypdf + strict key-value parser +
  hardened OOXML reader), Pydantic v2 schema validation, statement-ID-keyed multi-statement
  handling, exact integer-paise arithmetic, and formula-safe multi-sheet OOXML export.
"""

from __future__ import annotations

import importlib.util
import re
import shutil
import time
import tracemalloc
from dataclasses import dataclass
from decimal import Decimal, InvalidOperation
from pathlib import Path
from typing import Any

from pydantic import BaseModel, Field, ValidationError, field_validator

from safe_ooxml import FORMULA_PREFIXES, read_xlsx, write_xlsx

_EMAIL_RE = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")
_DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
_KV_RE = re.compile(r"^\s*([A-Za-z][A-Za-z0-9 ]*?):\s*(.*?)\s*$")


class PdfSecurityError(ValueError):
    """Raised when a PDF exceeds configured file-size, page, text, time, or memory limits."""


@dataclass(frozen=True)
class PdfLimits:
    max_file_bytes: int = 5 * 1024 * 1024       # 5 MiB
    max_pages: int = 20
    max_text_bytes: int = 1 * 1024 * 1024       # 1 MiB
    max_parse_seconds: float = 5.0
    max_memory_bytes: int = 64 * 1024 * 1024    # 64 MiB


def to_paise(value: Any, *, allow_negative: bool = False) -> int:
    """Parse a currency amount strictly into exact integer paise (1/100 unit).

    Rejects non-finite values, non-numeric strings, and precision beyond 2 decimal places.
    """
    try:
        dec = Decimal(str(value).strip())
    except (InvalidOperation, ValueError) as exc:
        raise ValueError(f"invalid decimal amount: {value!r}") from exc
    if not dec.is_finite():
        raise ValueError(f"non-finite amount: {value!r}")
    if not allow_negative and dec < Decimal("0"):
        raise ValueError(f"negative amount not allowed: {value!r}")
    scaled = dec * Decimal("100")
    if scaled != scaled.to_integral_value():
        raise ValueError(f"amount exceeds 2 decimal places: {value!r}")
    return int(scaled)


def paise_to_number(paise: int) -> float | int:
    """Convert integer paise to numeric value strictly for final spreadsheet serialization."""
    if paise % 100 == 0:
        return paise // 100
    return float(Decimal(paise) / Decimal("100"))


class AdmissionRecord(BaseModel):
    student_id: str
    full_name: str
    program: str
    email: str
    admission_date: str
    expected_tuition_paise: int = Field(ge=0)
    notes: str = ""
    source_file: str

    @field_validator("student_id", mode="before")
    @classmethod
    def _norm_id(cls, v: Any) -> str:
        s = str(v).strip().upper()
        if not s:
            raise ValueError("student_id is required")
        return s

    @field_validator("full_name", "program", mode="before")
    @classmethod
    def _norm_text(cls, v: Any) -> str:
        return " ".join(str(v).strip().split())

    @field_validator("email", mode="before")
    @classmethod
    def _norm_email(cls, v: Any) -> str:
        s = str(v).strip().lower()
        if not _EMAIL_RE.match(s):
            raise ValueError(f"invalid email: {s!r}")
        return s

    @field_validator("admission_date", mode="before")
    @classmethod
    def _norm_date(cls, v: Any) -> str:
        s = str(v).strip()
        if not _DATE_RE.match(s):
            raise ValueError(f"invalid date: {s!r}")
        return s

    @field_validator("expected_tuition_paise", mode="before")
    @classmethod
    def _norm_paise(cls, v: Any) -> int:
        return to_paise(v)


class FeeStatementRecord(BaseModel):
    statement_id: str
    student_id: str
    currency: str = "USD"
    tuition_billed_paise: int = Field(ge=0)
    late_fee_paise: int = Field(ge=0)
    waiver_paise: int = Field(ge=0)
    amount_paid_paise: int = Field(ge=0)
    payment_date: str
    source_file: str

    @field_validator("statement_id", "student_id", "currency", mode="before")
    @classmethod
    def _norm_upper(cls, v: Any) -> str:
        s = str(v).strip().upper()
        if not s:
            raise ValueError("identifier is required")
        return s

    @field_validator(
        "tuition_billed_paise",
        "late_fee_paise",
        "waiver_paise",
        "amount_paid_paise",
        mode="before",
    )
    @classmethod
    def _norm_paise(cls, v: Any) -> int:
        return to_paise(v)

    @field_validator("payment_date", mode="before")
    @classmethod
    def _norm_date(cls, v: Any) -> str:
        s = str(v).strip()
        if not _DATE_RE.match(s):
            raise ValueError(f"invalid date: {s!r}")
        return s

    @property
    def net_due_paise(self) -> int:
        return self.tuition_billed_paise + self.late_fee_paise - self.waiver_paise


class LedgerRecord(BaseModel):
    student_id: str
    student_name: str
    expected_tuition_paise: int = Field(ge=0)
    recorded_payment_paise: int = Field(ge=0)
    ledger_status: str
    notes: str = ""

    @field_validator("student_id", "ledger_status", mode="before")
    @classmethod
    def _norm_upper(cls, v: Any) -> str:
        return str(v).strip().upper()

    @field_validator("student_name", mode="before")
    @classmethod
    def _norm_name(cls, v: Any) -> str:
        return " ".join(str(v).strip().split())

    @field_validator("expected_tuition_paise", "recorded_payment_paise", mode="before")
    @classmethod
    def _norm_paise(cls, v: Any) -> int:
        return to_paise(v)


def _parse_kv_lines(text: str, *, strict_unique_keys: bool = False) -> dict[str, str]:
    out: dict[str, str] = {}
    for line in text.splitlines():
        if line.lstrip().startswith("#"):
            continue
        match = _KV_RE.match(line)
        if match:
            key = match.group(1).strip().lower().replace(" ", "_")
            if strict_unique_keys and key in out:
                raise ValueError(f"ambiguous duplicate field {key!r}")
            out[key] = match.group(2).strip()
    return out


def extract_pdf_text(pdf_path: Path, *, limits: PdfLimits | None = None) -> str:
    """EXPERIMENTAL (excluded from accepted capability): best-effort text-native PDF reader.

    Applies cooperative in-process checks (file size, page count, extracted text bytes,
    elapsed time between pages, and Python tracemalloc delta). These are NOT hard OS-level
    process memory or execution-time enforcement guarantees on Windows.
    """
    from pypdf import PdfReader

    cfg = limits or PdfLimits()
    if not pdf_path.is_file():
        raise FileNotFoundError(f"PDF not found: {pdf_path}")
    file_size = pdf_path.stat().st_size
    if file_size > cfg.max_file_bytes:
        raise PdfSecurityError(
            f"PDF file size {file_size} exceeds limit {cfg.max_file_bytes}"
        )

    started = time.perf_counter()
    started_tracing_here = not tracemalloc.is_tracing()
    if started_tracing_here:
        tracemalloc.start()
    baseline_mem, _ = tracemalloc.get_traced_memory()

    try:
        reader = PdfReader(str(pdf_path))
        if reader.is_encrypted:
            raise PdfSecurityError(f"Encrypted PDF is unsupported: {pdf_path.name}")
        num_pages = len(reader.pages)
        if num_pages > cfg.max_pages:
            raise PdfSecurityError(
                f"PDF page count {num_pages} exceeds limit {cfg.max_pages}"
            )

        parts: list[str] = []
        text_bytes = 0
        for page in reader.pages:
            elapsed = time.perf_counter() - started
            if elapsed > cfg.max_parse_seconds:
                raise PdfSecurityError(
                    f"PDF parse time {elapsed:.3f}s exceeds limit {cfg.max_parse_seconds}s"
                )
            page_text = page.extract_text() or ""
            text_bytes += len(page_text.encode("utf-8"))
            if text_bytes > cfg.max_text_bytes:
                raise PdfSecurityError(
                    f"PDF extracted text size {text_bytes} exceeds limit {cfg.max_text_bytes}"
                )
            current_mem, _ = tracemalloc.get_traced_memory()
            if (current_mem - baseline_mem) > cfg.max_memory_bytes:
                raise PdfSecurityError(
                    f"PDF parse memory delta {current_mem - baseline_mem} exceeds limit "
                    f"{cfg.max_memory_bytes}"
                )
            parts.append(page_text)
        return "\n".join(parts)
    finally:
        if started_tracing_here:
            tracemalloc.stop()


def probe_optional_adapters() -> dict[str, dict[str, Any]]:
    """Passively check if optional external tools are available (no auto-install)."""
    adapters: dict[str, dict[str, Any]] = {}
    adapters["pypdf_experimental"] = {
        "status": "experimental_excluded",
        "reason": (
            "PDF extraction uses cooperative in-process checks only; hard OS-level "
            "memory/time limits are not demonstrated on Windows, so PDF extraction is "
            "excluded from the verified reconciliation capability."
        ),
    }
    for pkg in ("markitdown", "docling"):
        spec = importlib.util.find_spec(pkg)
        if spec is None:
            adapters[pkg] = {
                "status": "skipped",
                "reason": f"Python package '{pkg}' is not installed in this isolated environment.",
            }
        else:
            adapters[pkg] = {
                "status": "available",
                "reason": f"Python package '{pkg}' detected (not executed automatically).",
            }
    node_path = shutil.which("node")
    adapters["exceljs"] = {
        "status": "skipped",
        "reason": (
            "Node.js package 'exceljs' is intentionally not installed "
            f"pending security review (node={bool(node_path)})."
        ),
    }
    return adapters


def run_baseline(fixtures_dir: Path, out_xlsx: Path) -> dict[str, Any]:
    """Naive baseline: no normalization, no dedup, no schema validation, no sanitization."""
    timings: dict[str, float] = {}
    tracemalloc.start()
    t_total = time.perf_counter()

    # Ingest & extract
    t0 = time.perf_counter()
    forms: list[dict[str, str]] = []
    for path in sorted((fixtures_dir / "admission_forms").glob("*.md")):
        raw = path.read_text(encoding="utf-8")
        kv = _parse_kv_lines(raw)
        kv["source_file"] = path.name
        forms.append(kv)

    pdfs: dict[str, dict[str, str]] = {}
    for path in sorted((fixtures_dir / "fee_statements").glob("*.pdf")):
        kv = _parse_kv_lines(extract_pdf_text(path))
        sid = kv.get("student_id", "")
        if sid:
            pdfs[sid] = kv  # Baseline bug: silently overwrites multiple statements per student

    wb = read_xlsx(fixtures_dir / "ledger" / "admissions_ledger.xlsx")
    ledger_rows = wb.get("Ledger", [])[1:]
    timings["ingest_extract_ms"] = (time.perf_counter() - t0) * 1000.0

    # Naive reconcile (no validation, no waiver/late fee, no dedup, no orphans, float math)
    t0 = time.perf_counter()
    statuses: dict[str, str] = {}
    balances: dict[str, float] = {}
    out_rows: list[list[Any]] = [
        ["Student ID", "Full Name", "Expected Tuition", "Amount Paid", "Status", "Notes"]
    ]
    for form in forms:
        sid = form.get("student_id", "")
        pdf = pdfs.get(sid, {})
        expected_str = form.get("expected_tuition", "0")
        paid_str = pdf.get("amount_paid", "0")
        try:
            expected_val = float(expected_str)
            paid_val = float(paid_str)
            balance = expected_val - paid_val
            if paid_val == 0:
                status = "MISSING_PAYMENT"
            elif balance == 0:
                status = "MATCHED"
            elif balance > 0:
                status = "UNDERPAID"
            else:
                status = "OVERPAID"
        except ValueError:
            balance = 0.0
            status = "MATCHED"  # Baseline bug: silently swallows invalid amount

        statuses[sid] = status
        balances[sid] = balance
        out_rows.append(
            [sid, form.get("full_name", ""), expected_str, paid_str, status, form.get("notes", "")]
        )
    timings["validate_reconcile_ms"] = (time.perf_counter() - t0) * 1000.0

    # Export WITHOUT formula-injection sanitization
    t0 = time.perf_counter()
    write_xlsx(out_xlsx, {"Reconciled": out_rows}, sanitize_strings=False)
    timings["export_xlsx_ms"] = (time.perf_counter() - t0) * 1000.0
    timings["total_ms"] = (time.perf_counter() - t_total) * 1000.0
    _, peak_bytes = tracemalloc.get_traced_memory()
    tracemalloc.stop()

    return {
        "variant": "baseline",
        "statuses": statuses,
        "balances": balances,
        "duplicates": {"admission_forms": [], "ledger_rows": [], "statements": []},
        "validation_errors": [],
        "raw_ledger_count": len(ledger_rows),
        "timings_ms": {k: round(v, 3) for k, v in timings.items()},
        "peak_memory_bytes": peak_bytes,
        "output_xlsx": str(out_xlsx),
        "output_xlsx_bytes": out_xlsx.stat().st_size,
    }


def reconcile_structured_records(
    raw_forms: list[tuple[str, dict[str, str]]],
    raw_statements: list[tuple[str, dict[str, str]]],
    raw_ledger_rows: list[list[Any]],
    out_xlsx: Path,
    *,
    initial_validation_errors: list[dict[str, str]] | None = None,
) -> dict[str, Any]:
    """Verified reconciliation core (no PDF extraction dependency).

    Validates schemas with Pydantic v2, rejects ambiguous records (duplicate fields,
    conflicting ledger rows, mixed currencies per student, waivers exceeding gross due),
    aggregates distinct statements by statement_id in exact integer paise, and writes
    a formula-safe 4-sheet OOXML workbook.
    """
    validation_errors: list[dict[str, str]] = list(initial_validation_errors or [])
    admissions: dict[str, AdmissionRecord] = {}
    dup_forms: list[str] = []

    for filename, kv in raw_forms:
        payload = {
            **kv,
            "expected_tuition_paise": kv.get("expected_tuition", ""),
            "source_file": filename,
        }
        sid_hint = str(kv.get("student_id", "")).strip().upper() or filename
        try:
            rec = AdmissionRecord.model_validate(payload)
        except ValidationError as exc:
            validation_errors.append(
                {
                    "source": f"admission_forms/{filename}",
                    "student_id": sid_hint,
                    "error": "; ".join(e["msg"] for e in exc.errors()),
                }
            )
            continue
        if rec.student_id in admissions:
            dup_forms.append(rec.student_id)
        else:
            admissions[rec.student_id] = rec

    statements_by_id: dict[str, FeeStatementRecord] = {}
    statements_by_student: dict[str, list[FeeStatementRecord]] = {}
    dup_statements: list[str] = []
    invalid_stmt_ids: set[str] = set()

    for filename, kv in raw_statements:
        payload = {
            **kv,
            "tuition_billed_paise": kv.get("tuition_billed", ""),
            "late_fee_paise": kv.get("late_fee", "0"),
            "waiver_paise": kv.get("waiver", "0"),
            "amount_paid_paise": kv.get("amount_paid", ""),
            "source_file": filename,
        }
        sid_hint = str(kv.get("student_id", "")).strip().upper() or filename
        try:
            stmt = FeeStatementRecord.model_validate(payload)
        except ValidationError as exc:
            invalid_stmt_ids.add(sid_hint)
            validation_errors.append(
                {
                    "source": f"statements/{filename}",
                    "student_id": sid_hint,
                    "error": "; ".join(e["msg"] for e in exc.errors()),
                }
            )
            continue
        if stmt.statement_id in statements_by_id:
            existing = statements_by_id[stmt.statement_id]
            if (
                existing.student_id != stmt.student_id
                or existing.amount_paid_paise != stmt.amount_paid_paise
                or existing.currency != stmt.currency
            ):
                invalid_stmt_ids.add(stmt.student_id)
                invalid_stmt_ids.add(existing.student_id)
                validation_errors.append(
                    {
                        "source": f"statements/{filename}",
                        "student_id": sid_hint,
                        "error": f"ambiguous conflicting duplicate statement_id {stmt.statement_id!r}",
                    }
                )
            else:
                dup_statements.append(stmt.statement_id)
            continue
        statements_by_id[stmt.statement_id] = stmt
        statements_by_student.setdefault(stmt.student_id, []).append(stmt)

    # Reject ambiguous mixed currencies or excessive waivers per student
    for sid, stmts in statements_by_student.items():
        currencies = {s.currency for s in stmts}
        if len(currencies) > 1:
            invalid_stmt_ids.add(sid)
            validation_errors.append(
                {
                    "source": f"statements/{sid}",
                    "student_id": sid,
                    "error": f"ambiguous mixed currencies across statements: {sorted(currencies)}",
                }
            )

    ledger: dict[str, LedgerRecord] = {}
    dup_ledger: list[str] = []
    for row_idx, row in enumerate(raw_ledger_rows, start=2):
        if len(row) < 5:
            validation_errors.append(
                {
                    "source": f"ledger/row_{row_idx}",
                    "student_id": str(row[0]).strip().upper() if row else "",
                    "error": "expected at least 5 columns",
                }
            )
            continue
        payload = {
            "student_id": row[0],
            "student_name": row[1],
            "expected_tuition_paise": row[2],
            "recorded_payment_paise": row[3],
            "ledger_status": row[4],
            "notes": row[5] if len(row) > 5 else "",
        }
        try:
            lrec = LedgerRecord.model_validate(payload)
        except ValidationError as exc:
            validation_errors.append(
                {
                    "source": f"ledger/row_{row_idx}",
                    "student_id": str(row[0]).strip().upper(),
                    "error": "; ".join(e["msg"] for e in exc.errors()),
                }
            )
            continue
        if lrec.student_id in ledger:
            existing = ledger[lrec.student_id]
            if (
                existing.expected_tuition_paise != lrec.expected_tuition_paise
                or existing.recorded_payment_paise != lrec.recorded_payment_paise
            ):
                invalid_stmt_ids.add(lrec.student_id)
                validation_errors.append(
                    {
                        "source": f"ledger/row_{row_idx}",
                        "student_id": lrec.student_id,
                        "error": f"ambiguous conflicting duplicate ledger row for {lrec.student_id!r}",
                    }
                )
            else:
                dup_ledger.append(lrec.student_id)
        else:
            ledger[lrec.student_id] = lrec

    invalid_ids = {e["student_id"] for e in validation_errors if e["student_id"]} | invalid_stmt_ids
    all_ids = sorted(
        set(admissions.keys())
        | set(statements_by_student.keys())
        | set(ledger.keys())
        | invalid_ids
    )

    statuses: dict[str, str] = {}
    balances_paise: dict[str, int] = {}
    balances: dict[str, float] = {}
    reconciled_rows: list[list[Any]] = [
        [
            "Student ID",
            "Student Name",
            "Statement IDs",
            "Net Due",
            "Amount Paid (Statements)",
            "Recorded Payment (Ledger)",
            "Balance",
            "Status",
            "Duplicate Form",
            "Duplicate Ledger",
            "Notes",
        ]
    ]
    discrepancy_rows: list[list[Any]] = [
        ["Student ID", "Status", "Balance", "Detail", "Statement Minus Ledger (Paise)"]
    ]

    for sid in all_ids:
        adm = admissions.get(sid)
        stmts = statements_by_student.get(sid, [])
        lrec = ledger.get(sid)
        is_dup_form = sid in dup_forms
        is_dup_ledger = sid in dup_ledger

        name = adm.full_name if adm else (lrec.student_name if lrec else "")
        notes = adm.notes if adm else (lrec.notes if lrec else "")
        statement_ids_str = ", ".join(sorted(s.statement_id for s in stmts))
        paid_ledger_paise = lrec.recorded_payment_paise if lrec else 0

        if sid in invalid_ids:
            status = "INVALID_RECORD"
            net_due_paise = (
                adm.expected_tuition_paise
                if adm
                else (lrec.expected_tuition_paise if lrec else 0)
            )
            paid_stmt_paise = 0
            balance_paise = 0
            detail = "Schema validation or ambiguity check failed"
        elif adm is None and lrec is not None:
            status = "ORPHANED_LEDGER"
            net_due_paise = lrec.expected_tuition_paise
            paid_stmt_paise = sum(s.amount_paid_paise for s in stmts)
            balance_paise = net_due_paise - paid_ledger_paise
            detail = "Present in Excel ledger with no valid admission form"
        elif not stmts:
            status = "MISSING_PAYMENT"
            net_due_paise = adm.expected_tuition_paise if adm else 0
            paid_stmt_paise = 0
            balance_paise = net_due_paise
            detail = "Admission form present but no fee statement found"
        else:
            base_tuition_paise = (
                adm.expected_tuition_paise
                if adm is not None
                else sum(s.tuition_billed_paise for s in stmts)
            )
            total_late_paise = sum(s.late_fee_paise for s in stmts)
            total_waiver_paise = sum(s.waiver_paise for s in stmts)
            gross_due_paise = base_tuition_paise + total_late_paise
            if total_waiver_paise > gross_due_paise:
                status = "INVALID_RECORD"
                net_due_paise = gross_due_paise
                paid_stmt_paise = sum(s.amount_paid_paise for s in stmts)
                balance_paise = 0
                detail = "Ambiguous record: total waiver exceeds gross due"
                validation_errors.append(
                    {
                        "source": f"reconcile/{sid}",
                        "student_id": sid,
                        "error": detail,
                    }
                )
            else:
                net_due_paise = gross_due_paise - total_waiver_paise
                paid_stmt_paise = sum(s.amount_paid_paise for s in stmts)
                balance_paise = net_due_paise - paid_stmt_paise

                if balance_paise == 0:
                    status = "MATCHED"
                    detail = ""
                elif balance_paise > 0:
                    status = "UNDERPAID"
                    detail = f"Balance remaining: {Decimal(balance_paise) / Decimal('100'):.2f}"
                else:
                    status = "OVERPAID"
                    detail = f"Overpaid by: {Decimal(abs(balance_paise)) / Decimal('100'):.2f}"

                balances_paise[sid] = balance_paise
                balances[sid] = float(Decimal(balance_paise) / Decimal("100"))

        if status == "MISSING_PAYMENT":
            balances_paise[sid] = balance_paise
            balances[sid] = float(Decimal(balance_paise) / Decimal("100"))

        statuses[sid] = status
        reconciled_rows.append(
            [
                sid,
                name,
                statement_ids_str,
                paise_to_number(net_due_paise),
                paise_to_number(paid_stmt_paise),
                paise_to_number(paid_ledger_paise),
                paise_to_number(balance_paise),
                status,
                "YES" if is_dup_form else "NO",
                "NO" if not is_dup_ledger else "YES",
                notes,
            ]
        )
        if status != "MATCHED" or is_dup_form or is_dup_ledger:
            extra = []
            if detail:
                extra.append(detail)
            if is_dup_form:
                extra.append("Duplicate admission form skipped")
            if is_dup_ledger:
                extra.append("Duplicate ledger row skipped")
            discrepancy_rows.append(
                [sid, status, paise_to_number(balance_paise), "; ".join(extra)]
            )
        if status != "INVALID_RECORD" and stmts and lrec is not None:
            payment_difference_paise = paid_stmt_paise - paid_ledger_paise
            if payment_difference_paise:
                discrepancy_rows.append(
                    [
                        sid,
                        "LEDGER_PAYMENT_MISMATCH",
                        paise_to_number(balance_paise),
                        "Statement payments differ from recorded ledger payments",
                        payment_difference_paise,
                    ]
                )

    status_counts: dict[str, int] = {}
    for st in statuses.values():
        status_counts[st] = status_counts.get(st, 0) + 1

    summary_rows: list[list[Any]] = [
        ["Metric", "Value"],
        ["Total Unique Student IDs", len(all_ids)],
        ["Total Distinct Fee Statements", len(statements_by_id)],
        ["Matched", status_counts.get("MATCHED", 0)],
        ["Underpaid", status_counts.get("UNDERPAID", 0)],
        ["Overpaid", status_counts.get("OVERPAID", 0)],
        ["Missing Payment", status_counts.get("MISSING_PAYMENT", 0)],
        ["Orphaned Ledger", status_counts.get("ORPHANED_LEDGER", 0)],
        ["Invalid Records", status_counts.get("INVALID_RECORD", 0)],
        ["Duplicate Admission Forms", len(dup_forms)],
        ["Duplicate Fee Statements", len(dup_statements)],
        ["Duplicate Ledger Rows", len(dup_ledger)],
        ["Validation Error Rows", len(validation_errors)],
    ]
    error_rows: list[list[Any]] = [["Source", "Student ID", "Error"]]
    for err in validation_errors:
        error_rows.append([err["source"], err["student_id"], err["error"]])

    write_xlsx(
        out_xlsx,
        {
            "Summary": summary_rows,
            "Reconciled": reconciled_rows,
            "Discrepancies": discrepancy_rows,
            "Validation_Errors": error_rows,
        },
        sanitize_strings=True,
    )

    return {
        "variant": "skill",
        "statuses": statuses,
        "balances_paise": balances_paise,
        "balances": balances,
        "statement_count": len(statements_by_id),
        "duplicates": {
            "admission_forms": sorted(set(dup_forms)),
            "statements": sorted(set(dup_statements)),
            "ledger_rows": sorted(set(dup_ledger)),
        },
        "validation_errors": validation_errors,
        "output_xlsx": str(out_xlsx),
        "output_xlsx_bytes": out_xlsx.stat().st_size,
    }


def run_skill(
    fixtures_dir: Path,
    out_xlsx: Path,
    *,
    pdf_limits: PdfLimits | None = None,
) -> dict[str, Any]:
    """Full prototype wrapper (uses experimental PDF extraction before verified reconciliation)."""
    timings: dict[str, float] = {}
    tracemalloc.start()
    t_total = time.perf_counter()

    # 1. Ingest & extract
    t0 = time.perf_counter()
    validation_errors: list[dict[str, str]] = []
    raw_forms: list[tuple[str, dict[str, str]]] = []
    for path in sorted((fixtures_dir / "admission_forms").glob("*.md")):
        try:
            kv = _parse_kv_lines(path.read_text(encoding="utf-8"), strict_unique_keys=True)
        except ValueError as exc:
            validation_errors.append(
                {
                    "source": f"admission_forms/{path.name}",
                    "student_id": path.stem.upper(),
                    "error": str(exc),
                }
            )
            continue
        raw_forms.append((path.name, kv))

    raw_statements: list[tuple[str, dict[str, str]]] = []
    for path in sorted((fixtures_dir / "fee_statements").glob("*.pdf")):
        try:
            text = extract_pdf_text(path, limits=pdf_limits)
            kv = _parse_kv_lines(text, strict_unique_keys=True)
        except (PdfSecurityError, ValueError) as exc:
            validation_errors.append(
                {
                    "source": f"fee_statements/{path.name}",
                    "student_id": path.stem.upper(),
                    "error": str(exc),
                }
            )
            continue
        raw_statements.append((path.name, kv))

    wb = read_xlsx(fixtures_dir / "ledger" / "admissions_ledger.xlsx")
    raw_ledger_rows = wb.get("Ledger", [])[1:]
    timings["ingest_extract_ms"] = (time.perf_counter() - t0) * 1000.0

    # 2. Verified structured reconciliation core
    t0 = time.perf_counter()
    res = reconcile_structured_records(
        raw_forms,
        raw_statements,
        raw_ledger_rows,
        out_xlsx,
        initial_validation_errors=validation_errors,
    )
    timings["validate_reconcile_export_ms"] = (time.perf_counter() - t0) * 1000.0
    timings["total_ms"] = (time.perf_counter() - t_total) * 1000.0
    _, peak_bytes = tracemalloc.get_traced_memory()
    tracemalloc.stop()

    res["timings_ms"] = {k: round(v, 3) for k, v in timings.items()}
    res["peak_memory_bytes"] = peak_bytes
    return res


def score_result(
    result: dict[str, Any],
    ground_truth: dict[str, Any],
    output_xlsx: Path,
) -> dict[str, Any]:
    """Evaluate extraction, reconciliation, and security invariants against ground truth."""
    expected_statuses: dict[str, str] = ground_truth["expected_statuses"]
    actual_statuses: dict[str, str] = result["statuses"]

    status_matches = sum(
        1 for sid, exp in expected_statuses.items() if actual_statuses.get(sid) == exp
    )
    status_accuracy = status_matches / len(expected_statuses) if expected_statuses else 1.0

    expected_balances: dict[str, float] = ground_truth["expected_balances"]
    actual_balances: dict[str, float] = result["balances"]
    balance_matches = sum(
        1
        for sid, exp in expected_balances.items()
        if sid in actual_balances and to_paise(actual_balances[sid], allow_negative=True) == to_paise(exp, allow_negative=True)
    )
    balance_accuracy = balance_matches / len(expected_balances) if expected_balances else 1.0

    dup_forms_ok = result["duplicates"]["admission_forms"] == ground_truth["expected_duplicates"]["admission_forms"]
    dup_ledger_ok = result["duplicates"]["ledger_rows"] == ground_truth["expected_duplicates"]["ledger_rows"]

    err_ids = sorted({e["student_id"] for e in result["validation_errors"]})
    validation_errors_ok = err_ids == ground_truth["expected_validation_error_ids"]

    # Read back output workbook and inspect every cell for raw un-sanitized formula payloads
    readback = read_xlsx(output_xlsx)
    unsafe_cells: list[str] = []
    for sheet_name, rows in readback.items():
        for r_idx, row in enumerate(rows, start=1):
            for c_idx, val in enumerate(row, start=1):
                if isinstance(val, str) and val and val[0] in FORMULA_PREFIXES:
                    unsafe_cells.append(f"{sheet_name}!R{r_idx}C{c_idx}:{val[:24]!r}")

    formula_sanitized = len(unsafe_cells) == 0
    required_sheets = {"Summary", "Reconciled", "Discrepancies", "Validation_Errors"}
    multi_sheet_ok = required_sheets.issubset(set(readback.keys()))

    passed = (
        status_accuracy == 1.0
        and balance_accuracy == 1.0
        and dup_forms_ok
        and dup_ledger_ok
        and validation_errors_ok
        and formula_sanitized
        and multi_sheet_ok
    )

    return {
        "passed": passed,
        "status_matches": status_matches,
        "status_total": len(expected_statuses),
        "status_accuracy": round(status_accuracy, 4),
        "balance_matches": balance_matches,
        "balance_total": len(expected_balances),
        "balance_accuracy": round(balance_accuracy, 4),
        "dup_forms_ok": dup_forms_ok,
        "dup_ledger_ok": dup_ledger_ok,
        "validation_errors_ok": validation_errors_ok,
        "formula_sanitized": formula_sanitized,
        "unsafe_cells": unsafe_cells,
        "sheets_present": sorted(readback.keys()),
        "multi_sheet_ok": multi_sheet_ok,
    }
