# Portable evaluation evidence

Record fixture revision and digest, candidate and target revision, runner identity, expected output, observed output, completion and independent oracle result. Attach digests from exact evidence bytes. Public reports use synthetic inputs and omit workspace paths, personal data, credentials and endpoints. Preserve correlation IDs and sequence numbers when stripping payloads.

Apply these rules consistently during replay:

- **unverified** means a required witness is missing, unreadable or lacks exact-byte integrity. A claim alone does not count.
- **contradicted** means a verified, relevant observation conflicts with a required expected value. A recorded failed oracle remains a failure even when the transport completed and the trace is intact.
- **verified** means all required witnesses match the fixture, runner, target and expected result. A valid digest confirms identity. Compare actual and expected before asserting correctness.

Use deterministic replay order from monotonically numbered fixtures. Fail closed on duplicate event IDs or missing sequences unless the protocol explicitly models them. Keep timeouts, malformed evidence, and permission denials as separate outcomes. When comparing two configurations, run matched tasks under the same budget, alternate order, and score unfamiliar and negative fixtures separately. Report exact-match correctness separately from task completion and transport reliability.
