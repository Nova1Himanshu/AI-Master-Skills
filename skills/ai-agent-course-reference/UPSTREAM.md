---
kind: vendored
repository: https://github.com/microsoft/ai-agents-for-beginners
commit: 3bee2ddf8e7aab27b17ef9e1d4a3f2c541a1913e
sourcePath: .
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Microsoft Agent Framework and dependencies documented in the retained
    examples
changes: Preserved the existing local guide and added pinned technical resources.
validation: Reviewed Git modes and exact bytes, Windows-portable paths, license
  texts, links, and notebook JSON as applicable. Hosted services, full runtimes,
  and browser integrations were not exercised.
review: Archived workflows are stored outside control directories. Source was
  screened for common secret signatures. Read usage and network boundaries
  before running any retained example.
catalog:
  kind: skill
  capabilities:
    - English course lessons, notebooks and AI agent design examples
  compatibility:
    - Codex
  verification: static
  resources:
    00-course-setup/README.md:
      description: course setup
    01-intro-to-ai-agents/README.md:
      description: intro to ai agents
    02-explore-agentic-frameworks/README.md:
      description: explore agentic frameworks
    03-agentic-design-patterns/README.md:
      description: agentic design patterns
    04-tool-use/README.md:
      description: tool use
    05-agentic-rag/README.md:
      description: agentic rag
    06-building-trustworthy-agents/README.md:
      description: building trustworthy agents
    07-planning-design/README.md:
      description: planning design
    08-multi-agent/README.md:
      description: multi agent
    09-metacognition/README.md:
      description: metacognition
    10-ai-agents-production/README.md:
      description: ai agents production
    11-agentic-protocols/README.md:
      description: agentic protocols
    12-context-engineering/README.md:
      description: context engineering
    13-agent-memory/README.md:
      description: agent memory
    14-microsoft-agent-framework/README.md:
      description: microsoft agent framework
    15-browser-use/README.md:
      description: browser use
    16-deploying-scalable-agents/README.md:
      description: deploying scalable agents
    17-creating-local-ai-agents/README.md:
      description: creating local ai agents
    18-securing-ai-agents/README.md:
      description: securing ai agents
  omittedResources:
    - sourcePath: 00-course-setup/AzureSearch.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 00-course-setup/images/forked-repo.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 00-course-setup/images/project-endpoint.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 01-intro-to-ai-agents/images/lesson-1-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 01-intro-to-ai-agents/images/what-are-ai-agents.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 01-intro-to-ai-agents/images/when-to-use-ai-agents.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 02-explore-agentic-frameworks/images/lesson-2-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 03-agentic-design-patterns/images/agentic-design-principles.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 03-agentic-design-patterns/images/lesson-3-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 04-tool-use/images/agent-service-in-action.jpg
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 04-tool-use/images/functioncalling-diagram.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 04-tool-use/images/lesson-4-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 05-agentic-rag/images/AgentRunExample.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 05-agentic-rag/images/agentic-rag-core-loop.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 05-agentic-rag/images/lesson-5-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 05-agentic-rag/images/self-correction.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 05-agentic-rag/images/tool-integration.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 06-building-trustworthy-agents/images/human-in-the-loop.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 06-building-trustworthy-agents/images/lesson-6-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 06-building-trustworthy-agents/images/system-message-framework.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 06-building-trustworthy-agents/images/understanding-threats.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 07-planning-design/images/defining-goals-tasks.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 07-planning-design/images/lesson-7-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 08-multi-agent/images/lesson-8-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 08-multi-agent/images/multi-agent-filtering.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 08-multi-agent/images/multi-agent-group-chat.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 08-multi-agent/images/multi-agent-hand-off.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 08-multi-agent/solution/solution-quiz.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 08-multi-agent/solution/solution.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 09-metacognition/images/importance-of-metacognition.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 09-metacognition/images/lesson-9-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 09-metacognition/images/rag-vs-context.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 10-ai-agents-production/images/lesson-10-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 11-agentic-protocols/code_samples/github-mcp/images/mcp-chainlit-1.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 11-agentic-protocols/images/A2A-Diagram.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 11-agentic-protocols/images/lesson-11-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 11-agentic-protocols/images/mcp-diagram.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 11-agentic-protocols/images/nlweb-diagram.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 12-context-engineering/images/best-practices.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 12-context-engineering/images/context-types.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 12-context-engineering/images/lesson-12-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 13-agent-memory/13-agent-memory-cognee.ipynb
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 13-agent-memory/13-agent-memory.ipynb
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 13-agent-memory/images/lesson-13-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 14-microsoft-agent-framework/code-samples/14-langchain-hosted-agent.py
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 14-microsoft-agent-framework/images/agent-components.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 14-microsoft-agent-framework/images/framework-intro.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 14-microsoft-agent-framework/images/lesson-14-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 15-browser-use/15-browser-user.ipynb
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 16-deploying-scalable-agents/images/lesson-16-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 17-creating-local-ai-agents/images/lesson-17-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: images/repo-thumbnailv3.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: translations
      reason: Translated copies are preserved upstream.
    - sourcePath: translations/ar/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/bg/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/bn/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/cs/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/da/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/de/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/el/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/es/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/et/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/fa/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/fi/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/fr/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/he/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/hi/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/hr/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/hu/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/id/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/it/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/ja/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/km/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/kn/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/ko/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/lt/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/ml/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/mni/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/mr/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/ms/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/my/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/ne/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/nl/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/no/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/pa/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/pcm/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/pl/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/pt-BR/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/pt-PT/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/ro/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/ru/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/sk/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/sl/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/sr/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/sv/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/sw/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/ta/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/te/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/th/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/tl/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/tr/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/uk/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/ur/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/vi/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/zh-CN/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/zh-HK/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/zh-MO/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: translations/zh-TW/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
