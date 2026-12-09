import { FONTS, LIMITS, DEFAULT_STATE, getState, getFont, updateState, subscribe, getStorageWarning } from './state.js';
const text = document.querySelector('#type-text');
const font = document.querySelector('#type-font');
const weight = document.querySelector('#type-weight');
const size = document.querySelector('#type-size');
const status = document.querySelector('#type-status');
const names = {400:'Regular',500:'Medium',600:'Semibold',700:'Bold',800:'ExtraBold'};
for (const item of FONTS) font.add(new Option(item.name,item.id));
text.maxLength = LIMITS.previewText;
size.min = LIMITS.minFontSize;
size.max = LIMITS.maxFontSize;
let lastFont;
function render(state) {
  const selected = getFont(state.fontId);
  if (text.value !== state.previewText) text.value = state.previewText;
  font.value = selected.id;
  if (lastFont !== selected.id) {
    weight.replaceChildren(...selected.weights.map(value => new Option(`${names[value]} / ${value}`,String(value))));
    lastFont = selected.id;
  }
  weight.value = String(state.fontWeight);
  size.value = String(state.fontSize);
  document.querySelector('#type-count').textContent = state.previewText.length;
  document.querySelector('#type-size-value').textContent = `${state.fontSize} px`;
  document.querySelector('#type-preview-font').textContent = `${selected.name} / ${state.fontWeight}`;
  document.querySelector('#type-preview-size').textContent = `${state.fontSize} PX`;
  document.querySelector('#type-sample').textContent = state.previewText || 'Введите текст для пробы.';
}
function change(patch) {
  updateState(patch);
  status.textContent = getStorageWarning() ? 'Настройки применены без сохранения.' : 'Настройки сохранены в этом браузере.';
}
text.addEventListener('input',()=>change({previewText:text.value}));
font.addEventListener('change',()=>change({fontId:font.value}));
weight.addEventListener('change',()=>change({fontWeight:Number(weight.value)}));
size.addEventListener('input',()=>change({fontSize:Number(size.value)}));
document.querySelector('#type-reset').addEventListener('click',()=>change({fontId:DEFAULT_STATE.fontId,fontSize:DEFAULT_STATE.fontSize,fontWeight:DEFAULT_STATE.fontWeight,previewText:DEFAULT_STATE.previewText}));
render(getState());
subscribe(render);
status.textContent = getStorageWarning() ? 'Использованы доступные настройки.' : 'Настройки готовы к изменению.';
