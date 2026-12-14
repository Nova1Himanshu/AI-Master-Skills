# FOUNDATION-005 scalability

## Reproduce the measurements

Install the pinned dependencies with `npm ci --ignore-scripts` in a clean checkout of each revision. Run both on the same idle host and local filesystem with the same Node and Git versions. Use the **same harness checkout** for both runs. The `TARGET` argument selects which implementation the harness imports. Redirect stdout to separate JSONL files.

```text
node <harness>/tests/task-state.bench.mjs <baseline-checkout> all
node <harness>/tests/task-state.bench.mjs <candidate-checkout> all
```

`npm run task:benchmark` runs registry operations and one checkpoint-only burst. Use `npm run task:benchmark -- . catalog`, `registry`, `claims`, `contention` or `all` to select a workload. `all` takes several minutes and should run without competing workloads. The fixtures use temporary local Git repositories, generated indexes and SQLite files. The fixture runs locally and uses the catalog in read-only mode.

The paired runs use the `d10cd3ebdb1fd1076dc8f757ca1250127450bf2e` baseline, the implementation at `2c1d86ae9ca2b1f7c3a4f7fbb20fd18992b093eb` and the harness at `e9d13eaa9e08219e41204f2ff4ad7d31625e6122`. Both runs used Ubuntu 26.04.1 on WSL2, a local Linux filesystem, Node 22.22.0, SQLite 3.50.4, 12 available logical CPUs and 7.6 GiB available guest memory. A Windows exploratory catalog run overlapped part of the baseline read. The fine-grained timings are single-run observations.

- Each catalog case, routine registry operation and claim case has 20 timed samples after two warmups. Restore and export have nine timed samples. Percentiles use nearest rank, so p99 equals the maximum in these small cases.
- Catalog timings cover a warm Node process reading, parsing, validating the index envelope and ranking on every sample. They exclude CLI launch and output formatting. Each timed restore includes initializing a fresh database. The 1,000–10,000-entry fixtures cycle through the real 284-entry catalog with distinct names, retaining the original metadata and resource shapes.
- Claim timings include `BEGIN IMMEDIATE` and synchronous Git and filesystem validation. Git wall time includes child startup. `beginImmediateMs` measures elapsed time in individual `BEGIN IMMEDIATE` calls, including SQLite overhead. CPU time covers the measured Node processes. Peak RSS is the largest process's lifetime peak. It can include earlier cases. Linux I/O counters report bytes passed to system calls and storage bytes attributed to the process by `/proc`; they do not measure whole-device traffic. Windows emits `io: null`.
- The concurrency fixtures checkpoint different records in one 1,000-record database. Reported throughput counts first-attempt checkpoint commits and includes the lock delay. Worker startup and recovery retries are excluded. Process counts describe contending clients. Crash probes add a separate lock holder and later a fresh recovery process.

## Results

### Catalog

All 12 result hashes matched, including result order and returned resource metadata.

| Entries | Query | Baseline p50 / p95 / p99 (ms) | Candidate p50 / p95 / p99 (ms) | Rank p50 before → after (ms) |
| ---: | --- | ---: | ---: | ---: |
| 284 | match | 71.4 / 83.1 / 88.6 | 49.4 / 58.4 / 62.3 | 41.1 → 26.3 |
| 284 | miss | 62.3 / 77.5 / 77.7 | 66.6 / 80.1 / 87.1 | 34.3 → 34.6 |
| 284 | filter | 48.2 / 52.7 / 56.2 | 31.3 / 37.8 / 38.0 | 15.8 → 0.971 |
| 1000 | match | 301.8 / 367.1 / 380.8 | 267.4 / 307.1 / 328.6 | 151.9 → 120.4 |
| 1000 | miss | 307.9 / 367.0 / 373.6 | 265.3 / 344.5 / 373.6 | 152.9 → 128.9 |
| 1000 | filter | 217.2 / 249.8 / 268.5 | 135.0 / 171.0 / 192.3 | 51.8 → 3.6 |
| 5000 | match | 1500.7 / 1829.0 / 1841.7 | 1249.5 / 1518.5 / 1679.0 | 673.2 → 527.0 |
| 5000 | miss | 1641.4 / 2297.0 / 2600.0 | 1445.0 / 1693.6 / 1819.2 | 634.9 → 573.8 |
| 5000 | filter | 876.4 / 1113.6 / 1143.0 | 877.6 / 1139.1 / 1148.2 | 185.5 → 25.8 |
| 10000 | match | 2743.8 / 3235.6 / 3405.5 | 3039.3 / 3251.5 / 3337.0 | 1224.7 → 1350.5 |
| 10000 | miss | 2702.4 / 2955.6 / 3051.2 | 2987.0 / 3434.6 / 3711.9 | 1225.5 → 1326.3 |
| 10000 | filter | 1913.0 / 2191.2 / 2331.3 | 1592.7 / 2002.2 / 2044.8 | 430.6 → 47.7 |

