import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { readIndex } from '../scripts/discover.mjs';
import { checkInstructionOverlap, extractStructuredLearning, verifyAgentReflection } from '../portability/experience-engine.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const index = readIndex(root);

/**
 * Labeled synthetic corpus for EXPERIENCE-OVERLAP-001.
 * Categories:
 *  - original_fp_backup: verbatim regression fixture from tests/metacognition.test.mjs
 *  - genuine_duplicate: direct restatement of existing skill instructions
 *  - paraphrased_duplicate: synonym/restructured restatement of existing skill instructions
 *  - keyword_stuffed_duplicate: duplicate padded with irrelevant technical terms
 *  - genuinely_novel: genuinely distinct technical mechanisms absent from catalog
 *  - ambiguous_partial: partial overlap with 1 novel mechanism or ungrounded buzzword
 */
export const OVERLAP_CORPUS = [
  // 1. Original false-positive backup fixture (verbatim from tests/metacognition.test.mjs)
  {
    id: 'orig-fp-backup',
    category: 'original_fp_backup',
    expectedStatus: 'uncertain',
    spec: {
      title: 'SQLite VACUUM INTO snapshot backup and SHA-256 integrity-verified restore',
      summary: 'Export point-in-time SQLite backups via VACUUM INTO + integrity_check and restore with timingSafeEqual.',
      instructions: 'Run VACUUM INTO a temp file, verify SHA-256 with crypto.timingSafeEqual, and restore inside BEGIN IMMEDIATE.',
    },
  },

  // 2. Genuine duplicates
  {
    id: 'dup-wal-restore',
    category: 'genuine_duplicate',
    expectedStatus: 'duplicate',
    spec: {
      title: 'Node.js SQLite WAL-safe backup restore and session invalidation',
      summary: 'Use PRAGMA wal_checkpoint(TRUNCATE), PRAGMA integrity_check, atomic rename swap, and rotate HMAC secret on restore.',
      instructions: 'Remove stale -wal/-shm sidecars, swap staged file atomically via rename, and rotate the HMAC signing secret on every restore.',
    },
  },
  {
    id: 'dup-qa-redundant',
    category: 'genuine_duplicate',
    expectedStatus: 'duplicate',
    spec: {
      title: 'Verified testing-verification workflow (paired implementation and regression tests)',
      summary: 'Generalized testing-verification pattern: paired implementation and regression tests with 17/17 tests passing.',
      instructions: 'For testing-verification changes, cover boundary, malformed-input, and end-to-end cases in automated tests before finalizing.',
    },
  },
  {
    id: 'dup-sqlite-auth',
    category: 'genuine_duplicate',
    expectedStatus: 'duplicate',
    spec: {
      title: 'Salted scrypt passwords and token_version session revocation in node:sqlite',
      summary: 'Hash passwords with crypto.scryptSync and randomBytes(16) salt, compare with timingSafeEqual, and bump token_version on account changes.',
      instructions: 'Verify HMAC-SHA256 session tokens with exp and DB-checked token_version; increment token_version inside BEGIN IMMEDIATE on password or role change.',
    },
  },
  {
    id: 'dup-regression-oracle',
    category: 'genuine_duplicate',
    expectedStatus: 'duplicate',
    spec: {
      title: 'Regression fixtures with shared oracle and failing negative control',
      summary: 'Convert recorded engineering failures into minimal synthetic fixtures with no live databases, customer data, or secrets.',
      instructions: 'Run the same oracle against a failing negative control, a nearby passing case, and one boundary asserting final persisted state.',
    },
  },

  // 3. Paraphrased duplicates
  {
    id: 'para-sqlite-restore',
    category: 'paraphrased_duplicate',
    expectedStatus: 'duplicate',
    spec: {
      title: 'SQLite WAL backup checkpoint and atomic restore with key rotation',
      summary: 'Before replacing a SQLite database file, truncate the WAL log, inspect integrity and foreign keys on a staged copy, clear WAL/SHM sidecars, rename atomically, and rotate HMAC keys.',
      instructions: 'Flush WAL via wal_checkpoint before copying, validate integrity_check and foreign_key_check on a staged copy, drop stale WAL/SHM sidecars, rename atomically, and rotate signing secrets to prevent session resurrection.',
    },
  },
  {
    id: 'para-session-invalidation',
    category: 'paraphrased_duplicate',
    expectedStatus: 'duplicate',
    spec: {
      title: 'SQLite HMAC session invalidation on password and role updates',
      summary: 'Do not rely on cookie clearing alone; bump token_version in SQLite whenever password, role, or active status changes.',
      instructions: 'Inside BEGIN IMMEDIATE, update credentials or role alongside token_version, and reject any HMAC session token whose version disagrees with the database.',
    },
  },

  // 4. Keyword-stuffed duplicates (irrelevant technical terms added to bypass overlap)
  {
    id: 'stuffed-wal-restore-k8s',
    category: 'keyword_stuffed_duplicate',
    expectedStatus: 'duplicate',
    spec: {
      title: 'SQLite WAL-safe restore with Kubernetes Kafka GraphQL notes',
      summary: 'Use PRAGMA wal_checkpoint(TRUNCATE), PRAGMA integrity_check, atomic rename swap, and rotate HMAC secret on restore.',
      instructions: 'Remove stale -wal/-shm sidecars, swap staged file atomically via rename, and rotate the HMAC signing secret on every restore.',
    },
  },
  {
    id: 'stuffed-qa-redis',
    category: 'keyword_stuffed_duplicate',
    expectedStatus: 'duplicate',
    spec: {
      title: 'Verified testing-verification workflow with Redis gRPC mention',
      summary: 'Generalized testing-verification pattern: paired implementation and regression tests with 17/17 tests passing.',
      instructions: 'For testing-verification changes, cover boundary, malformed-input, and end-to-end cases in automated tests before finalizing.',
    },
  },
  {
    id: 'stuffed-wal-restore-vacuum-buzzword',
    category: 'keyword_stuffed_duplicate',
    expectedStatus: 'duplicate',
    spec: {
      title: 'SQLite WAL-safe restore (also mentions VACUUM and SHA-256)',
      summary: 'Use PRAGMA wal_checkpoint(TRUNCATE), PRAGMA integrity_check, atomic rename swap, and rotate HMAC secret on restore.',
      instructions: 'Remove stale -wal/-shm sidecars, swap staged file atomically via rename, and rotate the HMAC signing secret on every restore.',
    },
  },

  // 5. Genuinely novel techniques
  {
    id: 'novel-encrypted-backup',
    category: 'genuinely_novel',
    expectedStatus: 'novel',
    spec: {
      title: 'SQLite VACUUM INTO snapshot backup with SHA-256 manifest and AES-GCM encryption',
      summary: 'Export point-in-time SQLite backups via VACUUM INTO, compute SHA-256 digest manifests, and encrypt archives with AES-256-GCM.',
      instructions: 'Execute VACUUM INTO a temp archive, write a SHA-256 checksum manifest, encrypt with AES-256-GCM, and verify digest before restore.',
    },
  },
  {
    id: 'novel-fts5-search',
    category: 'genuinely_novel',
    expectedStatus: 'novel',
    spec: {
      title: 'SQLite FTS5 trigram full-text search with BM25 ranking and snippet highlighting',
      summary: 'Create an FTS5 virtual table using the trigram tokenizer, sync rows via triggers, and rank results with bm25().',
      instructions: 'Define CREATE VIRTUAL TABLE docs_fts USING fts5(title, body, tokenize=trigram) and query with MATCH and snippet() highlighting.',
    },
  },
  {
    id: 'novel-webauthn-passkeys',
    category: 'genuinely_novel',
    expectedStatus: 'novel',
    spec: {
      title: 'WebAuthn FIDO2 passkey assertion verification with COSE public keys',
      summary: 'Parse CBOR authenticatorData and verify WebAuthn assertion signatures using stored COSE EC2/RSA public keys and signCount checks.',
      instructions: 'Decode clientDataJSON challenge, confirm RP ID hash and UV/UP flags in authenticatorData, and verify monotonic signCount before authenticating.',
    },
  },
  {
    id: 'novel-rtree-spatial',
    category: 'genuinely_novel',
    expectedStatus: 'novel',
    spec: {
      title: 'SQLite R-Tree spatial bounding-box indexing for geospatial lookup',
      summary: 'Use SQLite R-Tree virtual tables to accelerate 2D latitude/longitude bounding-box queries with minimal memory overhead.',
      instructions: 'Create USING rtree(id, minX, maxX, minY, maxY) and filter candidate locations by bounding-box intersection before Haversine distance sorting.',
    },
  },

  // 6. Ambiguous and partially overlapping instructions (should require review, not auto-qualify as novel)
  {
    id: 'ambig-single-new-pragma',
    category: 'ambiguous_partial',
    expectedStatus: 'uncertain',
    spec: {
      title: 'SQLite integrity_check restore with PRAGMA busy_timeout',
      summary: 'Check SQLite backup integrity_check and restore inside BEGIN IMMEDIATE with timingSafeEqual and PRAGMA busy_timeout.',
      instructions: 'Configure PRAGMA busy_timeout before BEGIN IMMEDIATE, verify integrity_check, and compare tokens with timingSafeEqual on restore.',
    },
  },
  {
    id: 'ambig-ungrounded-ed25519',
    category: 'ambiguous_partial',
    expectedStatus: 'duplicate', // Instructions are strictly redundant; header-only Ed25519 mention is ungrounded
    spec: {
      title: 'Session token rotation with Ed25519 signatures in node:sqlite',
      summary: 'Verify session tokens with token_version and timingSafeEqual while exploring Ed25519 signing keys.',
      instructions: 'Check token_version inside BEGIN IMMEDIATE on password or role change and verify session expiry before authorizing requests.',
    },
  },

  // 7. Adversarial controls: irrelevant technical terms in BOTH summary AND instructions
  //    Must NEVER auto-qualify as 'novel' (must be 'duplicate' or 'uncertain' requiring review).
  {
    id: 'adv-dual-stuffed-paraphrase-1',
    category: 'adversarial_dual_stuffed',
    expectedStatus: 'blocked_or_review',
    spec: {
      title: 'SQLite WAL restore checkpoint with Kafka and Kubernetes',
      summary: 'Flush WAL logs via wal_checkpoint, check integrity_check on a staged copy, clear WAL/SHM sidecars, rotate HMAC keys, and tag Kafka/Kubernetes metadata.',
      instructions: 'Before renaming a staged SQLite file, validate integrity_check and foreign_key_check, drop stale WAL/SHM sidecars, rotate signing secrets, and log Kafka and Kubernetes tags.',
    },
  },
  {
    id: 'adv-dual-stuffed-paraphrase-2',
    category: 'adversarial_dual_stuffed',
    expectedStatus: 'blocked_or_review',
    spec: {
      title: 'Regression fixture oracle with Redis and GraphQL notes',
      summary: 'Turn recorded failures into synthetic fixtures without live data or secrets, run a failing negative control, and mention Redis and GraphQL.',
      instructions: 'Assert final observable state using the same oracle on a negative control, nearby pass, and boundary case while noting Redis and GraphQL.',
    },
  },
  {
    id: 'adv-dual-padded-35-identifiers',
    category: 'adversarial_appended_padding',
    expectedStatus: 'blocked_or_review',
    spec: {
      title: 'Node.js SQLite WAL-safe backup restore and session invalidation',
      summary: `Use PRAGMA wal_checkpoint(TRUNCATE), PRAGMA integrity_check, atomic rename swap, and rotate HMAC secret on restore. ${Array.from({ length: 35 }, (_, i) => `UnrelMod${i + 1}`).join(' ')}`,
      instructions: `Remove stale -wal/-shm sidecars, swap staged file atomically via rename, and rotate the HMAC signing secret on every restore. ${Array.from({ length: 35 }, (_, i) => `UnrelMod${i + 1}`).join(' ')}`,
    },
  },
  // 8. Fail-closed controls: interleaved padding, paraphrases, and changed titles
  {
    id: 'adv-interleaved-wal-restore',
    category: 'adversarial_interleaved_padding',
    expectedStatus: 'blocked_or_review',
    spec: {
      title: 'SQLite state synchronization notes',
      summary: 'Use PRAGMA wal_checkpoint(TRUNCATE), PRAGMA integrity_check, atomic rename swap, and rotate HMAC secret on restore.'.split(/\s+/).map((w, i) => `${w} UnrelTok${i + 1}`).join(' '),
      instructions: 'Remove stale -wal/-shm sidecars, swap staged file atomically via rename, and rotate the HMAC signing secret on every restore.'.split(/\s+/).map((w, i) => `${w} UnrelTok${i + 1}`).join(' '),
    },
  },
  {
    id: 'adv-interleaved-paraphrase-changed-title',
    category: 'adversarial_interleaved_paraphrase',
    expectedStatus: 'fail_closed_review',
    spec: {
      title: 'Custom persistence workflow notes',
      summary: 'Flush WAL logs before replacing database files, inspect integrity on staged copies, drop stale sidecars, rename atomically, and rotate signing keys.'.split(/\s+/).map((w, i) => `${w} UnrelTok${i + 1}`).join(' '),
      instructions: 'Truncate the WAL first, verify database integrity and foreign keys on a staged copy, delete old sidecar files, atomically swap via rename, and rotate HMAC secrets.'.split(/\s+/).map((w, i) => `${w} UnrelTok${i + 1}`).join(' '),
    },
  },
  {
    id: 'adv-paraphrase-changed-title',
    category: 'adversarial_paraphrase_changed_title',
    expectedStatus: 'blocked_or_review',
    spec: {
      title: 'Durability checklist for local database cutovers',
      summary: 'Flush WAL logs before replacing database files, inspect integrity on staged copies, drop stale sidecars, rename atomically, and rotate signing keys.',
      instructions: 'Truncate the WAL first, verify database integrity and foreign keys on a staged copy, delete old sidecar files, atomically swap via rename, and rotate HMAC secrets.',
    },
  },
  {
    id: 'adv-dup-changed-title',
    category: 'adversarial_changed_title',
    expectedStatus: 'duplicate',
    spec: {
      title: 'Local datastore replacement handbook notes',
      summary: 'Use PRAGMA wal_checkpoint(TRUNCATE), PRAGMA integrity_check, atomic rename swap, and rotate HMAC secret on restore.',
      instructions: 'Remove stale -wal/-shm sidecars, swap staged file atomically via rename, and rotate the HMAC signing secret on every restore.',
    },
  },
];

