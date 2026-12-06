---
kind: dependency
repository: https://github.com/Nova1Himanshu/AI-Master-Skills
commit: 1bf472ba4558aa83d62e39b708821c5bfdb69f03
sourcePath: docs/testgrid-acquisition.md
sourceKind: blob
licenses: [LicenseRef-Repository-Owner]
licenseFiles: []
dependencies: [Node.js 22+ with node:sqlite for the optional synthetic fixture implementation]
changes: Original synthetic workflow examples using generated inputs and pinned repository verification conventions. No local project or upstream bundle copied.
validation: Repository tests exercise in-memory SQLite and synthetic pointer, scene, media, browser and scroll fixtures. Live devices, browser, Blender and codecs were not used.
review: Pure data checks with in-memory SQLite. The implementation is explicit source for tests and is omitted by passive installation unless reviewed separately for execution.
catalog:
  kind: example
  description: Verify portable desktop indexing, assistive pointer fallback, read-only scene evidence, media gates and browser or scroll evidence with synthetic data.
  capabilities: [document index freshness, keyboard pointer fallback, Blender scene inspection, clip caption bounds, timestamped browser capture, reduced motion scroll chapters]
  compatibility: [portable reference, offline review, Node.js 22+]
  entryPoints: [workflows.md]
  verification: tested
  resources:
    workflows.md:
      type: documentation
    fixtures.mjs:
      type: script
---
