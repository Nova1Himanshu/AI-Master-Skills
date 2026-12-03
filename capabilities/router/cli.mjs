import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { route, checks, PROFILES } from './router.mjs';

try {
  const args = process.argv.slice(2);
  if (args.length === 1 && args[0] === '--self-test') {
    console.log(JSON.stringify({ checksPassed: checks(route, PROFILES) }));
  } else if (args.length === 2) {
    const [input, output] = args;
    if (fs.statSync(input).size > 1024 * 1024) throw new Error('Input exceeds 1 MiB');
    const raw = fs.readFileSync(input);
    const { request, environment } = JSON.parse(raw.toString('utf8'));
    const decision = route(request, environment);
    const hash = value => createHash('sha256').update(value).digest('hex');
    const record = { inputSha256: hash(raw), catalogSha256: hash(JSON.stringify(PROFILES)), recordedAt: new Date().toISOString(), decision };
    fs.writeFileSync(output, JSON.stringify(record, null, 2) + '\n', { flag: 'wx' });
    console.log(JSON.stringify(decision, null, 2));
    if (decision.status === 'blocked') process.exitCode = 2;
  } else {
    console.error('Usage: node capabilities/router/cli.mjs --self-test OR <input.json> <new-output.json>');
    process.exitCode = 1;
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
