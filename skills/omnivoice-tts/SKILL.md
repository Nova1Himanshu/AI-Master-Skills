---
name: omnivoice-tts
description: "Generate multilingual speech or design a synthetic voice locally with OmniVoice. Use for language checks, WAV export, and consented voice references."
---

# Omnivoice Tts

Check out the commit in UPSTREAM.md and use `uv sync --locked` against its lockfile. Check the PyTorch index markers first. The upstream lock selects CUDA wheels on Windows and Linux. Use the README's CPU installation route in a separate environment if CUDA is unsuitable and record the resolved dependencies.

Run `uv run --no-sync omnivoice-infer --help` for a checkpoint-free CLI check. Before synthesis, audit the selected model card and license, approve its size, and provision a pinned local snapshot. Use `omnivoice-infer` with the local snapshot in `--model`, a short `--text`, and an explicit `--output`. Check the pinned CLI help for language, device, and voice design flags. Verify the WAV is readable and listen for language and pronunciation errors. Keep any demo bound to loopback.

Prefer designed voices for tests. Use reference recordings only with the speaker's explicit consent for this synthesis and distribution. Keep reference audio local and avoid reuse beyond that consent.

[Upstream instructions](https://github.com/k2-fsa/OmniVoice/blob/4d5ed0f0621507e8aebd4560bde316549e85c553/README.md)
