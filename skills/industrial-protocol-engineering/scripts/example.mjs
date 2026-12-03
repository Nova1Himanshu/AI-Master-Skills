import assert from 'node:assert/strict';

function crc16(bytes) {
  let crc = 0xffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc & 1) ? ((crc >>> 1) ^ 0xa001) : (crc >>> 1);
    }
  }
  return crc;
}

function parseHoldingRegisterReply(frame) {
  if (!Buffer.isBuffer(frame)) throw new TypeError('expected captured bytes');
  if (frame.length < 7) throw new Error('truncated response');
  if (frame.length > 255) throw new Error('oversize read response');
  const body = frame.subarray(0, -2);
  if (crc16(body) !== frame.readUInt16LE(frame.length - 2)) throw new Error('CRC mismatch');
  if (body[0] === 0 || body[0] > 247) throw new Error('invalid response unit');
  if (body[1] !== 3) throw new Error('unsupported reply');
  if (body[2] !== body.length - 3 || body[2] === 0 || body[2] % 2 !== 0) {
    throw new Error('invalid byte count');
  }
  const registers = [];
  for (let offset = 3; offset < body.length; offset += 2) registers.push(body.readUInt16BE(offset));
  return { unit: body[0], registers };
}

const valid = Buffer.from('010302000a3843', 'hex');
assert.deepEqual(parseHoldingRegisterReply(valid), { unit: 1, registers: [10] });
assert.throws(() => parseHoldingRegisterReply(valid.subarray(0, -2)), /truncated/);
assert.throws(() => parseHoldingRegisterReply(Buffer.from('010302000b3843', 'hex')), /CRC/);
assert.throws(() => parseHoldingRegisterReply(Buffer.alloc(256)), /oversize/);
assert.throws(() => parseHoldingRegisterReply('010302000a3843'), /captured bytes/);
console.log('offline protocol fixtures passed');
