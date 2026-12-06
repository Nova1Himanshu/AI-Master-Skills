# Permission and provider decisions

Make the following checks in order. Run only the first matching outcome.

1. Return **unsupported** for an unknown action or an event the selected host cannot map.
2. Return **denied** when any of role, action, candidate revision or target revision differ from the grant, or the requested scope exceeds the role. Read-only roles may inspect but never mutate. An observer can use internal run memory. Project memory or external disclosure exceeds the observer role.
3. Return **unverified** for missing evidence or bytes that do not match the supplied evidence digest.
4. Return **recorded** after a valid permission and evidence check. Preserve the underlying outcome even when the recorded attempt failed.

For a bounded model response, reject unexpected tool calls, timeouts, byte-limit violations, malformed JSON and a well-formed value that fails the expected schema. Record input and output token counts only when the provider reports them. Treat the model and runtime as separate dependencies, with independent identity and license checks.
