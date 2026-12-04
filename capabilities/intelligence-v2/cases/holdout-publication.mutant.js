function solve({live,events}) {
  const transactions = new Map();
  const cleanupFaults = [];
  for (const event of events) {
    if (event.type === 'stage') {
      if (!transactions.has(event.id)) transactions.set(event.id,{rev:event.rev,status:'pending',durable:false});
      continue;
    }
    if (event.type === 'crash') {
      for (const tx of transactions.values()) if (tx.status === 'pending') tx.status = 'retry';
      continue;
    }
    const tx = transactions.get(event.id);
    if (!tx) continue;
    if (event.type === 'cleanup') {
      if (!event.ok) { cleanupFaults.push(event.id); tx.status = 'retry'; }
      continue;
    }
    if (tx.status !== 'pending') continue;
    if (event.type === 'flush') tx.durable = true;
    if (event.type === 'fail') tx.status = 'retry';
    if (event.type === 'replace') {
      tx.status = 'retry';
      if (tx.durable && tx.rev > live) {
        tx.status = 'committed';
        live = tx.rev;
      }
    }
  }
  return {live,receipts:[...transactions].map(([id,tx]) => ({id,status:tx.status})),cleanupFaults};
}
