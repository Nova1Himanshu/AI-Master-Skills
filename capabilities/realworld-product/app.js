'use strict';

const byId = (id) => document.getElementById(id);
const form = byId('intake');
const submit = byId('submit-ticket');
const receipt = byId('receipt');
const filter = byId('status-filter');
const list = byId('ticket-list');
const queueState = byId('queue-state');
const queueUpdate = byId('queue-update');
const queueSummary = byId('queue-summary');
const slotList = byId('slot-list');
const capacitySummary = byId('capacity-summary');
const refreshError = byId('refresh-error');
const retry = byId('retry');

const statusLabels = {
  queued: 'Queued', 'in-progress': 'In progress', completed: 'Completed', cancelled: 'Cancelled',
};
const categoryLabels = { electronics: 'Electronics', textiles: 'Textiles', household: 'Household' };
const slotLabels = {
  'sat-0900': 'Saturday 09:00', 'sat-1000': 'Saturday 10:00', 'sat-1100': 'Saturday 11:00',
};
const actionsByStatus = {
  queued: [['in-progress', 'Start repair'], ['cancelled', 'Cancel']],
  'in-progress': [['completed', 'Complete repair'], ['cancelled', 'Cancel']],
  completed: [],
  cancelled: [],
};

let tickets = null;
let slots = null;
let refreshNumber = 0;
let updating = false;
queueUpdate.tabIndex = -1;

function node(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function announce(element, message, state = 'success', focus = false) {
  element.dataset.state = state;
  element.textContent = message;
  if (focus) element.focus();
}

async function api(path, method = 'GET', data) {
  let response;
  try {
    response = await fetch(path, {
      method,
      headers: data ? { 'Content-Type': 'application/json' } : undefined,
      body: data ? JSON.stringify(data) : undefined,
    });
  } catch {
    throw new Error('The workshop server is unreachable. Try again when it is available.');
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || 'The request could not be completed.');
  return result;
}

function showQueue() {
  if (tickets === null) return;
  const queued = tickets.filter((ticket) => ticket.status === 'queued').length;
  const inProgress = tickets.filter((ticket) => ticket.status === 'in-progress').length;
  queueSummary.textContent = queued + ' queued · ' + inProgress + ' in progress';
  filter.disabled = false;

  const visible = tickets.filter((ticket) => filter.value === 'all' || ticket.status === filter.value);
  queueState.hidden = visible.length > 0;
  if (!queueState.hidden) {
    queueState.textContent = tickets.length ? 'No tickets match this status.' : 'No repairs logged yet.';
  }
  list.hidden = !visible.length;
  list.replaceChildren(...visible.map((ticket) => {
    const row = node('li', 'ticket', '');
    row.dataset.ticketId = ticket.id;
    const heading = node('div', 'ticket-heading', '');
    const status = node('span', 'status', statusLabels[ticket.status]);
    status.dataset.status = ticket.status;
    heading.append(node('h3', '', ticket.item), status);
    row.append(heading, node('p', 'muted', [
      ticket.alias, categoryLabels[ticket.category], slotLabels[ticket.slot],
    ].join(' · ')));
    if (ticket.notes) row.append(node('p', 'ticket-notes', ticket.notes));
    row.append(node('p', 'reference', 'Ticket ' + ticket.id));

    const availableActions = actionsByStatus[ticket.status];
    if (availableActions.length) {
      const actions = node('div', 'actions', '');
      for (const [nextStatus, label] of availableActions) {
        const button = node('button', '', label);
        button.type = 'button';
        button.disabled = updating;
        button.dataset.nextStatus = nextStatus;
        button.setAttribute('aria-label', label + ' for ' + ticket.item);
        button.addEventListener('click', () => changeStatus(ticket, nextStatus));
        actions.append(button);
      }
      row.append(actions);
    }
    return row;
  }));
}

function showSlots() {
  if (slots === null) return;
  const open = slots.reduce((sum, slot) => sum + slot.remaining, 0);
  capacitySummary.textContent = open + ' of ' + slots.reduce((sum, slot) => sum + slot.capacity, 0)
    + ' spaces available this Saturday.';
  slotList.replaceChildren(...slots.map((slot) => {
    const row = node('li', 'slot-row', '');
    row.dataset.slotId = slot.id;
    row.dataset.full = String(slot.remaining === 0);
    row.append(node('span', '', slot.label),
      node('span', 'slot-amount', slot.remaining + (slot.remaining === 1 ? ' space' : ' spaces') + ' left'));
    const option = Array.from(byId('slot').options).find((option) => option.value === slot.id);
    if (option) option.textContent = slot.label + ' (' + slot.remaining + ' left)';
    return row;
  }));
  slotList.hidden = false;
}

async function refresh() {
  const current = ++refreshNumber;
  retry.disabled = true;
  const [queueResult, scheduleResult] = await Promise.allSettled([api('/api/tickets'), api('/api/slots')]);
  if (current !== refreshNumber) return;
  if (queueResult.status === 'fulfilled') {
    tickets = queueResult.value;
    showQueue();
  } else if (tickets === null) {
    queueState.textContent = 'Tickets are unavailable.';
    queueSummary.textContent = 'Current workload is unavailable.';
  }
  if (scheduleResult.status === 'fulfilled') {
    slots = scheduleResult.value;
    showSlots();
  } else if (slots === null) {
    capacitySummary.textContent = 'Appointment capacity is unavailable.';
  }
  refreshError.hidden = queueResult.status === 'fulfilled' && scheduleResult.status === 'fulfilled';
  if (!refreshError.hidden) {
    byId('refresh-message').textContent = 'The queue or capacity could not be refreshed. Retry to see the latest information.';
  }
  retry.disabled = false;
}

function lock(value) {
  updating = value;
  submit.disabled = value;
  for (const button of list.querySelectorAll('button')) button.disabled = value;
}

function updateLocal(ticket, previous) {
  if (tickets !== null) {
    tickets = previous ? tickets.map((entry) => entry.id === ticket.id ? ticket : entry) : [...tickets, ticket];
    showQueue();
  }
  if (slots !== null) {
    const delta = previous ? (['completed', 'cancelled'].includes(ticket.status) ? 1 : 0) : -1;
    slots = slots.map((slot) => slot.id === ticket.slot
      ? { ...slot, remaining: Math.max(0, Math.min(slot.capacity, slot.remaining + delta)) } : slot);
    showSlots();
  }
}

async function changeStatus(ticket, status) {
  if (updating) return;
  lock(true);
  announce(queueUpdate, 'Saving ticket status…');
  try {
    const updated = await api('/api/tickets/' + encodeURIComponent(ticket.id), 'PATCH', { status });
    updateLocal(updated, ticket);
    announce(queueUpdate, updated.item + ' · ' + statusLabels[updated.status] + '.', 'success', true);
  } catch (error) {
    announce(queueUpdate, error.message, 'error', true);
  } finally {
    await refresh();
    lock(false);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (updating) return;
  const values = Object.fromEntries(new FormData(form));
  lock(true);
  announce(receipt, 'Saving repair ticket…');
  try {
    const ticket = await api('/api/tickets', 'POST', values);
    form.reset();
    updateLocal(ticket);
    announce(receipt, 'Ticket ' + ticket.id + ' created for ' + ticket.item + '.', 'success', true);
  } catch (error) {
    announce(receipt, error.message, 'error', true);
  } finally {
    await refresh();
    lock(false);
  }
});

filter.addEventListener('change', showQueue);
retry.addEventListener('click', refresh);
refresh();
