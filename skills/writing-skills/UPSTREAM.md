---
kind: vendored
repository: https://github.com/obra/superpowers
commit: 22f0b463e7a5e579904dd6211a520321035526f7
sourcePath: skills/writing-skills
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Sibling skill test-driven-development
changes: Mapped plugin-qualified names to registry names and clarified host
  precedence and optional plugin hooks. Linked repository-level references at
  the pinned upstream commit. Retained standalone registry entry point.
validation: Compared upstream tree and MIT license at v7.0.2; checked packaged
  files, registry metadata and link resolution. Helper source was reviewed
  separately; live agent or browser behavior was not exercised.
review: Reviewed packaged regular Git blobs and local instructions. Plugin hooks
  and installers are kept upstream; opt-in helpers inherit host authorization
  and task-scoped access.
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: a37e0e9697144819e1d965176ac4ae5bc3fa02d11e7812036bbcadf6dafe2400
  SKILL.md:
    sourcePath: skills/writing-skills/SKILL.md
    mode: "100644"
    sha256: 8cb3ac68c6d8c4bb46886b998b09af7989643cab8bd0e46ee86dd62e64546bbe
  references/CLAUDE_MD_TESTING.md:
    sourcePath: skills/writing-skills/references/CLAUDE_MD_TESTING.md
    mode: "100644"
    sha256: 0b379a3415e185d3c434b3ad283d8aa132f3022c2a4f210f168865b5986bcef0
  references/anthropic-best-practices.md:
    sourcePath: skills/writing-skills/references/anthropic-best-practices.md
    mode: "100644"
    sha256: 217629b356c09c9bd11017c9788e8fc654ca1b32c92d4a51cd490e16dd65e59a
  references/bulletproofing.md:
    sourcePath: skills/writing-skills/references/bulletproofing.md
    mode: "100644"
    sha256: 9397023e6bc85b556a57f3097371363bf03e28e755c57f403f470bcda90e0a23
  references/discovery.md:
    sourcePath: skills/writing-skills/references/discovery.md
    mode: "100644"
    sha256: c6bbc74af3be90f693f7cbc986af6fa94e8df75f65109b52e96032587f5b92af
  references/flowcharts.md:
    sourcePath: skills/writing-skills/references/flowcharts.md
    mode: "100644"
    sha256: 8b1f542391f274f0d33f3457ac099a3d317d6877eaa3b8d3b1ebef151b55fda7
  references/graphviz-conventions.dot:
    sourcePath: skills/writing-skills/references/graphviz-conventions.dot
    mode: "100644"
    sha256: e2890a593c91370e384b42f2f67b1a6232c9e69dddea7891a0c1c46d7b20b694
  references/persuasion-principles.md:
    sourcePath: skills/writing-skills/references/persuasion-principles.md
    mode: "100644"
    sha256: a51bc9bf75189ea73a27b3fb504a2fdfdb966fb1f7f1cdf03203230a216ccc03
  references/testing-skills-with-subagents.md:
    sourcePath: skills/writing-skills/references/testing-skills-with-subagents.md
    mode: "100644"
    sha256: ed8a6862c085900135962390530d9dc7637ad6d650b4324ce3b051287a5c3f22
  render-graphs.js:
    sourcePath: skills/writing-skills/render-graphs.js
    mode: "100755"
    sha256: c7f412cc629461c4d10287e668731874c0497707023e3e3f74a5355eb2cee196
catalog:
  kind: skill
  capabilities:
    - native Codex skills
    - behavioral skill tests
    - progressive disclosure
  compatibility:
    - Codex
  entryPoints:
    - SKILL.md
  verification: static
  omittedResources: []
---

# Upstream
