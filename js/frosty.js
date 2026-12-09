import { MELT_LINES, RULES } from './config.js';
import { stage } from './utils.js';
import { state } from './state.js';

export const PARTS = [
  {key:'nose',   at:1, from:[110,92],  to:[152,301,160]},
  {key:'button', at:2, from:[110,166], to:[70,303,0]},
  {key:'armL',   at:3, from:[66,160],  to:[72,302,-36]},
  {key:'scarf',  at:4, from:[110,124], to:[168,296,-6]},
  {key:'armR',   at:5, from:[154,160], to:[150,303,36]}
];

export const PART_SHAPES = {
  nose:   '<path d="M0 -5 L38 1 L0 5 Z" fill="#F28C4E"/>',
  button: '<circle r="5" fill="#1E1B2E"/>',
  armL:   '<path d="M0 0 L-48 -38 M-30 -24 L-42 -48 M-30 -24 L-54 -20" stroke="#7A4A2A" stroke-width="5" stroke-linecap="round" fill="none"/>',
  armR:   '<path d="M0 0 L48 -38 M30 -24 L42 -48 M30 -24 L54 -20" stroke="#7A4A2A" stroke-width="5" stroke-linecap="round" fill="none"/>',
  scarf:  '<path d="M-40 -8 Q0 8 40 -8 L40 5 Q0 21 -40 5 Z" fill="#E8467C"/><rect x="18" y="0" width="16" height="44" rx="6" fill="#E8467C" transform="rotate(-12 26 2)"/>'
};

export const MOODS = ['happy','uneasy','worried','scared','panic','crying'];
export const moodFor = m => m>=RULES.lives ? 'crying' : MOODS[Math.min(4, Math.round(m/RULES.lives*5))];
export const lineFor = m => MELT_LINES[m>=RULES.lives ? 6 : Math.min(5, Math.max(1, Math.round(m/RULES.lives*5)))];
export const INK = 'stroke="#1E1B2E" stroke-width="3" stroke-linecap="round" fill="none"';
export const SWEAT = (x,y) => `<path d="M${x} ${y} q-5 8 0 11 q5 -3 0 -11z" fill="#9FC3E3"/>`;
export const BIG_EYES = r => `<circle cx="97" cy="80" r="${r}"/><circle cx="123" cy="80" r="${r}"/><circle cx="99" cy="78" r="1.6" fill="#FBF7F0"/><circle cx="125" cy="78" r="1.6" fill="#FBF7F0"/>`;

export const FACES = {
  happy:   `<circle cx="97" cy="80" r="4.5"/><circle cx="123" cy="80" r="4.5"/><circle cx="96" cy="101" r="2.4"/><circle cx="103" cy="105" r="2.4"/><circle cx="110" cy="107" r="2.4"/><circle cx="117" cy="105" r="2.4"/><circle cx="124" cy="101" r="2.4"/>`,
  joy:     `<path d="M91 82 q6 -8 12 0 M117 82 q6 -8 12 0" ${INK}/><path d="M96 100 Q110 116 124 100 Z" fill="#1E1B2E"/>`,
  uneasy:  `<circle cx="97" cy="80" r="4.5"/><circle cx="123" cy="80" r="4.5"/><path d="M101 104 Q110 108 119 104" ${INK}/>`,
  worried: `<circle cx="97" cy="80" r="4.5"/><circle cx="123" cy="80" r="4.5"/><path d="M89 71 L103 67 M117 67 L131 71 M101 106 L119 106" ${INK}/>${SWEAT(140,70)}`,
  scared:  `${BIG_EYES(6)}<path d="M88 69 L103 62 M117 62 L132 69" ${INK}/><ellipse cx="110" cy="107" rx="5" ry="6.5"/>${SWEAT(140,68)}${SWEAT(80,74)}`,
  panic:   `${BIG_EYES(6.8)}<path d="M87 70 L103 61 M117 61 L133 70 M96 107 q3.5 -4 7 0 t7 0 t7 0 t7 0" ${INK}/>${SWEAT(140,66)}${SWEAT(80,72)}${SWEAT(146,90)}`,
  crying:  `<path d="M91 78 q6 5 12 0 M117 78 q6 5 12 0 M88 70 L103 66 M117 66 L132 70" ${INK}/><path d="M98 112 Q110 99 122 112 Z" fill="#1E1B2E"/><path class="tear" d="M95 84 q-4 7 0 9 q4 -2 0 -9z" fill="#9FC3E3"/><path class="tear" d="M125 84 q-4 7 0 9 q4 -2 0 -9z" fill="#9FC3E3"/>`
};

