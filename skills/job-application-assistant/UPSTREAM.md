---
kind: vendored
repository: https://github.com/ai-job-search-dev/ai-job-search
commit: 3de60409b24e11a2153086a5a626030ca96ceb2e
sourcePath: .claude/skills/job-application-assistant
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
  description: Review a vacancy and prepare local résumé, cover letter and
    interview drafts using AI Job Search’s evidence-based application methods.
  capabilities:
    - fit scoring
    - résumé tailoring
    - application draft
    - cover letter
    - interview
    - approval gate
  compatibility:
    - Codex
    - offline review
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    sources/upstream-claude/skills/job-application-assistant/01-candidate-profile.md.txt:
      type: instructions
      description: .claude/skills/job-application-assistant/01-candidate-profile.md at
        the pinned upstream revision.
    sources/upstream-claude/skills/job-application-assistant/02-behavioral-profile.md.txt:
      type: instructions
      description: .claude/skills/job-application-assistant/02-behavioral-profile.md
        at the pinned upstream revision.
    sources/upstream-claude/skills/job-application-assistant/03-writing-style.md.txt:
      type: instructions
      description: .claude/skills/job-application-assistant/03-writing-style.md at the
        pinned upstream revision.
    sources/upstream-claude/skills/job-application-assistant/04-job-evaluation.md.txt:
      type: instructions
      description: .claude/skills/job-application-assistant/04-job-evaluation.md at
        the pinned upstream revision.
    sources/upstream-claude/skills/job-application-assistant/05-cv-templates.md.txt:
      type: instructions
      description: .claude/skills/job-application-assistant/05-cv-templates.md at the
        pinned upstream revision.
    sources/upstream-claude/skills/job-application-assistant/06-cover-letter-templates.md.txt:
      type: instructions
      description: .claude/skills/job-application-assistant/06-cover-letter-templates.md
        at the pinned upstream revision.
    sources/upstream-claude/skills/job-application-assistant/07-interview-prep.md.txt:
      type: instructions
      description: .claude/skills/job-application-assistant/07-interview-prep.md at
        the pinned upstream revision.
    sources/upstream-claude/skills/job-application-assistant/08-application-forms.md.txt:
      type: instructions
      description: .claude/skills/job-application-assistant/08-application-forms.md at
        the pinned upstream revision.
    sources/upstream-claude/skills/job-application-assistant/09-web-research.md.txt:
      type: instructions
      description: .claude/skills/job-application-assistant/09-web-research.md at the
        pinned upstream revision.
    sources/upstream-claude/skills/job-application-assistant/10-echo-traps.md.txt:
      type: instructions
      description: .claude/skills/job-application-assistant/10-echo-traps.md at the
        pinned upstream revision.
    sources/upstream-claude/skills/job-application-assistant/SKILL.md.txt:
      type: instructions
      description: "Assists with job applications: evaluating job postings, tailoring
        CVs, writing cover letters, and preparing for interviews. Triggers on
        keywords like: job posting, job application, CV, cover letter, resume,
        interview prep, job fit, car"
      capabilities:
        - job application assistant
    SKILL.md:
      type: instructions
      description: Review a vacancy and prepare local résumé, cover letter and
        interview drafts using AI Job Search’s evidence-based application
        methods.
      requires:
        - sources/upstream-claude/skills/job-application-assistant/SKILL.md.txt
  omittedResources: []
sourceKind: tree
fileMap:
  sources/upstream-claude/skills/job-application-assistant/01-candidate-profile.md.txt:
    sourcePath: .claude/skills/job-application-assistant/01-candidate-profile.md
    mode: "100644"
    sha256: f1a49694c9c4a2c893dcc0fee1e2186cbab215262807b2584273c35eb3cfaa8f
  sources/upstream-claude/skills/job-application-assistant/02-behavioral-profile.md.txt:
    sourcePath: .claude/skills/job-application-assistant/02-behavioral-profile.md
    mode: "100644"
    sha256: e7731231d76ae2ce18740422744fe78821df34ef1dc2e1bcdb90dcb567070a97
  sources/upstream-claude/skills/job-application-assistant/03-writing-style.md.txt:
    sourcePath: .claude/skills/job-application-assistant/03-writing-style.md
    mode: "100644"
    sha256: efa8527b7ca543a6e3ad7e1f39e138aef7aecf53792fcd4dd8a9d2945bd536da
  sources/upstream-claude/skills/job-application-assistant/04-job-evaluation.md.txt:
    sourcePath: .claude/skills/job-application-assistant/04-job-evaluation.md
    mode: "100644"
    sha256: d73a56fe4f88cd7354c231af292d422810404352b2fc3a1620e4f520573cc0ef
  sources/upstream-claude/skills/job-application-assistant/05-cv-templates.md.txt:
    sourcePath: .claude/skills/job-application-assistant/05-cv-templates.md
    mode: "100644"
    sha256: 933f4eee649530618c7cceee00880529958b8cf49b8af97cabaa72e9fb8be9cd
  sources/upstream-claude/skills/job-application-assistant/06-cover-letter-templates.md.txt:
    sourcePath: .claude/skills/job-application-assistant/06-cover-letter-templates.md
    mode: "100644"
    sha256: a7dac7389a4fc7a04bed9759340450c84c9e5e68c6dcb5e27c7d8489ac836112
  sources/upstream-claude/skills/job-application-assistant/07-interview-prep.md.txt:
    sourcePath: .claude/skills/job-application-assistant/07-interview-prep.md
    mode: "100644"
    sha256: 6d371db47d52c4c2521a931c9b19c9b7944a2053108dc266aa12bb9c6713741d
  sources/upstream-claude/skills/job-application-assistant/08-application-forms.md.txt:
    sourcePath: .claude/skills/job-application-assistant/08-application-forms.md
    mode: "100644"
    sha256: cbf4b833b6d4e9357b0128237d72c601414e375b55d17531f3fa3313a0ae81df
  sources/upstream-claude/skills/job-application-assistant/09-web-research.md.txt:
    sourcePath: .claude/skills/job-application-assistant/09-web-research.md
    mode: "100644"
    sha256: 062c77e7c63bc92617a3581df91fb67b212c1c74ee8300bce175256451974526
  sources/upstream-claude/skills/job-application-assistant/10-echo-traps.md.txt:
    sourcePath: .claude/skills/job-application-assistant/10-echo-traps.md
    mode: "100644"
    sha256: 61713e7d8fd26db4309fa07d30e838f84e3c1e857b31a92d18828528faeabde0
  sources/upstream-claude/skills/job-application-assistant/SKILL.md.txt:
    sourcePath: .claude/skills/job-application-assistant/SKILL.md
    mode: "100644"
    sha256: 0c3debc1286927b8012cdc7d4028ab5055d33b1649fb9b162f9806dbed20750b
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: accbf0accb87b7b905dd7ee0c7013075f0453637acf354ddae6fc0e4d8282e8e
---

# Upstream
