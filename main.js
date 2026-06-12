'use strict';
document.body.classList.add('js-loaded');

// ── THEME
function updateThemeIcon(){
  const t=document.documentElement.getAttribute('data-theme')||'dark';
  document.querySelectorAll('.theme-toggle').forEach(b=>{b.textContent=t==='dark'?'☀️':'🌙';});
}
function toggleTheme(){
  const c=document.documentElement.getAttribute('data-theme')||'dark',n=c==='dark'?'light':'dark';
  document.documentElement.setAttribute('data-theme',n);localStorage.setItem('mk-theme',n);updateThemeIcon();
}
(function(){const s=localStorage.getItem('mk-theme');if(s)document.documentElement.setAttribute('data-theme',s);updateThemeIcon();})();

// ── HAMBURGER
(function(){
  const h=document.querySelector('.nav-ham'),m=document.querySelector('.mobile-menu');
  if(!h||!m)return;
  h.addEventListener('click',function(){
    const o=this.classList.toggle('open');m.classList.toggle('open',o);document.body.style.overflow=o?'hidden':'';
  });
  m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{h.classList.remove('open');m.classList.remove('open');document.body.style.overflow='';}));
})();

// ── ACTIVE NAV
(function(){
  const p=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-links a,.mobile-menu a').forEach(a=>{
    const h=(a.getAttribute('href')||'').split('#')[0];
    if(h===p||(p===''&&h==='index.html'))a.classList.add('active');
  });
})();

// ── SCROLL EFFECTS
(function(){
  const nav=document.querySelector('nav');
  const prog=document.querySelector('.progress-bar');
  const btt=document.querySelector('.btt');
  window.addEventListener('scroll',()=>{
    if(nav){
      const s=window.scrollY>30;
      nav.style.boxShadow=s?'0 8px 40px rgba(0,0,0,.4)':'';
    }
    if(prog){
      const h=document.documentElement.scrollHeight-window.innerHeight;
      prog.style.width=(h>0?(window.scrollY/h*100):0)+'%';
    }
    if(btt)btt.classList.toggle('show',window.scrollY>500);
  },{passive:true});
  document.querySelector('.btt')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
})();

// ── REVEALS
const ro=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)x.target.classList.add('in');}),{threshold:.07,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal,.reveal-l,.reveal-s').forEach(el=>ro.observe(el));

// ── SKILL BARS
const bo=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)x.target.classList.add('in');}),{threshold:.3});
document.querySelectorAll('.sbar').forEach(el=>bo.observe(el));

// ── COUNTERS
function animCounter(el){
  const t=parseInt(el.dataset.target||el.textContent)||0,s=el.dataset.suffix||'',d=2000;
  let start=null;
  (function step(ts){
    if(!start)start=ts;
    const p=Math.min((ts-start)/d,1),e=1-Math.pow(1-p,3);
    el.textContent=Math.round(e*t)+s;
    if(p<1)requestAnimationFrame(step);
  })(0);requestAnimationFrame(t=>t);
  let s2=null;requestAnimationFrame(function step(ts){if(!s2)s2=ts;const p=Math.min((ts-s2)/d,1),ease=1-Math.pow(1-p,3);el.textContent=Math.round(ease*t)+s;if(p<1)requestAnimationFrame(step);});
}
const co=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting&&!x.target.dataset.animated){x.target.dataset.animated='1';animCounter(x.target);}}),{threshold:.5});
document.querySelectorAll('.counter').forEach(el=>co.observe(el));

// ── MODALS
function openModal(id){const m=document.getElementById(id);if(m){m.classList.add('open');document.body.style.overflow='hidden';}}
function closeModal(id){const m=document.getElementById(id);if(m){m.classList.remove('open');document.body.style.overflow='';}}
document.addEventListener('click',e=>{if(e.target.classList.contains('modal-bg')){e.target.classList.remove('open');document.body.style.overflow='';}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.modal-bg.open').forEach(m=>{m.classList.remove('open');document.body.style.overflow='';});});

// ── WCAG
function toggleWcag(){document.getElementById('wcag-panel')?.classList.toggle('open');}
document.addEventListener('click',e=>{
  const p=document.getElementById('wcag-panel');
  if(p?.classList.contains('open')&&!p.contains(e.target)&&!e.target.closest('.wcag-badge'))p.classList.remove('open');
});

// ── DRAG SCROLL
document.querySelectorAll('[data-drag]').forEach(el=>{
  let d=false,sx,sl;
  el.addEventListener('mousedown',e=>{d=true;sx=e.pageX-el.offsetLeft;sl=el.scrollLeft;el.style.cursor='grabbing';});
  ['mouseleave','mouseup'].forEach(ev=>el.addEventListener(ev,()=>{d=false;el.style.cursor='grab';}));
  el.addEventListener('mousemove',e=>{if(!d)return;e.preventDefault();el.scrollLeft=sl-(e.pageX-el.offsetLeft-sx)*1.2;});
});

// ── TYPEWRITER EFFECT
function typewriter(el,words,speed=80,pause=2000){
  let wi=0,ci=0,del=false;
  function tick(){
    const word=words[wi];
    el.textContent=del?word.slice(0,ci--):(word.slice(0,ci++));
    if(!del&&ci>word.length){setTimeout(()=>{del=true;tick();},pause);return;}
    if(del&&ci<0){del=false;wi=(wi+1)%words.length;ci=0;}
    setTimeout(tick,del?speed/2:speed);
  }
  tick();
}
const twEl=document.getElementById('typewriter');
if(twEl)typewriter(twEl,twEl.dataset.words?.split('|')||[''],parseInt(twEl.dataset.speed)||80);