export const DRIPS = [[58,272],[82,296],[138,296],[162,272],[68,184],[152,184]];
export const part = key => { const p = PARTS.find(x=>x.key===key); return `<g class="part" data-part="${key}" transform="translate(${p.from[0]} ${p.from[1]})">${PART_SHAPES[key]}</g>`; };

export const frosty = id => `<svg class="frosty" viewBox="0 0 300 330" role="img" aria-label="Frosty the Snowman">
  <defs><radialGradient id="snow-${id}" cx="38%" cy="30%" r="78%"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".62" stop-color="#ECF1F8"/><stop offset="1" stop-color="#AFBDD4"/></radialGradient></defs>
  <defs><radialGradient id="aura-${id}"><stop offset="0" stop-color="#F2C14E" stop-opacity=".55"/><stop offset="1" stop-color="#F28C4E" stop-opacity="0"/></radialGradient></defs>
  <g class="sun" style="transform-origin:262px 46px;transform:translate(-40px,10px) scale(.6)">
    <circle class="aura" cx="262" cy="46" r="46" fill="url(#aura-${id})"/>
    <g class="rays-spin" style="transform-origin:262px 46px"><g class="rays" style="transform-origin:262px 46px"><g stroke="#F2C14E" stroke-width="5" stroke-linecap="round"><path d="M262 8v12M262 72v12M224 46h12M288 46h12M235 19l8 8M281 65l8 8M289 19l-8 8M243 65l-8 8"/></g></g></g>
    <circle class="sun-core" cx="262" cy="46" r="20" fill="#F2C14E"/>
  </g>
  <ellipse class="puddle" cx="110" cy="304" rx="70" ry="12" fill="#9FC3E3" style="transform-origin:110px 304px;transform:scaleX(.35);opacity:.35"/>
  <g class="ripples" fill="none" stroke="#CFE3F5" stroke-width="2"><ellipse cx="110" cy="305" rx="70" ry="11"/><ellipse cx="110" cy="305" rx="70" ry="11"/></g>
  <g class="debris-layer"></g>
  <g class="hit" style="transform-origin:110px 304px"><g class="wob">
    <g class="man" style="transform-origin:110px 304px">
      ${part('armL')}${part('armR')}
      <circle cx="110" cy="240" r="64" fill="url(#snow-${id})"/>
      <circle cx="110" cy="158" r="48" fill="url(#snow-${id})"/>
      <circle cx="110" cy="88" r="36" fill="url(#snow-${id})"/>
      ${DRIPS.map(([x,y])=>`<path class="drip" d="M${x} ${y} q-4 0 -4 6 v20 q0 6 4 6 q4 0 4 -6 v-20 q0 -6 -4 -6z" fill="#CFE0F0" style="transform-origin:${x}px ${y}px;transform:scaleY(0)"/>`).join('')}
      <g fill="#1E1B2E"><circle cx="110" cy="146" r="5"/><circle cx="110" cy="186" r="5"/></g>
      ${part('button')}
      <g class="face" fill="#1E1B2E">${FACES.happy}</g>
      ${part('nose')}
      ${part('scarf')}
    </g>
    <g class="hat" style="transform-origin:110px 60px">
      <rect x="80" y="10" width="60" height="50" rx="4" fill="#15131F"/>
      <rect x="80" y="43" width="60" height="9" fill="#F2C14E"/>
      <rect x="64" y="56" width="92" height="10" rx="5" fill="#15131F"/>
    </g>
  </g></g>
  <g class="steam" fill="#FBF7F0"><circle cx="44" cy="150" r="9"/><circle cx="178" cy="140" r="11"/><circle cx="36" cy="210" r="8"/></g>
  <g class="drops" fill="#9FC3E3"><path d="M52 200q-7 12 0 16q7-4 0-16z"/><path d="M168 205q-7 12 0 16q7-4 0-16z"/><path d="M46 250q-7 12 0 16q7-4 0-16z"/><path d="M174 255q-7 12 0 16q7-4 0-16z"/><path d="M78 284q-7 12 0 16q7-4 0-16z"/><path d="M142 286q-7 12 0 16q7-4 0-16z"/></g>
</svg>`;

