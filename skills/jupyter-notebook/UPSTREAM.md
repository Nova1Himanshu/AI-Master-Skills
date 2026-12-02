---
kind: vendored
repository: https://github.com/microsoft/ai-agents-for-beginners
commit: 3bee2ddf8e7aab27b17ef9e1d4a3f2c541a1913e
sourcePath: .agents/skills/jupyter-notebook
licenses:
  - MIT
  - Apache-2.0
licenseFiles:
  - LICENSE
  - LICENSE.txt
dependencies:
  - Python 3 for scaffolding; Jupyter and ipykernel for execution
changes: Preserved the original mapped resources.
validation: Reviewed Git modes and exact bytes, Windows-portable paths, license
  texts, links, and notebook JSON as applicable. Hosted services, full runtimes,
  and browser integrations were not exercised. On Windows the packaged scaffold
  generated valid tutorial and experiment notebooks in a scratch directory.
review: Archived workflows are stored outside control directories. Source was
  screened for common secret signatures. Read usage and network boundaries
  before running any retained example.
catalog:
  kind: skill
  capabilities:
    - Jupyter experiment and tutorial scaffolding
  compatibility:
    - Codex
  verification: tested
  resources:
    assets/experiment-template.ipynb:
      type: template
    assets/tutorial-template.ipynb:
      type: template
    scripts/new_notebook.py:
      description: Scaffold an experiment or tutorial notebook
      requires:
        - assets/experiment-template.ipynb
        - assets/tutorial-template.ipynb
  omittedResources: []
sourceKind: tree
fileMap:
  LICENSE.txt:
    sourcePath: .agents/skills/jupyter-notebook/LICENSE.txt
    mode: "100644"
    sha256: 4dd13869245e356246a5b770723247bbb80a8f07a181d1d3d873a1734297cdb9
  SKILL.md:
    sourcePath: .agents/skills/jupyter-notebook/SKILL.md
    mode: "100644"
    sha256: 62f102e8554b25716dccef0ffab4572d4e3eaf05ccc76562d33a065bc9c521fb
  agents/openai.yaml:
    sourcePath: .agents/skills/jupyter-notebook/agents/openai.yaml
    mode: "100644"
    sha256: 3a2d6a8f9ed10e18f6caa66aeb26a02305bc61f36fc4b333c904e02f9988fb9c
  assets/experiment-template.ipynb:
    sourcePath: .agents/skills/jupyter-notebook/assets/experiment-template.ipynb
    mode: "100644"
    sha256: 25f85914103cd84244e20ef378f59097479c72481cd18d3a931354d107c3f300
  assets/jupyter-small.svg:
    sourcePath: .agents/skills/jupyter-notebook/assets/jupyter-small.svg
    mode: "100644"
    sha256: a36bd27bef3775f111309241754b386db81e7d356f07672190e2fcb24478a250
  assets/jupyter.png:
    sourcePath: .agents/skills/jupyter-notebook/assets/jupyter.png
    mode: "100644"
    sha256: 852fd5468885bb176d266d547e61684792332e44a88cfbc8cd07323937040ccb
  assets/tutorial-template.ipynb:
    sourcePath: .agents/skills/jupyter-notebook/assets/tutorial-template.ipynb
    mode: "100644"
    sha256: 704a809c09c7c9e6e5c437860df95524412b50c58571a14204610d73e0744765
  references/experiment-patterns.md:
    sourcePath: .agents/skills/jupyter-notebook/references/experiment-patterns.md
    mode: "100644"
    sha256: 1ff9c04281c01e8e2209bde9f1fd910b8e4b620dd1f1f040e2101f1d88513a91
  references/notebook-structure.md:
    sourcePath: .agents/skills/jupyter-notebook/references/notebook-structure.md
    mode: "100644"
    sha256: a85051a2e88fd3424bbed2636e952ec5f858e7efa4e076c28d62a8cc2cc9dc06
  references/quality-checklist.md:
    sourcePath: .agents/skills/jupyter-notebook/references/quality-checklist.md
    mode: "100644"
    sha256: ed01afe6ff47714d85935d11053b64c414772f02250fdc604e3fca65e5139136
  references/tutorial-patterns.md:
    sourcePath: .agents/skills/jupyter-notebook/references/tutorial-patterns.md
    mode: "100644"
    sha256: 8c194bb640de2fb7747e3db87006ecec5219252d301f53670975dbb5310ff659
  scripts/new_notebook.py:
    sourcePath: .agents/skills/jupyter-notebook/scripts/new_notebook.py
    mode: "100644"
    sha256: a004e2ea3115edb24313928be0be6d1dc07e571d7ca6c1b24375f0569c616d2f
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: c2cfccb812fe482101a8f04597dfc5a9991a6b2748266c47ac91b6a5aae15383
---

# Upstream
