---
name: cloudflare-security-review
description: Document defensive source-code audit findings and independently review existing evidence using Cloudflare’s local JSON schemas and evidence validators.
---

# Cloudflare defensive security review

## Review authorized source

1. Record the code revision, scope, entry points and trust boundaries. Identify authentication, authorization, input validation and data-isolation controls. Review only the source and evidence provided for the task.
2. Record a stable finding ID, expected control, observed source behavior, root cause, affected code locations and impact. Separate observed facts from deployment assumptions and identify the smallest appropriate remediation.
3. Ask a second reviewer to read the same source revision independently. Require a citation for each claimed control or data flow. Record whether the reviewer agrees, identifies a compensating control, or needs more evidence. Preserve disagreements and explain which evidence resolves them.
4. Verify the patch by reading the changed control and its callers, then reviewing ordinary regression tests for expected behavior. Mark cases as pending when source or existing evidence cannot establish the result. Do not create attack payloads, reproduce a vulnerability or run target-side commands.

## Validate existing report artifacts

Inspect [report-schema.json](report-schema.json) for the upstream contract. Use the [findings validator](validate-findings.cjs) and [coverage ledger validator](validate-coverage-ledger.cjs) for shape and consistency checks on already supplied JSON. Review each CLI usage in its source. These validators never validate exploitability or the truth of evidence. Do not fill mandatory fields with invented evidence. Use an unresolved verdict or a separate source-review record if the upstream contract requires evidence you do not have.

Some CLI paths require POSIX-style safe file-open support and intentionally fail closed when unavailable. Use the platform-supported environment when validating files. Keep private source paths, credentials and sensitive evidence out of reports intended for broader distribution.
