import { PHRASES, RULES } from './config.js';
import { $, isVowel, shuffle, stage, store } from './utils.js';
import { consonantsLeft, hidden, letters, makeWords, phrase, recordKey, state, totalStars, vowelsLeftToGuess } from './state.js';
import { sound } from './sound.js';
import { lineFor, moodFor, setMood } from './frosty.js';
import { cheer, confetti, say, toast } from './effects.js';
import { wheel } from './wheel.js';
import { tour } from './tour.js';
import { keyState, render, renderBar, update } from './views.js';

export function addBank(n){
  state.bank = Math.max(0, state.bank + n);
  renderBar(n>0);
}

export function reveal(l){
  state.guessed.add(l);
  state.fresh.add(l);
}

export function afterLetter(hold=1200){
  const solved = !hidden().length, lost = state.melt>=RULES.lives;
  state.phase = 'wait';
  update();
  clearTimeout(state.waitTimer);
  state.waitTimer = setTimeout(()=>{
    if(state.phase!=='wait') return;
    if(solved){ endPhrase(true); return; }
    if(lost){ endPhrase(false); return; }
    state.phase = consonantsLeft().length ? 'spin' : 'free';
    if(state.phase==='free' && !state.freeVowelNote){ state.freeVowelNote = true; toast('Only vowels left. Vowels are free! 母音免費！'); }
    update();
  }, hold);
}

export const revealHold = count => 700 + count*RULES.tileStep*1000;

export function meltFX(){
  const svg = stage.querySelector('.frosty'), flash = $('#flash');
  if(svg){
    svg.classList.remove('fx'); void svg.getBoundingClientRect(); svg.classList.add('fx');
    clearTimeout(state.fxTimer);
    state.fxTimer = setTimeout(()=>svg.classList.remove('fx'), 2200);
  }
  flash.classList.remove('on'); void flash.offsetWidth; flash.classList.add('on');
}

export function meltOne(){
  state.melt = Math.min(RULES.lives, state.melt+1);
  clearTimeout(state.cheerTimer);
  setMood(moodFor(state.melt));
  meltFX();
  say(lineFor(state.melt), true);
}

export function endPhrase(won){
  const stars = won ? (state.melt<=1 ? 3 : state.melt<=Math.floor(RULES.lives/2) ? 2 : 1) : 0;
  state.stars[state.round] = stars;
  state.phase = won ? 'won' : 'lost';
  if(won){ sound.win(); toast(`You saved Frosty! ${'⭐'.repeat(stars)}`); } else sound.melt();
  update();
  if(won){ setMood('joy'); say(['You saved me!', '你們救了我！'], false, 4000); }
}

export function pressLetter(l){
  const ks = keyState(l);
  if(!ks.enabled) return;
  if(state.view==='bonus'){ state.picks.push(l); sound.click(); if(state.picks.length===RULES.bonusConsonants+RULES.bonusVowels) state.phase = 'bonusShow'; update(); return; }
  const count = phrase().text.split('').filter(c=>c===l).length;
  if(isVowel(l)){
    const cost = state.phase==='buy' ? RULES.vowelPrice : 0;
    if(cost) addBank(-cost);
    reveal(l);
    if(count){ sound.ding(count); cheer(); } else { sound.miss(); toast(`No ${l}! 沒有 ${l}！`, true); }
    afterLetter(count ? revealHold(count) : 1200);
    return;
  }
  if(state.phase==='freeC' || state.phase==='buyC'){
    if(state.phase==='buyC') addBank(-RULES.consonantPrice);
    reveal(l);
    if(count){ sound.ding(count); cheer(); } else { sound.miss(); toast(`No ${l}! 沒有 ${l}！`, true); }
    afterLetter(count ? revealHold(count) : 1200);
    return;
  }
  reveal(l);
  if(count){
    const earned = count * state.value;
    addBank(earned);
    sound.ding(count); setTimeout(()=>sound.coin(), count*RULES.tileStep*1000);
    toast(`${count} × ${l}! +${earned} ❄️`);
    cheer();
  } else {
    meltOne(); sound.miss();
    toast(`No ${l}! Frosty melts! 沒有 ${l}！`, true);
  }
  afterLetter(count ? revealHold(count) : 2200);
}

export function startPhrase(){
  clearTimeout(state.waitTimer);
  Object.assign(state, {guessed:new Set(), fresh:new Set(), melt:0, bank:0, phase:'spin', freeVowelNote:false, value:0, words:makeWords(state.order[state.round])});
  state.view = 'play';
  render();
  setTimeout(()=>say(state.round===0 ? ['Hi, class! Let’s go!', '大家好！開始吧！'] : ['Here we go again!', '再來一題！']), 400);
}

