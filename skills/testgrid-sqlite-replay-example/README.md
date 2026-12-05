# SQLite replay fixture

Run from the registry root with Node.js 24.

```sh
node --test skills/testgrid-sqlite-replay-example/scripts/replay.test.mjs
```

The fixture inserts synthetic sensor events into an in-memory SQLite database. It models one capture stream with integer device ticks and a sequence used to order events on the same tick. An explicit `ORDER BY tick, seq` makes the result independent of insertion order. A composite key rejects duplicates, and the ingest transaction rolls back if any row fails.

The test also reports the available sample count before and after the trigger. A truncated capture is a separate outcome from a complete capture that passes. In a real event store, carry the stream and clock-domain identifiers in the key, record resets and missing ranges, and order across domains only with an explicit synchronization policy.
