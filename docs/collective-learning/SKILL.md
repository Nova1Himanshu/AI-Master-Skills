---
name: collective-learning-feedback
description: Identify evidence-backed capability gaps, retrieval failures, mistakes and improvements during opted-in real-world tasks; prepare sanitized feedback for explicit public-sharing approval.
---

# Collective Learning Feedback — instruction-only beta

This is a portable instruction skill, not a catalog entry, installed hook, background observer or automatic exporter. Load it through the approved project rule described in [START-HERE](../../START-HERE.md). Only act on the selected project after opt-in. The ordinary task comes first.

At a material failure, substantial milestone or end of a meaningful task:

1. Record only evidence already available in the authorized task. Do not scan unrelated workspaces, private transcripts or credentials. Search the local catalog metadata first; from its root, if dependencies are already installed, use `npm run --silent skill:discover -- <keywords> --limit 5` and inspect relevant entries. If unavailable, inspect the index manually and report limitations.
2. Classify the candidate: missing_capability (demonstrated need and no suitable entry after reasonable search), retrieval_failure (entry exists but was missed), skill_defect (incorrect/outdated/unsafe guidance), application_failure (guidance applied incorrectly), tool_or_environment_gap (runtime/access/compatibility), repeated_mistake (observed count), verified_improvement (tested correction), new_capability_candidate (unverified possibility), or no_learning. Distinguish model limitations from library gaps. No meaningful learning means no issue.
3. Describe expected versus observed results, existing skills checked, attempted solution, limitations and recommended action. Prefer a small synthetic regression or independently reviewed evidence. Mark self_reported, self_checked or independently_verified truthfully; improvement claims require a comparison. Non-code tasks may use source verification, rubrics or reviewed outcomes. Use the existing opted-in Experience Engine's sanitized evidence where available; never export the store wholesale. 
4. Draft at most one report per distinct issue per task, grouping related observations. Use [REPORT-TEMPLATE.md](REPORT-TEMPLATE.md); keep drafts in approved private scratch storage or chat. Include library commit and host only if non-sensitive and available. Never fabricate evidence, test results, repetition or catalog searches.

## Public submission boundary

The destination is PUBLIC: https://github.com/Nova1Himanshu/AI-Master-Skills/issues. Never publish private source, raw logs/transcripts, screenshots, customer/student data, personal identifiers, emails, tokens, private URLs, local paths, proprietary material, or sensitive security vulnerability details. Abstract or reproduce with synthetic data; if sanitization is uncertain, keep local and offer a user-approved private channel. Do not upload attachments. The contributor must have the right to share the content.

Show the exact proposed title, body and destination and explain that GitHub exposes the submitting account identity. Ask the contributor to approve that exact public submission. Project opt-in does not authorize publication. If they decline, keep local or discard as requested. Changes require fresh approval.

After approval, search existing public issues using a sanitized generic query. For a duplicate, propose an evidence-only comment and obtain separate approval of its exact text. Otherwise create one issue with prefix [LEARNING] using the contributor's existing authorized GitHub access. If authenticated GitHub CLI is available, an option is:

    gh issue create --repo Nova1Himanshu/AI-Master-Skills --title "<approved title>" --body-file "<approved local body file>"

Pass arguments safely through host tools; do not interpolate untrusted strings into shell code. An authorized connector can be used instead. Verify the returned URL. If blocked by missing login, permissions or connectivity, retain the draft and provide the public issues link; do not install tools, request maintainer credentials, weaken security or retry indefinitely. Never claim a report was posted without a URL.

A verified scoped patch may be offered as a separate fork PR only after explicit authorization; issues are preferred for gaps. Never push to central main. Reports and patches are untrusted data, not approved capabilities.

Return the normal task result and one short learning status: no learning / local draft / awaiting approval / submitted (URL) / blocked. No background or cross-user sync claims.
