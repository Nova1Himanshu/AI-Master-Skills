---
name: ollama-local
description: Inspect an existing Ollama installation and test local model inference from Windows PowerShell or the loopback HTTP API.
---

# Ollama local inference

Use the project's existing Ollama installation and model configuration. For a fresh Windows environment, use the official [v0.40.19 release](https://github.com/ollama/ollama/releases/tag/v0.40.19). Pick the artifact for the host architecture and verify any published checksums before installation. The Windows desktop app usually starts the server automatically.

## Verify the local service

Run from PowerShell against the default loopback listener. Ask for the intended loopback port if the project uses a custom port. Start the installed application if it is stopped. Start a separate server only when the existing installation is configured for that use.

```powershell
$ollamaBase = 'http://127.0.0.1:11434'
Invoke-RestMethod "$ollamaBase/api/version" -TimeoutSec 5
$ollamaModels = @( (Invoke-RestMethod "$ollamaBase/api/tags" -TimeoutSec 5).models )
$ollamaModels | Select-Object name, digest, size
```

For a smoke test, select a requested installed local model from that inventory. Record its exact tag and digest for repeatability. If the inventory is empty, identify the model and its download size before obtaining it. Keep the listener on loopback for local work and use a benign test prompt.

```powershell
$ollamaModel = '<exact installed tag from /api/tags>'
if ($ollamaModel -notin $ollamaModels.name) { throw 'Choose an installed model tag.' }
if ($ollamaModel -match '(:cloud|-cloud)$') { throw 'Choose a local model.' }
$ollamaBody = @{
    model = $ollamaModel
    stream = $false
    messages = @(@{ role = 'user'; content = 'Reply with the word ready.' })
} | ConvertTo-Json -Depth 5 -Compress
$ollamaReply = Invoke-RestMethod "$ollamaBase/api/chat" -Method Post -ContentType 'application/json' -Body $ollamaBody -TimeoutSec 120
if (!$ollamaReply.done -or !$ollamaReply.message.content) { throw 'No completed model response.' }
$ollamaReply.message.content
```

For strict offline use, confirm the service is configured with cloud features disabled before sending actual project data. For a service startup error, inspect the Windows log location and check whether another process owns the requested port. Distinguish an unreachable server from a reachable server with no installed models.

Read the pinned [Windows guide](https://github.com/ollama/ollama/blob/07798c63ed74a0ec8bfec0d825b01df8350f9bdc/docs/windows.mdx) or [API reference](https://github.com/ollama/ollama/blob/07798c63ed74a0ec8bfec0d825b01df8350f9bdc/docs/api.md) when the default workflow does not match the project.
## Retained documentation

Read the pinned [API reference](docs/api.md), [Windows guide](docs/windows.mdx), [CLI documentation](docs/cli.mdx), or [Modelfile guide](docs/modelfile.mdx). The catalog also exposes integration and capability guides. Inspect each integration’s data flow before enabling network or cloud features. Use the [upstream README](upstream/README.md) and pinned commit to locate the original software.
