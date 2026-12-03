---
name: fixture-mesh-generation
description: Generate connected, dimensioned hard-surface fixture meshes and verify geometric fidelity with CAP-3D-001.
---

# Fixture mesh generation

1. Translate the structured design into dimensioned boxes in a shared Z-up Cartesian frame.
2. Join face-connected parts into a single exterior surface. Partition at the exact part boundaries, emit exposed faces, and reuse coincident exterior vertices.
3. Triangulate with consistent outward winding. Preserve openings and exterior dimensions.
4. Review orthographic silhouette overlap, bounds, edge-connected components, and topology defects. Compare candidate revisions against the active method on both development and held-out fixture families.

The [v1 recipe](versions/v1.json) encodes the exterior union. The [activation record](active.json) pins the version used by the benchmark.