At 10,000 entries, the 130.8 MiB index took 1534.5 ms median to read and parse on the candidate filter. Filter CPU across 20 samples fell from 49.4 to 42.9 s. The 20 samples read 2.74 GB through system calls with 0 bytes attributed to storage reads. The parent process reached 1672.9 MiB lifetime peak RSS by this case.

### Registry record count

Median milliseconds before → after. The runtime registry and its transactions are identical across the two revisions. Differences here reflect run variability.

| Records | Show | Create | Checkpoint | List | Export | Restore |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 100 | 0.035 → 0.038 | 38.5 → 38.9 | 0.230 → 0.254 | 2.1 → 2.3 | 2.9 → 2.7 | 6.2 → 8.4 |
| 1000 | 0.029 → 0.029 | 38.1 → 37.7 | 0.199 → 0.204 | 12.5 → 14.4 | 21.6 → 23.8 | 37.0 → 37.6 |
| 10000 | 0.017 → 0.017 | 42.4 → 43.4 | 0.205 → 0.186 | 135.6 → 132.1 | 230.2 → 199.9 | 310.8 → 299.6 |

The 10,000-record checkpoint-free database was 6.7 MiB. Across the eight-client burst, client CPU totaled 203.5 ms and the highest client peak RSS was 58.0 MiB. Clients recorded 4.8 MiB of logical writes and 0.0 MiB of storage writes attributed to those processes.

### Writer claims and contention

| Existing reservations | Baseline claim p50 / p95 / p99 (ms) | Candidate claim p50 / p95 / p99 (ms) | Git calls per claim | Candidate mean Git wall time (ms) |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 45.5 / 52.3 / 52.8 | 46.8 / 52.0 / 63.4 | 5 | 43.8 |
| 8 | 117.6 / 127.1 / 128.3 | 106.5 / 129.9 / 136.8 | 13 | 99.4 |
| 24 | 239.4 / 262.1 / 272.6 | 226.2 / 250.5 / 252.4 | 29 | 210.0 |
| 50 | 432.6 / 475.2 / 478.4 | 435.7 / 499.7 / 528.8 | 55 | 417.7 |

Checkpoint latency and SQLite lock acquisition on the candidate. Throughput and timeouts are shown for both revisions. The mixed case has 50 existing reservations, one additional writer claiming, and three checkpoint workers.

