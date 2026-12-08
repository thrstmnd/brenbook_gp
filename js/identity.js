import { getState, updateState, DEFAULT_STATE, getStorageWarning, subscribe } from './state.js';

const form = document.querySelector('#identity-form');
const fields = [form.elements.name, form.elements.slogan];
const status = document.querySelector('#editor-status');

function showError(field, invalid) {
  const error = document.querySelector(`#${field.name}-error`);
  error.hidden = !invalid;
  if (invalid) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
}
function refreshBrief(state) {
  document.querySelectorAll('[data-brief]').forEach(el => { el.textContent = state[el.dataset.brief]; });
}
function fillFields(state) {
  for (const field of fields) {
    field.value = state[field.name];
    showError(field, false);
  }
}
function saveField(field) {
  const value = field.value.trim();
  showError(field, !value);
  if (!value) {
    status.textContent = 'Заполни обязательные поля. Последнее корректное значение сохранено.';
    return false;
  }
  updateState({ [field.name]: value });
  status.textContent = fields.some(item => !item.value.trim())
    ? 'Одно из обязательных полей не заполнено.'
    : getStorageWarning() ? 'Изменения применены без сохранения.' : 'Изменения сохранены в этом браузере.';
  return true;
}
fillFields(getState());
refreshBrief(getState());
subscribe(refreshBrief);
for (const field of fields) field.addEventListener('input', () => saveField(field));
form.addEventListener('submit', event => {
  event.preventDefault();
  const valid = fields.map(saveField);
  const firstInvalid = valid.indexOf(false);
  if (firstInvalid !== -1) { fields[firstInvalid].focus(); return; }
  location.href = 'colors.html';
});
document.querySelector('#reset-identity').addEventListener('click', () => {
  const state = updateState({ name: DEFAULT_STATE.name, slogan: DEFAULT_STATE.slogan });
  fillFields(state);
  status.textContent = getStorageWarning() ? 'Демоданные восстановлены без сохранения.' : 'Название и слоган восстановлены.';
});
