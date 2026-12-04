function solve({records,edits}) {
  const output = new Map(records.map(({id,label}) => [id,label]));
  const results = [];
  for (const {id,label} of edits) {
    const illegalWhitespace = /[^\S ]/u.test(label);
    const display = label.normalize('NFKC').replace(/^ +| +$/g,'').replace(/ +/g,' ');
    if (illegalWhitespace || !/^[a-zA-Z0-9_ -]{2,20}$/.test(display) || !/[a-zA-Z0-9]/.test(display)) {
      results.push('invalid');
      continue;
    }
    const key = display.toLowerCase();
    if ([...output].some(([owner,old]) => owner !== id && old.toLowerCase() === key)) {
      results.push('duplicate');
      continue;
    }
    output.set(id,display);
    results.push('accepted');
  }
  return {records:[...output].map(([id,label]) => ({id,label})),results};
}