| Workload | Processes | Checkpoint p50 / p95 / p99 (ms) | Lock acquisition p50 / p95 / p99 (ms) | Updates/s before → after | Timeouts / attempts before → after |
| --- | ---: | ---: | ---: | ---: | ---: |
| checkpoints | 1 | 0.453 / 3.9 / 8.5 | 0.020 / 0.092 / 0.176 | 1200.4 → 666.8 | 0 / 32 → 0 / 32 |
| checkpoints | 2 | 0.238 / 6.4 / 17.6 | 0.012 / 3.6 / 11.0 | 1438.2 → 1202.5 | 0 / 64 → 0 / 64 |
| checkpoints | 4 | 0.229 / 1.5 / 38.5 | 0.011 / 0.041 / 34.2 | 1492.8 → 1722.3 | 0 / 128 → 0 / 128 |
| checkpoints | 8 | 0.372 / 20.6 / 60.3 | 0.015 / 18.9 / 54.8 | 1231.4 → 1502.3 | 0 / 256 → 0 / 256 |
| mixed | 4 | 0.353 / 2.6 / 538.4 | 0.016 / 0.132 / 532.9 | 170.3 → 171.0 | 0 / 96 → 0 / 96 |
| crash | 4 | 0.300 / 2.3 / 539.1 | 0.012 / 0.061 / 533.6 | 195.4 → 194.6 | 0 / 128 → 0 / 128 |
| busy-timeout | 1 | 5027.7 / 5027.7 / 5027.7 | 5023.4 / 5023.4 / 5023.4 | 0.0 → 0.0 | 1 / 1 → 1 / 1 |

A separate Windows run (Node 24.22.3, SQLite 3.54.1, 12 logical CPUs) completed all 480 checkpoint-only attempts. At eight clients, checkpoint p99 was 1,057 ms and lock acquisition p99 was 1,047 ms. With 50 active reservations, the mixed claim took 6,593 ms. Three of 96 competing checkpoint attempts timed out (3.1%). All three succeeded with a fresh worker and the current revision. Mixed throughput was 12.8 first-attempt updates/s. The interrupted transaction also rolled back and resumed successfully.

## Operating envelope

- **Catalog.** On this host, p95 across the three query shapes stayed below 81 ms at 284 entries and below 345 ms at 1,000. At 5,000 entries, filter ranking improved while end-to-end latency was flat. At 10,000, text-search p50 was about 11% slower end to end in the candidate run. Ranking those same 10,000 entries on one parsed index, with alternating run order and ten samples per revision, took 1,278 → 1,129 ms median. Index read and parse costs still dominate filter queries and account for over a second per 10,000-entry text query.
- **Registry records.** For the tested record shape, point reads and checkpoints stayed below 1 ms p99 at 10,000 records on Ubuntu. Reserve time and memory for list, export and restore, which process the whole data set and can grow with longer histories.
- **Writer contention.** Checkpoint-only bursts completed with zero timeouts at all tested Ubuntu process counts. At eight processes p99 was 60 ms on the candidate. With 50 existing reservations, the mixed workload reached 533 ms p99 lock acquisition and 171 updates/s. Plan for retries as active writer count and local Git latency grow. On a busy response, read the current revision before retrying. The five-second busy timeout applies to SQLite lock acquisition. Observed wall time can exceed that setting. For latency-sensitive checkpoints on Windows, treat a 50-reservation mixed workload as a saturation case.

Catalog discovery avoids generating search tokens for filters without terms and scores each entry/resource pair in a single pass. It retains existing ranking, result limits and host independence. JSON read and parse still scale with the size of the index. The change keeps the existing catalog format and requires no cache invalidation.

Writer grants still perform live binding and directory-identity checks while holding the write lock. The transaction also rechecks the proposed owner before commit. One Git subprocess per existing reservation accounted for most of the measured claim cost. Moving checks earlier or reusing identities across grants would remove live evidence that the ownership invariant depends on. SQLite's serialized writes and the linear claim scan remain FOUNDATION-005 debt. Full list, restore and export process the entire record set. Their growth was measurable at 10,000 records. The fixture closes handles and removes its temporary databases and worktrees. RSS and cleanup observations cover the fixture lifetime.

In contention and crash probes, final exported records were compared field for field and their storage and record integrity checks passed. The stopped worker had written inside an open transaction. Its prior record survived and a fresh worker successfully retried. The deliberate five-second timeout was recovered by reading the current record and retrying with that revision. Two competing writer claims on one checkout granted ownership exactly once. These are local, cooperating-client checks. The [ownership policy](task-state.md#interruptions-and-concurrency) describes limits involving direct filesystem access and external mutation.
