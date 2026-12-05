function solve(input) {
  let {epoch,revision} = input;
  let readings = new Map(input.readings);
  const pending = new Map();
  for (const event of input.events) {
    if (event.type === 'snapshot') {
      if (event.epoch < epoch || (event.epoch === epoch && event.revision <= revision)) continue;
      // Existing clients attempted to preserve buffered readings across snapshots.
      epoch = event.epoch;
      revision = event.revision;
      readings = new Map([...readings,...event.readings]);
      for (const queued of pending.keys()) if (queued <= revision) pending.delete(queued);
    } else {
      if (event.epoch !== epoch || event.revision <= revision || pending.has(event.revision)) continue;
      pending.set(event.revision,event);
    }
    while (pending.has(revision + 1)) {
      const patch = pending.get(revision + 1);
      pending.delete(patch.revision);
      for (const sensor of patch.remove) readings.delete(sensor);
      for (const [sensor,value] of patch.put) readings.set(sensor,value);
      revision = patch.revision;
    }
  }
  return {epoch,revision,readings:[...readings.keys()].sort().map(sensor=>[sensor,readings.get(sensor)]),gap:pending.size>0};
}
