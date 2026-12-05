---
name: comfyui-heygem-preflight
description: "Review and stage a consented HeyGem avatar workflow for ComfyUI. Use to preflight frame rates, node dependencies, and Windows WSL2 or Docker requirements."
---

# Comfyui Heygem Preflight

Inspect the pinned node source before placing it in `ComfyUI/custom_nodes`. Record the ComfyUI revision and interpreter environment as well. On Windows x64, verify WSL2 and Docker are configured with `wsl --status` and `docker version`. Verify available storage and GPU passthrough separately.

Keep the node disabled until the external Duix image is pinned by digest and its content, model terms, GPU access and bind mounts have been reviewed. Do not pull or start an image solely to validate the skill. Check that source and output FPS match and use ffprobe on your own input video and audio to record duration and video frame rate. Use only footage and voice audio with explicit consent for the intended synthetic edit and distribution. When the runtime is approved, test a short local clip and verify duration, motion, audio sync and output location.

[Upstream instructions](https://github.com/billwuhao/Comfyui_HeyGem/blob/88a6b44642d9a2996671baa1eaea1a67083221ea/README.md)
