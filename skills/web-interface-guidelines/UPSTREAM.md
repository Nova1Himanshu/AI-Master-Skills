---
kind: vendored
repository: https://github.com/vercel-labs/web-interface-guidelines
commit: 434b7f91364665f2f733b310ec54809bf8f37937
sourcePath: command.md
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies: []
changes: Converted command.md into SKILL.md with YAML frontmatter (name,
  description, license). The rule body is preserved verbatim from upstream
  command.md. LICENSE text preserved verbatim from the upstream repository
  root. AGENTS.md and README.md are referenced as supporting documentation
  but not copied as skill resources.
validation: Reviewed upstream command.md, AGENTS.md, README.md, and LICENSE.
  No executable code, scripts, symlinks, submodules, external calls, credentials,
  or filesystem side effects. Skill is a passive instruction document only.
  The upstream install.sh installs command.md to assistant config directories
  (Claude Code, Cursor, OpenCode, Windsurf, Antigravity, Gemini CLI); this
  catalog import makes the guidelines available as a discoverable skill without
  running any installer.
review: Repository license (MIT) and source attribution preserved. No bundled
  assets or dependencies require separate activation review.
---

# Upstream

Original:
https://github.com/vercel-labs/web-interface-guidelines/tree/434b7f91364665f2f733b310ec54809bf8f37937

Companion skill referenced by the existing `design-guide` skill ("Always use
this skill alongside the frontend-design skill (for visual quality) and the
web-design-guidelines skill (for web best practices)").

Complements `frontend-design` (aesthetic direction & typography) with concrete
code-level compliance review rules for web UIs. The upstream `install.sh`
provides OpenCode command installation at
`$HOME/.config/opencode/commands/web-interface-guidelines.md`.
