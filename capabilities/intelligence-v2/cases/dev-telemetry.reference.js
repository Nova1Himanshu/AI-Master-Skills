function solve({cursor,events}) {
  const seen = new Map();
  for (const event of events) if (event.seq > cursor && !seen.has(event.seq)) seen.set(event.seq,event);
  const values = [];
  while (seen.has(cursor + 1)) {
    cursor++;
    values.push(seen.get(cursor).value);
    seen.delete(cursor);
  }
  const pending = [...seen.values()].sort((left,right) => left.seq - right.seq);
  return {cursor,values,pending};
}
