import { TOUR } from './config.js';
import { $ } from './utils.js';

export const tour = (() => {
  const wrap = $('#tour'), card = $('#tour-card');
  let i = 0;
  const draw = () => {
    const t = TOUR[i], last = i===TOUR.length-1;
    card.innerHTML = `<p class="tour-step">玩法說明 How to play · ${i+1} / ${TOUR.length}</p>
      <span class="tour-icon">${t.icon}</span><p class="tour-en">${t.en}</p><p class="tour-zh">${t.zh}</p>
      <div class="tour-dots">${TOUR.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
      <div class="row">${i?`<button class="btn small ghost" type="button" data-tour="-1">◀ Back<span class="zh">上一步</span></button>`:''}
      <button class="btn${last?' gold':''}" type="button" data-tour="${last?'close':'1'}">${last?'Let’s play!<span class="zh">開始玩！</span>':'Next ▶<span class="zh">下一步</span>'}</button></div>`;
  };
  card.addEventListener('click', e=>{
    const b = e.target.closest('[data-tour]');
    if(!b) return;
    if(b.dataset.tour==='close') api.close(); else { i = Math.max(0, Math.min(TOUR.length-1, i + +b.dataset.tour)); draw(); }
  });
  wrap.addEventListener('click', e=>{ if(e.target===wrap) api.close(); });
  const api = {
    get isOpen(){ return wrap.classList.contains('on'); },
    open(){ i = 0; draw(); wrap.classList.add('on'); },
    close(){ wrap.classList.remove('on'); },
    next(){ if(i===TOUR.length-1) api.close(); else { i++; draw(); } }
  };
  return api;
})();
