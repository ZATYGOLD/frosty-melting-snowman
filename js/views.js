import { LETTERS, LETTER_ORDER, RULES } from './config.js';
import { $, isVowel, shuffle, stage } from './utils.js';
import { btn, choices, starRow, steps } from './templates.js';
import { consonantsLeft, fitsWord, foundWord, phrase, phraseWords, state, totalStars, vowelsLeftToGuess } from './state.js';
import { frosty, meltFrosty } from './frosty.js';
import { reveal } from './game.js';

export const VIEWS = {
  setup: () => `<div class="split">
    <div class="art">${frosty('setup')}</div>
    <div class="panel">
      <h1 class="title">Melting<br>Snowman</h1>
      <p class="sub" style="text-align:left">Work together. Save <b>Frosty</b> from the sun!<span class="zh">全班一起合作，救救 Frosty！</span></p>
      ${steps([['🎡','<b>Spin</b> the wheel.<span class="zh">轉轉盤</span>'],['🔤','Say a <b>letter</b>. Get ❄️!<span class="zh">說出一個子音</span>'],['🅰️','<b>Buy</b> letters with ❄️<span class="zh">用雪花買字母</span>'],['☀️','Wrong? Frosty <b>melts</b>!<span class="zh">答錯 Frosty 會融化</span>']])}
      <div class="field"><span class="field-label">Phrases<span class="zh">題數</span></span>${choices('count',[3,5,7])}</div>
      <div class="row">${btn('Start ▶<span class="zh">開始</span>','start',{primary:true})}${btn('❓ How to play<span class="zh">玩法說明</span>','howto',{kind:'ghost'})}</div>
    </div></div>`,

  play: () => `<div class="play">
      <div class="left"><div class="bubble" id="bubble"></div><div class="art" id="art">${frosty('play')}</div><p class="lives" id="lives"></p><div class="stats" id="stats"></div></div>
      <div class="right">
        <div class="status-row"><span class="clue-icon" id="clue" title="Picture clue 看圖提示"></span><p class="status" id="status"></p></div>
        <div id="extra"></div>
        <div class="board" id="board"></div>
        <div class="pick-wrap"><p class="pick-title">Words that might be in the phrase · 可能出現的單字</p><div class="pick-list" id="choices"></div></div>
        <div class="tips" id="tips"></div>
        <div class="keys" id="keys">${LETTERS.map(l=>`<button class="key${isVowel(l)?' vowel':''}" type="button" data-letter="${l}">${l}<small></small></button>`).join('')}</div>
        <div class="actions" id="actions"></div>
      </div>
    </div>`,

  bonusIntro: () => `<p class="round-tag">Bonus Round!</p>
    <h1 class="title" style="text-align:center">One last phrase</h1>
    <div class="bonus-letters">${RULES.bonusGiven.split('').map(l=>`<span>${l}</span>`).join('')}</div>
    <p class="sub">These letters are <b>free</b>. Pick <b>3</b> more letters and <b>1</b> vowel.<br>Then you have <b>15 seconds</b> to say the phrase!<span class="zh">這些字母免費！再選 3 個子音和 1 個母音，然後 15 秒內說出句子！</span></p>
    ${btn('Start the Bonus ▶<span class="zh">開始加分回合</span>','bonusStart',{primary:true})}`,

  results: () => {
    const max = state.count*3 + RULES.bonusStars;
    return `<p class="round-tag">Great job, class!<span class="zh" style="text-align:center">全班做得很好！</span></p>
      <div class="result-card">
        <span class="result-num">⭐ ${totalStars()} <small>/ ${max}</small></span>
        <div class="result-meta"><span>Class record 全班紀錄: <b>⭐ ${state.record}</b></span></div>
        ${state.newRecord ? '<p class="record-new">New class record!</p>' : ''}
      </div>
      ${btn('Play again','reset',{primary:true})}`;
  }
};

export const LABELS = {
  setup: () => 'Set up',
  play: () => `Phrase ${state.round+1} of ${state.order.length}`,
  bonusIntro: () => 'Bonus Round',
  bonus: () => 'Bonus Round',
  results: () => 'Results'
};

export function render(){
  const view = state.view==='bonus' ? 'play' : state.view;
  stage.innerHTML = `<div class="view">${VIEWS[view]()}</div>`;
  const label = $('#label');
  label.textContent = LABELS[state.view]();
  label.classList.toggle('bonus', state.view.startsWith('bonus'));
  $('#finish').hidden = !['play','bonusIntro','bonus'].includes(state.view);
  if(view==='play') update();
}

