import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { corpus, review, run, verifyRelease } from './engine.mjs';
import { referenceImage } from './mesh.mjs';

const usage = `CAP-3D-001
  npm run capability -- run --out <new-directory> [--variant all|baseline|skill|blender|triposg]
      [--repeats 1..5] [--blender <executable>] [--external <artifact-directory>]
  npm run capability -- fixtures --out <new-directory>
  npm run capability -- gate --candidate <version> --out <new-file>
      [--reviewer <name> --approval-reference <review-link>]
  npm run capability -- verify [--base <commit-sha>]`;

const commands = {
  run: { out: 'string', variant: 'string', repeats: 'string', blender: 'string', external: 'string' },
  fixtures: { out: 'string' },
  verify: { base: 'string' },
  gate: { out: 'string', candidate: 'string', reviewer: 'string', 'approval-reference': 'string' },
};

try {
  const [command, ...args] = process.argv.slice(2);
  if (!command || command === '--help' || args.includes('--help')) {
    console.log(usage);
  } else {
    if (!Object.hasOwn(commands, command)) throw new Error('Unknown command. Use --help.');
    const options = Object.fromEntries(Object.entries(commands[command]).map(([name, type]) => [name, { type }]));
    const { values } = parseArgs({ args, options });
    if (command !== 'verify' && !values.out) throw new Error('--out is required');
    if (command === 'verify') {
      console.log(JSON.stringify(verifyRelease(values.base), null, 2));
    } else if (command === 'run') {
      const result = run({ ...values, repeats: values.repeats === undefined ? 1 : Number(values.repeats) });
      console.log(JSON.stringify(result, null, 2));
      if (result.counts.error) process.exitCode = 1;
    } else if (command === 'gate') {
      const result = review(Number(values.candidate), values.out, values.reviewer, values['approval-reference']);
      console.log(JSON.stringify(result, null, 2));
      if (!result.passed) process.exitCode = 1;
    } else {
      fs.mkdirSync(path.dirname(path.resolve(values.out)), { recursive: true });
      fs.mkdirSync(values.out);
      fs.writeFileSync(path.join(values.out, 'fixtures.json'), JSON.stringify(corpus, null, 2) + '\n');
      for (const fixture of corpus.cases) {
        const stem = path.join(values.out, fixture.id);
        fs.writeFileSync(stem + '.txt', fixture.prompt + '\n');
        fs.writeFileSync(stem + '.pgm', referenceImage(fixture.boxes));
      }
      console.log(path.resolve(values.out));
    }
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