export function clearTimer(){ clearInterval(state.timer); state.timer = null; }

export function startBonusTimer(){
  clearTimer();
  state.timeLeft = RULES.bonusSeconds;
  const draw = () => {
    const el = $('#timer');
    if(!el) return;
    el.classList.toggle('hurry', state.timeLeft<=5);
    el.querySelector('i').style.width = `${state.timeLeft/RULES.bonusSeconds*100}%`;
    el.querySelector('span').textContent = `${state.timeLeft}s`;
  };
  draw();
  state.timer = setInterval(()=>{
    state.timeLeft--;
    draw();
    if(state.timeLeft<=5 && state.timeLeft>0) sound.tick();
    if(state.timeLeft<=0){ clearTimer(); finishBonus(false); }
  }, 1000);
}

export function finishBonus(won){
  clearTimer();
  state.bonusStar = won ? RULES.bonusStars : 0;
  letters().forEach(l=>{ if(won && !state.guessed.has(l)) reveal(l); });
  state.phase = 'bonusDone';
  if(won){ sound.win(); toast(`Bonus! +${RULES.bonusStars} ⭐`); } else sound.melt();
  update();
}

export function showResults(){
  clearTimer();
  clearTimeout(state.waitTimer);
  toast.clear();
  state.record = store.get(recordKey());
  state.newRecord = totalStars() > state.record;
  if(state.newRecord){ state.record = totalStars(); store.set(recordKey(), state.record); }
  state.view = 'results';
  render();
  sound.fanfare();
  confetti();
}

export const ACTIONS = {
  count: el => { state.count = +el.dataset.n; render(); },
  start: () => {
    const picks = shuffle(PHRASES.map((_,i)=>i));
    state.order = picks.slice(0, state.count);
    state.bonusIndex = picks[state.count];
    Object.assign(state, {round:0, bank:0, stars:[], bonusStar:0, picks:[]});
    startPhrase();
  },
  spin: () => {
    if(state.phase!=='spin' || !consonantsLeft().length) return;
    state.phase = 'spinning';
    update();
    wheel.spin(seg=>{
      if(seg.v==='sun'){
        meltOne(); sound.miss();
        toast('The sun! Frosty melts! 太陽來了！', true);
        afterLetter(2200);
      } else if(seg.v==='gift'){
        addBank(1); sound.coin();
        toast('Free snowflake! +1 ❄️ 送你一片雪花！');
        afterLetter(900);
      } else if(seg.v==='freeC'){
        state.phase = 'freeC';
        toast('Free letter! 免費子音！');
        update();
      } else if(seg.v==='free'){
        const vowelsLeft = vowelsLeftToGuess();
        state.phase = vowelsLeft ? 'free' : 'spin';
        if(vowelsLeft) toast('Free vowel! 免費母音！'); else toast('No vowels left. Spin again! 再轉一次！');
        update();
      } else {
        state.value = seg.v;
        state.phase = 'pick';
        update();
      }
    });
  },
  buy: () => {
    if(state.phase!=='spin' || state.bank<RULES.vowelPrice || !vowelsLeftToGuess()) return;
    state.phase = 'buy';
    update();
  },
  buyC: () => {
    if(state.phase!=='spin' || state.bank<RULES.consonantPrice || !consonantsLeft().length) return;
    state.phase = 'buyC';
    update();
  },
  cancelBuy: () => { if(state.phase==='buy' || state.phase==='buyC'){ state.phase = 'spin'; update(); } },
  howto: () => tour.open(),
  next: () => {
    if(state.round<state.order.length-1){ state.round++; startPhrase(); return; }
    state.view = 'bonusIntro';
    render();
  },
  bonusStart: () => {
    Object.assign(state, {view:'bonus', guessed:new Set(RULES.bonusGiven.split('')), fresh:new Set(RULES.bonusGiven.split('')), picks:[], phase:'bonusPick', melt:0, words:makeWords(state.bonusIndex)});
    render();
  },
  bonusReveal: () => {
    state.picks.forEach(reveal);
    state.picks = [];
    state.phase = 'bonusGo';
    sound.ding(2);
    update();
    startBonusTimer();
  },
  bonusRight: () => finishBonus(true),
  results: () => showResults(),
  reset: () => { clearTimer(); clearTimeout(state.waitTimer); toast.clear(); state.view = 'setup'; render(); }
};
