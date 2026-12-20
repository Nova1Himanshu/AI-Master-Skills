---
kind: vendored
repository: https://github.com/ollama/ollama
commit: 07798c63ed74a0ec8bfec0d825b01df8350f9bdc
sourcePath: .
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Ollama v0.40.19 Windows release for the original smoke workflow
  - Caller-selected local model; source build dependencies are recorded in
    go.mod.reference.txt and go.sum.reference.txt
changes: Preserved the existing local guide and added pinned technical resources.
validation: Reviewed Git modes and exact bytes, Windows-portable paths, license
  texts, links, and notebook JSON as applicable. Hosted services, full runtimes,
  and browser integrations were not exercised. Earlier Windows version and model
  endpoints passed, mocked chat passed, and live chat timed out.
review: Archived workflows are stored outside control directories. Source was
  screened for common secret signatures. Read usage and network boundaries
  before running any retained example.
catalog:
  kind: skill
  capabilities:
    - Local Ollama operation, API, platform setup, model configuration and
      integrations
  compatibility:
    - Codex
  verification: static
  resources:
    version/version.go.reference.txt:
      type: asset
    go.sum.reference.txt:
      type: dependency
    go.mod.reference.txt:
      type: dependency
    docs/api/anthropic-compatibility.mdx:
      type: documentation
      description: anthropic compatibility
    docs/api/authentication.mdx:
      type: documentation
      description: authentication
    docs/api/balance.mdx:
      type: documentation
      description: balance
    docs/api/cloud-usage.mdx:
      type: documentation
      description: cloud usage
    docs/api/errors.mdx:
      type: documentation
      description: errors
    docs/api/introduction.mdx:
      type: documentation
      description: introduction
    docs/api/openai-compatibility.mdx:
      type: documentation
      description: openai compatibility
    docs/api/streaming.mdx:
      type: documentation
      description: streaming
    docs/api/usage.mdx:
      type: documentation
      description: usage
    docs/capabilities/decision.mdx:
      type: documentation
      description: decision
    docs/capabilities/embeddings.mdx:
      type: documentation
      description: embeddings
    docs/capabilities/speech.mdx:
      type: documentation
      description: speech
    docs/capabilities/streaming.mdx:
      type: documentation
      description: streaming
    docs/capabilities/structured-outputs.mdx:
      type: documentation
      description: structured outputs
    docs/capabilities/thinking.mdx:
      type: documentation
      description: thinking
    docs/capabilities/tool-calling.mdx:
      type: documentation
      description: tool calling
    docs/capabilities/vision.mdx:
      type: documentation
      description: vision
    docs/capabilities/web-search.mdx:
      type: documentation
      description: web search
    docs/cli.mdx:
      type: documentation
      description: cli
    docs/context-length.mdx:
      type: documentation
      description: context length
    docs/faq.mdx:
      type: documentation
      description: faq
    docs/gpu.mdx:
      type: documentation
      description: gpu
    docs/integrations/chatgpt.mdx:
      type: documentation
      description: chatgpt
    docs/integrations/claude-code.mdx:
      type: documentation
      description: claude code
    docs/integrations/claude-desktop.mdx:
      type: documentation
      description: claude desktop
    docs/integrations/cline-cli.mdx:
      type: documentation
      description: cline cli
    docs/integrations/cline.mdx:
      type: documentation
      description: cline
    docs/integrations/codex.mdx:
      type: documentation
      description: codex
    docs/integrations/copilot-cli.mdx:
      type: documentation
      description: copilot cli
    docs/integrations/deepseek-harness.mdx:
      type: documentation
      description: deepseek harness
    docs/integrations/droid.mdx:
      type: documentation
      description: droid
    docs/integrations/goose.mdx:
      type: documentation
      description: goose
    docs/integrations/hermes-desktop.mdx:
      type: documentation
      description: hermes desktop
    docs/integrations/hermes.mdx:
      type: documentation
      description: hermes
    docs/integrations/index.mdx:
      type: documentation
      description: index
    docs/integrations/jetbrains.mdx:
      type: documentation
      description: jetbrains
    docs/integrations/marimo.mdx:
      type: documentation
      description: marimo
    docs/integrations/n8n.mdx:
      type: documentation
      description: n8n
    docs/integrations/nemoclaw.mdx:
      type: documentation
      description: nemoclaw
    docs/integrations/oh-my-pi.mdx:
      type: documentation
      description: oh my pi
    docs/integrations/onyx.mdx:
      type: documentation
      description: onyx
    docs/integrations/openclaw.mdx:
      type: documentation
      description: openclaw
    docs/integrations/opencode.mdx:
      type: documentation
      description: opencode
    docs/integrations/pi.mdx:
      type: documentation
      description: pi
    docs/integrations/pool.mdx:
      type: documentation
      description: pool
    docs/integrations/roo-code.mdx:
      type: documentation
      description: roo code
    docs/integrations/vscode.mdx:
      type: documentation
      description: vscode
    docs/integrations/xcode.mdx:
      type: documentation
      description: xcode
    docs/integrations/zed.mdx:
      type: documentation
      description: zed
    docs/linux.mdx:
      type: documentation
      description: linux
    docs/macos.mdx:
      type: documentation
      description: macos
    docs/modelfile.mdx:
      type: documentation
      description: modelfile
    docs/quickstart.mdx:
      type: documentation
      description: quickstart
    docs/troubleshooting.mdx:
      type: documentation
      description: troubleshooting
    docs/windows.mdx:
      type: documentation
      description: windows
  omittedResources:
    - sourcePath: app
      reason: Use the pinned upstream desktop application and official release instead
        of copying binaries.
    - sourcePath: llama
      reason: Inference source and third-party artifacts are available at the upstream
        pin.
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 5934ed2ce0d15154bcdb9c85203210abac0da4314af34081e36df4599f90b226
  upstream/README.md:
    sourcePath: README.md
    mode: "100644"
    sha256: 02904cdfc8865b25f7f9946af07e45acb3d257a11ec2730d75c3e4f3b5c793f5
  docs/api.md:
    sourcePath: docs/api.md
    mode: "100644"
    sha256: 96db03080e385dbabf5d70e75f298d41b75983bc30975cae56f7119f848dd0f5
  docs/api/anthropic-compatibility.mdx:
    sourcePath: docs/api/anthropic-compatibility.mdx
    mode: "100644"
    sha256: ba13d95132e722e026ae75da70f67385e052b3756480971156e3825b20c0670e
  docs/api/authentication.mdx:
    sourcePath: docs/api/authentication.mdx
    mode: "100644"
    sha256: 1bec3a23393e0638865d8c6fcd3d076a2ffe44d23f721e61f49afb6194eb3586
  docs/api/balance.mdx:
    sourcePath: docs/api/balance.mdx
    mode: "100644"
    sha256: d9f65643343d1f155afaa5da37013b5aa3c2ca6c5793375c6afc41c6305b0eef
  docs/api/cloud-usage.mdx:
    sourcePath: docs/api/cloud-usage.mdx
    mode: "100644"
    sha256: 536c5ee5f1d3c0d3b9aedf193cbb952d0f78623211024ff3fa71ef14b98bf038
  docs/api/errors.mdx:
    sourcePath: docs/api/errors.mdx
    mode: "100644"
    sha256: 908e7544cbbb33a98321cae6ce33f439bd1b8ddd3c08faed5c64cb8be2b5c49a
  docs/api/introduction.mdx:
    sourcePath: docs/api/introduction.mdx
    mode: "100644"
    sha256: cae89b488d5457367ae2c51fb43615aad0d6b7e213bf8ed87978e9c9cbeca72c
  docs/api/openai-compatibility.mdx:
    sourcePath: docs/api/openai-compatibility.mdx
    mode: "100644"
    sha256: 7e9d5e76f44ece4fb03972e185d6ef11b494cc65e51f01c8c854df0eda249cc5
  docs/api/streaming.mdx:
    sourcePath: docs/api/streaming.mdx
    mode: "100644"
    sha256: c4546a4ca125c5c3b847d1ea0511a0849af706a03208bb303d01165e7e94d4fa
  docs/api/usage.mdx:
    sourcePath: docs/api/usage.mdx
    mode: "100644"
    sha256: 7b2d2d080638c6c06233bb6854cb4e505f44d01b5196c7832f22482183039cb2
  docs/capabilities/decision.mdx:
    sourcePath: docs/capabilities/decision.mdx
    mode: "100644"
    sha256: 853c2b824c067644d81fe2dbd7eee912c02e5767e90b15d6e3df7bf5a53bad8e
  docs/capabilities/embeddings.mdx:
    sourcePath: docs/capabilities/embeddings.mdx
    mode: "100644"
    sha256: 3b10ccca6020c00261e29ade92f5de684c47e1e01146ba4eb8f5be4fbed6da26
  docs/capabilities/speech.mdx:
    sourcePath: docs/capabilities/speech.mdx
    mode: "100644"
    sha256: f1ace9f4033b04509039e23329930a5147b7979e73c51d13dbec7e97ff567f51
  docs/capabilities/streaming.mdx:
    sourcePath: docs/capabilities/streaming.mdx
    mode: "100644"
    sha256: e04f0587a92fbd931dc61bdf9bb587ec36faee43725d552561790cc4dda48d48
  docs/capabilities/structured-outputs.mdx:
    sourcePath: docs/capabilities/structured-outputs.mdx
    mode: "100644"
    sha256: 9b45a4c79461991e6e98e77669cbaf14e99c4e8ca5386e23d07ebcb956eba650
  docs/capabilities/thinking.mdx:
    sourcePath: docs/capabilities/thinking.mdx
    mode: "100644"
    sha256: 427ee1a7f4c79d7bcec8ed95eb0294978711f8fec35714042e17a8fd511e2ee7
  docs/capabilities/tool-calling.mdx:
    sourcePath: docs/capabilities/tool-calling.mdx
    mode: "100644"
    sha256: 2ff05e726c310ac53f324aa544fb0861d5cca236405d6d04d7929c6b4ee96e9e
  docs/capabilities/vision.mdx:
    sourcePath: docs/capabilities/vision.mdx
    mode: "100644"
    sha256: 218fa7055c14d9e79e37ebfd2600bcbb413a6127b1fa4e89020047bc698a3f7f
  docs/capabilities/web-search.mdx:
    sourcePath: docs/capabilities/web-search.mdx
    mode: "100644"
    sha256: a8c10e65045a587f537e3ecea9588538e8baff33036a01c858805daa5eb5a08f
  docs/cli.mdx:
    sourcePath: docs/cli.mdx
    mode: "100644"
    sha256: 4bd7273668451c1ff1806620cb583dbf252b5ffc263b54454d4f5026148044f9
  docs/context-length.mdx:
    sourcePath: docs/context-length.mdx
    mode: "100644"
    sha256: 8414ca2ad9c67fbd9bd1497bf352fb60993b2b5b69531118f456f9b31af87aa7
  docs/faq.mdx:
    sourcePath: docs/faq.mdx
    mode: "100644"
    sha256: 943b2b378b7bb593cf784fe3534ccbfc6cb6eae2de75ce83119f0f98c0c4b1a4
  docs/gpu.mdx:
    sourcePath: docs/gpu.mdx
    mode: "100644"
    sha256: c0e73ade4fa90a5b1e04d6025fc84d51f962157577604972870a31eaa3718a6c
  docs/integrations/chatgpt.mdx:
    sourcePath: docs/integrations/chatgpt.mdx
    mode: "100644"
    sha256: fc09c04c839eda7cc02fa2e6e3d70d51d15ab0b1f2c8ace7dafb83a37cf609e3
  docs/integrations/claude-code.mdx:
    sourcePath: docs/integrations/claude-code.mdx
    mode: "100644"
    sha256: 51085102c9775ffb8be49e330aa8de41b2ee5b3992f1184d4da00f46305a2aa0
  docs/integrations/claude-desktop.mdx:
    sourcePath: docs/integrations/claude-desktop.mdx
    mode: "100644"
    sha256: 5dab812e871bceb840238ed4ee2f986c3c4e6f6c6733a0c86c553d6f33eb255d
  docs/integrations/cline-cli.mdx:
    sourcePath: docs/integrations/cline-cli.mdx
    mode: "100644"
    sha256: 420dd2179e3d3d487b1cb6698fb27f9112422d56520648255c5dc2518a7da1e8
  docs/integrations/cline.mdx:
    sourcePath: docs/integrations/cline.mdx
    mode: "100644"
    sha256: 16d4aa77aed76b34ac74011c4f2f2e81c6ee1e860cfc9d7f365169b6f6ea5419
  docs/integrations/codex.mdx:
    sourcePath: docs/integrations/codex.mdx
    mode: "100644"
    sha256: 28440fce8e79c3075d9e2955a6b475d7ec02306fcbb412dbb6ed98327c979b42
  docs/integrations/copilot-cli.mdx:
    sourcePath: docs/integrations/copilot-cli.mdx
    mode: "100644"
    sha256: 73703f8ee222b33d15e3d6c1474dad56a7c6134b2cc94f3051a5e4bb302ddbf5
  docs/integrations/deepseek-harness.mdx:
    sourcePath: docs/integrations/deepseek-harness.mdx
    mode: "100644"
    sha256: 5cfddbb65fa1e2c9f3ccdba5596147e6196baad3745041301f05e0692f877a89
  docs/integrations/droid.mdx:
    sourcePath: docs/integrations/droid.mdx
    mode: "100644"
    sha256: b3c3975dc1c97722553f0ea90232667339f141e8af7f7ea713b5daea34056da5
  docs/integrations/goose.mdx:
    sourcePath: docs/integrations/goose.mdx
    mode: "100644"
    sha256: 99dc57a62e85abd94b1fcdb7b1128d8b70574d6d4d73a9279f2dd460e2211819
  docs/integrations/hermes-desktop.mdx:
    sourcePath: docs/integrations/hermes-desktop.mdx
    mode: "100644"
    sha256: 55e733dfcfbc9c2539a87b0fe2cadee6ba70a2125893be8360d617cd892cfd18
  docs/integrations/hermes.mdx:
    sourcePath: docs/integrations/hermes.mdx
    mode: "100644"
    sha256: d27436ea0d132832fcc3efbe780674cd081f1b504171a3ec6ec60c87bb4a416f
  docs/integrations/index.mdx:
    sourcePath: docs/integrations/index.mdx
    mode: "100644"
    sha256: ec2791c127e0bb89b388f0399e87dc146c9150f5734e0bde75eeab8aeada3f46
  docs/integrations/jetbrains.mdx:
    sourcePath: docs/integrations/jetbrains.mdx
    mode: "100644"
    sha256: 844be3045129893bf23a6b46d9234cc68c48f4c6304fbb458ee6c8da836b81ed
  docs/integrations/marimo.mdx:
    sourcePath: docs/integrations/marimo.mdx
    mode: "100644"
    sha256: 57c3a3fad7efe62ed826ae0e6a8f7f2d197b2cc49937d1dbb1e4d3a395998ab9
  docs/integrations/n8n.mdx:
    sourcePath: docs/integrations/n8n.mdx
    mode: "100644"
    sha256: 3e70eda0b20cfc2542c2dd46cdde9f9b3feaf4e357a5c6dcb2c08525d004bf97
  docs/integrations/nemoclaw.mdx:
    sourcePath: docs/integrations/nemoclaw.mdx
    mode: "100644"
    sha256: e19e00e07606bb7193a34b93b073381ddf6859072b7f5cd0ea40ba04bf72de7e
  docs/integrations/oh-my-pi.mdx:
    sourcePath: docs/integrations/oh-my-pi.mdx
    mode: "100644"
    sha256: dc92001dbd9b717f2af146dd4aee3d1f527bf5394943f58228adfa32cbd8a240
  docs/integrations/onyx.mdx:
    sourcePath: docs/integrations/onyx.mdx
    mode: "100644"
    sha256: 35e608f4730b9e6aa95f6228d2f30a7a7176a119fd8838e8c4362298769e1614
  docs/integrations/openclaw.mdx:
    sourcePath: docs/integrations/openclaw.mdx
    mode: "100644"
    sha256: 085d1422bed5c1563c5b7c53374cfb33435526a48048460912236f2760978643
  docs/integrations/opencode.mdx:
    sourcePath: docs/integrations/opencode.mdx
    mode: "100644"
    sha256: 33e18eee216f78f37a5ab8627d2b23e91e4c94f5b245a3f3517abc2660bf651d
  docs/integrations/pi.mdx:
    sourcePath: docs/integrations/pi.mdx
    mode: "100644"
    sha256: 7fe5df895d55c69d33478979e576b2a7608f206d8c19904e7598635ac00b586c
  docs/integrations/pool.mdx:
    sourcePath: docs/integrations/pool.mdx
    mode: "100644"
    sha256: 69d8419cf7bbd6d92684a03fc308a9f7337eea1f5eb113a918cc9557685541fb
  docs/integrations/roo-code.mdx:
    sourcePath: docs/integrations/roo-code.mdx
    mode: "100644"
    sha256: b8ec408ab80b3097c90edd4d64bc04ff4af610cf23f104028d5e1e55ca1882e4
  docs/integrations/vscode.mdx:
    sourcePath: docs/integrations/vscode.mdx
    mode: "100644"
    sha256: 0a89fdc1f9809b3fbff677b7f7b907f1dfa3e07302cdbc25bceb070790d7aef9
  docs/integrations/xcode.mdx:
    sourcePath: docs/integrations/xcode.mdx
    mode: "100644"
    sha256: f545e9c7f137ad6d1a297f35a1f7e4203907d960495f47b51c1a7719d5a2e866
  docs/integrations/zed.mdx:
    sourcePath: docs/integrations/zed.mdx
    mode: "100644"
    sha256: d1251b13760705654e10b1efd15ec9c26adcf9c144af19a0b84b8eac081e3c1c
  docs/linux.mdx:
    sourcePath: docs/linux.mdx
    mode: "100644"
    sha256: 3b46d2673d7682367bbe1c3941421d94cd80defe6a714f7bc16a254481db2690
  docs/macos.mdx:
    sourcePath: docs/macos.mdx
    mode: "100644"
    sha256: abcf6fdb4cdaab173af2e2c3d19b363a87d6b5dc64300c363e3f9bc7364b0d98
  docs/modelfile.mdx:
    sourcePath: docs/modelfile.mdx
    mode: "100644"
    sha256: ffc9a0e50ceb51054e721bdabba3fa063cd86f851060d5c5bcfb344911962128
  docs/quickstart.mdx:
    sourcePath: docs/quickstart.mdx
    mode: "100644"
    sha256: 120d8c980a1d989037d1dc552e93b6823ac21b038f60e0a137b45d0e80d51c16
  docs/troubleshooting.mdx:
    sourcePath: docs/troubleshooting.mdx
    mode: "100644"
    sha256: d87bf025cb0a68a3d144cb0ca388202948a5135e6ea34bbfa7f988bda300b50d
  docs/windows.mdx:
    sourcePath: docs/windows.mdx
    mode: "100644"
    sha256: 2dd781e589836e79dfdc2f92b77f9789fd35ea2786abcf291b6c9e16154a46a2
  go.mod.reference.txt:
    sourcePath: go.mod
    mode: "100644"
    sha256: 5ff444280fed4d3ae8ba8009736647967a58d4937b08b45e0b3e6dc9fb6fcea8
  go.sum.reference.txt:
    sourcePath: go.sum
    mode: "100644"
    sha256: 777e3ae6f27db2625421a59d369ed4f173882268123f52eca9144faa6b6fa765
  version/version.go.reference.txt:
    sourcePath: version/version.go
    mode: "100644"
    sha256: ba257b479c143215239bf47a05d937ac93ae432b00dc9ade4d7d0d0a8467d440
---

# Upstream
