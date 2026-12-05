const byId = id => document.getElementById(id);
const form = byId('intake');
const slot = byId('slot');
const submit = byId('submit-ticket');
const filter = byId('status-filter');
const receipt = byId('receipt');
const ticketsRegion = byId('ticket-list');
const slotsRegion = byId('slot-list');
const refreshButton = byId('refresh-board');
const boardMessage = byId('board-message');
const queueMessage = byId('queue-message');
const updates = typeof BroadcastChannel === 'function' ? new BroadcastChannel('repair-cafe-board') : null;

const statuses = {
  queued: 'Queued',
  'in-progress': 'In progress',
  completed: 'Completed',
  cancelled: 'Cancelled'
};
const actions = {
  'in-progress': 'Start repair',
  completed: 'Mark complete',
  cancelled: 'Cancel ticket'
};
const nextStatuses = {
  queued: ['in-progress', 'cancelled'],
  'in-progress': ['completed', 'cancelled'],
  completed: [],
  cancelled: []
};
const categories = {electronics: 'Electronics', textiles: 'Textiles', household: 'Household'};

let currentBoard;
let refreshNumber = 0;
let intakePending = false;
const pendingTickets = new Set();

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function feedback(region, text, error = false) {
  region.classList.toggle('error', error);
  region.textContent = text;
}

async function request(path, method = 'GET', data) {
  let response;
  try {
    response = await fetch(path, {
      method,
      ...(data === undefined ? {} : {
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
      })
    });
  } catch {
    throw new Error('The workshop server could not be reached. Check the connection and try again.');
  }

  const result = await response.json().catch(() => null);
  if (!response.ok || result === null) {
    const failure = new Error(result?.error || 'The workshop server returned an unreadable response.');
    failure.status = response.status;
    throw failure;
  }
  return result;
}

function countLabel(count, singular, plural = singular + 's') {
  return count + ' ' + (count === 1 ? singular : plural);
}

function renderSlots(slots) {
  const focusedSlot = document.activeElement?.closest('[data-slot-id]')?.dataset.slotId;
  const rows = slots.map(appointment => {
    const row = element('li', undefined, 'slot-card');
    row.dataset.slotId = appointment.id;
    row.dataset.full = String(appointment.remaining === 0);

    const details = element('div', undefined, 'slot-details');
    const count = element('p', undefined, 'slot-count');
    count.append(
      element('strong', appointment.remaining),
      document.createTextNode(appointment.remaining === 1 ? ' space left' : ' spaces left')
    );
    details.append(count);

    if (appointment.remaining > 0) {
      const pick = element('a', 'Use this time', 'slot-pick');
      pick.href = '#intake';
      pick.dataset.selectSlot = appointment.id;
      pick.setAttribute('aria-label', 'Use this time for ' + appointment.label);
      details.append(pick);
    }

    row.append(element('h3', appointment.label), details);
    return row;
  });
  slotsRegion.replaceChildren(...rows);

  for (const appointment of slots) {
    const option = Array.from(slot.options).find(entry => entry.value === appointment.id);
    if (option) {
      option.textContent = appointment.label + (appointment.remaining
        ? ' · ' + appointment.remaining + ' left'
        : ' · Full');
    }
  }

  const total = slots.reduce((sum, appointment) => sum + appointment.remaining, 0);
  byId('capacity-summary').textContent = countLabel(total, 'space') + ' available across Saturday';
  if (focusedSlot) {
    const row = rows.find(entry => entry.dataset.slotId === focusedSlot);
    const link = row?.querySelector('a');
    (link ?? byId('schedule')).focus({preventScroll: Boolean(link)});
  }
}

function ticketCard(ticket) {
  const row = element('article', undefined, 'ticket');
  row.dataset.ticketId = ticket.id;
  row.dataset.status = ticket.status;
  row.tabIndex = -1;

  const heading = element('h3', ticket.item);
  heading.id = 'repair-title-' + ticket.id;
  row.setAttribute('aria-labelledby', heading.id);
  const header = element('div', undefined, 'ticket-header');
  header.append(heading, element('span', statuses[ticket.status], 'ticket-status'));
  row.append(header);

  const appointment = currentBoard.slots.find(entry => entry.id === ticket.slot);
  row.append(
    element('p', [ticket.alias, categories[ticket.category], appointment?.label ?? ticket.slot].join(' · '), 'ticket-meta'),
    element('p', 'Ticket ' + ticket.id, 'ticket-meta')
  );
  if (ticket.notes) row.append(element('p', ticket.notes, 'ticket-notes'));

  const buttons = nextStatuses[ticket.status].map(status => {
    const button = element('button', actions[status], 'button ' + (status === 'cancelled' ? 'secondary' : 'primary'));
    button.type = 'button';
    button.dataset.nextStatus = status;
    button.setAttribute('aria-label', actions[status] + ' for ' + ticket.item);
    button.setAttribute('aria-disabled', String(pendingTickets.has(ticket.id)));
    return button;
  });
  if (buttons.length) {
    const actionRow = element('div', undefined, 'ticket-actions');
    actionRow.append(...buttons);
    row.append(actionRow);
  }
  return row;
}

