import { getState, getPalette, getFont, LAYOUTS, updateState, resetState, subscribe, getStorageWarning } from './state.js';

const status = document.querySelector('#air-status');
const radios = [...document.querySelectorAll('input[name="layout"]')];
const artworks = [...document.querySelectorAll('[data-air-art]')];
const setText = (id, value) => { document.getElementById(id).textContent = value; };

function render(state) {
  const palette = getPalette(state.paletteId);
  const font = getFont(state.fontId);
  const layout = LAYOUTS.find(item => item.id === state.layoutId);
  radios.forEach(radio => { radio.checked = radio.value === state.layoutId; });
  artworks.forEach(art => {
    art.dataset.layout = state.layoutId;
    // Scale the chosen type size to the width of each carrier.
    // Limit very long titles to a readable composition; the text still wraps.
    const titleScale = Math.min(state.fontSize / 2.1, 55 / Math.sqrt(Math.max(1, state.name.length)));
    art.style.setProperty('--air-title-scale', String(titleScale));
  });
  setText('air-audience', state.audience);
  setText('air-goal', state.goal);
  setText('air-character', state.character);
  setText('air-type', `${state.fontSize} px / ${state.fontWeight} · ${font.name}`);
  setText('air-layout', layout.name);
  for (const [key, color] of [['bg',palette.background],['text',palette.text],['accent',palette.accent]]) {
    document.getElementById(`air-swatch-${key}`).style.backgroundColor = color;
    setText(`air-hex-${key}`, color);
  }
}
function showStatus(message) {
  status.textContent = getStorageWarning() ? 'Изменения применены без сохранения.' : message;
}
radios.forEach(radio => radio.addEventListener('change', () => {
  if (!radio.checked) return;
  updateState({layoutId:radio.value});
  showStatus('Композиция сохранена в этом браузере.');
}));
document.querySelector('#air-reset').addEventListener('click', () => {
  resetState();
  showStatus('Все настройки возвращены к демоданным.');
});
document.querySelector('#air-print').addEventListener('click', () => window.print());
render(getState());
subscribe(render);
showStatus('Текущие настройки готовы к экспорту.');
