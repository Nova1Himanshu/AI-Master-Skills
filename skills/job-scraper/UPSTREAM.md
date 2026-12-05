---
kind: vendored
repository: https://github.com/ai-job-search-dev/ai-job-search
commit: 3de60409b24e11a2153086a5a626030ca96ceb2e
sourcePath: .claude/skills/job-scraper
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
  description: Research public job listings and organize a local shortlist using
    AI Job Search’s query, deduplication and guardrail patterns.
  capabilities:
    - public job research
    - shortlist
    - deduplication
    - query templates
    - posting extraction
  compatibility:
    - Codex
    - offline review
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    sources/upstream-claude/skills/job-scraper/SKILL.md.txt:
      type: instructions
      description: "Finds new job postings matching your profile via the portal-search
        CLIs installed in .agents/skills/ (copied from community-portals or
        built with /add-portal), with WebSearch as the fallback. Deduplicates
        across runs. Triggers on: job"
      capabilities:
        - job scraper
    sources/upstream-claude/skills/job-scraper/search-queries.md.txt:
      type: instructions
      description: .claude/skills/job-scraper/search-queries.md at the pinned upstream
        revision.
    SKILL.md:
      type: instructions
      description: Research public job listings and organize a local shortlist using
        AI Job Search’s query, deduplication and guardrail patterns.
      requires:
        - sources/upstream-claude/skills/job-scraper/SKILL.md.txt
  omittedResources: []
sourceKind: tree
fileMap:
  sources/upstream-claude/skills/job-scraper/SKILL.md.txt:
    sourcePath: .claude/skills/job-scraper/SKILL.md
    mode: "100644"
    sha256: ebe1280f7a747501e92ade665d4999e3dece5f0cae205f873996f0d9ede548bf
  sources/upstream-claude/skills/job-scraper/search-queries.md.txt:
    sourcePath: .claude/skills/job-scraper/search-queries.md
    mode: "100644"
    sha256: 16bdcf148e7a3a7fb1ee4c553f0ff28431f7ec0dcd72642f7c6bb43152362b6f
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: accbf0accb87b7b905dd7ee0c7013075f0453637acf354ddae6fc0e4d8282e8e
---

# Upstream
