import { readDraft, writeDraft, markInvalidDraft, storageWarning } from './storage.js';

export const PALETTES = Object.freeze([
  Object.freeze({ id:'neutral-signal', name:'Neutral Signal', background:'#F5F2EB', text:'#111111', accent:'#3046FF', onAccent:'#FFFFFF' }),
  Object.freeze({ id:'night-broadcast', name:'Night Broadcast', background:'#0F0F12', text:'#F3F1EC', accent:'#C7FF3C', onAccent:'#111111' }),
  Object.freeze({ id:'red-frequency', name:'Red Frequency', background:'#EDE7DC', text:'#161616', accent:'#D94A38', onAccent:'#000000' })
]);
export const FONTS = Object.freeze([
  Object.freeze({id:'manrope', name:'Manrope', family:'Manrope, Arial, sans-serif', weights:[400,500,600,700,800]}),
  Object.freeze({id:'ibm-plex-mono', name:'IBM Plex Mono', family:'"IBM Plex Mono", "Courier New", monospace', weights:[400,500,600,700]})
]);
export const LAYOUTS = Object.freeze([{id:'layout-1',name:'01 / Signal'},{id:'layout-2',name:'02 / Fragment'}]);
export const LIMITS = Object.freeze({ name:60, slogan:120, audience:300, goal:300, character:120, previewText:240, minFontSize:16, maxFontSize:96 });
export const DEFAULT_STATE = Object.freeze({
  name:'OFF AIR', slogan:'Sound without boundaries.',
  audience:'Слушатели независимой и экспериментальной музыки, молодые артисты и творческие люди.',
  goal:'Открывать музыку за пределами привычных жанров и коммерческих форматов.',
  character:'Смелый, интеллектуальный, свободный',
  paletteId:'neutral-signal', fontId:'manrope', fontSize:36, fontWeight:700,
  previewText:'Broadcasting beyond genres.', layoutId:'layout-1'
});
export function getPalette(id) { return PALETTES.find(p=>p.id===id) || PALETTES[0]; }
export function getFont(id) { return FONTS.find(f=>f.id===id) || FONTS[0]; }
function normalize(raw) {
  const result={...DEFAULT_STATE};
  for (const key of ['name','slogan','audience','goal','character','previewText']) {
    if (typeof raw[key]==='string' && (key==='previewText' || raw[key].trim())) result[key]=raw[key].slice(0,LIMITS[key]);
  }
  if (PALETTES.some(p=>p.id===raw.paletteId)) result.paletteId=raw.paletteId;
  if (FONTS.some(f=>f.id===raw.fontId)) result.fontId=raw.fontId;
  if (LAYOUTS.some(l=>l.id===raw.layoutId)) result.layoutId=raw.layoutId;
  if (typeof raw.fontSize==='number' && Number.isFinite(raw.fontSize)) result.fontSize=Math.round(Math.max(LIMITS.minFontSize,Math.min(LIMITS.maxFontSize,raw.fontSize)));
  const weights=getFont(result.fontId).weights;
  if (typeof raw.fontWeight==='number' && Number.isFinite(raw.fontWeight)) result.fontWeight=weights.reduce((a,b)=>Math.abs(b-raw.fontWeight)<Math.abs(a-raw.fontWeight)?b:a);
  return result;
}
const draft=readDraft();
let state=normalize(draft || {});
if (draft && Object.keys(DEFAULT_STATE).some(k=>draft[k]!==state[k])) markInvalidDraft();
const listeners=new Set();
export function getState() { return {...state}; }
export function getStorageWarning() { return storageWarning(); }
export function subscribe(callback) { listeners.add(callback); return ()=>listeners.delete(callback); }
function notify() { for (const fn of listeners) fn(getState()); }
export function updateState(patch) {
  state=normalize({...state,...patch});
  writeDraft(state); notify(); return getState();
}
export function resetState() { state={...DEFAULT_STATE}; writeDraft(state); notify(); return getState(); }
// Apply chosen design only to a preview, not to the site navigation.
export function applyPreview(element, value=getState()) {
  const palette=getPalette(value.paletteId), font=getFont(value.fontId);
  for (const [k,v] of Object.entries({'--preview-bg':palette.background,'--preview-text':palette.text,'--preview-accent':palette.accent,'--preview-on-accent':palette.onAccent,'--preview-font':font.family,'--preview-size':`${value.fontSize}px`,'--preview-weight':String(value.fontWeight)})) element.style.setProperty(k,v);
}
