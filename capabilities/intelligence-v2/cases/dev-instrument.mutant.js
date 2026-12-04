function solve({focus,events}) {
  let active = null;
  let owned = false;
  const messages = [];
  for (const event of events) {
    if (event.type === 'start') {
      if (active === null && focus === 'run') {
        active = event.id;
        owned = true;
      }
    } else if (event.type === 'focus') {
      focus = event.to;
      if (active !== null && focus !== 'run') owned = false;
    } else if (active !== null && event.id === active) {
      active = null;
      messages.push(event.ok ? 'ready' : 'error');
      if (event.ok && focus === 'run') focus = 'chart';
    }
  }
  return {focus,active,messages};
}
