"""Canonical synthetic data source for CAP-PROFESSIONAL-DOCUMENTS-001.

All monetary values are stored and aggregated in exact integer USD cents to
eliminate IEEE 754 floating-point drift. Both DOCX and PPTX generators consume
this single source of truth so numbers remain 100% consistent across artifacts.

SYNTHETIC DATA ONLY — no real school, vendor, student, or production records.
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any


def cents_to_usd(cents: int, *, decimals: int = 0) -> str:
    """Format exact integer USD cents as a formatted currency string."""
    sign = "-" if cents < 0 else ""
    abs_cents = abs(cents)
    if decimals == 0:
        # Integer half-up rounding to nearest whole dollar
        dollars = (abs_cents + 50) // 100
        return f"{sign}${dollars:,}"
    dollars, rem = divmod(abs_cents, 100)
    return f"{sign}${dollars:,}.{rem:02d}"


def cents_to_exact_dollars(cents: int) -> float:
    """Convert integer cents to float dollars strictly for native chart plotting."""
    return cents / 100.0


@dataclass(frozen=True)
class PricingLineItem:
    code: str
    description: str
    category: str
    unit_basis: str
    y1_cents: int
    y2_cents: int
    y3_cents: int


def build_proposal_data() -> dict[str, Any]:
    """Return the canonical, independently verifiable proposal & pitch dataset."""
    student_count = 1450
    wing_counts = {
        "Primary (Grades 1–5)": 620,
        "Middle (Grades 6–8)": 460,
        "Senior Secondary (Grades 9–12)": 370,
    }
    assert sum(wing_counts.values()) == student_count, "Wing counts must sum to total"

    # Per-student annual SaaS subscription: $18.00/student/year in integer cents
    per_student_annual_cents = 1800
    y1_license_cents = student_count * per_student_annual_cents  # $26,100
    # Assumes steady enrollment in Year 2 (+0%) and 3% growth? Keep flat for simple auditability:
    # Actually 1,450 students Year 1, 1,500 Year 2, 1,550 Year 3 -> clean transparent math!
    projected_students = [1450, 1500, 1550]
    license_cents = [n * per_student_annual_cents for n in projected_students]

    # One-time Year 1 onboarding items (integer cents)
    migration_cents = 850_000      # $8,500
    training_cents = 450_000       # $4,500
    integrations_cents = 300_000   # $3,000

    # Recurring support & managed hosting (annual, integer cents)
    support_cents = [480_000, 480_000, 520_000]  # $4,800, $4,800, $5,200

    line_items = [
        PricingLineItem(
            code="LIC-SIS",
            description="Core ERP & Portal Subscription ($18/student/yr)",
            category="Recurring License",
            unit_basis="1,450 / 1,500 / 1,550 students",
            y1_cents=license_cents[0],
            y2_cents=license_cents[1],
            y3_cents=license_cents[2],
        ),
        PricingLineItem(
            code="IMP-MIG",
            description="Data Migration, Cleanup & Parallel Run",
            category="One-Time Onboarding",
            unit_basis="Fixed scope",
            y1_cents=migration_cents,
            y2_cents=0,
            y3_cents=0,
        ),
        PricingLineItem(
            code="IMP-TRN",
            description="Role-Based Staff Training (120 staff)",
            category="One-Time Onboarding",
            unit_basis="4 cohorts + handbook",
            y1_cents=training_cents,
            y2_cents=0,
            y3_cents=0,
        ),
        PricingLineItem(
            code="IMP-INT",
            description="Payment Gateway & Biometric Connector Setup",
            category="One-Time Onboarding",
            unit_basis="Fixed scope",
            y1_cents=integrations_cents,
            y2_cents=0,
            y3_cents=0,
        ),
        PricingLineItem(
            code="OPS-SUP",
            description="Managed Hosting, Backups & SLA Support",
            category="Recurring Support",
            unit_basis="Annual tier",
            y1_cents=support_cents[0],
            y2_cents=support_cents[1],
            y3_cents=support_cents[2],
        ),
    ]

    annual_cost_cents = [
        sum(item.y1_cents for item in line_items),
        sum(item.y2_cents for item in line_items),
        sum(item.y3_cents for item in line_items),
    ]
    total_cost_3yr_cents = sum(annual_cost_cents)
    one_time_cost_cents = migration_cents + training_cents + integrations_cents

    # Projected annual operational savings (integer cents)
    # 1. Admin labor reallocation (fee entry, attendance compilation, report cards)
    # 2. Fee collection leakage reduction (late-fee tracking & automated reminders)
    # 3. Paper, printing & SMS consolidation
    savings_rows = [
        {
            "code": "SAV-ADM",
            "category": "Admin & Teacher Time Savings",
            "basis": "Reduced manual reconciliation & report drafting",
            "y1_cents": 2_200_000,  # $22,000 (partial year ramp)
            "y2_cents": 3_400_000,  # $34,000
            "y3_cents": 3_600_000,  # $36,000
        },
        {
            "code": "SAV-FEE",
            "category": "Fee Leakage & Recovery Improvement",
            "basis": "Automated reminders & installment reconciliation",
            "y1_cents": 1_800_000,  # $18,000
            "y2_cents": 2_400_000,  # $24,000
            "y3_cents": 2_600_000,  # $26,000
        },
        {
            "code": "SAV-OPS",
            "category": "Paper, Printing & Legacy Software",
            "basis": "Retired standalone tools & digital circulars",
            "y1_cents": 950_000,    # $9,500
            "y2_cents": 1_250_000,  # $12,500
            "y3_cents": 1_300_000,  # $13,000
        },
    ]

    annual_savings_cents = [
        sum(r["y1_cents"] for r in savings_rows),
        sum(r["y2_cents"] for r in savings_rows),
        sum(r["y3_cents"] for r in savings_rows),
    ]
    total_savings_3yr_cents = sum(annual_savings_cents)

    annual_net_cents = [
        annual_savings_cents[i] - annual_cost_cents[i] for i in range(3)
    ]
    cumulative_net_cents = []
    running = 0
    for net in annual_net_cents:
        running += net
        cumulative_net_cents.append(running)
    total_net_3yr_cents = sum(annual_net_cents)
    assert cumulative_net_cents[-1] == total_net_3yr_cents

    # Simple ROI percentage = (total_savings - total_cost) / total_cost * 100
    roi_3yr_pct = round((total_net_3yr_cents / total_cost_3yr_cents) * 100, 1)

    # Approximate payback in months assuming Year 1 cost incurred up front/even
    # Month-by-month cumulative cash flow: one-time at month 0, recurring monthly, savings ramp
    monthly_savings_y1 = annual_savings_cents[0] / 12.0
    monthly_recurring_y1 = (license_cents[0] + support_cents[0]) / 12.0
    monthly_savings_y2 = annual_savings_cents[1] / 12.0
    monthly_recurring_y2 = (license_cents[1] + support_cents[1]) / 12.0
    cash = -float(one_time_cost_cents)
    payback_months = 36
    for m in range(1, 37):
        if m <= 12:
            cash += monthly_savings_y1 - monthly_recurring_y1
        else:
            cash += monthly_savings_y2 - monthly_recurring_y2
        if cash >= 0:
            payback_months = m
            break

    return {
        "meta": {
            "proposal_id": "CP-ERP-2026-SYN-001",
            "date": "December 22, 2026",
            "valid_until": "March 22, 2027",
            "prepared_for": "Oakridge Valley Public School",
            "prepared_for_contact": "Board of Trustees & Principal's Office",
            "prepared_by": "Northstar EduSystems (Synthetic Demo)",
            "product_name": "CampusPulse ERP",
            "synthetic_notice": "SYNTHETIC DATA — FOR DEMONSTRATION AND REVIEW ONLY",
            "currency": "USD",
        },
        "school_profile": {
            "student_count": student_count,
            "projected_students": projected_students,
            "wing_counts": wing_counts,
            "teachers": 92,
            "admin_staff": 28,
            "total_staff": 120,
            "campuses": 1,
            "academic_year": "2027–2028",
        },
        "challenges": [
            {
                "area": "Fee Reconciliation",
                "metric": "6 days / month",
                "impact": "Manual spreadsheets cause delayed receipts, duplicate follow-ups, and 2.1% unrecovered late fees.",
                "module": "Fee & Accounting Ledger",
            },
            {
                "area": "Attendance Tracking",
                "metric": "92 teachers",
                "impact": "Paper registers delay daily parent alerts and require manual end-of-month consolidation.",
                "module": "Core SIS & Attendance",
            },
            {
                "area": "Report Cards & Exams",
                "metric": "14 days / term",
                "impact": "Fragmented gradebooks create transcription rework and inconsistent formatting across wings.",
                "module": "Academics & Gradebook",
            },
            {
                "area": "Parent Communication",
                "metric": "4 channels",
                "impact": "Separate SMS, email, PDF notices, and paper slips dilute engagement and auditability.",
                "module": "Parent & Teacher Portal",
            },
        ],
        "modules": [
            {
                "code": "M1",
                "name": "Core SIS & Attendance",
                "scope": "Student records, admissions, daily & period attendance, ID cards, automated absence alerts.",
                "phase": "Phase 1 (Q1)",
            },
            {
                "code": "M2",
                "name": "Fee & Accounting Ledger",
                "scope": "Structured fee heads, installment plans, waivers, online/offline receipts, exact reconciliation exports.",
                "phase": "Phase 2 (Q2)",
            },
            {
                "code": "M3",
                "name": "Academics & Gradebook",
                "scope": "Timetables, lesson plans, exam marks entry, weighted grading, branded PDF report cards.",
                "phase": "Phase 2 (Q2)",
            },
            {
                "code": "M4",
                "name": "Parent & Teacher Portal",
                "scope": "Role-based web portal, circulars, homework feed, fee receipts, attendance history, leave requests.",
                "phase": "Phase 3 (Q3)",
            },
            {
                "code": "M5",
                "name": "Transport & Library",
                "scope": "Route rosters, bus fee linking, barcode catalog, issue/return logs, overdue notifications.",
                "phase": "Phase 4 (Q4)",
            },
        ],
        "roadmap": [
            {
                "phase": "Phase 1",
                "window": "Q1 (Months 1–3)",
                "deliverables": "Discovery, data cleansing, M1 SIS & Attendance go-live, admin onboarding.",
                "owner": "Northstar PM + Registrar",
                "exit_criteria": "100% active students migrated; 2-week parallel attendance match >= 99.5%.",
            },
            {
                "phase": "Phase 2",
                "window": "Q2 (Months 4–6)",
                "deliverables": "M2 Fee Ledger & payment gateway, M3 Gradebook, first term report card run.",
                "owner": "Accounts Lead + Academic Head",
                "exit_criteria": "Fee ledger reconciled to penny; pilot report cards approved by wing heads.",
            },
            {
                "phase": "Phase 3",
                "window": "Q3 (Months 7–9)",
                "deliverables": "M4 Parent & Teacher Portal launch, self-service receipts, unified messaging.",
                "owner": "IT Coordinator + Comms Lead",
                "exit_criteria": ">= 75% parent portal activation within 45 days of launch.",
            },
            {
                "phase": "Phase 4",
                "window": "Q4 (Months 10–12)",
                "deliverables": "M5 Transport & Library, audit exports, annual ROI review & handover.",
                "owner": "Operations Lead + Principal",
                "exit_criteria": "All 5 modules live; quarterly SLA targets met; Year 1 review signed off.",
            },
        ],
        "pricing": {
            "per_student_annual_cents": per_student_annual_cents,
            "line_items": [
                {
                    "code": i.code,
                    "description": i.description,
                    "category": i.category,
                    "unit_basis": i.unit_basis,
                    "y1_cents": i.y1_cents,
                    "y2_cents": i.y2_cents,
                    "y3_cents": i.y3_cents,
                    "total_cents": i.y1_cents + i.y2_cents + i.y3_cents,
                }
                for i in line_items
            ],
            "one_time_cost_cents": one_time_cost_cents,
            "annual_cost_cents": annual_cost_cents,
            "total_cost_3yr_cents": total_cost_3yr_cents,
        },
        "savings": {
            "rows": [
                {
                    **r,
                    "total_cents": r["y1_cents"] + r["y2_cents"] + r["y3_cents"],
                }
                for r in savings_rows
            ],
            "annual_savings_cents": annual_savings_cents,
            "total_savings_3yr_cents": total_savings_3yr_cents,
            "annual_net_cents": annual_net_cents,
            "cumulative_net_cents": cumulative_net_cents,
            "total_net_3yr_cents": total_net_3yr_cents,
            "roi_3yr_pct": roi_3yr_pct,
            "payback_months": payback_months,
        },
        "kpis": [
            {
                "metric": "Monthly Fee Reconciliation",
                "baseline": "6 days",
                "year1_target": "1.5 days",
                "year2_target": "< 0.5 days",
            },
            {
                "metric": "Report Card Turnaround",
                "baseline": "14 days",
                "year1_target": "5 days",
                "year2_target": "2 days",
            },
            {
                "metric": "On-Time Fee Collection",
                "baseline": "84%",
                "year1_target": "91%",
                "year2_target": "95%",
            },
            {
                "metric": "Parent Portal Adoption",
                "baseline": "N/A (paper/SMS)",
                "year1_target": "75%",
                "year2_target": "88%",
            },
            {
                "metric": "Daily Attendance Logged by 10 AM",
                "baseline": "62%",
                "year1_target": "92%",
                "year2_target": "98%",
            },
        ],
        "risks": [
            {
                "risk": "Legacy spreadsheet inconsistencies during migration",
                "likelihood": "High",
                "impact": "Medium",
                "mitigation": "Two-week parallel run with strict pre-import schema validation and sign-off.",
            },
            {
                "risk": "Teacher and admin resistance to workflow change",
                "likelihood": "Medium",
                "impact": "High",
                "mitigation": "Role-based hands-on training for 120 staff, wing champions, and quick-reference cards.",
            },
            {
                "risk": "Temporary internet outages affecting attendance capture",
                "likelihood": "Medium",
                "impact": "Medium",
                "mitigation": "Offline-tolerant batch entry workflow and daily fallback export procedures.",
            },
            {
                "risk": "Unauthorized access to student or fee records",
                "likelihood": "Low",
                "impact": "High",
                "mitigation": "Role-based access control, audit logs, encrypted backups, and least-privilege defaults.",
            },
        ],
        "next_steps": [
            ("Step 1 — Week 1", "Approve pilot scope and confirm data-migration lead for Oakridge Valley."),
            ("Step 2 — Week 2", "Complete security & data-governance review checklist with IT and Accounts."),
            ("Step 3 — Week 3", "Execute synthetic sandbox walkthrough with wing heads and Trustee committee."),
            ("Step 4 — Week 4", "Sign Master Service Agreement and kick off Phase 1 discovery sprint."),
        ],
    }
