export const STORAGE_KEY = 'off-air-brandbook';
let warning = '';
export function storageWarning() { return warning; }
export function readDraft() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Invalid draft');
    return parsed;
  } catch {
    warning = 'Не удалось прочитать черновик. Работа продолжается без восстановления данных.';
    return null;
  }
}
export function writeDraft(value) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    warning = '';
    return true;
  } catch {
    warning = 'Не удалось сохранить черновик. Настройки действуют на этой странице, но могут потеряться при переходе или обновлении.';
    return false;
  }
}
export function markInvalidDraft() {
  warning = 'Некоторые настройки черновика повреждены. Использованы корректные значения или демоданные.';
}