export function renderBar(bump=false){
  const el = $('#stats');
  if(!el) return;
  el.innerHTML = `${state.view==='play' ? `<span class="stat bank${bump?' bump':''}">❄️ <b>${state.bank}</b></span>` : ''}<span class="stat stars-stat">⭐ <b>${totalStars()}</b></span>`;
}

export function boardHTML(){
  const done = ['won','lost','bonusDone'].includes(state.phase);
  let k = 0;
  return phrase().text.split(' ').map(w=>`<span class="word">${w.split('').map(l=>{
    const shown = state.guessed.has(l), reveal = done && !shown, fresh = shown && state.fresh.has(l);
    const cls = shown ? (fresh?' pop':'') : reveal ? ' missed' : ' hidden';
    return `<span class="tile${cls}"${fresh?` style="animation-delay:${(k++)*RULES.tileStep}s"`:''}>${l}</span>`;
  }).join('')}</span>`).join('');
}

export function keyState(l){
  const used = state.guessed.has(l), inPhrase = phrase().text.includes(l);
  if(state.view==='bonus'){
    if(state.picks.includes(l)) return {enabled:false, cls:'picked'};
    if(used) return {enabled:false, cls: inPhrase ? 'hit' : 'miss'};
    if(state.phase!=='bonusPick') return {enabled:false};
    const pickedV = state.picks.filter(isVowel).length, pickedC = state.picks.length - pickedV;
    return {enabled: isVowel(l) ? pickedV<RULES.bonusVowels : pickedC<RULES.bonusConsonants};
  }
  if(used) return {enabled:false, cls: inPhrase ? 'hit' : 'miss'};
  if(isVowel(l)) return {enabled: state.phase==='free' || state.phase==='buy'};
  return {enabled: ['pick','freeC','buyC'].includes(state.phase)};
}

export function statusText(){
  const v = state.value, onlyVowels = !consonantsLeft().length;
  const [en, zh] = {
    spin:      ['Spin the wheel or <b>buy a letter</b>!', '轉轉盤，或用雪花買字母！'],
    spinning:  ['Spinning…', '轉盤轉動中…'],
    wait:      ['Let’s see…', '看看結果…'],
    pick:      [`Say a consonant! Each one = <b>❄️${v}</b>`, `說出一個子音！每個字母 = ❄️${v}`],
    buy:       [`Pick a vowel: <b>A E I O U</b> (❄️${RULES.vowelPrice})`, `選一個母音（花 ${RULES.vowelPrice} 片雪花）`],
    buyC:      [`Pick a consonant (❄️${RULES.consonantPrice})`, `選一個子音（花 ${RULES.consonantPrice} 片雪花）`],
    freeC:     ['Free letter! Pick a <b>consonant</b>', '免費子音！選一個子音'],
    free:      onlyVowels ? ['Only vowels left. They are <b>free</b>!', '只剩母音了，母音免費！'] : ['Free vowel! Pick <b>A E I O U</b>', '免費母音！選一個 A、E、I、O、U'],
    won:       ['You saved Frosty!', '你們救了 Frosty！'],
    lost:      ['Oh no! Frosty melted!', '糟糕！Frosty 融化了！'],
    bonusPick: [`Pick <b>3</b> consonants and <b>1</b> vowel. (${state.picks.length}/4)`, '選 3 個子音和 1 個母音'],
    bonusShow: ['Ready? Show the letters!', '準備好了嗎？顯示字母！'],
    bonusGo:   ['Say the phrase!', '說出這個句子！'],
    bonusDone: state.bonusStar ? ['Amazing! Bonus stars!', '太棒了！得到加分星星！'] : ['Time’s up! Here it is.', '時間到！答案在這裡。']
  }[state.phase];
  return `${en}<span class="zh">${zh}</span>`;
}

export function renderChoices(){
  const done = ['won','lost','bonusDone'].includes(state.phase), real = phraseWords();
  $('#choices').innerHTML = state.words.map(w=>{
    const cls = done ? (real.includes(w) ? ' right' : ' out') : foundWord(w) ? ' right' : !fitsWord(w) ? ' out' : '';
    return `<span class="pick-card${cls}">${w}</span>`;
  }).join('');
}

