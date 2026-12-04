function solve(input) {
  const balance = new Map(input.accounts.map(({id,cents}) => [id,cents]));
  const held = new Map();
  const operations = new Map();
  const cleanupFaults = [];
  for (const event of input.events) {
    const {type,id} = event;
    if (type === 'stage') {
      if (!operations.has(id)) operations.set(id, {...event, status:'staged'});
      continue;
    }
    const row = operations.get(id);
    if (!row) continue;
    const {from,to,cents,status} = row;
    if (type === 'cleanup') {
      if (!event.ok) cleanupFaults.push(id);
    } else if (type === 'reserve' && status === 'staged') {
      const encumbered = held.get(from) || 0;
      if (from !== to && cents > 0 && balance.has(from) && balance.has(to) && balance.get(from) - encumbered >= cents) {
        row.status = 'held';
        held.set(from, encumbered + cents);
      } else row.status = 'rejected';
    } else if (type === 'commit') {
      if (status === 'held') {
        balance.set(from, balance.get(from) - cents);
        balance.set(to, balance.get(to) + cents);
        held.set(from, held.get(from) - cents);
        row.status = 'committed';
      } else if (status === 'staged') {
        balance.set(from, balance.get(from) - cents);
        balance.set(to, balance.get(to) + cents);
        row.status = 'committed';
      }
    } else if (type === 'abort' && (status === 'staged' || status === 'held')) {
      if (status === 'held') held.set(from, held.get(from) - cents);
      row.status = 'aborted';
    }
  }
  return {accounts:[...balance].map(([id,cents])=>({id,cents})),operations:[...operations].map(([id,{status}])=>({id,status})),cleanupFaults};
}
