# Portable workflow fixtures

Use generated data to verify each boundary before connecting a host adapter. The [optional fixture source](fixtures.mjs) implements these checks in memory. It has no host or device integrations.

| Workflow | Fixture specification | Host responsibility |
| --- | --- | --- |
| Document index | Apply an authoritative snapshot of relative document IDs in one transaction. Confirm changed content replaces old results and deleted documents disappear. Reject absolute, drive, and parent paths. | Verify actual document paths stay under the approved filesystem root before reading. Define freshness and watcher error policy. |
| Pointer fallback | A tracking loss produces no motion. A generated keyboard event can still move the logical cursor by one step. | Provide keyboard access and approved accessibility behavior. Verify through a usability test before supporting real events. |
| Scene evidence | Permit a read-only inspection of the supplied synthetic scene. Bind the sorted scene identity to a digest and reject writes. | Bind a real scene to the grant and verify the host adapter cannot mutate it. |
| Media review | Reject overlapping clips and captions outside clip ranges. Bind the reviewed timeline to an exact export grant. | Independently approve export or publication. Verify codecs and outputs in the target environment. |
| Browser capture | Check increasing timestamp order and hash generated frame bytes. Bind frame identity to the manifest. | Capture only an authorized surface and finalize the artifact before claiming success. |
| Scroll continuity | Map each chapter boundary to a fixed state. Interpolate continuously unless reduced motion is requested. | Use actual renderer and input tests for visual and accessibility claims. |
