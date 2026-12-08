import { $, stage } from './utils.js';
import { state } from './state.js';
import { sound } from './sound.js';
import { tour } from './tour.js';
import { render } from './views.js';
import { ACTIONS, pressLetter, showResults } from './game.js';

document.addEventListener('pointerdown', ()=>sound.init());

stage.addEventListener('click', e=>{
  const key = e.target.closest('[data-letter]');
  if(key){ pressLetter(key.dataset.letter); return; }
  const el = e.target.closest('[data-action]');
  if(el && !el.disabled && ACTIONS[el.dataset.action]) ACTIONS[el.dataset.action](el);
});

$('#howto').addEventListener('click', e=>{ e.currentTarget.blur(); tour.open(); });
$('#finish').addEventListener('click', e=>{ e.currentTarget.blur(); if(!$('#wheel').classList.contains('on')) showResults(); });
$('#mute').addEventListener('click', e=>{ state.muted = !state.muted; e.currentTarget.textContent = state.muted ? '🔇 Sound' : '🔊 Sound'; e.currentTarget.blur(); });

$('#full').addEventListener('click', e=>{
  e.currentTarget.blur();
  const req = document.fullscreenElement ? document.exitFullscreen?.() : document.documentElement.requestFullscreen?.();
  req?.catch?.(()=>{});
});

document.addEventListener('keydown', e=>{
  sound.init();
  if(e.ctrlKey || e.metaKey || e.altKey) return;
  if(tour.isOpen){
    if(['Space','Enter','ArrowRight'].includes(e.code)){ e.preventDefault(); tour.next(); }
    if(e.code==='Escape') tour.close();
    return;
  }
  if(e.code==='Escape'){ ACTIONS.cancelBuy(); return; }
  if(e.code==='KeyV' && state.view==='play' && state.phase==='spin'){ e.preventDefault(); ACTIONS.buy(); return; }
  if(e.code==='KeyC' && state.view==='play' && state.phase==='spin'){ e.preventDefault(); ACTIONS.buyC(); return; }
  const letter = e.code.match(/^Key([A-Z])$/);
  if(letter && (state.view==='play' || state.view==='bonus')){ e.preventDefault(); pressLetter(letter[1]); return; }
  if(['Space','Enter','ArrowRight'].includes(e.code)){
    const primary = stage.querySelector('[data-primary]:not(:disabled)');
    if(primary){ e.preventDefault(); primary.click(); }
  }
});

(() => {
  const c = $('#snow');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = c.getContext('2d'), dpr = window.devicePixelRatio || 1;
  let W = 0, H = 0;
  const size = () => { W = c.width = innerWidth*dpr; H = c.height = innerHeight*dpr; };
  size(); addEventListener('resize', size);
  const flakes = Array.from({length:90}, ()=>({x:Math.random(), y:Math.random(), r:Math.random()*2.2+.8, s:Math.random()*.0011+.0004, d:Math.random()*6.28}));
  const loop = () => {
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle = 'rgba(251,247,240,.5)';
    for(const f of flakes){
      f.y += f.s; f.d += .01;
      if(f.y>1.02){ f.y = -.02; f.x = Math.random(); }
      ctx.beginPath(); ctx.arc((f.x+Math.sin(f.d)*.01)*W, f.y*H, f.r*dpr, 0, 6.28); ctx.fill();
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();

render();
