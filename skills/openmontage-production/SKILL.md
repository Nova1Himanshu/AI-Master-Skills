---
name: openmontage-production
description: Set up a pinned OpenMontage checkout and plan, inspect, and verify a video production pipeline. Use for a local render preflight, provider selection, or a staged OpenMontage production.
---

# OpenMontage production

1. Fetch the commit in UPSTREAM.md to a separate shallow checkout. Read the [setup guide](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/README.md) and [provider documentation](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/docs/PROVIDERS.md). On Windows use Python in a venv and PowerShell activation or invoke the venv interpreter directly. Install from the pinned dependency manifests for the chosen pipeline. Use the committed Node lockfile where present and record the resolved Python package versions for repeat runs.
2. Verify Python, Node, FFmpeg, and ffprobe before provisioning any backend. From the checkout run the registry discovery and support-envelope inspection in the README. Read the matching [pipeline definition directory](https://github.com/OpenMontageInc/OpenMontage/tree/2e003e65fa99a0f329478a2c1cdcf26bc481933a/pipeline_defs) to find the stage requirements, then choose the smallest workflow that meets the brief.
3. Plan the storyboard, aspect ratio, duration, media rights, and max spend. Use generated local test inputs before sending real media externally. Confirm provider access and cost before paid calls. For voice or likeness synthesis, require explicit consent for the use and distribution. Check the license of each model snapshot and media asset separately and pin exact revisions before downloading.
4. Render a short draft. Check dimensions, frame rate, audio streams, and duration with ffprobe, then watch the transitions and check speech intelligibility and sync. Save the chosen provider, inputs, versions, rights and output location with the project.
5. Keep the AGPL license and notices when redistributing covered source. If distributing modified covered code, include the modification notices and corresponding source under the applicable terms. A modified covered program offered for remote network interaction must offer that source to its users as required by section 13.

[Upstream license](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/LICENSE)
