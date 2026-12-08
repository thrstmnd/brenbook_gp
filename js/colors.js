import { PALETTES, DEFAULT_STATE, getState, getPalette, updateState, subscribe, getStorageWarning } from './state.js';
const descriptions = {
  'neutral-signal': 'Основная палитра: светлая, контрастная и редакционная. Для повседневных коммуникаций.',
  'night-broadcast': 'Ночная палитра: тёмный фон и яркий сигнал. Для специальных эфиров и музыкальных событий.',
  'red-frequency': 'Экспрессивная палитра: тёплая основа и красный акцент. Для анонсов и культурных кампаний.'
};
const options = document.querySelector('#palette-options');
const status = document.querySelector('#color-status');
for (const [index, palette] of PALETTES.entries()) {
  const label = document.createElement('label');
  label.className = 'palette-option';
  // Only fixed values from the shared catalogue are inserted into this template.
  label.innerHTML = `<span class="palette-option-head"><strong>0${index+1} / ${palette.name.toUpperCase()}</strong><input type="radio" name="palette" value="${palette.id}" aria-label="${palette.name}"></span><span>${descriptions[palette.id]}</span><span class="palette-swatches">${[['Фон',palette.background],['Текст',palette.text],['Акцент',palette.accent]].map(([role,hex])=>`<span class="palette-swatch"><span class="swatch-fill" style="--swatch:${hex}" aria-hidden="true"></span><span>${role}<br>${hex}</span></span>`).join('')}</span>`;
  options.append(label);
}
function render(state) {
  const palette = getPalette(state.paletteId);
  options.querySelectorAll('input').forEach(input => {input.checked = input.value === palette.id;});
  document.querySelector('#palette-number').textContent = String(PALETTES.indexOf(palette)+1).padStart(2,'0');
  document.querySelector('#palette-description').textContent = descriptions[palette.id];
  document.querySelector('#current-bg').textContent = palette.background;
  document.querySelector('#current-text').textContent = palette.text;
  document.querySelector('#current-accent').textContent = palette.accent;
}
function choose(id) {
  updateState({paletteId:id});
  status.textContent = getStorageWarning() ? 'Палитра применена без сохранения.' : 'Палитра сохранена в этом браузере.';
}
options.addEventListener('change', event => {if(event.target.matches('input[name="palette"]')) choose(event.target.value);});
document.querySelector('#reset-palette').addEventListener('click',()=>choose(DEFAULT_STATE.paletteId));
render(getState());
subscribe(render);
status.textContent = getStorageWarning() ? 'Использованы доступные настройки.' : 'Текущая палитра готова к изменению.';