export function renderTips(){
  const el = $('#tips'), vowelTurn = ['free','buy'].includes(state.phase), consonantTurn = ['pick','freeC','buyC'].includes(state.phase);
  el.classList.toggle('off', state.view!=='play' || !(vowelTurn || consonantTurn));
  if(el.classList.contains('off')){ el.innerHTML = '&nbsp;'; return; }
  const kind = vowelTurn ? 'vowel' : 'consonant', key = `${kind}:${[...state.guessed].sort().join('')}`;
  if(state.tipKey!==key){
    const open = LETTER_ORDER[kind].split('').filter(l=>!state.guessed.has(l)), text = phrase().text;
    const good = shuffle(open.filter(l=>text.includes(l))).slice(0,2), bad = open.filter(l=>!text.includes(l)).slice(0,1);
    state.tipKey = key;
    state.tipList = shuffle([...good, ...bad]);
  }
  el.innerHTML = state.tipList.length ? `💡 Try 試試看: ${state.tipList.map(l=>`<button class="tip" type="button" data-letter="${l}">${l}</button>`).join('')}` : '&nbsp;';
}

export function update(){
  $('#board').innerHTML = boardHTML();
  renderChoices();
  renderTips();
  state.fresh = new Set();
  const status = $('#status');
  status.className = 'status' + (['won'].includes(state.phase) || (state.phase==='bonusDone' && state.bonusStar) ? ' win' : ['lost'].includes(state.phase) ? ' lose' : '');
  status.innerHTML = statusText();
  stage.querySelectorAll('.key').forEach(k=>{
    const l = k.dataset.letter, ks = keyState(l);
    k.disabled = !ks.enabled;
    k.classList.remove('hit','miss','picked');
    if(ks.cls) k.classList.add(ks.cls);
    const tag = state.view!=='play' || state.guessed.has(l) ? '' : isVowel(l)
      ? (state.phase==='buy' ? `❄️${RULES.vowelPrice}` : state.phase==='free' ? 'free' : '')
      : (state.phase==='buyC' ? `❄️${RULES.consonantPrice}` : state.phase==='freeC' ? 'free' : '');
    k.querySelector('small').textContent = tag;
  });
  $('#lives').innerHTML = state.view==='bonus' ? '' : Array.from({length:RULES.lives},(_,i)=>`<i class="${i<state.melt?'used':''}"></i>`).join('');
  $('#art').classList.toggle('dance', state.phase==='won' || (state.phase==='bonusDone' && state.bonusStar>0));
  meltFrosty();

  $('#clue').textContent = phrase().icon;
  const last = state.round===state.order.length-1;
  const extra = $('#extra');
  extra.innerHTML = '';
  if(state.phase==='won' || state.phase==='lost') extra.innerHTML = starRow(state.stars[state.round]);
  if(state.phase==='bonusGo') extra.innerHTML = `<div class="timer" id="timer"><i></i><span></span></div>`;
  if(state.phase==='bonusDone') extra.innerHTML = starRow(state.bonusStar, RULES.bonusStars);
  const canBuy = state.bank>=RULES.vowelPrice && vowelsLeftToGuess();
  const canBuyC = state.bank>=RULES.consonantPrice && consonantsLeft().length>0;
  const buyBtns = (live=true) => `${btn(`🅰️ Buy a vowel ❄️${RULES.vowelPrice}<span class="zh">${!live||canBuy?'買母音':`需要 ${RULES.vowelPrice} 片雪花`}</span>`,'buy',{kind:'good', disabled:!live||!canBuy})}${btn(`🔤 Buy a letter ❄️${RULES.consonantPrice}<span class="zh">${!live||canBuyC?'買子音':`需要 ${RULES.consonantPrice} 片雪花`}</span>`,'buyC',{kind:'letter', disabled:!live||!canBuyC})}`;
  const nextBtn = btn(last?'Bonus Round ▶<span class="zh">加分回合</span>':'Next phrase ▶<span class="zh">下一題</span>','next',{primary:true});
  $('#actions').innerHTML = {
    spin:      `${btn('🎡 Spin!<span class="zh">轉轉盤</span>','spin',{primary:true, kind:'gold'})}${buyBtns()}`,
    spinning:  '',
    wait:      `${btn('🎡 Spin!<span class="zh">轉轉盤</span>','spin',{kind:'gold', disabled:true})}${buyBtns(false)}`,
    pick:      '',
    buy:       btn('↩ Back<span class="zh">返回</span>','cancelBuy',{kind:'small ghost'}),
    buyC:      btn('↩ Back<span class="zh">返回</span>','cancelBuy',{kind:'small ghost'}),
    free:      '',
    freeC:     '',
    won:       nextBtn,
    lost:      nextBtn,
    bonusPick: '',
    bonusShow: btn('Show the letters!<span class="zh">顯示字母</span>','bonusReveal',{primary:true, kind:'gold'}),
    bonusGo:   btn('✓ We got it!<span class="zh">我們答對了！</span>','bonusRight',{kind:'good'}),
    bonusDone: btn('See results 🏆<span class="zh">看結果</span>','results',{primary:true})
  }[state.phase];
  renderBar();
}