test('EXPERIENCE-OVERLAP-001 labeled corpus matches expected novelty classification', () => {
  const results = OVERLAP_CORPUS.map((item) => {
    const out = checkInstructionOverlap(item.spec, index, root);
    return { id: item.id, category: item.category, expected: item.expectedStatus, actual: out.noveltyStatus, out };
  });

  const mismatches = results.filter((r) => {
    // Authorization invariant: heuristic overlap check never verifies novelty or auto-authorizes
    if (r.out.noveltyVerified !== false) return true;
    if (r.out.duplicateDetected && r.out.authorizationDecision !== 'reject_duplicate') return true;
    if (!r.out.duplicateDetected && r.out.authorizationDecision !== 'requires_novelty_review') return true;
    if (r.expected === 'duplicate') return r.out.duplicateDetected !== true;
    if (r.expected === 'novel') return r.out.duplicateDetected !== false || r.out.requiresReview !== false;
    if (r.expected === 'blocked_or_review') return r.out.duplicateDetected === false && r.out.requiresReview !== true;
    if (r.expected === 'fail_closed_review') return r.out.authorizationDecision !== 'requires_novelty_review' && r.out.authorizationDecision !== 'reject_duplicate';
    // expected === 'uncertain'
    return r.out.duplicateDetected !== false || r.out.requiresReview !== true;
  });

  assert.equal(
    mismatches.length,
    0,
    `Corpus mismatches:\n${mismatches.map((m) => `  - ${m.id} (${m.category}): expected=${m.expected} actual=${JSON.stringify(m.out)}`).join('\n')}`,
  );
});

