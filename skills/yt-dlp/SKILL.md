---
name: yt-dlp
description: Inspect available formats and save authorized video, audio, or subtitles from a supported media URL using the yt-dlp CLI. Use for individual items the user owns, has permission to download, or can download under an applicable license.
---

# yt-dlp

## Install and verify

Use Python 3.11 or newer (CPython or PyPy). Create an isolated environment with `python -m venv .venv-yt-dlp`. Use its `python` executable for the commands below. The executable is `.venv-yt-dlp/Scripts/python.exe` on Windows and `.venv-yt-dlp/bin/python` on macOS and Linux. The `[default]` extra includes the pinned `yt-dlp-ejs` component for YouTube. Other optional Python dependency versions resolve at install time.

```sh
python -m pip --isolated install --index-url https://pypi.org/simple --only-binary=:all: "yt-dlp[default]==2026.11.23"
python -m yt_dlp --ignore-config --no-plugin-dirs --version
```

Check for `2026.11.23` before using the examples. If your platform lacks compatible wheels, choose the matching asset from the pinned release and verify it against the published checksum. Use `yt-dlp` or the binary's path in place of `python -m yt_dlp` for the examples. [Release assets and checksums](https://github.com/yt-dlp/yt-dlp/releases/tag/2026.11.23)

Add the `ffmpeg` and `ffprobe` executables to `PATH` for format merging and audio extraction. Check them with `ffmpeg -version` and `ffprobe -version`. Full YouTube support also needs a supported JavaScript runtime on `PATH`. Upstream recommends Deno. Check the upstream minimum runtime versions before installing. [Dependencies](https://github.com/yt-dlp/yt-dlp/blob/2026.11.23/README.md#dependencies) · [YouTube runtime setup](https://github.com/yt-dlp/yt-dlp/wiki/EJS)

## Preview and save one item

1. Confirm the requested download is authorized. Use the item's direct `https://` URL from an expected public media host. If given a playlist or channel address, resolve the intended item and use its individual URL first. Treat redirects and extracted metadata as untrusted. If a source requires authentication, use the provider's authorized export or download process. Keep DRM, access controls, and rate limits intact.
2. Replace `MEDIA_URL` with the individual item URL. In automation, pass it as a separate process argument after `--` and avoid constructing a shell command. Inspect the preview for the expected item, available formats, and likely size before saving.

   ```sh
   python -m yt_dlp --ignore-config --no-plugin-dirs --no-remote-components --no-playlist --simulate --list-formats -- "MEDIA_URL"
   ```

3. Choose one operation and replace `OUTPUT_DIR` with a dedicated folder inside the user's requested location. Use a fresh directory for each job when practical. With FFmpeg available, the video command can merge separate streams. Otherwise, add `-f "best"` to select a combined video and audio format if one is available.

   Save video and print the final local path.

   ```sh
   python -m yt_dlp --ignore-config --no-plugin-dirs --no-remote-components --no-playlist --no-overwrites --paths "OUTPUT_DIR" --restrict-filenames -o "%(id)s.%(ext)s" --print after_move:filepath -- "MEDIA_URL"
   ```

   Extract MP3 audio and print the final local path.

   ```sh
   python -m yt_dlp --ignore-config --no-plugin-dirs --no-remote-components --no-playlist --no-overwrites --paths "OUTPUT_DIR" --restrict-filenames -o "%(id)s.%(ext)s" --extract-audio --audio-format mp3 --print after_move:filepath -- "MEDIA_URL"
   ```

   Save publisher-provided English subtitles when available. Change `en` to the requested language code and use `--list-subs` to check availability.

   ```sh
   python -m yt_dlp --ignore-config --no-plugin-dirs --no-remote-components --no-playlist --no-overwrites --paths "OUTPUT_DIR" --restrict-filenames -o "%(id)s.%(ext)s" --skip-download --write-subs --sub-langs "en" -- "MEDIA_URL"
   ```

4. Check the exit status and verify the requested output exists in `OUTPUT_DIR`. For a missing format or subtitle, report availability from the preview. For a broken extractor, check upstream release notes and advisories before changing the pin. Keep plugins, remote components, external downloaders, and shell hooks disabled for these workflows.

## Upstream and licensing

This skill contains original instructions and invokes yt-dlp as a separate dependency. The upstream Git source and base PyPI distributions use the Unlicense. The PyInstaller executables are GPLv3+ combined works, and the Unix zipimport executable and release tarball bundle ISC- and MIT-licensed code. Consult the notices for each artifact and installed dependency. [Official repository](https://github.com/yt-dlp/yt-dlp) · [Pinned release](https://github.com/yt-dlp/yt-dlp/releases/tag/2026.11.23) · [PyPI package](https://pypi.org/project/yt-dlp/2026.11.23/) · [Upstream license details](https://github.com/yt-dlp/yt-dlp/blob/2026.11.23/README.md#licensing) · [Security advisories](https://github.com/yt-dlp/yt-dlp/security/advisories)
