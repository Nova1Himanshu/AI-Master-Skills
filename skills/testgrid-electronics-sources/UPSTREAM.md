---
kind: dependency
repository: https://github.com/KiCad/kicad-doc
commit: 28032ed940afc8b813c83a852f60482268c4d853
sourcePath: src/kicad/kicad.adoc
sourceKind: blob
licenses:
  - GPL-3.0-or-later or CC-BY-3.0-or-later (KiCad documentation external reference)
licenseFiles: []
dependencies:
  - None for the catalog
  - KiCad version and documentation build must match the intended design workflow
changes: Authored an electronics-reference selection guide. Technical works and training media
  remain external.
validation: Verified official publisher pages and the live KiCad GitLab source pin. Verified the TI
  companion article and Analog Devices tutorial bytes.
review: Reviewed the catalog as text. Publisher terms apply to external materials. No executable,
  media, test hardware, or upstream document was copied.
references:
  - name: All About Circuits Textbook
    priority: P0
    url: https://www.allaboutcircuits.com/textbook
    publisher: All About Circuits
    license: Design Science License reported by publisher for the original adaptation. Check individual
      content notices.
    disposition: external-reference-live
    verification: static
  - name: Lessons in Electric Circuits, Volume I
    priority: P0
    url: https://www.ibiblio.org/kuphaldt/electricCircuits/DC/index.html
    publisher: Tony R. Kuphaldt
    revision: 5th edition, major revision 2006-10-18, minor revision 2023-02-03 per author index
    license: CC BY referenced by this edition's volume notice; verify appendix and version before reuse
    disposition: external-reference-edition
    verification: static
  - name: KiCad Documentation
    priority: P1
    repository: https://gitlab.com/kicad/services/kicad-doc
    commit: 996984568a1d41a9dc78e323aefbde7c14f987d8
    sourcePath: src/eeschema/eeschema.adoc
    licensePath: LICENSE.adoc
    license: GPL-3.0-or-later or CC-BY-3.0-or-later
    disposition: external-reference
    verification: static
  - name: Texas Instruments Precision Labs
    priority: P1
    url: https://www.ti.com/en-us/design-development/educational-resources/video/series/precision-labs/ti-precision-labs-analog-to-digital-converters-adcs
    publisher: Texas Instruments
    artifact: SSZT111
    sha256: 0c277ed5d38f89f9a1953a369e3e17d85891eee706ce88a1c8546d08445739d3
    license: Publisher copyright, reference only
    disposition: external-reference-publisher-artifact
    verification: static
  - name: Analog Devices Technical Resources
    priority: P1
    url: https://www.analog.com/media/en/training-seminars/tutorials/mt-002.pdf
    publisher: Analog Devices
    revision: MT-002 Rev. A, October 2008
    sha256: 537907138dbf88b4b1c9686518b3c7712c6da24de37856aff5fabc1945582baf
    license: Publisher copyright, reference only
    disposition: external-reference-publisher-artifact
    verification: static
catalog:
  kind: knowledge
  description: Locate official electronics fundamentals, KiCad implementation guidance, ADC
    measurement training, and anti-aliasing references for TestGrid bench design.
  capabilities:
    - All About Circuits
    - electronics textbook
    - KiCad Documentation
    - ERC DRC PCB review
    - TI Precision Labs
    - ADCs anti-aliasing
    - Analog Devices
    - instrumentation
  compatibility:
    - Windows
    - Linux
    - macOS
    - offline reading
  entryPoints:
    - README.md
  verification: static
  resources:
    README.md:
      type: documentation
      description: Locate official electronics fundamentals, KiCad implementation guidance, ADC
        measurement training, and anti-aliasing references for TestGrid bench design.
      capabilities:
        - All About Circuits
        - electronics textbook
        - KiCad Documentation
        - ERC DRC PCB review
        - TI Precision Labs
        - ADCs anti-aliasing
        - Analog Devices
        - instrumentation
---

# Source selection

See the [selection guide](README.md) for current official locations, terms and revision limits.
