---
name: handy-local-dictation
description: "Transcribe speech locally into Windows and other desktop apps with Handy. Use to set up push-to-talk, verify offline transcription, or troubleshoot recording and paste."
---

# Handy Local Dictation

Use the source revision in UPSTREAM.md. On Windows, use a short checkout path to accommodate native builds. Install the prerequisites in the pinned BUILD.md, run `bun install --frozen-lockfile`, then `bun run tauri build`. For a binary install, match the official release to the pinned source before using it.

In Handy, choose a microphone, select an approved transcription model, then assign a push-to-talk shortcut. Set the language or use auto-detection if the selected model supports it. Choose whether to keep transcript history and which paste mode to use. Download model files only after checking the model's terms and getting permission for the download. Use non-sensitive test speech for initial setup.

Focus a plain-text editor, dictate a short sentence, and confirm it appears as expected. Repeat after disconnecting the network once a model is installed. If an elevated Windows app is the paste target, test against an ordinary editor first and check History for the transcript.

[Upstream instructions](https://github.com/cjpais/Handy/blob/e95d488805ed95268f5f0e7482b806c4d9851d51/README.md)
