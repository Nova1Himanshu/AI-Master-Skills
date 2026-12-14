'use strict';
const fs = require('node:fs');
const path = require('node:path');

const skillPath = process.argv[2];
if (process.argv.length !== 3 || !/^skills\/[a-z0-9-]+\/SKILL\.md$/.test(skillPath)) {
  throw new Error('Expected the copied primary skill path');
}
process.stdout.write(fs.readFileSync(path.join(__dirname, skillPath)));
