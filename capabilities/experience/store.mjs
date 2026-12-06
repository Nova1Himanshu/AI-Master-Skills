import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { validate, eligible } from './experience.mjs';

export const digest = raw => createHash('sha256').update(raw).digest('hex');
const encode = record => Buffer.from(JSON.stringify(record,null,2)+'\n','utf8');
const LIMIT = 64 * 1024;
function read(root) {
  if (!fs.existsSync(root)) return [];
  const files = fs.readdirSync(root,{withFileTypes:true});
  const rows = [];
  for (const entry of files) {
    if (!entry.name.endsWith('.json')) continue;
    if (!entry.isFile()) throw Error('Unexpected non-file record');
    const file = path.join(root,entry.name);
    if (fs.statSync(file).size > LIMIT) throw Error('Record exceeds size limit');
    const raw = fs.readFileSync(file);
    const envelope = JSON.parse(raw.toString('utf8'));
    const record = validate(envelope.record);
    const sha256 = digest(encode(record));
    if (sha256 !== envelope.sha256 || entry.name !== record.id+'.json') throw Error('Record hash or identity mismatch');
    rows.push({record,sha256});
  }
  eligible(rows,'','');
  return rows;
}
export function append(root,record){
  validate(record);
  fs.mkdirSync(root,{recursive:true});
  const rows = read(root);
  const sha256 = digest(encode(record));
  const envelope = {record,sha256};
  eligible([...rows,envelope],'','');
  const destination=path.join(root,record.id+'.json');
  const temp=path.join(root,'.pending-'+randomUUID());
  try {
    fs.writeFileSync(temp,encode(envelope),{flag:'wx',mode:0o600});
    // Same-volume hard link is atomic and fails rather than overwriting.
    fs.linkSync(temp,destination);
  } finally {
    if(fs.existsSync(temp))fs.unlinkSync(temp);
  }
  return envelope;
}
export const retrieve = (root,task,adapter) => eligible(read(root),task,adapter);
export const inspect = root => read(root).sort((a,b)=>a.record.id<b.record.id?-1:a.record.id>b.record.id?1:0);