sourceKind: tree
fileMap:
  config/env.example:
    sourcePath: .env.example
    mode: "100644"
    sha256: 08e297241c818af8b1c46610d829384a8fc1fe5bd267a1e1bd21c7fd2da26cae
  workflows/smoke-test.yml:
    sourcePath: .github/workflows/smoke-test.yml
    mode: "100644"
    sha256: ff4ea519bbedd46b38079db01999a698172771f32fda88d10267b1d8d4d3cfbf
  00-course-setup/README.md:
    sourcePath: 00-course-setup/README.md
    mode: "100644"
    sha256: 1cfbb701770a0c3971e86c0c8d69ab2b34c5a6809258d74b404e9e79c40bff95
  01-intro-to-ai-agents/README.md:
    sourcePath: 01-intro-to-ai-agents/README.md
    mode: "100644"
    sha256: 1dfaba2fd47a698a2dd4346511cfb9e5f182a3ae58914913379f2e3de343745d
  01-intro-to-ai-agents/code_samples/01-dotnet-agent-framework.cs:
    sourcePath: 01-intro-to-ai-agents/code_samples/01-dotnet-agent-framework.cs
    mode: "100644"
    sha256: 21e1dda2a9d8d502a1942f47d9d2cd88f38eb57aaa3a3b07fe3d2115f90ed122
  01-intro-to-ai-agents/code_samples/01-dotnet-agent-framework.md:
    sourcePath: 01-intro-to-ai-agents/code_samples/01-dotnet-agent-framework.md
    mode: "100644"
    sha256: aac38508fe0b9deae75c6c84372d15826db5a53fdead829e39b4b240c7977661
  01-intro-to-ai-agents/code_samples/01-python-agent-framework.ipynb:
    sourcePath: 01-intro-to-ai-agents/code_samples/01-python-agent-framework.ipynb
    mode: "100644"
    sha256: f7aec117adaeb227fb0f8c06fe2e09d51857c428cd578a20ceff3dd2e460ee31
  02-explore-agentic-frameworks/README.md:
    sourcePath: 02-explore-agentic-frameworks/README.md
    mode: "100644"
    sha256: 086a26ae6f11c5968f2a9ba838067f31bd5e2bfee1e1ac797b489f23478053f8
  02-explore-agentic-frameworks/code_samples/02-dotnet-agent-framework.cs:
    sourcePath: 02-explore-agentic-frameworks/code_samples/02-dotnet-agent-framework.cs
    mode: "100755"
    sha256: 02b75ab6e2e9cd69db5978051b8b806f313d6d82bb93270aff8be636b4bb9115
  02-explore-agentic-frameworks/code_samples/02-dotnet-agent-framework.md:
    sourcePath: 02-explore-agentic-frameworks/code_samples/02-dotnet-agent-framework.md
    mode: "100644"
    sha256: 352cba17e8322e255e180878b52806338ec8319a9b6cd236e729095262dc731c
  02-explore-agentic-frameworks/code_samples/02-python-agent-framework-azure-openai.ipynb:
    sourcePath: 02-explore-agentic-frameworks/code_samples/02-python-agent-framework-azure-openai.ipynb
    mode: "100644"
    sha256: 5acdeebf4b13fa3523bda196cf146d6e2edce64064e34e54f52331e0c5604788
  02-explore-agentic-frameworks/code_samples/02-python-agent-framework.ipynb:
    sourcePath: 02-explore-agentic-frameworks/code_samples/02-python-agent-framework.ipynb
    mode: "100644"
    sha256: 39822682d5f97476134a1d1e5375b7c933ae7e23c499c62ee24bc5bcd56c7902
  03-agentic-design-patterns/README.md:
    sourcePath: 03-agentic-design-patterns/README.md
    mode: "100644"
    sha256: 27fd1ac55c6282f0dd1cf8bc8e74b56484b8fced1c74bdb0159936077869bee5
  03-agentic-design-patterns/code_samples/03-dotnet-agent-framework.cs:
    sourcePath: 03-agentic-design-patterns/code_samples/03-dotnet-agent-framework.cs
    mode: "100755"
    sha256: 76594c5f8309049bf0c605d48631d6b647075f783a57ebfc7439f9c1c13ee6c7
  03-agentic-design-patterns/code_samples/03-dotnet-agent-framework.md:
    sourcePath: 03-agentic-design-patterns/code_samples/03-dotnet-agent-framework.md
    mode: "100644"
    sha256: 08dc8839e4065208142e5407aade00fa3786756262fdb9863225a2a445d9f9fb
  03-agentic-design-patterns/code_samples/03-python-agent-framework.ipynb:
    sourcePath: 03-agentic-design-patterns/code_samples/03-python-agent-framework.ipynb
    mode: "100644"
    sha256: 84a6fddf71db6c7768775cfba1b09bcd91e39f7438acc559422ec7fad5215d84
  04-tool-use/README.md:
    sourcePath: 04-tool-use/README.md
    mode: "100644"
    sha256: 82855de0e9a81e7d69b004db1fef7dccb629b63f04f6ab02b957ddfb0908aa3b
  04-tool-use/code_samples/04-dotnet-agent-framework.cs:
    sourcePath: 04-tool-use/code_samples/04-dotnet-agent-framework.cs
    mode: "100755"
    sha256: e89993e9bc7e2c8fe6ae7ef26536f3081547836265a049fa68c4b0259424edfa
  04-tool-use/code_samples/04-dotnet-agent-framework.md:
    sourcePath: 04-tool-use/code_samples/04-dotnet-agent-framework.md
    mode: "100644"
    sha256: 025dcb5eae31c4bdf631ce2f90d5f69fa16646471a7f554d8559ef2c882f5545
  04-tool-use/code_samples/04-python-agent-framework.ipynb:
    sourcePath: 04-tool-use/code_samples/04-python-agent-framework.ipynb
    mode: "100644"
    sha256: 932a592696ca7c4b84a2df64e89bf0293815acc6e970ec966803735cc8960a79
  05-agentic-rag/README.md:
    sourcePath: 05-agentic-rag/README.md
    mode: "100644"
    sha256: 42148446c9658b57cf9de140a28ac3e3d204eaf92c373281361019110052b292
  05-agentic-rag/code_samples/05-dotnet-agent-framework.cs:
    sourcePath: 05-agentic-rag/code_samples/05-dotnet-agent-framework.cs
    mode: "100755"
    sha256: 100c89ceca42d14ccc3f13af6ec40365a1d29af31f78d9819e0c85492659dc79
  05-agentic-rag/code_samples/05-dotnet-agent-framework.ipynb:
    sourcePath: 05-agentic-rag/code_samples/05-dotnet-agent-framework.ipynb
    mode: "100644"
    sha256: 7af5de8d9f1ad3948f192a0b08a8d7b6ba2f53467557fe3615aa4e60556a3a76
  05-agentic-rag/code_samples/05-dotnet-agent-framework.md:
    sourcePath: 05-agentic-rag/code_samples/05-dotnet-agent-framework.md
    mode: "100644"
    sha256: 3b052b3e4581fd73c2571854a839a6628b52b19b0ee5dc983c7c7394396e1fa0
  05-agentic-rag/code_samples/05-python-agent-framework.ipynb:
    sourcePath: 05-agentic-rag/code_samples/05-python-agent-framework.ipynb
    mode: "100644"
    sha256: de7b8291a599bd623b3838d7c34feaaead3f675196d28000ba856bce1db4855e
  05-agentic-rag/code_samples/document.md:
    sourcePath: 05-agentic-rag/code_samples/document.md
    mode: "100644"
    sha256: eeda052bfaab67d66bc5b34995461da9f6454cdea3e60f4fa15062db506d678d
  06-building-trustworthy-agents/README.md:
    sourcePath: 06-building-trustworthy-agents/README.md
    mode: "100644"
    sha256: d6a9fb9788cd39942108bb5b8b09598661c3a03524728f9a93cf7824b84fbdd6
  06-building-trustworthy-agents/code_samples/06-human-in-the-loop.ipynb:
    sourcePath: 06-building-trustworthy-agents/code_samples/06-human-in-the-loop.ipynb
    mode: "100644"
    sha256: d791e9a636076b4c092f6735a09ca3c648ad30f1124d697db0062df1b4341a8c
  06-building-trustworthy-agents/code_samples/06-system-message-framework.ipynb:
    sourcePath: 06-building-trustworthy-agents/code_samples/06-system-message-framework.ipynb
    mode: "100644"
    sha256: 034e54d400b8f9963c4a1cb5e3dd5625530759b19f21ab900b0be4f869cbc4a4
  07-planning-design/README.md:
    sourcePath: 07-planning-design/README.md
    mode: "100644"
    sha256: 036b61834e299cc555f8f801b4a2155817ee2587d23196836dce30c1d749d84f
  07-planning-design/code_samples/07-dotnet-agent-framework.cs:
    sourcePath: 07-planning-design/code_samples/07-dotnet-agent-framework.cs
    mode: "100755"
    sha256: eff917e0c1d61ba0c484607633ffc801d55600fbc91ae590aa9c1933a52dd00f
  07-planning-design/code_samples/07-dotnet-agent-framework.md:
    sourcePath: 07-planning-design/code_samples/07-dotnet-agent-framework.md
    mode: "100644"
    sha256: cd72e12e21cf397ed975194cb19001e0dc0a12c464bdd3ed4fe7bcfa05e94863
  07-planning-design/code_samples/07-python-agent-framework.ipynb:
    sourcePath: 07-planning-design/code_samples/07-python-agent-framework.ipynb
    mode: "100644"
    sha256: a72ceef4f87b78e94608f2091fc7445985eac8bd00134eb7e135f48e1e88d8e0
  08-multi-agent/README.md:
    sourcePath: 08-multi-agent/README.md
    mode: "100644"
    sha256: 6c7d890bfec47b7b982e7f1d8dac21d1864540c4d8e62685ee12fd71bb95a0da
  08-multi-agent/code_samples/08-dotnet-agent-framework.cs:
    sourcePath: 08-multi-agent/code_samples/08-dotnet-agent-framework.cs
    mode: "100755"
    sha256: 2cd1a42e7da306a5bca2b6f881bfd669a974dfc0b0acb6b50386e9f9326f8ac9
  08-multi-agent/code_samples/08-dotnet-agent-framework.md:
    sourcePath: 08-multi-agent/code_samples/08-dotnet-agent-framework.md
    mode: "100644"
    sha256: 99c292723aeb6e3c0157fecbec168d4f09808295d092b19067b357c0e589aadc
  08-multi-agent/code_samples/08-python-agent-framework.ipynb:
    sourcePath: 08-multi-agent/code_samples/08-python-agent-framework.ipynb
    mode: "100644"
    sha256: 5eac21f2b8fa0cb42182c69e7db279c6e026b2de4499242a0db7cdb36825300e
  08-multi-agent/code_samples/workflows-agent-framework/README.md:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/README.md
    mode: "100644"
    sha256: 291a2df927c5dfee0ac27951de9ec8349be7c1f48c3329c39d2a1c65a606fd6a
  08-multi-agent/code_samples/workflows-agent-framework/dotNET/01.dotnet-agent-framework-workflow-ghmodel-basic.cs:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/dotNET/01.dotnet-agent-framework-workflow-ghmodel-basic.cs
    mode: "100644"
    sha256: 2912bb6e28692afddcf27eb2e9524e67240cac9e97a10f9f2eb483ed9e83dd59
  08-multi-agent/code_samples/workflows-agent-framework/dotNET/01.dotnet-agent-framework-workflow-ghmodel-basic.ipynb:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/dotNET/01.dotnet-agent-framework-workflow-ghmodel-basic.ipynb
    mode: "100644"
    sha256: 4ae2e94be7980d143636efd62b4b28c0d31374683560200f87de4b2bfcd0ed68
  08-multi-agent/code_samples/workflows-agent-framework/dotNET/01.dotnet-agent-framework-workflow-ghmodel-basic.md:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/dotNET/01.dotnet-agent-framework-workflow-ghmodel-basic.md
    mode: "100644"
    sha256: bb3e811df172b01b080da7c476fa8aa8a0c0585e333438631331d4b8d985576b
  08-multi-agent/code_samples/workflows-agent-framework/dotNET/02.dotnet-agent-framework-workflow-ghmodel-sequential.cs:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/dotNET/02.dotnet-agent-framework-workflow-ghmodel-sequential.cs
    mode: "100644"
    sha256: 0e9b6589ebea669274a56a4676405204023dfd92e6558166d11c952ba8629538
  08-multi-agent/code_samples/workflows-agent-framework/dotNET/02.dotnet-agent-framework-workflow-ghmodel-sequential.ipynb:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/dotNET/02.dotnet-agent-framework-workflow-ghmodel-sequential.ipynb
    mode: "100644"
    sha256: 1c90a96db91ac15d0182c3bf034db49ee4770e4f17bf9dc1446bf7db07c71701
  08-multi-agent/code_samples/workflows-agent-framework/dotNET/02.dotnet-agent-framework-workflow-ghmodel-sequential.md:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/dotNET/02.dotnet-agent-framework-workflow-ghmodel-sequential.md
    mode: "100644"
    sha256: 6954d62d42f26b0a74b52ed45329d45d7adf2bf19e8e8f3bc015cad4fbcd515f
  08-multi-agent/code_samples/workflows-agent-framework/dotNET/03.dotnet-agent-framework-workflow-ghmodel-concurrent.cs:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/dotNET/03.dotnet-agent-framework-workflow-ghmodel-concurrent.cs
    mode: "100644"
    sha256: f3858c847e339feffe4345ac2c0af0eadd8b2e777eca8f0940a266dd797f3a0d
  08-multi-agent/code_samples/workflows-agent-framework/dotNET/03.dotnet-agent-framework-workflow-ghmodel-concurrent.ipynb:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/dotNET/03.dotnet-agent-framework-workflow-ghmodel-concurrent.ipynb
    mode: "100644"
    sha256: 49e5e3030abe64d2bee4327b34e80fe2107035db3a1f60bef9c74aab5d508624
  08-multi-agent/code_samples/workflows-agent-framework/dotNET/03.dotnet-agent-framework-workflow-ghmodel-concurrent.md:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/dotNET/03.dotnet-agent-framework-workflow-ghmodel-concurrent.md
    mode: "100644"
    sha256: fc3da78a831e748d0e6db478bb6462603b843aa263e5841de6245a29a4aaf9e1
  08-multi-agent/code_samples/workflows-agent-framework/dotNET/04.dotnet-agent-framework-workflow-aifoundry-condition.cs:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/dotNET/04.dotnet-agent-framework-workflow-aifoundry-condition.cs
    mode: "100644"
    sha256: 33b1a916dcd8fe2a41858884edffd228ac2c873962a41806dcb62f878c23662d
  08-multi-agent/code_samples/workflows-agent-framework/dotNET/04.dotnet-agent-framework-workflow-aifoundry-condition.ipynb:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/dotNET/04.dotnet-agent-framework-workflow-aifoundry-condition.ipynb
    mode: "100644"
    sha256: 53d4c0043c32baf75d9be9a1c66e02da8d4ce3af5e5b245f9db1f9e477cb28c8
  08-multi-agent/code_samples/workflows-agent-framework/dotNET/04.dotnet-agent-framework-workflow-aifoundry-condition.md:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/dotNET/04.dotnet-agent-framework-workflow-aifoundry-condition.md
    mode: "100644"
    sha256: 519d164032691dc879af5e92aab5ed470d15673e51ea80c315c2b4e1a39e13f4
  08-multi-agent/code_samples/workflows-agent-framework/python/01.python-agent-framework-workflow-ghmodel-basic.ipynb:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/python/01.python-agent-framework-workflow-ghmodel-basic.ipynb
    mode: "100644"
    sha256: ed89a7f44bc588a74d76d50aebb14aa401e644bf385d22fc3e9b49b5367583fe
  08-multi-agent/code_samples/workflows-agent-framework/python/02.python-agent-framework-workflow-ghmodel-sequential.ipynb:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/python/02.python-agent-framework-workflow-ghmodel-sequential.ipynb
    mode: "100644"
    sha256: 3a8a03627b947d17104ddc4a3a41e00d9b387db8986f3588eb8430b6fb4f7d48
  08-multi-agent/code_samples/workflows-agent-framework/python/03.python-agent-framework-workflow-ghmodel-concurrent.ipynb:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/python/03.python-agent-framework-workflow-ghmodel-concurrent.ipynb
    mode: "100644"
    sha256: 1ec438056a6d15d4b0fab4333c379c5279418c2659ec12128d940015728ce52a
  08-multi-agent/code_samples/workflows-agent-framework/python/04.python-agent-framework-workflow-aifoundry-condition.ipynb:
    sourcePath: 08-multi-agent/code_samples/workflows-agent-framework/python/04.python-agent-framework-workflow-aifoundry-condition.ipynb
    mode: "100644"
    sha256: 62c6ccedfbc99cb8fa59e63f0a354debe232e0169f936d71a32dbebbcc20f5a2
  09-metacognition/README.md:
    sourcePath: 09-metacognition/README.md
    mode: "100644"
    sha256: d7e98597881e26052c8694c111bd8d03d41c8f982c039a501a9dd5f05a1f8e18
  09-metacognition/code_samples/09-python-agent-framework.ipynb:
    sourcePath: 09-metacognition/code_samples/09-python-agent-framework.ipynb
    mode: "100644"
    sha256: 3c125088f9c9ab985b3035a0e5613d46df3182af6c9b40d9177918571207c512
  10-ai-agents-production/README.md:
    sourcePath: 10-ai-agents-production/README.md
    mode: "100644"
    sha256: 2a356cb5d5eab8163ec307a03a43de0401ad91cadf63f311334096018cf8f468
  10-ai-agents-production/code_samples/10-expense_claim-demo.ipynb:
    sourcePath: 10-ai-agents-production/code_samples/10-expense_claim-demo.ipynb
    mode: "100644"
    sha256: c802bbf9061b396e48d7012a983ddb9dea19c749bb8cc613772bfd9b52a627f7
  10-ai-agents-production/code_samples/10-python-agent-framework.ipynb:
    sourcePath: 10-ai-agents-production/code_samples/10-python-agent-framework.ipynb
    mode: "100644"
    sha256: cc6fa6b4cb65c7add552956c289a5ed4f635a61727fc54d48b3960560b0a7d4c
  11-agentic-protocols/README.md:
    sourcePath: 11-agentic-protocols/README.md
    mode: "100644"
    sha256: 020ead65fab3ae70c257b6030bef9d1603f5c03695401805b7475f7bb206e767
  11-agentic-protocols/code_samples/11-a2a-agent-framework.ipynb:
    sourcePath: 11-agentic-protocols/code_samples/11-a2a-agent-framework.ipynb
    mode: "100644"
    sha256: 739099d16e76c639dd609f5d3077ba5168dcaf7b3cfad5b527522054661f0925
  11-agentic-protocols/code_samples/11-mcp-agent-framework.ipynb:
    sourcePath: 11-agentic-protocols/code_samples/11-mcp-agent-framework.ipynb
    mode: "100644"
    sha256: 418b24c5b1c814e51a163201e2f63993182f029b6d6e026201818d953221fab5
  11-agentic-protocols/code_samples/github-mcp/MCP_SETUP.md:
    sourcePath: 11-agentic-protocols/code_samples/github-mcp/MCP_SETUP.md
    mode: "100644"
    sha256: a0586e5a33ff378ebc972217296ef5912d114d4ac2d520e67299323a23ef4a89
  11-agentic-protocols/code_samples/github-mcp/README.md:
    sourcePath: 11-agentic-protocols/code_samples/github-mcp/README.md
    mode: "100644"
    sha256: ebb3dc244dcd1042bc945c98de370d4491ad544cd7042fc52807a18a6146c264
  11-agentic-protocols/code_samples/github-mcp/app.py:
    sourcePath: 11-agentic-protocols/code_samples/github-mcp/app.py
    mode: "100644"
    sha256: e92f4114b8fcd69ded80390b1e160b46091aef800162ee7d0a2f17307a86ba28
  11-agentic-protocols/code_samples/github-mcp/chainlit.md:
    sourcePath: 11-agentic-protocols/code_samples/github-mcp/chainlit.md
    mode: "100644"
    sha256: c82dfb2f2e7bbe32b2888bcae2852f7f80d8c590b01fb8a8713971edb2de18b5
  11-agentic-protocols/code_samples/github-mcp/event-descriptions.md:
    sourcePath: 11-agentic-protocols/code_samples/github-mcp/event-descriptions.md
    mode: "100644"
    sha256: 7645c12d49e50846d2a4c2cf7b88a7d76083891697c97f8a39e6c1e6a7dc1a9e
  11-agentic-protocols/code_samples/mcp-agents/README.md:
    sourcePath: 11-agentic-protocols/code_samples/mcp-agents/README.md
    mode: "100644"
    sha256: f976ab2ecaec9ac5d3d96b077b02573eff2bad2035854937eef06fcc87af6de6
  11-agentic-protocols/code_samples/mcp-agents/client/__init__.py:
    sourcePath: 11-agentic-protocols/code_samples/mcp-agents/client/__init__.py
    mode: "100644"
    sha256: 541cce557552cc686c8bb77b606698da85ffd00079b4b0b3621d9d271fcefd49
  11-agentic-protocols/code_samples/mcp-agents/client/client.py:
    sourcePath: 11-agentic-protocols/code_samples/mcp-agents/client/client.py
    mode: "100644"
    sha256: a8d0452cfbde9e7cd4f1e3f5c1d2334dd6adf10e4fa417f80b27ec2fa976c3cd
  11-agentic-protocols/code_samples/mcp-agents/client/resumable_client.py:
    sourcePath: 11-agentic-protocols/code_samples/mcp-agents/client/resumable_client.py
    mode: "100644"
    sha256: 668bc312c49b4babd3632672073f8489dc055a3dff6ac08c02e9e5d295ce77bb
  11-agentic-protocols/code_samples/mcp-agents/client/test_client_resumption.py:
    sourcePath: 11-agentic-protocols/code_samples/mcp-agents/client/test_client_resumption.py
    mode: "100644"
    sha256: 5a30a01ce7c83ceb0bbb84d984a6fe7994939af455c7fa25a13629ceab0ff97b
  11-agentic-protocols/code_samples/mcp-agents/client/utils.py:
    sourcePath: 11-agentic-protocols/code_samples/mcp-agents/client/utils.py
    mode: "100644"
    sha256: 2288c7637fdca187346e89b83fc39cf8a7fcffbd34b573f35c1df10e609bf3e7
  11-agentic-protocols/code_samples/mcp-agents/server/__init__.py:
    sourcePath: 11-agentic-protocols/code_samples/mcp-agents/server/__init__.py
    mode: "100644"
    sha256: 236c53b4ff6ca464bb7ed4c35b0f0801d318dd3d539cc2c5dddb1b5448a4ff65
  11-agentic-protocols/code_samples/mcp-agents/server/event_store.py:
    sourcePath: 11-agentic-protocols/code_samples/mcp-agents/server/event_store.py
    mode: "100644"
    sha256: 9b3b6c4042a4bdfdd71dcd3726d5c4eedbdd0b2dea048273a60bf19fa2bc59a1
  11-agentic-protocols/code_samples/mcp-agents/server/server.py:
    sourcePath: 11-agentic-protocols/code_samples/mcp-agents/server/server.py
    mode: "100644"
    sha256: 6a9e2ee8fcd6f33eb72b15a4a6f0ff47b91578f3f5b7db7aaca1b2faecd1436f
  11-agentic-protocols/code_samples/mcp-agents/server/test_event_store.py:
    sourcePath: 11-agentic-protocols/code_samples/mcp-agents/server/test_event_store.py
    mode: "100644"
    sha256: 083bd24fc026f33f3834b584748c0785abb3b26e4edc54530ae9ddf3cd2f2dd1
  12-context-engineering/README.md:
    sourcePath: 12-context-engineering/README.md
    mode: "100644"
    sha256: 521f1c5da7a3fef8d9f0f40c5c12a2026600234b37561b1366644a0cbcc69247
  12-context-engineering/code_samples/12-chat_summarization.ipynb:
    sourcePath: 12-context-engineering/code_samples/12-chat_summarization.ipynb
    mode: "100644"
    sha256: 4ce59750575f6422503755e713e3ab82b2dc1ce532ca16e9e7a8407811a9b978
  12-context-engineering/code_samples/vacation_agent_scratchpad.md:
    sourcePath: 12-context-engineering/code_samples/vacation_agent_scratchpad.md
    mode: "100644"
    sha256: 2727cc41ef890491504f911ca7e98def248194fca10c23f4ea0f2348ae3d9e7d
  13-agent-memory/README.md:
    sourcePath: 13-agent-memory/README.md
    mode: "100644"
    sha256: 0739bc6f70ce82f2d74effb0a455f0d5fb3aeba3132186c9219a5d489aaf2b9f
  14-microsoft-agent-framework/README.md:
    sourcePath: 14-microsoft-agent-framework/README.md
    mode: "100644"
    sha256: aee0819691111814f65957aa28c1924f0f27555279246774f4574c1e715bea2d
  15-browser-use/README.md:
    sourcePath: 15-browser-use/README.md
    mode: "100644"
    sha256: da1ac97ce4983c34c535d65e7ac0e9206523f6f84edb94ea9c25369e30a1a2c5
  16-deploying-scalable-agents/README.md:
    sourcePath: 16-deploying-scalable-agents/README.md
    mode: "100644"
    sha256: 8c5eb9183d39cec503d0871c5092fe894993d6e7e9dc5428d892f39e9e931cc7
  16-deploying-scalable-agents/code_samples/16-python-agent-framework.ipynb:
    sourcePath: 16-deploying-scalable-agents/code_samples/16-python-agent-framework.ipynb
    mode: "100644"
    sha256: 9196cc2e6909e0283eb5d4e1abbed6f5f2fcd8b9e9c64ddcd13d6c0aa8c1e868
  17-creating-local-ai-agents/README.md:
    sourcePath: 17-creating-local-ai-agents/README.md
    mode: "100644"
    sha256: d726f879286d28a80a2352adaa7a761a7d62085cec96648fcc72abb2fdd3a425
  17-creating-local-ai-agents/code_samples/17-local-agent-foundry-local.ipynb:
    sourcePath: 17-creating-local-ai-agents/code_samples/17-local-agent-foundry-local.ipynb
    mode: "100644"
    sha256: 8524f4a0cea762f55a1b2cf677cbe097b23c96cbcf8b37130c3319e624856e2b
  18-securing-ai-agents/README.md:
    sourcePath: 18-securing-ai-agents/README.md
    mode: "100644"
    sha256: aa6de34868efe70da93fe83adc9e1a334feb7f983a1314f27f17571673ecda26
  18-securing-ai-agents/code_samples/18-signed-receipts.execution-receipt.json:
    sourcePath: 18-securing-ai-agents/code_samples/18-signed-receipts.execution-receipt.json
    mode: "100644"
    sha256: 1909ca45dfd251fabd379c709487ecc21332f9ee042269c746abcf6a3c4cb97b
  18-securing-ai-agents/code_samples/18-signed-receipts.ipynb:
    sourcePath: 18-securing-ai-agents/code_samples/18-signed-receipts.ipynb
    mode: "100644"
    sha256: 79c6b97cefd28955dbaf15a8af199c44b4d1941d7ba0e977d380cb8debe4c306
  18-securing-ai-agents/code_samples/human-authorization-receipts.ipynb:
    sourcePath: 18-securing-ai-agents/code_samples/human-authorization-receipts.ipynb
    mode: "100644"
    sha256: cdb58b3dff0c6ed123205800d160cfba874dac1c1e3e64727f02a2fcdbe008be
  18-securing-ai-agents/code_samples/requirements.txt:
    sourcePath: 18-securing-ai-agents/code_samples/requirements.txt
    mode: "100644"
    sha256: 47873af54264b9b463c14397348259b2797993c39601542bbb152b168cbd7807
  18-securing-ai-agents/code_samples/sample_receipts/01_valid_receipt.json:
    sourcePath: 18-securing-ai-agents/code_samples/sample_receipts/01_valid_receipt.json
    mode: "100644"
    sha256: 4cfda83f309da0a2280e7cd0a736beab7052ea7ed2e1d5af379b8fb7c01417df
  18-securing-ai-agents/code_samples/sample_receipts/02_tampered_receipt.json:
    sourcePath: 18-securing-ai-agents/code_samples/sample_receipts/02_tampered_receipt.json
    mode: "100644"
    sha256: 192f8655d300fee55e6adc981ee2092b42638f2af65ed28fcc69409b48601fd8
  18-securing-ai-agents/code_samples/sample_receipts/03_chain_three_receipts.json:
    sourcePath: 18-securing-ai-agents/code_samples/sample_receipts/03_chain_three_receipts.json
    mode: "100644"
    sha256: 128e7dec669d1539bb6894a7bb019c393da6f29622276e00df88bbc0ee61dcfb
  18-securing-ai-agents/code_samples/sample_receipts/04_resigned_receipt.json:
    sourcePath: 18-securing-ai-agents/code_samples/sample_receipts/04_resigned_receipt.json
    mode: "100644"
    sha256: 0a77ae421bea0bf1c236cc928164d97fbcece13b270e721e35a1b00450c3a0d0
  18-securing-ai-agents/code_samples/sample_receipts/README.md:
    sourcePath: 18-securing-ai-agents/code_samples/sample_receipts/README.md
    mode: "100644"
    sha256: aea4693395c201df4cf34b419f8c36fb54e54576f91b92645df1b7f8f957a224
  18-securing-ai-agents/code_samples/sample_receipts/generate_fixtures.py:
    sourcePath: 18-securing-ai-agents/code_samples/sample_receipts/generate_fixtures.py
    mode: "100644"
    sha256: 98849f11cd1995c3e9ec5aca54c809c06d8af01bfdaa7ac38f2e818e70dec034
  18-securing-ai-agents/code_samples/test_signed_receipts.py:
    sourcePath: 18-securing-ai-agents/code_samples/test_signed_receipts.py
    mode: "100644"
    sha256: c2857a11e5f322ec95eebc4ca43c968fd9ab155f225b753b44eea9de1621e3ac
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: c2cfccb812fe482101a8f04597dfc5a9991a6b2748266c47ac91b6a5aae15383
  upstream/README.md:
    sourcePath: README.md
    mode: "100644"
    sha256: 566d58efed1cb9851ef5264d5230fbf4a70192771f0e66121344702720c39954
  requirements.txt:
    sourcePath: requirements.txt
    mode: "100644"
    sha256: 36a69f316ba9f97c27ceabffda201ccaaf3ca7e0b22582fd320e43b5746ff7cc
  scripts/validate-notebooks.ps1:
    sourcePath: scripts/validate-notebooks.ps1
    mode: "100644"
    sha256: 05f7f24aa4935c6d976dca8ec4820436f5ea94ed9cdf3b95455d97c8543e13b6
  tests/README.md:
    sourcePath: tests/README.md
    mode: "100644"
    sha256: 480fbf1d02ff0210b88aa03c90a532171aac3b37d35c20d22282afa810b5ca7f
  tests/lesson-01-smoke-tests.json:
    sourcePath: tests/lesson-01-smoke-tests.json
    mode: "100644"
    sha256: 216818bd10f3cc6890e923718bf9eb7a4059feae3a64b4d128bb13d4baa483b2
  tests/lesson-04-smoke-tests.json:
    sourcePath: tests/lesson-04-smoke-tests.json
    mode: "100644"
    sha256: 3e51ba711449b2bc61a7d811326ce47a1435d3e5b1e51a5e7ed036260b364a1b
  tests/lesson-05-smoke-tests.json:
    sourcePath: tests/lesson-05-smoke-tests.json
    mode: "100644"
    sha256: 3dd7ba46214c06e62f764dcdf5ad1fa072a1e42feb90fdc981ac8b34ac87237c
  tests/lesson-16-smoke-tests.json:
    sourcePath: tests/lesson-16-smoke-tests.json
    mode: "100644"
    sha256: 866cee4abe887467e97e0de6aa552a8c7593c4d6c64079a6c803b9fb7dfc86f2
---

# Upstream
