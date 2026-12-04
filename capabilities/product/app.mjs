const byId = id => document.getElementById(id);
const form = byId('enquiry');
const alias = byId('alias');
const grade = byId('grade');
const slot = byId('slot');
const submit = byId('submit');
const filter = byId('filter');
const list = byId('applications');
const message = byId('message');
const receipt = byId('receipt');
const refresh = byId('refresh');
const formState = byId('form-state');
const dialog = byId('cancel-dialog');
const changes = typeof BroadcastChannel === 'function' ? new BroadcastChannel('admissions-requests') : null;
const labels = {pending: 'Pending', confirmed: 'Confirmed', cancelled: 'Cancelled'};

let config = null;
let applications = [];
let busy = false;
let ready = false;
let syncRequested = false;
let cancellation = null;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

async function request(url, method = 'GET', body) {
  const response = await fetch(url, {
    method,
    ...(body === undefined ? {} : {
      headers: {'content-type': 'application/json'},
      body: JSON.stringify(body)
    })
  });
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.error ?? 'The request could not be completed.');
    error.status = response.status;
    throw error;
  }
  return data;
}

function feedback(region, text, error = false) {
  region.classList.toggle('error', error);
  region.textContent = text;
}

function showReceipt(title, detail, error = false) {
  byId('receipt-title').textContent = title;
  byId('receipt-detail').textContent = detail;
  receipt.classList.toggle('error', error);
  receipt.hidden = false;
}

function remaining(id) {
  return Math.max(0, config.capacity - applications.filter(record =>
    record.slot === id && record.status !== 'cancelled'
  ).length);
}

function setControls() {
  grade.disabled = !ready;
  slot.disabled = !ready;
  submit.disabled = !ready;
  submit.setAttribute('aria-disabled', String(busy));
  refresh.setAttribute('aria-disabled', String(busy));
  list.setAttribute('aria-busy', String(busy));
  for (const button of list.querySelectorAll('button')) {
    button.setAttribute('aria-disabled', String(busy || !ready));
  }
}

function renderSchedule() {
  const schedule = byId('visit-schedule');
  if (!config) {
    schedule.replaceChildren(element('p', 'Visit times are unavailable.', 'schedule-empty'));
    return;
  }
  const previous = slot.value;
  const entries = element('ul', undefined, 'schedule');
  slot.replaceChildren(new Option('Select a demo slot', ''));
  for (const availableSlot of config.slots) {
    const count = remaining(availableSlot.id);
    const label = count === 0 ? 'Full' : count + (count === 1 ? ' place left' : ' places left');
    const row = element('li');
    row.append(element('span', availableSlot.label), element('strong', label));
    entries.append(row);
    const option = new Option(availableSlot.label + ' · ' + label, availableSlot.id);
    option.disabled = count === 0;
    slot.add(option);
  }
  schedule.replaceChildren(entries);
  if (previous && remaining(previous) > 0) slot.value = previous;
}

function makeAction(record, status) {
  const label = status === 'confirmed' ? 'Confirm visit' : 'Cancel request';
  const button = element('button', label, status === 'confirmed' ? 'action confirm' : 'action');
  button.type = 'button';
  button.dataset.id = record.id;
  button.dataset.status = status;
  button.setAttribute('aria-label', label + ' for ' + record.alias + ' ' + record.id);
  button.addEventListener('click', () => {
    if (busy || !ready) return;
    if (status === 'confirmed') {
      void changeStatus(record, status, button);
      return;
    }
    cancellation = {record, button};
    byId('cancel-detail').textContent = record.alias + ' · ' + record.id + '. Cancelling releases its visit place.';
    dialog.returnValue = '';
    dialog.showModal();
  });
  return button;
}

function renderList() {
  list.replaceChildren();
  const visible = applications.filter(record => filter.value === 'all' || record.status === filter.value).reverse();
  if (!visible.length) {
    const hint = !ready
      ? 'Unable to load requests. Refresh requests to try again.'
      : filter.value === 'all'
        ? 'Requests will appear here after a demo appointment is submitted.'
        : 'No requests match this status. Choose All applications to see every request.';
    list.append(element('p', hint, 'empty'));
    return;
  }
  for (const record of visible) {
    const card = element('article', undefined, 'application');
    const heading = element('div', undefined, 'app-head');
    heading.append(
      element('h3', record.alias + ' · Grade ' + record.grade),
      element('span', labels[record.status], 'status ' + record.status)
    );
    const visitTime = config.slots.find(availableSlot => availableSlot.id === record.slot)?.label ?? record.slot;
    card.append(heading, element('p', record.id, 'reference'), element('p', visitTime, 'time'));
    if (record.status !== 'cancelled') {
      const actions = element('div', undefined, 'actions');
      if (record.status === 'pending') actions.append(makeAction(record, 'confirmed'));
      actions.append(makeAction(record, 'cancelled'));
      card.append(actions);
    }
    list.append(card);
  }
}

function focusAction(id, status) {
  const buttons = Array.from(list.querySelectorAll('button')).filter(button => button.dataset.id === id);
  const destination = buttons.find(button => button.dataset.status === status) ?? buttons[0] ?? refresh;
  destination.focus();
}

