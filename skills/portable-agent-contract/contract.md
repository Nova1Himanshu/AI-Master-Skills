# Portable agent contract

Keep capability identity and purpose in versioned neutral data. A capability record names its kind, static inputs, output contract, read or write scope, exact dependencies, approval conditions, compatibility and verification. Store host connections, credentials and runtime settings outside the portable bundle.

- **Skills and knowledge.** Retrieve the smallest relevant entry, its required references and attribution. Load it under the host's explicit reference flow. Do not promote a reference to an automatically discovered skill.
- **Tools and workflows.** Record stable action names and permitted data boundaries. A host chooses how to implement them. Do not transport command lines, installation flags, webhook addresses, tokens, authentication headers or host configuration. A read-only role cannot accept a write, even if it receives an apparent write approval.
- **Memory.** Carry scope, classification, retention and disclosure decisions. Move content only through a separate authorized export. Examples use synthetic values.
- **Evaluation.** Store measurement rules, immutable fixtures and evidence hashes separately from the executor. Distinguish incomplete, unavailable and negative outcomes.

Map a host event to a stable intent such as `tool.requested` or `tool.completed` only when its ordering and effect agree. An unrecognized event cannot grant an action. Keep denied, unsupported and unverified states distinct using the [decision rules](decisions.md).
