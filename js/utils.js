import { VOWELS } from './config.js';

export const $ = s => document.querySelector(s);
export const stage = $('#stage');
export const isVowel = l => VOWELS.includes(l);

export const store = {
  get(k){ try{ return +(localStorage.getItem(k)||0); }catch(e){ return 0; } },
  set(k,v){ try{ localStorage.setItem(k, String(v)); }catch(e){} }
};

export const shuffle = a => { const b=[...a]; for(let i=b.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [b[i],b[j]]=[b[j],b[i]]; } return b; };