function render() {
  if (config) {
    byId('total').textContent = String(applications.length);
    byId('pending').textContent = String(applications.filter(record => record.status === 'pending').length);
    byId('confirmed').textContent = String(applications.filter(record => record.status === 'confirmed').length);
    byId('available').textContent = String(config.slots.reduce((count, availableSlot) => count + remaining(availableSlot.id), 0));
  }
  renderSchedule();
  renderList();
  setControls();
}

async function updateSnapshot() {
  const previousSlot = slot.value;
  const [nextConfig, nextApplications] = await Promise.all([
    config ?? request('/api/config'),
    request('/api/applications')
  ]);
  const wasReady = ready;
  const changed = !wasReady || JSON.stringify(applications) !== JSON.stringify(nextApplications);
  if (!config) {
    config = nextConfig;
    for (const value of config.grades) grade.add(new Option('Grade ' + value, value));
  }
  applications = nextApplications;
  ready = true;
  if (changed) render();
  if (previousSlot && !slot.value) {
    feedback(formState, 'Your selected slot is now full. Choose another appointment.', true);
  } else if (!wasReady || !formState.classList.contains('error')) {
    feedback(formState, '');
  }
}

function finish() {
  busy = false;
  setControls();
  if (syncRequested) {
    syncRequested = false;
    void load();
  }
}

async function load(interactive = false) {
  if (busy || dialog.open) {
    if (!interactive) syncRequested = true;
    return;
  }
  const focusedButton = list.contains(document.activeElement) ? document.activeElement : null;
  busy = true;
  setControls();
  try {
    await updateSnapshot();
    if (interactive) feedback(message, 'Requests refreshed.');
  } catch {
    if (!ready) {
      render();
      feedback(formState, 'Appointment options are unavailable. Use Refresh requests at the staff desk.', true);
    }
    if (interactive || !ready) feedback(message, 'Unable to refresh requests. Choose Refresh requests to retry.', true);
  } finally {
    finish();
    if (focusedButton && document.activeElement === document.body && !focusedButton.isConnected) {
      focusAction(focusedButton.dataset.id, focusedButton.dataset.status);
    }
  }
}

function validateAlias() {
  const normalized = alias.value.trim().replace(/ +/g, ' ');
  const valid = /^[A-Za-z0-9 -]{2,40}$/.test(normalized) && /[A-Za-z0-9]/.test(normalized);
  alias.setCustomValidity(alias.value && !valid ? byId('alias-help').textContent : '');
}

async function recover(error) {
  if (error.status === 409 || !error.status) {
    try {
      await updateSnapshot();
    } catch {
      feedback(formState, 'Availability may have changed. Use Refresh requests at the staff desk.', true);
    }
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (busy || !ready) return;
  const data = {alias: alias.value, grade: grade.value, slot: slot.value};
  const activeElement = document.activeElement;
  busy = true;
  setControls();
  try {
    const record = await request('/api/applications', 'POST', data);
    applications.push(record);
    if (alias.value === data.alias && grade.value === data.grade && slot.value === data.slot) form.reset();
    feedback(formState, '');
    showReceipt('Request received', record.id + ' · Pending review');
    changes?.postMessage('refresh');
    render();
  } catch (error) {
    const detail = error.status
      ? error.message
      : 'The connection was interrupted. Check Applications for your request before trying again.';
    showReceipt('Request could not be completed', detail, true);
    await recover(error);
  } finally {
    finish();
    if (document.activeElement === activeElement || document.activeElement === document.body) {
      receipt.focus();
    } else {
      feedback(formState, byId('receipt-title').textContent + '. ' + byId('receipt-detail').textContent);
    }
  }
});

async function changeStatus(record, status, opener) {
  if (busy || !ready) return;
  const activeElement = document.activeElement;
  busy = true;
  setControls();
  try {
    const updated = await request('/api/applications/' + encodeURIComponent(record.id), 'PATCH', {status});
    applications = applications.map(item => item.id === updated.id ? updated : item);
    feedback(message, updated.id + ' is now ' + labels[updated.status].toLowerCase() + '.');
    changes?.postMessage('refresh');
    render();
  } catch (error) {
    feedback(message, error.status ? error.message : 'The connection was interrupted. Refresh requests before trying again.', true);
    await recover(error);
  } finally {
    finish();
    if (document.activeElement === activeElement || document.activeElement === document.body) {
      focusAction(record.id, opener.dataset.status);
    }
  }
}

dialog.addEventListener('close', () => {
  const pending = cancellation;
  cancellation = null;
  if (pending && dialog.returnValue === 'cancel') {
    void changeStatus(pending.record, 'cancelled', pending.button);
  } else if (syncRequested) {
    syncRequested = false;
    void load();
  }
});
alias.addEventListener('input', validateAlias);
slot.addEventListener('change', () => feedback(formState, ''));
filter.addEventListener('change', () => {
  renderList();
  setControls();
});
refresh.addEventListener('click', () => void load(true));
changes?.addEventListener('message', () => void load());
window.addEventListener('focus', () => {
  if (ready) void load();
});
void load();
