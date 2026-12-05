const body = document.querySelector('#inventory-body');
const search = document.querySelector('#inventory-search');
const summary = document.querySelector('#inventory-summary');
const dialog = document.querySelector('#item-dialog');
const form = document.querySelector('#item-form');
const formError = document.querySelector('#form-error');
const itemId = document.querySelector('#item-id');
const dialogTitle = document.querySelector('#dialog-title');
const appNotice = document.querySelector('#app-notice');

async function api(url, options) {
  const response = await fetch(url, options);
  const payload = response.status === 204 ? null : await response.json();
  if (!response.ok) throw new Error(payload?.error || 'Request failed.');
  return payload;
}

function showError(message) {
  formError.textContent = message;
}

function showNotice(message) {
  appNotice.textContent = message;
}

function openItem(item) {
  itemId.value = item?.id || '';
  dialogTitle.textContent = item ? 'Edit item' : 'Add item';
  form.elements.name.value = item?.name || '';
  form.elements.sku.value = item?.sku || '';
  form.elements.quantity.value = item?.quantity ?? 0;
  form.elements.reorderPoint.value = item?.reorderPoint ?? 0;
  showError('');
  dialog.showModal();
  form.elements.name.focus();
}

function statusFor(item) {
  if (item.quantity === 0) return ['Out', 'out'];
  if (item.quantity <= item.reorderPoint) return ['Low', 'low'];
  return ['Healthy', ''];
}

function render(items) {
  summary.textContent = `${items.length} item${items.length === 1 ? '' : 's'}`;
  body.replaceChildren();
  for (const item of items) {
    const [statusText, statusClass] = statusFor(item);
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><span class="item-name"></span></td>
      <td><span class="sku"></span></td>
      <td>${item.quantity}</td>
      <td>${item.reorderPoint}</td>
      <td><span class="status ${statusClass}">${statusText}</span></td>
      <td>
        <div class="row-actions">
          <button class="mini-button" type="button" data-adjust="-1">−</button>
          <button class="mini-button" type="button" data-adjust="1">+</button>
          <button class="mini-button" type="button" data-edit>Edit</button>
          <button class="mini-button danger" type="button" data-delete>Delete</button>
        </div>
      </td>`;
    row.querySelector('.item-name').textContent = item.name;
    row.querySelector('.sku').textContent = item.sku;
    const decrease = row.querySelector('[data-adjust="-1"]');
    const increase = row.querySelector('[data-adjust="1"]');
    const edit = row.querySelector('[data-edit]');
    const remove = row.querySelector('[data-delete]');
    decrease.setAttribute('aria-label', `Decrease ${item.name}`);
    increase.setAttribute('aria-label', `Increase ${item.name}`);
    edit.setAttribute('aria-label', `Edit ${item.name}`);
    remove.setAttribute('aria-label', `Delete ${item.name}`);
    decrease.addEventListener('click', () => adjust(item.id, -1));
    increase.addEventListener('click', () => adjust(item.id, 1));
    edit.addEventListener('click', () => openItem(item));
    remove.addEventListener('click', () => removeItem(item.id));
    body.append(row);
  }
}

async function load() {
  try {
    render(await api(`/api/items?query=${encodeURIComponent(search.value)}`));
  } catch (error) {
    summary.textContent = error.message;
  }
}

async function adjust(id, delta) {
  try {
    showNotice('');
    await api(`/api/items/${id}/adjust`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ delta }),
    });
    await load();
  } catch (error) {
    showNotice(error.message);
  }
}

async function removeItem(id) {
  try {
    await api(`/api/items/${id}`, { method: 'DELETE' });
    await load();
  } catch (error) {
    showError(error.message);
  }
}

document.querySelector('#open-add').addEventListener('click', () => openItem());
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
document.querySelector('#cancel-dialog').addEventListener('click', () => dialog.close());
search.addEventListener('input', load);

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const quantity = Number(form.elements.quantity.value);
  const reorderPoint = Number(form.elements.reorderPoint.value);
  if (!Number.isInteger(quantity) || quantity < 0 || !Number.isInteger(reorderPoint) || reorderPoint < 0) {
    showError('Quantity and reorder point must be non-negative integers.');
    return;
  }
  const input = {
    name: form.elements.name.value,
    sku: form.elements.sku.value,
    quantity,
    reorderPoint,
  };
  try {
    if (itemId.value) {
      await api(`/api/items/${itemId.value}`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(input),
      });
    } else {
      await api('/api/items', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(input),
      });
    }
    dialog.close();
    await load();
  } catch (error) {
    showError(error.message);
  }
});

load();
