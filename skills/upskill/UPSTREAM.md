---
kind: vendored
repository: https://github.com/ai-job-search-dev/ai-job-search
commit: 3de60409b24e11a2153086a5a626030ca96ceb2e
sourcePath: .claude/skills/upskill
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - AI Job Search at the pinned revision
  - Python 3 for supported local tools
  - A reviewed LaTeX installation for PDF rendering
changes: Mapped original Git blobs into inert, portable text resources with the
  original path and mode recorded. Added a locally authored entry point that
  requires approval for external sharing.
validation: Verified pinned object identity, resource mapping, file types,
  registry metadata and staged byte integrity. Live runtimes and integrations
  were not exercised.
review: MIT repository notices. Fonts, media and personal document workspaces
  omitted. Native job guides require approval of the exact target, outgoing
  data, and action before an external connector call, application submission, or
  transmission of personal details. Keep captured vacancies and drafts local and
  use synthetic documents in tests. Original agent tools and commands are
  retained as inert source.
catalog:
  kind: skill
  description: Use AI Job Search’s skill-gap analysis to turn recurring job
    requirements into a verified learning plan.
  capabilities:
    - skill gap
    - career research
    - learning plan
  compatibility:
    - Codex
    - offline review
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    sources/upstream-claude/skills/upskill/SKILL.md.txt:
      type: instructions
      description: "Compares tracked job postings against the candidate profile to
        identify skill gaps and generate a prioritized learning plan with study
        resources. Triggers on: /upskill, upskill, skill gaps, what should I
        learn, learning plan"
      capabilities:
        - upskill
    SKILL.md:
      type: instructions
      description: Use AI Job Search’s skill-gap analysis to turn recurring job
        requirements into a verified learning plan.
      requires:
        - sources/upstream-claude/skills/upskill/SKILL.md.txt
  omittedResources: []
sourceKind: tree
fileMap:
  sources/upstream-claude/skills/upskill/SKILL.md.txt:
    sourcePath: .claude/skills/upskill/SKILL.md
    mode: "100644"
    sha256: 7b1ce0499a56014e1a94b4b2ee0fa6638a693488df1792918bd203348d47baa2
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: accbf0accb87b7b905dd7ee0c7013075f0453637acf354ddae6fc0e4d8282e8e
---

# Upstream
