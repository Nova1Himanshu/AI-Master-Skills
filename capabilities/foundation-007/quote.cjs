'use strict';
const rules = require('./rules.json');

function quote(cm, ordinaryMaxCm = rules.ordinaryMaxCm) {
  return 700 + (cm > ordinaryMaxCm ? 350 : 0);
}

if (require.main === module) {
  if (process.argv[2] === '--help') {
    console.log('node quote.cjs [dimension ...] [--threshold INTEGER]');
  } else {
    const args = process.argv.slice(2);
    const index = args.indexOf('--threshold');
    const threshold = index === -1 ? rules.ordinaryMaxCm : Number(args.splice(index, 2)[1]);
    const lengths = args.map(Number);
    if (!lengths.length || !lengths.every(Number.isInteger) || !Number.isInteger(threshold)) {
      throw new Error('Supply integer dimensions and threshold');
    }
    console.log(JSON.stringify({ threshold, quotes: lengths.map(cm => [cm, quote(cm, threshold)]) }));
  }
}
module.exports = { quote };