export function meltFrosty(){
  const svg = stage.querySelector('.frosty');
  if(!svg) return;
  const f = state.melt / RULES.lives, gone = state.melt >= RULES.lives;
  const sy = gone ? .07 : 1-f*.72, drop = 252*(1-sy);
  svg.classList.toggle('gone', gone);
  svg.querySelector('.man').style.transform = `scale(${gone?1.5:1+f*.3},${sy})`;
  svg.querySelector('.hat').style.transform = `translate(${gone?40:0}px,${drop + (gone?2:0)}px) rotate(${gone?-16:0}deg)`;
  svg.querySelector('.steam').style.transform = `translateY(${drop*.6}px)`;
  svg.querySelector('.puddle').style.transform = `scaleX(${.35+f*1.5})`;
  svg.querySelector('.puddle').style.opacity = .35 + f*.5;
  svg.querySelector('.sun').style.transform = sunTransform(f);
  svg.style.setProperty('--heat', f);
  svg.classList.toggle('wet', state.melt>0);
  svg.classList.toggle('wobbly', state.melt>=3 && !gone);
  svg.querySelectorAll('.drip').forEach((d,i)=>{ d.style.transform = `scaleY(${gone ? 0 : Math.max(0, state.melt - (i%2)) * .22})`; });
  if(!svg.dataset.mood || (svg.dataset.mood!=='joy' && svg.dataset.mood!==moodFor(state.melt))) setMood(moodFor(state.melt), svg);
  dropParts(svg);
}

export const sunTransform = f => `translate(${-40-90*f}px,${10+30*f}px) scale(${.6+f*1.15})`;
export const meltScale = level => { const f = level / RULES.lives; return level>=RULES.lives ? [1.5,.07] : [1+f*.3, 1-f*.72]; };

export function dropParts(svg){
  PARTS.forEach(p=>{
    if(p.at>state.melt){
      svg.querySelector(`.debris[data-part="${p.key}"]`)?.remove();
      svg.querySelector(`.part[data-part="${p.key}"]`).style.display = '';
      return;
    }
    if(p.at>state.melt || svg.querySelector(`.debris[data-part="${p.key}"]`)) return;
    const [sx, sy] = meltScale(p.at-1);
    const x = 110 + (p.from[0]-110)*sx, y = 304 - (304-p.from[1])*sy;
    svg.querySelector(`.part[data-part="${p.key}"]`).style.display = 'none';
    const g = document.createElementNS('http://www.w3.org/2000/svg','g');
    g.setAttribute('class','debris'); g.dataset.part = p.key;
    g.innerHTML = PART_SHAPES[p.key];
    g.style.transform = `translate(${x}px,${y}px) rotate(0deg)`;
    svg.querySelector('.debris-layer').appendChild(g);
    g.getBoundingClientRect();
    requestAnimationFrame(()=>{ g.style.transform = `translate(${p.to[0]}px,${p.to[1]}px) rotate(${p.to[2]}deg)`; });
  });
}

export function setMood(mood, svg=stage.querySelector('.frosty')){
  if(!svg) return;
  svg.dataset.mood = mood;
  svg.querySelector('.face').innerHTML = FACES[mood];
}