function renderTickets() {
  if (!currentBoard) return;
  const active = document.activeElement;
  const previousTicket = active?.closest('[data-ticket-id]')?.dataset.ticketId;
  const previousAction = active?.dataset.nextStatus;
  const {tickets} = currentBoard;
  const queued = tickets.filter(ticket => ticket.status === 'queued').length;
  const inProgress = tickets.filter(ticket => ticket.status === 'in-progress').length;
  byId('queue-summary').textContent = queued + ' queued · ' + inProgress + ' in progress';

  const visibleTickets = tickets.filter(ticket => filter.value === 'all' || ticket.status === filter.value);
  const rows = visibleTickets.map(ticketCard);
  if (rows.length) {
    ticketsRegion.replaceChildren(...rows);
  } else {
    const empty = element('div', undefined, 'empty-state');
    if (tickets.length) {
      empty.append(element('p', 'No tickets match this status.'));
    } else {
      const link = element('a', 'Create the first ticket');
      link.href = '#intake';
      empty.append(element('p', 'No repairs have been booked yet.'), link);
    }
    ticketsRegion.replaceChildren(empty);
  }

  if (previousTicket) {
    const row = rows.find(entry => entry.dataset.ticketId === previousTicket);
    const buttons = Array.from(row?.querySelectorAll('button') ?? []);
    const matchingAction = buttons.find(button => button.dataset.nextStatus === previousAction);
    const replacementAction = previousAction ? matchingAction ?? buttons[0] : null;
    const target = replacementAction ?? row ?? filter;
    target.focus();
  } else if (active?.closest('.empty-state') && rows.length) {
    rows[0].focus();
  }
}

async function refreshBoard(announce = false) {
  const generation = ++refreshNumber;
  if (announce) feedback(boardMessage, 'Refreshing workshop board…');

  try {
    const [slots, tickets] = await Promise.all([request('/api/slots'), request('/api/tickets')]);
    if (generation !== refreshNumber) return;
    const slotsChanged = JSON.stringify(currentBoard?.slots) !== JSON.stringify(slots);
    const ticketsChanged = JSON.stringify(currentBoard?.tickets) !== JSON.stringify(tickets);
    currentBoard = {slots, tickets};

    if (slotsChanged) renderSlots(slots);
    if (ticketsChanged) renderTickets();
    feedback(boardMessage, announce ? 'Workshop board updated.' : '');
  } catch (error) {
    if (generation !== refreshNumber) return;
    const summary = currentBoard ? 'The board still shows its last loaded values.' : 'Workshop data is unavailable.';
    feedback(boardMessage, summary + ' ' + error.message + ' Use Refresh board to try again.', true);
    if (!currentBoard) {
      byId('capacity-summary').textContent = 'Capacity unavailable';
      byId('queue-summary').textContent = 'Queue unavailable';
      ticketsRegion.replaceChildren(element('p', 'The queue will appear after the board is refreshed.', 'empty-state'));
    }
  }
}

function readForm() {
  return Object.fromEntries(new FormData(form));
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (intakePending) return;

  const draft = readForm();
  intakePending = true;
  submit.setAttribute('aria-disabled', 'true');
  feedback(receipt, 'Creating the repair ticket…');

  try {
    const ticket = await request('/api/tickets', 'POST', draft);
    if (JSON.stringify(readForm()) === JSON.stringify(draft)) form.reset();

    feedback(receipt, '');
    receipt.append(element('strong', 'Ticket created. '), document.createTextNode('Reference ' + ticket.id + '. '));
    const link = element('a', 'Open repair queue');
    link.href = '#queue';
    link.addEventListener('click', () => {
      if (filter.value === 'all') return;
      filter.value = 'all';
      renderTickets();
    });
    receipt.append(link);
    receipt.focus();

    updates?.postMessage('changed');
    await refreshBoard();
  } catch (error) {
    feedback(receipt, 'Ticket could not be created. ' + error.message, true);
    if (error.status === 409) await refreshBoard();
  } finally {
    intakePending = false;
    submit.removeAttribute('aria-disabled');
  }
});

ticketsRegion.addEventListener('click', async event => {
  const button = event.target.closest('button[data-next-status]');
  if (!button) return;
  const row = button.closest('[data-ticket-id]');
  const id = row.dataset.ticketId;
  if (pendingTickets.has(id)) return;

  pendingTickets.add(id);
  for (const action of row.querySelectorAll('button')) action.setAttribute('aria-disabled', 'true');
  feedback(queueMessage, 'Updating ticket ' + id + '…');

  try {
    const ticket = await request('/api/tickets/' + encodeURIComponent(id), 'PATCH', {status: button.dataset.nextStatus});
    feedback(queueMessage, 'Ticket ' + ticket.id + ' is now ' + statuses[ticket.status].toLowerCase() + '.');
    updates?.postMessage('changed');
    await refreshBoard();
  } catch (error) {
    feedback(queueMessage, 'Ticket could not be updated. ' + error.message, true);
    if (error.status === 409 || error.status === 404) await refreshBoard();
  } finally {
    pendingTickets.delete(id);
    const currentRow = Array.from(ticketsRegion.querySelectorAll('[data-ticket-id]')).find(entry => entry.dataset.ticketId === id);
    for (const action of currentRow?.querySelectorAll('button') ?? []) action.setAttribute('aria-disabled', 'false');
  }
});

slotsRegion.addEventListener('click', event => {
  const link = event.target.closest('[data-select-slot]');
  if (!link) return;
  event.preventDefault();
  slot.value = link.dataset.selectSlot;
  slot.focus();
});

filter.addEventListener('change', renderTickets);
refreshButton.addEventListener('click', () => void refreshBoard(true));
updates?.addEventListener('message', () => void refreshBoard());
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') void refreshBoard();
});
void refreshBoard();
