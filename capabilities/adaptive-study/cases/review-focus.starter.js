function solve(input) {
  let {focus,detailOpen} = input;
  let job = null;
  const used = new Set();
  const announcements = [];
  for (const event of input.events) {
    const {type,id} = event;
    if (type === 'start') {
      if (focus === 'toolbar' && job === null && !used.has(id)) {
        job = {id,owns:true};
        used.add(id);
      }
    } else if (type === 'focus') {
      if (event.to !== 'detail' || detailOpen) {
        focus = event.to;
        if (job && focus !== 'toolbar') job.owns = false;
      }
    } else if (type === 'detail') {
      detailOpen = event.open;
      if (!detailOpen && focus === 'detail') focus = 'toolbar';
    } else if (job?.id === id) {
      if (type === 'cancel') {
        announcements.push('cancelled');
      } else if (event.ok) {
        detailOpen = true;
        if (job.owns) focus = 'detail';
        announcements.push('ready');
      } else {
        if (job.owns) focus = 'toolbar';
        announcements.push('failed');
      }
      job = null;
    }
  }
  return {focus,detailOpen,active:job?.id ?? null,announcements};
}
