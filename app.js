'use strict';
const allowed = ['en', 'ru', 'kk'];
let locale = 'en', catalog = null, languageRequest = 0, calculatorState = { kind: 'ready' };
const byId = id => document.getElementById(id);
const get = (obj, key) => key.split('.').reduce((value, part) => value?.[part], obj);
const fallback = {ready:'Your result will appear here.', validation:'Enter the first two scores and, optionally, a third score. Each must be from 0 to 100.',labels:{average:'Average'},failure:'Unable to load the requested language. Please try again.'};
function renderResult() {
  const strings = catalog || fallback;
  byId('result').textContent = calculatorState.kind === 'value'
    ? `${strings.labels.average}: ${new Intl.NumberFormat(locale,{maximumFractionDigits:2}).format(calculatorState.value)}`
    : strings[calculatorState.kind];
}
async function setLanguage(next) {
  if (!allowed.includes(next)) return;
  const ticket = ++languageRequest;
  try {
    const response = await fetch(`content/${next}.json`);
    if (!response.ok) throw new Error('Locale unavailable');
    const data = await response.json();
    if (ticket !== languageRequest) return;
    const elements = [...document.querySelectorAll('[data-i18n],[data-alt],[data-aria]')];
    const updates = elements.map(el => {
      const key = el.dataset.i18n || el.dataset.alt || el.dataset.aria;
      const value = get(data,key);
      if (typeof value !== 'string') throw new Error(`Missing translation: ${key}`);
      return [el,value];
    });
    // Retain the visible section when translated text changes the height above it.
    const header = document.querySelector('.topbar');
    const headerBottom = getComputedStyle(header).position === 'sticky'
      ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
    const atTop = window.scrollY <= 2;
    const section = atTop ? null : [...document.querySelectorAll('main section')].reverse()
      .find(el => el.getBoundingClientRect().top <= headerBottom + 20);
    const sectionTop = section?.getBoundingClientRect().top;
    updates.forEach(([el,value]) => {
      if (el.dataset.alt) el.alt = value;
      else if (el.dataset.aria) el.setAttribute('aria-label',value);
      else el.textContent = value;
    });
    catalog = data; locale = next;
    document.documentElement.lang = next;
    document.title = data.meta_title;
    document.querySelector('meta[name="description"]').content = data.meta_description;
    document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed',String(el.dataset.lang === next)));
    byId('language-status').textContent = '';
    renderResult();
    if (atTop) window.scrollTo({top:0,behavior:'instant'});
    else if (section) window.scrollBy({top:section.getBoundingClientRect().top-sectionTop,behavior:'instant'});
    try { localStorage.setItem('portfolio-language',next); } catch { /* storage optional */ }
  } catch {
    if (ticket === languageRequest) byId('language-status').textContent = (catalog || fallback).failure;
  }
}
document.querySelectorAll('[data-lang]').forEach(el => el.addEventListener('click',() => setLanguage(el.dataset.lang)));
let saved = 'en';
try { saved = localStorage.getItem('portfolio-language') || 'en'; } catch { /* storage optional */ }
setLanguage(allowed.includes(saved) ? saved : 'en');
document.querySelector('.skip').addEventListener('click', () => {
  byId('main').focus({preventScroll:true});
});
const form = byId('calculator');
const scores = [...form.querySelectorAll('input')];
form.addEventListener('submit',event => {
  event.preventDefault();
  const values = scores.map(input => input.value.trim() === '' ? NaN : input.valueAsNumber);
  const invalid = values.map((n,i) => scores[i].validity.badInput || (i === 2 && scores[i].value === "" ? false : !Number.isFinite(n) || n < 0 || n > 100));
  const entered = values.filter(Number.isFinite);
  scores.forEach((input,i) => {
    input.setAttribute('aria-invalid',String(invalid[i]));
    input.setAttribute('aria-describedby',invalid[i] ? 'score-hint result' : 'score-hint');
  });
  calculatorState = invalid.some(Boolean) ? {kind:'validation'} : {kind:'value',value:entered.reduce((a,b)=>a+b,0)/entered.length};
  renderResult();
  if (invalid.some(Boolean)) scores[invalid.indexOf(true)].focus();
});
form.addEventListener('reset',() => {calculatorState={kind:'ready'};scores.forEach(input=>{input.removeAttribute('aria-invalid');input.setAttribute('aria-describedby','score-hint');});renderResult();});
// Motion enhances the experience; no essential content starts hidden.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('reveal-in'); observer.unobserve(entry.target); }
  }),{threshold:0.12});
  document.querySelectorAll('.scene h2,.scene .panel,.game').forEach(el=>observer.observe(el));
}
let framePending=false;
window.addEventListener('scroll',()=>{
  if (reduceMotion.matches || framePending) return;
  framePending=true;
  requestAnimationFrame(()=>{document.documentElement.style.setProperty('--sun-shift',`${Math.min(window.scrollY,850)*0.22}px`);framePending=false;});
},{passive:true});
