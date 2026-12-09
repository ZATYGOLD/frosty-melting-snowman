import { SLOT_COLORS, WHEEL } from './config.js';
import { $, shuffle } from './utils.js';
import { state } from './state.js';
import { sound } from './sound.js';

export const wheelLayout = slots => {
  const n = slots.length, ok = a => a.every((s,i)=>s.v!==a[(i+1)%n].v);
  let order = shuffle(slots);
  for(let tries=0; tries<3000 && !ok(order); tries++) order = shuffle(slots);
  return order;
};

export const wheel = (() => {
  const wrap = $('#wheel'), rot = $('#wheel-rot'), result = $('#wheel-result');
  const seg = 360 / WHEEL.length;
  const sun = s => s.v==='sun';
  const label = (s, l) => sun(s) ? '☀️ SUN' : `${l} = ❄️ ${s.v}`;
  const zhLabel = (s, l) => sun(s) ? '太陽！Frosty 會融化' : `每個 ${l} 得到 ${s.v} 片雪花`;
  const letter = $('#wheel-letter');
  const point = (a, r) => [200 + r*Math.sin(a*Math.PI/180), 200 - r*Math.cos(a*Math.PI/180)];
  const draw = slots => { rot.innerHTML = slots.map((s,i)=>{
    const [x1,y1] = point(i*seg, 190), [x2,y2] = point((i+1)*seg, 190), mid = i*seg + seg/2;
    const dark = sun(s), text = dark ? '☀️<tspan x="0" dy="17">SUN</tspan>' : s.v, size = dark ? 17 : 44;
    return `<path d="M200 200 L${x1} ${y1} A190 190 0 0 1 ${x2} ${y2} Z" fill="${SLOT_COLORS[s.v]}" stroke="#1E1B2E" stroke-width="4"/>
      <g transform="rotate(${mid} 200 200) translate(200 ${dark ? 56 : 70})"><text x="0" y="0" text-anchor="middle" font-family="Trebuchet MS, Verdana, sans-serif" font-weight="700" font-size="${size}" fill="${dark?'#F2C14E':'#1E1B2E'}">${text}</text></g>`;
  }).join('') + `<circle cx="200" cy="200" r="192" fill="none" stroke="#FBF7F0" stroke-width="6"/>`; };
  draw(WHEEL);
  return {
    label,
    spin(l, done){
      const slots = wheelLayout(WHEEL);
      letter.textContent = l;
      draw(slots);
      const idx = Math.floor(Math.random()*slots.length), centre = idx*seg + seg/2;
      const current = ((state.rotation % 360) + 360) % 360;
      const delta = ((360 - centre) - current + 720) % 360;
      state.rotation += 5*360 + delta;
      result.classList.remove('on');
      wrap.classList.add('on');
      requestAnimationFrame(()=>{ rot.style.transform = `rotate(${state.rotation}deg)`; });
      let wait = 60, elapsed = 0;
      const tick = () => { if(elapsed>4000) return; sound.click(); elapsed += wait; wait *= 1.12; setTimeout(tick, wait); };
      tick();
      setTimeout(()=>{
        const s = slots[idx];
        result.innerHTML = `${label(s, l)}<span class="zh" style="text-align:center;color:#3A3555">${zhLabel(s, l)}</span>`;
        result.classList.add('on');
        setTimeout(()=>{ wrap.classList.remove('on'); done(s); }, 2200);
      }, 4300);
    }
  };
})();
