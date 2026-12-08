import { CHEER_LINES } from './config.js';
import { $, stage } from './utils.js';
import { state } from './state.js';
import { moodFor, setMood } from './frosty.js';

export const say = (() => {
  let timer = null;
  return ([en, zh], sad=false, ms=2600) => {
    const el = $('#bubble');
    if(!el) return;
    el.innerHTML = `${en}<span class="zh">${zh}</span>`;
    el.classList.toggle('sad', sad);
    el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(()=>el.classList.remove('on'), ms);
  };
})();

export function cheer(){
  const svg = stage.querySelector('.frosty');
  if(!svg) return;
  setMood('joy', svg);
  say(CHEER_LINES[Math.floor(Math.random()*CHEER_LINES.length)]);
  clearTimeout(state.cheerTimer);
  state.cheerTimer = setTimeout(()=>{ if(!['won'].includes(state.phase)) setMood(moodFor(state.melt)); }, 2200);
}

export const toast = (() => {
  const el = $('#toast'), queue = [];
  let busy = false;
  const next = () => {
    if(!queue.length){ busy = false; return; }
    busy = true;
    const [msg, bad] = queue.shift();
    el.textContent = msg;
    el.classList.toggle('bad', bad);
    el.classList.add('on');
    setTimeout(()=>{ el.classList.remove('on'); setTimeout(next, 300); }, 2600);
  };
  const show = (msg, bad=false) => { queue.push([msg, bad]); if(!busy) next(); };
  show.clear = () => { queue.length = 0; };
  return show;
})();

export function confetti(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = $('#confetti'), colors = ['#E8467C','#F2C14E','#5BC0BE','#FBF7F0','#F28C4E'];
  box.innerHTML = Array.from({length:140}, ()=>`<i style="left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*colors.length)]};animation-duration:${2.5+Math.random()*2.5}s;animation-delay:${Math.random()*1.5}s"></i>`).join('');
  setTimeout(()=>{ box.innerHTML = ''; }, 7000);
}
