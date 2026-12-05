---
kind: vendored
repository: https://github.com/Nutlope/hallmark
commit: 04977e15f3dfd6ee4b74c887dac3eb52665d6c92
sourcePath: skills/hallmark
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Node.js for local helpers
  - Optional trusted Chrome and Puppeteer for browser checks
  - Optional provider credentials for authorized image generation; stock-photo
    rights are per image
changes: Kept the native design workflow and original entry point as a
  reference. The active entry point makes external sharing explicit. Mapped the
  upstream offline evaluation resources.
review: Retained the applicable MIT license and reviewed source types, local
  references, and external execution boundaries.
validation: Reviewed metadata, source pin, regular file modes, bytes, local
  references, and common secret signatures. External services, install hooks and
  target environments were not run. On Windows, all 16 reviewed theme, reroll,
  and mocked image tests passed. Browser rendering, hosted providers and install
  hooks were not exercised.
catalog:
  kind: skill
  capabilities:
    - visual design direction
    - typography
    - interface layouts
    - anti-slop evaluation
    - theme systems
  compatibility:
    - Codex
    - Node.js
  verification: tested
  resources:
    references/gates.md:
      description: Design quality and anti-slop review gates
    references/themes/index.json:
      description: Theme selection index. Use retained Markdown when a preview is omitted.
    eval/README.md:
      description: Evaluation rubric and original-layout requirements
      requires:
        - eval/briefs.json
  omittedResources:
    - sourcePath: LICENSE
      reason: Byte-identical notice retained from the skill directory.
    - sourcePath: docs/screenshots
      reason: Composite images may contain third-party photos.
    - sourcePath: eval/gen-cli.mjs
      reason: Live service, browser, credential or generated gallery stage held. The
        evaluation method and reviewed offline tools are retained.
    - sourcePath: eval/gen-direct.py
      reason: Live service, browser, credential or generated gallery stage held. The
        evaluation method and reviewed offline tools are retained.
    - sourcePath: eval/index.html
      reason: Live service, browser, credential or generated gallery stage held. The
        evaluation method and reviewed offline tools are retained.
    - sourcePath: eval/judge.py
      reason: Live service, browser, credential or generated gallery stage held. The
        evaluation method and reviewed offline tools are retained.
    - sourcePath: eval/run-matrix.py
      reason: Live service, browser, credential or generated gallery stage held. The
        evaluation method and reviewed offline tools are retained.
    - sourcePath: eval/serve.py
      reason: Live service, browser, credential or generated gallery stage held. The
        evaluation method and reviewed offline tools are retained.
    - sourcePath: site
      reason: Historical gallery and media remain upstream because embedded image
        rights vary.
    - sourcePath: skills/hallmark/references/themes/almanac.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/arcade.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/atelier.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/bloom.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/blueprint.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/broadside.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/brutal.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/carnival.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/cobalt.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/console.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/coral.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/darkroom.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/dose.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/dusk.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/editorial.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/formwork.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/furrow.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/garden.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/grid.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/halftone.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/hedgerow.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/hum.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/ink.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/kiln.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/loom.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/lumen.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/manifesto.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/midnight.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/newsprint.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/overprint.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/pasteup.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/piste.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/refract.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/ribbon.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/rim.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/riso.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/solstice.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/specimen.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/spore.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/sport.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/squeeze.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/sticker.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/studio.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/terminal.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/terrazzo.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/ultraviolet.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/vantage.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/vellum.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/wayfind.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
    - sourcePath: skills/hallmark/references/themes/werkstatt.jpg
      reason: Composite preview may contain third-party photography with separate
        attribution. Use its retained theme description.
