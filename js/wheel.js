import { SLOT_COLORS, WHEEL } from './config.js';
import { $, shuffle } from './utils.js';
import { livesLow, state } from './state.js';
import { sound } from './sound.js';

export const wheelLayout = slots => {
  const n = slots.length, ok = a => a.every((s,i)=>s.v!==a[(i+1)%n].v);
  let order = shuffle(slots);
  for(let tries=0; tries<3000 && !ok(order); tries++) order = shuffle(slots);
  return order;
};

export const wheelSlots = () => {
  const slots = WHEEL.map(s=>({...s}));
  if(livesLow()) slots.find(s=>s.v==='sun').v = 'life';
  return slots;
};

export const wheel = (() => {
  const wrap = $('#wheel'), rot = $('#wheel-rot'), result = $('#wheel-result');
  const seg = 360 / WHEEL.length;
  const special = {sun:{label:'☀️ SUN', zh:'太陽！Frosty 會融化', art:'☀️<tspan x="0" dy="17">SUN</tspan>', ink:'#F2C14E'},
                   life:{label:'❤️ FREE LIFE', zh:'Frosty 多一條命！', art:'❤️<tspan x="0" dy="17">LIFE</tspan>', ink:'#1E1B2E'},
                   respin:{label:'🔄 SPIN AGAIN', zh:'再轉一次！', art:'🔄<tspan x="0" dy="17">AGAIN</tspan>', ink:'#1E1B2E'}};
  const label = (s, l) => special[s.v]?.label ?? `${l} = ❄️ ${s.v}`;
  const zhLabel = (s, l) => special[s.v]?.zh ?? `每個 ${l} 得到 ${s.v} 片雪花`;
  const letter = $('#wheel-letter');
  const point = (a, r) => [200 + r*Math.sin(a*Math.PI/180), 200 - r*Math.cos(a*Math.PI/180)];
  const draw = slots => { rot.innerHTML = slots.map((s,i)=>{
    const [x1,y1] = point(i*seg, 190), [x2,y2] = point((i+1)*seg, 190), mid = i*seg + seg/2;
    const sp = special[s.v], text = sp ? sp.art : s.v, size = sp ? 17 : 44;
    return `<path d="M200 200 L${x1} ${y1} A190 190 0 0 1 ${x2} ${y2} Z" fill="${SLOT_COLORS[s.v]}" stroke="#1E1B2E" stroke-width="4"/>
      <g transform="rotate(${mid} 200 200) translate(200 ${sp ? 56 : 70})"><text x="0" y="0" text-anchor="middle" font-family="Trebuchet MS, Verdana, sans-serif" font-weight="700" font-size="${size}" fill="${sp ? sp.ink : '#1E1B2E'}">${text}</text></g>`;
  }).join('') + `<circle cx="200" cy="200" r="192" fill="none" stroke="#FBF7F0" stroke-width="6"/>`; };
  draw(WHEEL);
  return {
    label,
    spin(l, done, slots){
      if(!slots){ slots = wheelLayout(wheelSlots()); draw(slots); }
      letter.textContent = l;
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
        if(s.v==='respin'){ setTimeout(()=>wheel.spin(l, done, slots), 1600); return; }
        setTimeout(()=>{ wrap.classList.remove('on'); done(s); }, 2200);
      }, 4300);
    }
  };
})();
