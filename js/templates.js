import { state } from './state.js';

export const btn = (text, action, {primary=false, kind='', disabled=false}={}) => `<button class="btn ${kind}" type="button" data-action="${action}"${primary?' data-primary':''}${disabled?' disabled':''}>${text}</button>`;
export const choices = (key, values) => `<div class="choices">${values.map(n=>`<button class="choice${n===state[key]?' on':''}" type="button" data-action="${key}" data-n="${n}">${n}</button>`).join('')}</div>`;
export const steps = list => `<div class="steps">${list.map(([icon,text])=>`<div class="step"><span class="step-icon">${icon}</span><p>${text}</p></div>`).join('')}</div>`;
export const starRow = (n, max=3) => `<span class="stars">${Array.from({length:max},(_,i)=>`<span class="${i<n?'':'off'}">⭐</span>`).join('')}</span>`;
