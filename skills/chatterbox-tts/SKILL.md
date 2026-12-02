---
name: chatterbox-tts
description: "Generate and verify local narration with Chatterbox TTS, including consented reference voices. Use for WAV output and controlled comparison of speech presets."
---

# Chatterbox Tts

Create a Python 3.11 virtual environment and install the reviewed checkout at the commit in UPSTREAM.md with `python -m pip install .`. Consult its pyproject.toml for dependencies and retain a platform-specific resolved lock for repeat runs. Windows wheel compatibility depends on the PyTorch build. Start with CPU for the basic smoke test or use the upstream Debian path in WSL2 if a dependency wheel is unavailable.

Check `python -c "from chatterbox.tts import ChatterboxTTS"` before loading a model. The model loader can fetch artifacts on first run. Review and pin the approved model snapshot, including its license and checkpoint format, before inference. Run with a local cache and offline Hugging Face mode after staging it. For a default-voice smoke test, load `ChatterboxTTS.from_pretrained(device="cpu")`, call `generate` with one short English sentence, then write the tensor with `torchaudio.save` at `model.sr`. Confirm the WAV is readable, nonempty and intelligible. Preserve the default watermark.

Use `audio_prompt_path` only with explicit consent from the speaker for the specific synthesis and intended distribution. Keep the reference audio local and use a default voice if consent is unclear.

[Upstream instructions](https://github.com/resemble-ai/chatterbox/blob/ab55923c27757c90cfcc407baa57dc25a7d25217/README.md)
