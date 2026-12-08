import { getState, getStorageWarning, subscribe, applyPreview, getPalette, getFont } from './state.js';
function refresh(state) {
  const warning=document.querySelector('[data-storage-warning]');
  if(warning){ warning.textContent=getStorageWarning(); warning.hidden=!warning.textContent; }
  document.querySelectorAll('[data-draft-name]').forEach(el=>el.textContent=state.name);
  document.querySelectorAll('[data-draft-slogan]').forEach(el=>el.textContent=state.slogan);
  document.querySelectorAll('[data-draft-palette]').forEach(el=>el.textContent=getPalette(state.paletteId).name);
  document.querySelectorAll('[data-draft-font]').forEach(el=>el.textContent=getFont(state.fontId).name);
  document.querySelectorAll('[data-brand-preview]').forEach(el=>applyPreview(el,state));
}
refresh(getState()); subscribe(refresh);
