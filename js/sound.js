import { RULES } from './config.js';
import { state } from './state.js';

export const sound = {
  ctx:null,
  init(){
    if(!this.ctx){ try{ this.ctx = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} }
    if(this.ctx && this.ctx.state==='suspended') this.ctx.resume().catch(()=>{});
  },
  tone(freq, dur, {type='triangle', vol=.18, at=0}={}){
    if(state.muted || !this.ctx) return;
    const t = this.ctx.currentTime + at, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t+.02);
    g.gain.exponentialRampToValueAtTime(.0001, t+dur);
    o.connect(g).connect(this.ctx.destination);
    o.start(t); o.stop(t+dur+.05);
  },
  click(){ this.tone(1200, .04, {type:'square', vol:.05}); },
  ding(n=1){ for(let i=0;i<Math.min(n,8);i++) this.tone(1319, .22, {at:i*RULES.tileStep}); },
  coin(){ this.tone(988, .08); this.tone(1568, .2, {at:.07}); },
  miss(){ this.tone(330, .25, {type:'sawtooth', vol:.08}); this.tone(247, .35, {type:'sawtooth', vol:.08, at:.15}); },
  tick(){ this.tone(880, .1, {type:'square', vol:.06}); },
  win(){ [523,659,784].forEach((f,i)=>this.tone(f, .3, {at:i*.13})); this.tone(1047, .8, {at:.4}); },
  melt(){ [523,466,415,349,262].forEach((f,i)=>this.tone(f, .35, {vol:.1, at:i*.18})); },
  fanfare(){ [392,523,659,784,659,784,1047].forEach((f,i)=>this.tone(f, i===6?1.2:.22, {at:i*.16})); }
};
