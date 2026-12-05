function solve(input) {
  const entries = input.entries.map(({id,collection,label}) => ({id,collection,label}));
  const positions = new Map(entries.map(({id},index) => [id,index]));
  const owners = new Map();
  const results = [];
  const key = (collection,label) => JSON.stringify([collection,label.toLowerCase()]);
  for (const {id,collection,label} of entries) owners.set(key(collection,label),id);
  for (const {id,collection,label:raw} of input.edits) {
    if (/[^\S ]/u.test(raw.normalize('NFKC'))) {
      results.push('invalid');
      continue;
    }
    const label = raw.normalize('NFKC').replace(/ +/g,' ').replace(/^ | $/g,'');
    if (label.length < 2 || label.length > 18 || /[^A-Za-z0-9_ -]/.test(label) || !/[A-Za-z0-9]/.test(label)) {
      results.push('invalid');
      continue;
    }
    const newKey = key(collection,label);
    if (owners.has(newKey) && owners.get(newKey) !== id) {
      results.push('conflict');
      continue;
    }
    if (positions.has(id)) {
      const index = positions.get(id);
      const previous = entries[index];
      owners.delete(key(previous.collection,previous.label));
      entries[index] = {id,collection,label};
    } else {
      positions.set(id,entries.length);
      entries.push({id,collection,label});
    }
    owners.set(newKey,id);
    results.push('applied');
  }
  return {entries,results};
}
