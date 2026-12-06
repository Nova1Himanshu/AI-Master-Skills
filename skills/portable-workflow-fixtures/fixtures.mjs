import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const digest = (data) => createHash('sha256').update(data).digest('hex');
const documentKey = /^(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.txt$/;

export function documentIndex() {
  const db = new DatabaseSync(':memory:');
  db.exec('CREATE TABLE documents (id TEXT PRIMARY KEY, body TEXT NOT NULL)');
  const insert = db.prepare('INSERT INTO documents (id, body) VALUES (?, ?)');
  const query = db.prepare('SELECT id FROM documents WHERE instr(body, ?) > 0 ORDER BY id');
  return {
    replace(records) {
      if (records.some(({ id, body }) => !documentKey.test(id) || typeof body !== 'string') || new Set(records.map(({ id }) => id)).size !== records.length) throw new Error('Invalid document fixture');
      db.exec('BEGIN');
      try {
        db.exec('DELETE FROM documents');
        for (const { id, body } of records) insert.run(id, body);
        db.exec('COMMIT');
      } catch (error) { db.exec('ROLLBACK'); throw error; }
    },
    find(term) { return query.all(term).map(({ id }) => id); },
    close() { db.close(); },
  };
}

export function pointerDelta(event) {
  if (event.kind === 'keyboard') {
    switch (event.key) {
      case 'ArrowLeft': return [-1, 0];
      case 'ArrowRight': return [1, 0];
      case 'ArrowUp': return [0, -1];
      case 'ArrowDown': return [0, 1];
      default: return null;
    }
  }
  if (event.kind === 'motion' && event.tracking === true && Number.isFinite(event.dx) && Number.isFinite(event.dy)) return [event.dx, event.dy];
  return null;
}

export function sceneEvidence(action, sceneIds) {
  if (action !== 'scene.inspect') return { status: 'denied' };
  if (!Array.isArray(sceneIds) || sceneIds.some((id) => typeof id !== 'string' || !id) || new Set(sceneIds).size !== sceneIds.length) return { status: 'unverified' };
  return { status: 'recorded', sha256: digest(JSON.stringify([...sceneIds].sort())) };
}

const interval = (start, end) => Number.isSafeInteger(start) && Number.isSafeInteger(end) && start >= 0 && end > start;

export function reviewTimeline(clips, grant) {
  if (!Array.isArray(clips) || !clips.length) return { status: 'invalid' };
  let last = 0;
  const normalized = [];
  for (const { id, start, end, captions } of clips) {
    if (typeof id !== 'string' || !id || !interval(start, end) || start < last || !Array.isArray(captions) || captions.some((cue) => !interval(cue.start, cue.end) || cue.start < start || cue.end > end || typeof cue.text !== 'string')) return { status: 'invalid' };
    last = end;
    normalized.push({ id, start, end, captions: captions.map(({ start, end, text }) => ({ start, end, text })) });
  }
  const sha256 = digest(JSON.stringify(normalized));
  return { status: grant === sha256 ? 'authorized' : 'reviewed', sha256 };
}

export function captureEvidence(frames) {
  const metadata = [];
  let last = -1;
  for (const { milliseconds, bytes } of frames) {
    if (!Number.isSafeInteger(milliseconds) || milliseconds <= last || !(bytes instanceof Uint8Array)) return { status: 'invalid' };
    last = milliseconds;
    metadata.push({ milliseconds, sha256: digest(bytes) });
  }
  if (!metadata.length) return { status: 'invalid' };
  return { status: 'recorded', frames: metadata, sha256: digest(JSON.stringify(metadata)) };
}

export function chapterAt(progress, chapters, reducedMotion) {
  if (!Number.isFinite(progress) || !(progress >= 0 && progress <= 1) || chapters.length < 2 || chapters.some((value) => !Number.isFinite(value))) throw new Error('Invalid scroll fixture');
  const position = progress * (chapters.length - 1);
  const chapter = Math.floor(position);
  const fraction = position - chapter;
  const start = chapters[chapter];
  return { chapter, state: reducedMotion || fraction === 0 ? start : start + (chapters[chapter + 1] - start) * fraction };
}
