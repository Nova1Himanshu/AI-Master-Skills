import assert from 'node:assert/strict';

function aliasFrequency(inputHz, sampleRateHz) {
  const folded = ((inputHz % sampleRateHz) + sampleRateHz) % sampleRateHz;
  return Math.min(folded, sampleRateHz - folded);
}

function twoPointCalibration(first, second) {
  if (first.reading === second.reading) throw new Error('calibration points share a reading');
  const gain = (second.standard - first.standard) / (second.reading - first.reading);
  const offset = first.standard - gain * first.reading;
  return (reading) => gain * reading + offset;
}

assert.equal(aliasFrequency(850, 1000), 150);
const samples = (hz) => Array.from({ length: 16 }, (_, index) => Math.sin(2 * Math.PI * hz * index / 1000));
assert.ok(samples(850).every((value, index) => Math.abs(value + samples(150)[index]) < 1e-12));
const calibrated = twoPointCalibration({ reading: 10, standard: 0 }, { reading: 510, standard: 10 });
assert.equal(calibrated(260), 5);
assert.throws(() => twoPointCalibration({ reading: 10 }, { reading: 10 }), /calibration points/);
const independentStandardUncertainty = Math.hypot(0.003, 0.004);
assert.ok(Math.abs(independentStandardUncertainty - 0.005) < 1e-12);
console.log('instrumentation fixtures passed');
