# TestGrid Circuit Design Project References

Use schematic and netlist tools to make fixture design and simulation review repeatable. Pin the actual tool, board and model libraries plus operating points and simulator settings. A circuit simulation estimates behavior under named model assumptions; schematic checks do not establish compliance or measured bench behavior.

| Priority | Resource and pin | Material and terms | Use and constraints |
| --- | --- | --- | --- |
| P1 | [KiCad 9.0.6](https://gitlab.com/kicad/code/kicad/-/blob/8a3464bdf151525060489e7997d7393480b0fa37/README.md) | Official maintainer repository, schematic capture and PCB layouts. [License posture and notices](https://gitlab.com/kicad/code/kicad/-/blob/8a3464bdf151525060489e7997d7393480b0fa37/LICENSE). | Pinned KiCad version, symbols, footprints, 3D libraries and board rules. Library and model redistribution terms can differ from the tool. |
| P1 | [ngspice](https://sourceforge.net/p/ngspice/ngspice/ci/6af3a7d083c05428d07f38c1b2e0174b295c208f/tree/) | Canonical mixed-signal circuit simulator repository. [License file](https://sourceforge.net/p/ngspice/ngspice/ci/6af3a7d083c05428d07f38c1b2e0174b295c208f/tree/COPYING) covers origins and component distinctions; see also [GitHub mirror README](https://github.com/ngspice/ngspice/blob/032b1c32c4dbad45ff132bcfac1dbecadbd8abb0/README). | Pin simulator and models. Use a public synthetic circuit for solver and unit checks. Review control blocks before allowing any shell or file operation. |
| P1 | [CircuitJS1](https://github.com/pfalstad/circuitjs1/blob/602b43ac2c3b17ca7afcd6a2649ead84bec6054f/README.md) | Browser-based interactive circuit simulation; [GPL-2.0 license text](https://github.com/pfalstad/circuitjs1/blob/602b43ac2c3b17ca7afcd6a2649ead84bec6054f/COPYING.txt). | Browser or source toolchain. Verify hosted service terms and avoid exposing unpublished circuits. Record timestep and parameters in reproductions. |
| P2 | [SKiDL](https://github.com/devbisme/skidl/blob/efff5d71fe1297c48497266071b27043be476f06/README.md) | Python design and netlist generation. [MIT notice](https://github.com/devbisme/skidl/blob/efff5d71fe1297c48497266071b27043be476f06/LICENSE). | Python and selected KiCad symbol packs. Programs can perform arbitrary Python I/O; review before execution and compare emitted netlist with expected connectivity. |

## Evidence to retain

Archive pin IDs, circuit and fixture revisions, netlist digest, model origins, units and operating assumptions. Record schematic rule findings separately from simulated transfer and actual measurements. These project references were reviewed statically; no application, SPICE control block or equipment was operated.