sourceKind: tree
fileMap:
  eval/README.md:
    sourcePath: eval/README.md
    mode: "100644"
    sha256: 7e95ff9c392142db295e0f3582c191f58d32cd3694904d6fe289b02746b193e2
  eval/briefs.json:
    sourcePath: eval/briefs.json
    mode: "100644"
    sha256: 46856c4779429c09bf1c9d599e6758fd404bb79648295fca0dbbff2a065d183f
  eval/make-pack.mjs:
    sourcePath: eval/make-pack.mjs
    mode: "100644"
    sha256: 4d79522cbc62bb393101ef719fe7fc46aa7d6041c629f6e089905431b127d6fe
  eval/models.json:
    sourcePath: eval/models.json
    mode: "100644"
    sha256: c8a0fd0aa8c72828d150dbed41053c8ec12f55fb1bdd058d527e6972e830443a
  eval/report.mjs:
    sourcePath: eval/report.mjs
    mode: "100644"
    sha256: b70ca423d540a840be0af07ca9b9c847622b5734b1292d7dc0e6cf1e1dff6488
  eval/score.mjs:
    sourcePath: eval/score.mjs
    mode: "100644"
    sha256: 0dd0e8604efc215f660465ba6256c39db4f0450fa251fe7f6d93911aed6dc5f2
  eval/screenshot.mjs:
    sourcePath: eval/screenshot.mjs
    mode: "100644"
    sha256: 59c32dca9d91fd09782754553f2085acd079268fb454efc5f543112cd67e1aaf
  references/upstream-package.json:
    sourcePath: package.json
    mode: "100644"
    sha256: 433c44dd3d32d92581f893a6108b3d36a15e3b45b18bcf43b173661516d65776
  LICENSE:
    sourcePath: skills/hallmark/LICENSE
    mode: "100644"
    sha256: 06088a8b94598626f27612dea42300154bf7be967c85d9d3eee4490cb056af7d
  references/upstream-instructions.md:
    sourcePath: skills/hallmark/SKILL.md
    mode: "100644"
    sha256: 25a1ff92d925b2389e8409f42fb8ad7e033fceca8b5d1f07ed4ca4c28da53dc3
  agents/openai.yaml:
    sourcePath: skills/hallmark/agents/openai.yaml
    mode: "100644"
    sha256: 0bc6fa7d573c926e8d3fe04a5afc8191096e5aa7287598a59b6c7e6321b53298
  references/anatomy.md:
    sourcePath: skills/hallmark/references/anatomy.md
    mode: "100644"
    sha256: 70f570279d42ac0bef4af809c80b522e550c6dacaaa0a93349a0fff0d5b93500
  references/brand-truth.md:
    sourcePath: skills/hallmark/references/brand-truth.md
    mode: "100644"
    sha256: 01c17c45d3b213f80ef28c93548d1b99aa2afad75ed8b236811ba56169c3f068
  references/comp.md:
    sourcePath: skills/hallmark/references/comp.md
    mode: "100644"
    sha256: 597f16de607e136f93ea5829c9d82663223a1c1c0423d581b55fa0b51c08f37f
  references/craft.md:
    sourcePath: skills/hallmark/references/craft.md
    mode: "100644"
    sha256: 1b7b40f81f0fe1c04dce133696182ca1229d16162f8f3203603f24a0f585c41c
  references/dark-mode.md:
    sourcePath: skills/hallmark/references/dark-mode.md
    mode: "100644"
    sha256: 99e86439eed1caa9e898a31baa05e65c856c53918faf6fdcb5d71a8e0f1ef131
  references/data-viz.md:
    sourcePath: skills/hallmark/references/data-viz.md
    mode: "100644"
    sha256: 1a26f9e8e16ca065d7412d2db57200698459cdbda498e08e8eaf0ea7a82097dc
  references/design-md.md:
    sourcePath: skills/hallmark/references/design-md.md
    mode: "100644"
    sha256: 839d4cd8d5b07007854e9c6de95491691725f2968a0922f9b8fcfdbe42e2784c
  references/direction.md:
    sourcePath: skills/hallmark/references/direction.md
    mode: "100644"
    sha256: 19e00099e95be52df2ae893881e29a23cd7a5ee5dc8434a87588376818851642
  references/export-formats.md:
    sourcePath: skills/hallmark/references/export-formats.md
    mode: "100644"
    sha256: 3078bcb08e6324904ee156b6871dc0f47aa170e5d4baf09d43a5c48c46ca7c6b
  references/flow.md:
    sourcePath: skills/hallmark/references/flow.md
    mode: "100644"
    sha256: d24fa0bbfd8ea6f8add579029598e09815a697fc99a4abdb8c17f67155e368e5
  references/fonts.md:
    sourcePath: skills/hallmark/references/fonts.md
    mode: "100644"
    sha256: 87d50b1b32b9c901d9df5376870cf6d8e39334f468fe9a582a2720d9da5586ec
  references/gates.md:
    sourcePath: skills/hallmark/references/gates.md
    mode: "100644"
    sha256: 63ad234a1acab5e081dfe8ecf2331518a43cbf42760dc5c6ababfb24d7b3e50c
  references/genres/atmospheric.md:
    sourcePath: skills/hallmark/references/genres/atmospheric.md
    mode: "100644"
    sha256: 39c2ba5b282fcc934742aeb410d1bb4d6c65f1da1514b0f18a9600aa8f13f289
  references/genres/editorial.md:
    sourcePath: skills/hallmark/references/genres/editorial.md
    mode: "100644"
    sha256: 1d47311bfd4d3e4c02f88f25e4852d920d168eb838370fee77b917bcc6e3592c
  references/genres/modern-minimal.md:
    sourcePath: skills/hallmark/references/genres/modern-minimal.md
    mode: "100644"
    sha256: 5f84b3c056be101707c6f2d7ac929e879f5ab7b009ac8426156c11054193cd9b
  references/genres/playful.md:
    sourcePath: skills/hallmark/references/genres/playful.md
    mode: "100644"
    sha256: 974e13a9ada8b49e2cfcc05efb8235be60103acef02e390d8f819cd8e2abd3a9
  references/imagery.md:
    sourcePath: skills/hallmark/references/imagery.md
    mode: "100644"
    sha256: b5a4abaa3fd949ac2e2890c9aa37b2953587ed419fdd1b4ff343a4fc04838e7e
  references/interaction-and-states.md:
    sourcePath: skills/hallmark/references/interaction-and-states.md
    mode: "100644"
    sha256: 08e232008734fce86b1ec6085db72342e90d2f855351eb84f20ea3799fe0808a
  references/layout.md:
    sourcePath: skills/hallmark/references/layout.md
    mode: "100644"
    sha256: fa904b5b46f19ca08ee325c99deb1cf30c67acb00106e7b74945c30e428c7eab
  references/macrostructures.md:
    sourcePath: skills/hallmark/references/macrostructures.md
    mode: "100644"
    sha256: 3389dbc0434bd9a6161896a19b4ec6664859d49f1b0329cd0e8fae6f045e1c43
  references/macrostructures/01-bento-grid.md:
    sourcePath: skills/hallmark/references/macrostructures/01-bento-grid.md
    mode: "100644"
    sha256: 1efd7da3e1857d22da50307af0effa92200198b59c26f0e429b8ffcaa9cd96ae
  references/macrostructures/02-long-document.md:
    sourcePath: skills/hallmark/references/macrostructures/02-long-document.md
    mode: "100644"
    sha256: 4d7524c16b764daef6fd8bc5e6757dcc4d886addf33f324b32f024c64bcbc573
  references/macrostructures/03-marquee-hero.md:
    sourcePath: skills/hallmark/references/macrostructures/03-marquee-hero.md
    mode: "100644"
    sha256: cb379a2eb56d8503265ab541ef9711e59bb2d51dadedfe3e47ccb697b3948e79
  references/macrostructures/04-stat-led.md:
    sourcePath: skills/hallmark/references/macrostructures/04-stat-led.md
    mode: "100644"
    sha256: 2a065807340244d188de455fdb21c7ff8906bb95240873d0993f734c85c8f4a1
  references/macrostructures/05-workbench.md:
    sourcePath: skills/hallmark/references/macrostructures/05-workbench.md
    mode: "100644"
    sha256: 6bc0ccd0604afef8c749706189cf91b35078bcc52738eb29603840db0db151c6
  references/macrostructures/06-conversational-faq.md:
    sourcePath: skills/hallmark/references/macrostructures/06-conversational-faq.md
    mode: "100644"
    sha256: 000a182731d543eaa9e2fda2be50fd4032ff25ed83a6befbbb0cd03567dbe15b
  references/macrostructures/07-manifesto.md:
    sourcePath: skills/hallmark/references/macrostructures/07-manifesto.md
    mode: "100644"
    sha256: 3ac47d67fa8e0ee8db2fba2fd329c5ffcbf981a0b760e482748935f6e3411c46
  references/macrostructures/08-photographic.md:
    sourcePath: skills/hallmark/references/macrostructures/08-photographic.md
    mode: "100644"
    sha256: d07d2508845277b68cb8cacc8f82d8fac84b69063277ec277d19a7f59fe43992
  references/macrostructures/09-quote-led.md:
    sourcePath: skills/hallmark/references/macrostructures/09-quote-led.md
    mode: "100644"
    sha256: 1609ddc34d842c730e4d18bacc010b1b43cfa59892043c523b51bdffead0fb56
  references/macrostructures/10-specimen.md:
    sourcePath: skills/hallmark/references/macrostructures/10-specimen.md
    mode: "100644"
    sha256: 18313a17c6512afda417c8c19f4e0bea1549ecd5fc43e87ba89fb4e526b56eea
  references/macrostructures/11-catalogue.md:
    sourcePath: skills/hallmark/references/macrostructures/11-catalogue.md
    mode: "100644"
    sha256: 20708e7e61ed610506971f48d36eec88512423b77855f78cc8c65b75ba90e0ae
  references/macrostructures/12-letter.md:
    sourcePath: skills/hallmark/references/macrostructures/12-letter.md
    mode: "100644"
    sha256: 0d6779b5da3e3a44b573b3665daefe489fbd4857c1124ca4b8ff0fe6fc17a34f
  references/macrostructures/13-index-first.md:
    sourcePath: skills/hallmark/references/macrostructures/13-index-first.md
    mode: "100644"
    sha256: ba7b085f91a8c2eb0baf376b88e4307b38250a2d4dd707fb22f2e5faeb32a7e2
  references/macrostructures/14-narrative-workflow.md:
    sourcePath: skills/hallmark/references/macrostructures/14-narrative-workflow.md
    mode: "100644"
    sha256: 4e120a5cb04a54aa172a5d2b5e727c27603ccddf37a2f8c9a15756993a9337fc
  references/macrostructures/15-split-studio.md:
    sourcePath: skills/hallmark/references/macrostructures/15-split-studio.md
    mode: "100644"
    sha256: 49c758082ce6d4a6e541bb8706412fe4eb92ffd9dd772208b6a21142aa4bf3c6
  references/macrostructures/16-feature-stack.md:
    sourcePath: skills/hallmark/references/macrostructures/16-feature-stack.md
    mode: "100644"
    sha256: df26d2d4094b3059c0a35db94389524b0ba76f8fe64e89d4e6ba3def7eed1ece
  references/macrostructures/17-type-specimen.md:
    sourcePath: skills/hallmark/references/macrostructures/17-type-specimen.md
    mode: "100644"
    sha256: 4ff06c001a10f973b9c70b1a0fa21ea1ce54ac0e3727cf8b5ec2e0a1b6bf568d
  references/macrostructures/18-portfolio-grid.md:
    sourcePath: skills/hallmark/references/macrostructures/18-portfolio-grid.md
    mode: "100644"
    sha256: d035dee299e329efeea7dd3b4b897b11f0547f03ac4c2f0c62a3fd422d30f618
  references/macrostructures/19-map-diagram.md:
    sourcePath: skills/hallmark/references/macrostructures/19-map-diagram.md
    mode: "100644"
    sha256: b8c0021c01fb8a970907caefa74a8c462cb573a2666fc4b223082812f9b19399
  references/macrostructures/20-ecosystem-index.md:
    sourcePath: skills/hallmark/references/macrostructures/20-ecosystem-index.md
    mode: "100644"
    sha256: 27b1909d028f553efbc112ecd5a8c843e191e97a286bf2bd258daad86bfa64c4
  references/macrostructures/21-component-playground.md:
    sourcePath: skills/hallmark/references/macrostructures/21-component-playground.md
    mode: "100644"
    sha256: 830b52f62bdb722f3bd954f4f9ce60fc8c6e521ba2cc1f173e6c0fc3b5611413
  references/microinteractions.md:
    sourcePath: skills/hallmark/references/microinteractions.md
    mode: "100644"
    sha256: e7ec31f08e58edcdb8986fc57d276466c1f7b08445756f3a7cf6f46e8b5a8c8e
  references/patterns.md:
    sourcePath: skills/hallmark/references/patterns.md
    mode: "100644"
    sha256: bb15954cb04083c9a3b796dda5df5c33c9c05dddf2341d7befe2571e715f613b
  references/redesign.md:
    sourcePath: skills/hallmark/references/redesign.md
    mode: "100644"
    sha256: cd3fc1dd10af22bb0374b41340fbab8f2b3be997ea5b63716da3d44ba0bb0552
  references/responsive.md:
    sourcePath: skills/hallmark/references/responsive.md
    mode: "100644"
    sha256: 7ed0cd54fda3351be9e7b5514ebf4a5306a837cf3d893b31e96c7fd490b348ea
  references/review-finish.md:
    sourcePath: skills/hallmark/references/review-finish.md
    mode: "100644"
    sha256: 9d00de59e71ee2516212140b0512d6d2e90a120d4a328eeba9cb12396ff38d64
  references/review-hero.md:
    sourcePath: skills/hallmark/references/review-hero.md
    mode: "100644"
    sha256: e84702982bcad34fc8ef4aaf032a5482356912992ce72d84b12e05cd4a519fb2
  references/scroll-choreography.md:
    sourcePath: skills/hallmark/references/scroll-choreography.md
    mode: "100644"
    sha256: 809c0fc84011412766db10e3e14def2b3ce02f0452d7fb2e60adecfa85991393
  references/texture.md:
    sourcePath: skills/hallmark/references/texture.md
    mode: "100644"
    sha256: b5749c008fef0511188d491aec0c5556b19f6731b13539934ecc1cb584a2e756
  references/themes/README.md:
    sourcePath: skills/hallmark/references/themes/README.md
    mode: "100644"
    sha256: aece9d5f273ef6a4eb3e59833bc428c17232ad4ade1247637355636087d5264d
  references/themes/almanac.md:
    sourcePath: skills/hallmark/references/themes/almanac.md
    mode: "100644"
    sha256: b5c85e7c96cda4f13af81dd42c020c7eae7c4f63b4530b7e9fcef09340d96efc
  references/themes/arcade.md:
    sourcePath: skills/hallmark/references/themes/arcade.md
    mode: "100644"
    sha256: a6e6d644412e9cbe0172fa784bc05a69767c792a642ab860e6da1af33ef861f9
  references/themes/atelier.md:
    sourcePath: skills/hallmark/references/themes/atelier.md
    mode: "100644"
    sha256: 8cffffd26a857adab803fd0e1c5eb49ade86cd486a8dc3c576728032a84a5ccf
  references/themes/bloom.md:
    sourcePath: skills/hallmark/references/themes/bloom.md
    mode: "100644"
    sha256: 2965adfc995a5605078f45b4ca09a549f1587e6b960fa1986890850668543660
  references/themes/blueprint.md:
    sourcePath: skills/hallmark/references/themes/blueprint.md
    mode: "100644"
    sha256: 9de09c493df045f8b3f720638248d21f857b076be264e7ee0262e9877a5040d6
  references/themes/broadside.md:
    sourcePath: skills/hallmark/references/themes/broadside.md
    mode: "100644"
    sha256: 9a4ebceef5ca462a0b7ade98250a07ad33cfa40f97f6e78434e638fa9e626222
  references/themes/brutal.md:
    sourcePath: skills/hallmark/references/themes/brutal.md
    mode: "100644"
    sha256: 4e087f62f815635cbf9c1a7f2a58db77c610ae97f31bef70acd777871859aa97
  references/themes/carnival.md:
    sourcePath: skills/hallmark/references/themes/carnival.md
    mode: "100644"
    sha256: fc8e876e5a1c23bda103719b61a7440e203ff91ff050ebded53f732108c43b82
  references/themes/cobalt.md:
    sourcePath: skills/hallmark/references/themes/cobalt.md
    mode: "100644"
    sha256: d24a5609f0c42e6ff6a1976d5f7f0651ec40eed69db5d6c4680c1385a65f2007
  references/themes/console.md:
    sourcePath: skills/hallmark/references/themes/console.md
    mode: "100644"
    sha256: d52eda46d5480ab0123f78ab83ea1187813f4b26ddb02d0f4e61e2b511ae6309
  references/themes/coral.md:
    sourcePath: skills/hallmark/references/themes/coral.md
    mode: "100644"
    sha256: f8444921b5e751b3b9be94d448aaee502e509729aa89411ff887087777bb1c28
  references/themes/darkroom.md:
    sourcePath: skills/hallmark/references/themes/darkroom.md
    mode: "100644"
    sha256: 946e2233f310dde0304f970070408a7ff6581e3b442faaa14da80f39e31e9499
  references/themes/dose.md:
    sourcePath: skills/hallmark/references/themes/dose.md
    mode: "100644"
    sha256: 780a5e57a813b3008ac6a8c7287affc5516a68e51310d77df890286f6d6369f5
  references/themes/dusk.md:
    sourcePath: skills/hallmark/references/themes/dusk.md
    mode: "100644"
    sha256: 47cf0ede99ba90b88cec14eb2ec80d5fd9e003e9ed3878708275553e2c52d4bf
  references/themes/editorial.md:
    sourcePath: skills/hallmark/references/themes/editorial.md
    mode: "100644"
    sha256: cafd967f2ac736c9927a749de1b8f4216183e3fa3adce95e638d124b2de5876f
  references/themes/formwork.md:
    sourcePath: skills/hallmark/references/themes/formwork.md
    mode: "100644"
    sha256: e2c0f88b2a83eec6ac076be536cd71cfd883bb21a234c268bba0ccd12e773416
  references/themes/furrow.md:
    sourcePath: skills/hallmark/references/themes/furrow.md
    mode: "100644"
    sha256: 16f9ffc0fe9588754d25a96a32d6ca25e4b5a918623e90a1ee0dc5006953fc89
  references/themes/garden.md:
    sourcePath: skills/hallmark/references/themes/garden.md
    mode: "100644"
    sha256: 2f2197da95ef795a10eeef1c60f9ae98e62ca110c34260035b9789c1f3486185
  references/themes/grid.md:
    sourcePath: skills/hallmark/references/themes/grid.md
    mode: "100644"
    sha256: 0f81c1efa45ec32ae3bd24b15eb96144edff8e018eec7a3d6a6a8bb25e42f520
  references/themes/halftone.md:
    sourcePath: skills/hallmark/references/themes/halftone.md
    mode: "100644"
    sha256: a19da44930e5c475cf9c285f939d959ab590da17faea21426387332a5d8ca682
  references/themes/hedgerow.md:
    sourcePath: skills/hallmark/references/themes/hedgerow.md
    mode: "100644"
    sha256: 23371c7894032ccc4f51236539d535d9c47b201b3007a40949db234c19b84ddd
  references/themes/hum.md:
    sourcePath: skills/hallmark/references/themes/hum.md
    mode: "100644"
    sha256: 180ef874894a544230f4e3a867a7120da3a79d5994d15737e806e0373e4cc5c7
  references/themes/index.json:
    sourcePath: skills/hallmark/references/themes/index.json
    mode: "100644"
    sha256: df8299332a805b9c8504c10574258a98057fb9e63e87e85a7e8bbb76333fb403
  references/themes/ink.md:
    sourcePath: skills/hallmark/references/themes/ink.md
    mode: "100644"
    sha256: 7dd419ccec59a33461c86d894856085edaeddd6139f8eb9eff22f22e45fbdf9f
  references/themes/kiln.md:
    sourcePath: skills/hallmark/references/themes/kiln.md
    mode: "100644"
    sha256: 94909cf878a89b88ba96d3a69dfccb64ce32968a3a4544a920a9c927d5a56fd4
  references/themes/loom.md:
    sourcePath: skills/hallmark/references/themes/loom.md
    mode: "100644"
    sha256: 835789caae2ef444b1db967411856f79ddcf844c8a988f75a62f3f5d4b53d819
  references/themes/lumen.md:
    sourcePath: skills/hallmark/references/themes/lumen.md
    mode: "100644"
    sha256: 8a202bde1d9eb9b4615b0f0e2279adeb5c95a82dedd003fdba1613c70b715450
  references/themes/manifesto.md:
    sourcePath: skills/hallmark/references/themes/manifesto.md
    mode: "100644"
    sha256: 326c63f732128ed5cda8ff3187793ffe9bcb56936387367cc932b5a3e216b862
  references/themes/midnight.md:
    sourcePath: skills/hallmark/references/themes/midnight.md
    mode: "100644"
    sha256: cb29035685b63a56762c291dc4246c6a66c6ec6d8bc4559d6823ee2d2a80e40d
  references/themes/newsprint.md:
    sourcePath: skills/hallmark/references/themes/newsprint.md
    mode: "100644"
    sha256: 2fd477d10f9dde600993486a7dab5ff5f643c8821833cb3837f176005eafb5e0
  references/themes/overprint.md:
    sourcePath: skills/hallmark/references/themes/overprint.md
    mode: "100644"
    sha256: 79010c27e619fad842da18559658c83cec86172266b00bb5933871b3f7bf852b
  references/themes/pasteup.md:
    sourcePath: skills/hallmark/references/themes/pasteup.md
    mode: "100644"
    sha256: 7e8d5013bda81e945f27b401f967f08e41bbc7d10ddc14d1ef7dd91c25f95c3d
  references/themes/piste.md:
    sourcePath: skills/hallmark/references/themes/piste.md
    mode: "100644"
    sha256: 79c1b4b7297467d9a0d057ad790d475f4b88a41af1867172dfd77b951cda803a
  references/themes/refract.md:
    sourcePath: skills/hallmark/references/themes/refract.md
    mode: "100644"
    sha256: 74970c11c5759685610608fc569e18eb409f12ac479c3409c9156a8a352c5fdc
  references/themes/ribbon.md:
    sourcePath: skills/hallmark/references/themes/ribbon.md
    mode: "100644"
    sha256: 0bcc8708d3ceec0cb246fa134a4fcf8e019fa8012af1f87646737cc1c8b324a1
  references/themes/rim.md:
    sourcePath: skills/hallmark/references/themes/rim.md
    mode: "100644"
    sha256: ac134e8ccbda501b660f4cd83ace56059f2b254b187f574a612460c7c796e49f
  references/themes/riso.md:
    sourcePath: skills/hallmark/references/themes/riso.md
    mode: "100644"
    sha256: 333577e736f793c94161994dd8087c583ab53dd5af50a5dc63c3bfc5f4bf28ad
  references/themes/solstice.md:
    sourcePath: skills/hallmark/references/themes/solstice.md
    mode: "100644"
    sha256: 6813e8556faa9e34637ce52a2cefadbf74795e7956503f14cf1c672c3f92c5d1
  references/themes/specimen.md:
    sourcePath: skills/hallmark/references/themes/specimen.md
    mode: "100644"
    sha256: f9ed583e2adfe885eced94374fed3f697ff932705eee029a9c226d4db39667ed
  references/themes/spore.md:
    sourcePath: skills/hallmark/references/themes/spore.md
    mode: "100644"
    sha256: 2b4f30287f6779404104a98bddd2f2876f000abad2533228c9aa105b3c30ca7d
  references/themes/sport.md:
    sourcePath: skills/hallmark/references/themes/sport.md
    mode: "100644"
    sha256: 5714651df7c46925357d33876e498ac4ecaa3c8b3d50bee5ead3bf7ce54d863a
  references/themes/squeeze.md:
    sourcePath: skills/hallmark/references/themes/squeeze.md
    mode: "100644"
    sha256: d007f2f09a6d8da5cf53a9fe98bc9cb3ead7f013d71569b605e65e7f295b2cb5
  references/themes/sticker.md:
    sourcePath: skills/hallmark/references/themes/sticker.md
    mode: "100644"
    sha256: 5c266f131f506d7ba2e51e12015141e8d1ac394523ce537504a6b21336f0f953
  references/themes/studio.md:
    sourcePath: skills/hallmark/references/themes/studio.md
    mode: "100644"
    sha256: 7e0352a5de3485bbc61043c412258490aa7750eab03a5534a422a717f44db194
  references/themes/terminal.md:
    sourcePath: skills/hallmark/references/themes/terminal.md
    mode: "100644"
    sha256: cb5104b31d31e2ece13cc736a2ee5819d9b80a3272ff5a905e0f772c2865f19e
  references/themes/terrazzo.md:
    sourcePath: skills/hallmark/references/themes/terrazzo.md
    mode: "100644"
    sha256: 9f2a03aa0670fe7caef3789e077eb917483034a38c756b45977ea9f27ee1dc02
  references/themes/ultraviolet.md:
    sourcePath: skills/hallmark/references/themes/ultraviolet.md
    mode: "100644"
    sha256: b706384370d51ad849faaa87f80c2beeff9d14ca2f253385d20e28ac09bc9569
  references/themes/vantage.md:
    sourcePath: skills/hallmark/references/themes/vantage.md
    mode: "100644"
    sha256: 08405ead89e69270c2fa5946c6d3f7905168d10eb06a34502c5c129d262f96db
  references/themes/vellum.md:
    sourcePath: skills/hallmark/references/themes/vellum.md
    mode: "100644"
    sha256: 4914d9e6ca704d55b57fe6630ca2edc1ed49dea0fdd0912c97d437939fd3e893
  references/themes/wayfind.md:
    sourcePath: skills/hallmark/references/themes/wayfind.md
    mode: "100644"
    sha256: 7849521b843f82a3956727e0d06a595d6ecec5f501f4c31f577bf4bd1bae9e2c
  references/themes/werkstatt.md:
    sourcePath: skills/hallmark/references/themes/werkstatt.md
    mode: "100644"
    sha256: b3a31e2acb8a15ca46bbb194f23b9555ef19d9c70ceb1cf67d9fde3b55b7e08a
  scripts/capture.mjs:
    sourcePath: skills/hallmark/scripts/capture.mjs
    mode: "100644"
    sha256: 0364ca6591a722d14b935f201956c300d688b8f9f73879b00df92242dc26610b
  scripts/capture.test.mjs:
    sourcePath: skills/hallmark/scripts/capture.test.mjs
    mode: "100644"
    sha256: f2e5e44e78ef3fb71a10c2a54706cbd7adafe904f907f6f7b845254d6a924ca0
  scripts/fixtures/exemplars/atmospheric.html:
    sourcePath: skills/hallmark/scripts/fixtures/exemplars/atmospheric.html
    mode: "100644"
    sha256: 10a6bc8f44a8ad3e3874dddaf2444888d95efb4b3e72c6d403cd258259202f8d
  scripts/fixtures/exemplars/editorial.html:
    sourcePath: skills/hallmark/scripts/fixtures/exemplars/editorial.html
    mode: "100644"
    sha256: 51c9177037da9ec810d81ce809df358c48b33c19c88dbda5192c2d1508ee5c50
  scripts/fixtures/exemplars/modern-minimal.html:
    sourcePath: skills/hallmark/scripts/fixtures/exemplars/modern-minimal.html
    mode: "100644"
    sha256: 48ac41ca0235a29b613a736e989864e845497d348fc2183156e0790785adac6a
  scripts/fixtures/exemplars/playful.html:
    sourcePath: skills/hallmark/scripts/fixtures/exemplars/playful.html
    mode: "100644"
    sha256: 810cddd441d619cfceb6815177c60412d7f91a1e30971141830f77f29a1c6615
  scripts/fixtures/eyebrow-fail/index.html:
    sourcePath: skills/hallmark/scripts/fixtures/eyebrow-fail/index.html
    mode: "100644"
    sha256: 777a97f5c636bdd32623ab92f53b003a48e21b0ccda33166a0ddcedad41074b8
  scripts/fixtures/eyebrow-pass/index.html:
    sourcePath: skills/hallmark/scripts/fixtures/eyebrow-pass/index.html
    mode: "100644"
    sha256: e79cc0979f3d47295812d1f373f4ea8e95c94f2a18624ae2c064e3fdbc4476f8
  scripts/fixtures/imagegen/imagegen.test.mjs:
    sourcePath: skills/hallmark/scripts/fixtures/imagegen/imagegen.test.mjs
    mode: "100644"
    sha256: c751918e7a2e8d125afbb243afe2bf7a2adb4854f86d249f8f4ba866813fc1cb
  scripts/fixtures/kept/after.html:
    sourcePath: skills/hallmark/scripts/fixtures/kept/after.html
    mode: "100644"
    sha256: 3943056c96c322c2bd55fbd19170de48f01815981d0430a094538737dae1a204
  scripts/fixtures/kept/before.html:
    sourcePath: skills/hallmark/scripts/fixtures/kept/before.html
    mode: "100644"
    sha256: 6e9ad44ebca1d553b0f6a0096f613e3bd9800dbb222b42c4996a247dee08b72f
  scripts/fixtures/slopped.html:
    sourcePath: skills/hallmark/scripts/fixtures/slopped.html
    mode: "100644"
    sha256: f324387e624f20e10bea32fd4c29d53865c3b4c261e723dc7965ef48ea39466e
  scripts/fixtures/tailwind-fail/Feature.vue:
    sourcePath: skills/hallmark/scripts/fixtures/tailwind-fail/Feature.vue
    mode: "100644"
    sha256: a0b1f3810f0b3621459d52921795a6c99f0dba53a9b0445cbf53e8529b801cf2
  scripts/fixtures/tailwind-fail/Hero.tsx:
    sourcePath: skills/hallmark/scripts/fixtures/tailwind-fail/Hero.tsx
    mode: "100644"
    sha256: 4b0a2d0996d44173178d3f3ad4313836a3464993658798a491e92e4adbe9a576
  scripts/fixtures/tailwind-fail/index.html:
    sourcePath: skills/hallmark/scripts/fixtures/tailwind-fail/index.html
    mode: "100644"
    sha256: 668e6026f6517b456d8b10d07f21e33f32476cbedef86e90bdf6bcc3785c120c
  scripts/fixtures/tailwind-fail/style.css:
    sourcePath: skills/hallmark/scripts/fixtures/tailwind-fail/style.css
    mode: "100644"
    sha256: 520dac1bf1b9ac4c3c4e05506a91a804849413172ec500f9e21a01c94542c5fc
  scripts/fixtures/tailwind-pass/Hero.tsx:
    sourcePath: skills/hallmark/scripts/fixtures/tailwind-pass/Hero.tsx
    mode: "100644"
    sha256: c81aed17aaba4936fc51fcbc07b642481c7dad6cbbd87ac8dd56384290b6edf3
  scripts/fixtures/tailwind-pass/index.html:
    sourcePath: skills/hallmark/scripts/fixtures/tailwind-pass/index.html
    mode: "100644"
    sha256: 7d7fb9c531b872458c049fc9bbed93edf8bf506f5f2fbff8d4a66ffc1f7e6cc2
  scripts/fixtures/tailwind-pass/style.css:
    sourcePath: skills/hallmark/scripts/fixtures/tailwind-pass/style.css
    mode: "100644"
    sha256: b3d42d5cd53476942b34253a2dcad284548302ce551bef56fb1af6f9d4c8ebbb
  scripts/fixtures/waiver/index.html:
    sourcePath: skills/hallmark/scripts/fixtures/waiver/index.html
    mode: "100644"
    sha256: 9ac592d4ea4fef4f33551b678ed9ce03570d8c3c8afaa23717446d41dbc106bc
  scripts/imagegen.mjs:
    sourcePath: skills/hallmark/scripts/imagegen.mjs
    mode: "100644"
    sha256: 6a92a1cbbb19b47a4b2cfab6938901ef1a2cef6f62a486596a5e13f353c11128
  scripts/install-hook.mjs:
    sourcePath: skills/hallmark/scripts/install-hook.mjs
    mode: "100644"
    sha256: f0ce8b6e834652bcc560438952701ef467f4b29ee5d577e917632cb7d92ddc76
  scripts/install.mjs:
    sourcePath: skills/hallmark/scripts/install.mjs
    mode: "100644"
    sha256: f4d6959d35f5e01efb94f2f88b43f10e8d296e9bd2ff06e5c002c7f87aeeb488
  scripts/lint-hook.mjs:
    sourcePath: skills/hallmark/scripts/lint-hook.mjs
    mode: "100644"
    sha256: 04fd40ab9dfaffb049da6b8b69811e306a5dee8c9acfc4d6817987d8a4671738
  scripts/photos.json:
    sourcePath: skills/hallmark/scripts/photos.json
    mode: "100644"
    sha256: 1ee6836583e8048400876351c0605bc3f08515fecfe68aca3712b9e75498bc65
  scripts/picture.mjs:
    sourcePath: skills/hallmark/scripts/picture.mjs
    mode: "100644"
    sha256: 21db01db66d393d58d2dd799e7614a6033d1a56891d9d9d8cae0c42ed42592c1
  scripts/refcheck.mjs:
    sourcePath: skills/hallmark/scripts/refcheck.mjs
    mode: "100644"
    sha256: 1cc43275139c4d2856ed43b04269b3f94252c298b5deb103aa862ed0d98e6017
  scripts/reroll-exhaustion.test.mjs:
    sourcePath: skills/hallmark/scripts/reroll-exhaustion.test.mjs
    mode: "100644"
    sha256: 21072d8044e13e6eec47ceb711db05e4df34e847db3aab3e749864cbced48413
  scripts/sloplint-render.mjs:
    sourcePath: skills/hallmark/scripts/sloplint-render.mjs
    mode: "100644"
    sha256: 228f14808cbf872ab6dcc5f4f9e8d58a5a9060028f1530bec80e24dbd12737f3
  scripts/sloplint-render.test.mjs:
    sourcePath: skills/hallmark/scripts/sloplint-render.test.mjs
    mode: "100644"
    sha256: 5acd02402b8ef867fee730191f96fec9018d9baeafa0afc2f54cf7519ea7e843
  scripts/sloplint.mjs:
    sourcePath: skills/hallmark/scripts/sloplint.mjs
    mode: "100644"
    sha256: 23fb94903ae0e3b709019380443163bdc50390a246911e3423b83695e4bc8037
  scripts/theme.mjs:
    sourcePath: skills/hallmark/scripts/theme.mjs
    mode: "100644"
    sha256: 7c5cd6ea080e47b663967f2cce5c806e38acbc33eb77b6dce7585a9f2ea1a1a6
  scripts/theme.test.mjs:
    sourcePath: skills/hallmark/scripts/theme.test.mjs
    mode: "100644"
    sha256: 0a164c3f671b2cf2df40184e4b3515d7d7cef45447f71d0c8a5eac762b3ab4ac
---

# Upstream
