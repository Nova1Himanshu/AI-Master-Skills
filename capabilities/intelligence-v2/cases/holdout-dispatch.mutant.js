function solve(input) {
  let {rev,selected} = input;
  let lanes = new Set(input.lanes);
  const buffered = new Map();
  const reconcile = () => {
    if (selected !== null && !lanes.has(selected)) selected = null;
  };
  for (const event of input.events) {
    if (event.type === 'pick') {
      if (event.lane === null || lanes.has(event.lane)) selected = event.lane;
      continue;
    }
    if (event.rev <= rev) continue;
    if (event.type === 'snapshot') {
      lanes = new Set([...lanes,...event.lanes]);
      rev = event.rev;
      for (const sequence of buffered.keys()) if (sequence <= rev) buffered.delete(sequence);
      reconcile();
    } else if (!buffered.has(event.rev)) buffered.set(event.rev,event);
    while (buffered.has(rev + 1)) {
      const delta = buffered.get(++rev);
      buffered.delete(rev);
      for (const lane of delta.remove) lanes.delete(lane);
      for (const lane of delta.add) lanes.add(lane);
      reconcile();
    }
  }
  return {rev,lanes:[...lanes].sort(),selected,stale:buffered.size > 0};
}
