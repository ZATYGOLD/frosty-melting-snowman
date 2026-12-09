import { EXTRA_WORDS, PHRASES, RULES, VOWELS, WORD_BANK_SIZE } from './config.js';
import { isVowel, shuffle } from './utils.js';

export const state = {view:'setup', count:3, order:[], bonusIndex:0, round:0, guessed:new Set(), fresh:new Set(), melt:0, bank:0,
  stars:[], bonusStar:0, phase:'choose', price:2, spinLetter:null, freeVowelNote:false, rotation:0, timer:null, timeLeft:0,
  picks:[], muted:false, newRecord:false, record:0};

export const phrase = () => PHRASES[state.view==='bonus' ? state.bonusIndex : state.order[state.round]];
export const letters = () => [...new Set(phrase().text.replace(/ /g,''))];
export const hidden = () => letters().filter(l=>!state.guessed.has(l));
export const consonantsLeft = () => hidden().filter(l=>!isVowel(l));
export const vowelsLeftToGuess = () => [...VOWELS].some(v=>!state.guessed.has(v));
export const livesLow = () => RULES.lives - state.melt < RULES.lives/2;
export const canBuyVowel = () => vowelsLeftToGuess() && state.bank>=state.price;
export const canReveal = () => !vowelsLeftToGuess() && state.bank>=state.price && consonantsLeft().length>0 && hidden().length>1;
export const turnPhase = () => canBuyVowel() ? 'vowel' : canReveal() ? 'reveal' : consonantsLeft().length ? 'choose' : 'free';
export const ALL_WORDS = [...new Set([...PHRASES.flatMap(p=>p.text.split(' ')), ...EXTRA_WORDS])].filter(w=>w.length>1);

export const makeWords = correct => {
  const real = [...new Set(PHRASES[correct].text.split(' '))].filter(w=>w.length>1);
  const pool = shuffle(ALL_WORDS.filter(w=>!real.includes(w))), fake = [];
  real.forEach(w=>{ const i = pool.findIndex(x=>x.length===w.length); if(i>=0) fake.push(pool.splice(i,1)[0]); });
  const lengths = new Set(PHRASES[correct].text.split(' ').map(w=>w.length));
  pool.sort((x,y)=>lengths.has(y.length) - lengths.has(x.length));
  while(real.length + fake.length < WORD_BANK_SIZE && pool.length) fake.push(pool.shift());
  return shuffle([...real, ...fake]);
};

export const phraseWords = () => phrase().text.split(' ');
export const fitsWord = w => phraseWords().some(p => p.length===w.length && [...p].every((c,i)=> state.guessed.has(c) ? w[i]===c : !state.guessed.has(w[i])));
export const foundWord = w => phraseWords().includes(w) && [...w].every(c=>state.guessed.has(c));
export const totalStars = () => state.stars.reduce((a,b)=>a+b,0) + state.bonusStar;
export const recordKey = () => `frosty-melting-snowman-record-${state.count}`;