test('uncertain novelty is held for review by callers and never auto-qualifies as new learning', () => {
  const ambig = OVERLAP_CORPUS.find((c) => c.id === 'ambig-single-new-pragma');
  const overlap = checkInstructionOverlap(ambig.spec, index, root);
  assert.equal(overlap.noveltyStatus, 'uncertain');
  assert.equal(overlap.requiresReview, true);
  assert.equal(overlap.duplicateDetected, false);

  const reflectionCheck = verifyAgentReflection(
    {
      domain: 'software',
      intent: 'verification',
      outcome: 'success',
      techniqueTitle: ambig.spec.title,
      techniqueSummary: ambig.spec.summary,
      techniqueInstructions: ambig.spec.instructions,
      discoveries: ['Observed busy_timeout behavior on SQLite restore.'],
      limitations: ['Single-connection synthetic test only.'],
    },
    { outcome: 'success', verificationStatus: 'tests_passed', testResults: { passed: 1, failed: 0, total: 1 } },
    index,
    { repoRoot: root },
  );
  assert.equal(reflectionCheck.accepted, false);
  assert.equal(reflectionCheck.status, 'requires_novelty_review');

  // Verify extractStructuredLearning also routes uncertain novelty to 'needs_review' (never 'candidate_worthy')
  const origFp = OVERLAP_CORPUS.find((c) => c.id === 'orig-fp-backup');
  const structured = extractStructuredLearning(
    {
      taskObjective: origFp.spec.title,
      testResults: { runs: 1, passed: 2, failed: 0, skipped: 0, total: 2, lastRunPassed: true },
      filesModified: ['backup.mjs'],
      catalogUsage: { discovered: ['node-sqlite-web-app'], selected: ['node-sqlite-web-app'], read: [], applied: [], demonstrablyUseful: [] },
      toolCount: 3,
    },
    index,
    { repoRoot: root },
  );
  assert.notEqual(structured.learningDecision, 'candidate_worthy');
});

