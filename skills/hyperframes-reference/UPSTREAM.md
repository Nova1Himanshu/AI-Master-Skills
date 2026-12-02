---
kind: vendored
repository: https://github.com/heygen-com/hyperframes
commit: 14d9001fb2bf482e46e598266f8108c7002860e2
sourcePath: skills/hyperframes/references
licenses:
  - Apache-2.0
licenseFiles:
  - LICENSE
dependencies:
  - Read-only references; original CLI manifest records runtime version and
    dependencies
changes: Preserved the original mapped resources.
validation: Reviewed Git modes and exact bytes, Windows-portable paths, license
  texts, links, and notebook JSON as applicable. Hosted services, full runtimes,
  and browser integrations were not exercised.
review: Archived workflows are stored outside control directories. Source was
  screened for common secret signatures. Read usage and network boundaries
  before running any retained example.
catalog:
  kind: knowledge
  description: HyperFrames HTML-to-video composition format, motion and review
  entryPoints:
    - references/format.md
    - references/spec.md
    - references/review.md
  capabilities:
    - HyperFrames HTML-to-video composition format, motion and review
  compatibility:
    - Codex
  verification: static
  resources:
    dependencies/cli-package.json:
      type: dependency
      description: Pinned upstream CLI package version and dependency manifest
  omittedResources:
    - sourcePath: .claude/skills/changelog-video
      reason: Required font, music and video terms remain unresolved.
    - sourcePath: .claude/skills/motion-doctrine
      reason: Seam gate can start a browser and execute an unpinned package with
        inherited environment.
    - sourcePath: registry/blocks/canopy-part-title
      reason: Leaf texture redistribution terms remain unresolved.
    - sourcePath: registry/blocks/code-slice-hero
      reason: Font and GSAP notice coverage remains unresolved.
    - sourcePath: registry/blocks/cuboid-carousel
      reason: Browser rendering and asset requirements remain unverified.
    - sourcePath: registry/blocks/frost-sequence-camera-orbit
      reason: Browser rendering and asset requirements remain unverified.
    - sourcePath: registry/blocks/glass-shard-title
      reason: Browser rendering and asset requirements remain unverified.
    - sourcePath: registry/blocks/orbit-card
      reason: Browser rendering and asset requirements remain unverified.
    - sourcePath: registry/blocks/wireframe-portal-title
      reason: Browser rendering and asset requirements remain unverified.
    - sourcePath: skills/figma
      reason: Account-linked telemetry and the authenticated Figma route need
        verification.
    - sourcePath: skills/hyperframes-cli
      reason: Usage events, ratings, installation, and rendering need verification.
    - sourcePath: skills/hyperframes-registry
      reason: Usage events and network registry downloads need verification.
    - sourcePath: skills/hyperframes/SKILL.md
      reason: Activation defaults to account-linked events and a CLI bootstrap with
        live behavior still unverified.
    - sourcePath: skills/media-use
      reason: Credentialed paid media workflows require runtime and data-flow review.
    - sourcePath: skills/remotion-to-hyperframes
      reason: Depends on the held CLI bootstrap and opt-out events.
    - sourcePath: skills/reverse-any-video
      reason: Account-linked events and media reconstruction require permission and
        rights review.
    - sourcePath: skills/slideshow
      reason: Depends on the held CLI bootstrap and opt-out events.
    - sourcePath: skills/style-sampling
      reason: Uses opt-out telemetry and paid template retrieval.
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 4259155fb06f127687ee7b0a8a3682d45132db0f2da26cbc0b7a2d1e796436b8
  dependencies/cli-package.json:
    sourcePath: packages/cli/package.json
    mode: "100644"
    sha256: f7f3488793586e18be5864cb53663a402cc7afae46d93688f113ae100d5a4624
  references/captions.md:
    sourcePath: skills/hyperframes/references/captions.md
    mode: "100644"
    sha256: 112a08edd277c4f691685bc6f9d9616a15b560a9b57b166b8ce731a780189fd6
  references/film.md:
    sourcePath: skills/hyperframes/references/film.md
    mode: "100644"
    sha256: 3993a441d2fdff60bb8a50516c7ece78c7d3e0c21de03254967d1dedd2f677b9
  references/format.md:
    sourcePath: skills/hyperframes/references/format.md
    mode: "100644"
    sha256: f61ac9f8dced54ccaf17e9e6f3b027bedd4d9ece2ec6dcba39823b06f53a332d
  references/look.md:
    sourcePath: skills/hyperframes/references/look.md
    mode: "100644"
    sha256: 5128a54cdb75bca2f627170e4a3a9667f4f11cf1579301fc16c53862c29c3ad3
  references/motion.md:
    sourcePath: skills/hyperframes/references/motion.md
    mode: "100644"
    sha256: bd55ea56343346060cd612a30874996e82f48ac5051ecb2bd1ab01efe4e2fc71
  references/overlays.md:
    sourcePath: skills/hyperframes/references/overlays.md
    mode: "100644"
    sha256: dc055a8f60d1ed61ef6760a7dea651f08b7f4e54e6ef80e65d09b170e3af1d72
  references/path-tracing.md:
    sourcePath: skills/hyperframes/references/path-tracing.md
    mode: "100644"
    sha256: c45284156bfb77b5151cf6e5b34d47cad8e7da871147e842b4ebe358b187c6b7
  references/review.md:
    sourcePath: skills/hyperframes/references/review.md
    mode: "100644"
    sha256: 36e6d73c08076aefbd7606a144623dfff1004bf337fb946ef17190b00329f4d1
  references/runtimes.md:
    sourcePath: skills/hyperframes/references/runtimes.md
    mode: "100644"
    sha256: 438b527d08c6aaef96f9750d4be68e8b558aebeb6ce96cf39c5338bd170032e5
  references/sound.md:
    sourcePath: skills/hyperframes/references/sound.md
    mode: "100644"
    sha256: 0e7cf882b5aef638ca66dc2989a1fba1b7ea61772d2307a3acb502090cb72e7c
  references/spec.md:
    sourcePath: skills/hyperframes/references/spec.md
    mode: "100644"
    sha256: 6fa0658c5cf5c23058f70a6549cc952d683979052a0934760ba748bbec88fbc0
  references/story.md:
    sourcePath: skills/hyperframes/references/story.md
    mode: "100644"
    sha256: 3c2b96bb7f262652f4bf5efdef1ae806b47fd259c6704cb131938c5254965f22
  references/storyboard-format.md:
    sourcePath: skills/hyperframes/references/storyboard-format.md
    mode: "100644"
    sha256: f79e3be44cf2e506cdd2d1c46926319a0067f11889fe8aaf3a55759a9c61fb86
  references/storyboard.md:
    sourcePath: skills/hyperframes/references/storyboard.md
    mode: "100644"
    sha256: b71197f1234c435e7c91ad22e6ce348542a9e4cddede41dba09c8986edc6598b
  references/types/3d.md:
    sourcePath: skills/hyperframes/references/types/3d.md
    mode: "100644"
    sha256: 1194492ec496e2146ae1e772fd5de6e23d850d25523f80ea61540331d748291e
  references/types/character.md:
    sourcePath: skills/hyperframes/references/types/character.md
    mode: "100644"
    sha256: e8b4f6fd622acff593e2d7e478aa4e18ace1f9f785d16e42db5faf57ed525498
  references/types/data.md:
    sourcePath: skills/hyperframes/references/types/data.md
    mode: "100644"
    sha256: c5fda22433aca573b871eeff956cd57e3773d6b16ffd9b3cc5726937912c1b7a
  references/types/explainer.md:
    sourcePath: skills/hyperframes/references/types/explainer.md
    mode: "100644"
    sha256: ef2bd945bd347e760fd483515189c58e8000bd2cbc5f4b1c2d3e5d34e4d81f4e
  references/types/launch.md:
    sourcePath: skills/hyperframes/references/types/launch.md
    mode: "100644"
    sha256: 1405b663227018d3dd7bfef895bcea3d3dd6c596078316bec30e8686d014f661
  references/types/music.md:
    sourcePath: skills/hyperframes/references/types/music.md
    mode: "100644"
    sha256: 868df2814d2a8e8f2bc884372d674320aee43c995fc67d25a109ebfdecb58b4a
  references/types/vertical.md:
    sourcePath: skills/hyperframes/references/types/vertical.md
    mode: "100644"
    sha256: d722f9c42153fb299fcec756e3b0e9f76837370cdaed52d1af81d66707c2127a
---

# Upstream