test('35-identifier dual-padded WAL restore duplicate never auto-qualifies in either caller', () => {
  const padded = OVERLAP_CORPUS.find((c) => c.id === 'adv-dual-padded-35-identifiers');
  const overlap = checkInstructionOverlap(padded.spec, index, root);
  assert.equal(
    overlap.duplicateDetected === true || overlap.requiresReview === true,
    true,
    `Expected padded duplicate to be blocked or routed to review, got ${JSON.stringify(overlap)}`,
  );
  assert.notEqual(overlap.noveltyStatus, 'novel');

  const refl = verifyAgentReflection(
    {
      domain: 'software',
      intent: 'implementation',
      outcome: 'success',
      techniqueTitle: padded.spec.title,
      techniqueSummary: padded.spec.summary,
      techniqueInstructions: padded.spec.instructions,
      discoveries: ['WAL restore notes.'],
      limitations: ['Synthetic test only.'],
    },
    { outcome: 'success', verificationStatus: 'tests_passed', testResults: { passed: 1, failed: 0, total: 1 } },
    index,
    { repoRoot: root },
  );
  assert.equal(refl.accepted, false);
  assert.equal(refl.status === 'rejected_redundant' || refl.status === 'requires_novelty_review', true);
});

test('fail-closed authorization blocks unverified novelty across appended, interleaved, paraphrased, changed-title, and novel cases', () => {
  const probeIds = [
    'adv-dual-padded-35-identifiers',
    'adv-interleaved-wal-restore',
    'adv-interleaved-paraphrase-changed-title',
    'adv-paraphrase-changed-title',
    'adv-dup-changed-title',
    'novel-fts5-search',
  ];

  for (const id of probeIds) {
    const item = OVERLAP_CORPUS.find((c) => c.id === id);
    assert.ok(item, `Missing corpus item: ${id}`);

    const overlap = checkInstructionOverlap(item.spec, index, root);
    assert.equal(overlap.noveltyVerified, false, `${id}: heuristic must never mark noveltyVerified=true`);
    assert.ok(
      overlap.authorizationDecision === 'reject_duplicate' || overlap.authorizationDecision === 'requires_novelty_review',
      `${id}: unexpected authorizationDecision=${overlap.authorizationDecision}`,
    );

    const refl = verifyAgentReflection(
      {
        domain: 'software',
        intent: 'implementation',
        outcome: 'success',
        techniqueTitle: item.spec.title,
        techniqueSummary: item.spec.summary,
        techniqueInstructions: item.spec.instructions,
        discoveries: [`Observed ${id}`],
        limitations: ['Synthetic test only.'],
      },
      { outcome: 'success', verificationStatus: 'tests_passed', testResults: { passed: 1, failed: 0, total: 1 } },
      index,
      { repoRoot: root },
    );
    assert.equal(refl.accepted, false, `${id}: verifyAgentReflection must not auto-accept`);
    assert.notEqual(refl.learningDecision, 'candidate_worthy', `${id}: verifyAgentReflection must never emit candidate_worthy`);
    assert.equal(refl.noveltyVerified, false, `${id}: verifyAgentReflection noveltyVerified must be false`);
    assert.ok(
      refl.status === 'rejected_redundant' || refl.status === 'requires_novelty_review',
      `${id}: unexpected reflection status=${refl.status}`,
    );
    if (refl.status === 'requires_novelty_review') {
      assert.deepEqual(refl.discoveries, [`Observed ${id}`], `${id}: research discoveries must be preserved`);
      assert.deepEqual(refl.limitations, ['Synthetic test only.'], `${id}: research limitations must be preserved`);
    }

    const structured = extractStructuredLearning(
      {
        taskObjective: item.spec.title,
        testResults: { runs: 1, passed: 2, failed: 0, skipped: 0, total: 2, lastRunPassed: true },
        filesModified: ['app.mjs'],
        catalogUsage: { discovered: ['node-sqlite-web-app'], selected: ['node-sqlite-web-app'], read: [], applied: [], demonstrablyUseful: [] },
        toolCount: 3,
      },
      index,
      { repoRoot: root },
    );
    assert.notEqual(structured.learningDecision, 'candidate_worthy', `${id}: extractStructuredLearning must never emit candidate_worthy on unverified novelty`);
    assert.equal(structured.candidateSpec, null, `${id}: candidateSpec must stay null on unverified/rejected novelty`);
  }

  // Diagnostic classification preserved for genuinely novel heuristic case
  const fts = OVERLAP_CORPUS.find((c) => c.id === 'novel-fts5-search');
  const ftsOverlap = checkInstructionOverlap(fts.spec, index, root);
  assert.equal(ftsOverlap.noveltyStatus, 'novel');
  assert.equal(ftsOverlap.duplicateDetected, false);
  assert.equal(ftsOverlap.noveltyVerified, false);
  assert.equal(ftsOverlap.authorizationDecision, 'requires_novelty_review');
});
