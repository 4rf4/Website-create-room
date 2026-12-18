/* CREATE ROOM — motion behaviours (progressive: everything works without them) */
(()=>{'use strict';
const W=window.WHIMSY;if(!W)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ripple */
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn');if(!b||rm)return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement('span');s.className='ripple';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.append(s);setTimeout(()=>s.remove(),650)});
/* pointer spotlight on cards (one delegated listener) */
let raf=0;document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.hobby-card,.project-card,.combo');if(!c||rm||raf)return;raf=requestAnimationFrame(()=>{raf=0;const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
/* sliding nav pill */
const nav=$('#mainNav'),pill=document.createElement('span');pill.className='nav-pill';nav.prepend(pill);
function place(){const a=$('#mainNav a.active');if(!a||innerWidth<=680){pill.style.opacity=0;return}const n=nav.getBoundingClientRect(),r=a.getBoundingClientRect();pill.style.opacity=1;pill.style.left=(r.left-n.left-12)+'px';pill.style.width=(r.width+24)+'px'}
new MutationObserver(place).observe(nav,{attributes:true,subtree:true,attributeFilter:['class']});addEventListener('resize',place);setTimeout(place,200);
/* dim backdrop for open menus */
document.body.insertAdjacentHTML('beforeend','<div class="nav-dim" aria-hidden="true"></div>');
/* quick-create radial menu */
const items=[['<i class="ic ic-shuffle" aria-hidden="true"></i>','Surprise me','data-action="random-hobby"'],['<i class="ic ic-spark" aria-hidden="true"></i>','Find my combo','data-go="quiz"'],['<i class="ic ic-search" aria-hidden="true"></i>','Search','data-search'],['<i class="ic ic-pen" aria-hidden="true"></i>','Journal','data-go="journal"']];
document.body.insertAdjacentHTML('beforeend',`<div class="fab" id="fab"><button class="fab-main" aria-label="Quick create menu" aria-expanded="false" aria-haspopup="true"><span></span><span></span></button>${items.map((it,i)=>{const a=(180+i*30)*Math.PI/180;return `<button class="fab-item" ${it[2]} data-tip="${it[1]}" aria-label="${it[1]}" tabindex="-1" style="--n:${i};--x:${Math.round(Math.cos(a)*92)}px;--y:${Math.round(Math.sin(a)*92)}px">${it[0]}</button>`}).join('')}</div>`);
const fab=$('#fab'),fm=fab.querySelector('.fab-main');
const setFab=o=>{fab.classList.toggle('open',o);fm.setAttribute('aria-expanded',o);fab.querySelectorAll('.fab-item').forEach(b=>b.tabIndex=o?0:-1)};
fm.addEventListener('click',e=>{e.stopPropagation();setFab(!fab.classList.contains('open'))});
document.addEventListener('click',e=>{if(!e.target.closest('#fab')||e.target.closest('.fab-item'))setFab(false)},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')setFab(false)});
/* scroll reveal + count-up */
let io=null;
function count(el){const m=el.textContent.match(/^(\D*)(\d+)(.*)$/);if(!m||rm)return;const to=+m[2],t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/800),e=1-Math.pow(1-p,3);el.textContent=m[1]+Math.round(to*e)+m[3];if(p<1)requestAnimationFrame(f)})(t0)}
function reveal(){if(!('IntersectionObserver' in window))return;document.documentElement.classList.add('js-rv');io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);e.target.querySelectorAll('.feature-stats strong').forEach(count);if(e.target.matches('.feature-stats'))e.target.querySelectorAll('strong').forEach(count)}}),{threshold:.12});
$$('.section-head,.home-feature,.feature-stats,.planner-panel,.d-sec,.leaderboard-panel,.challenge-feature,.remix-lab,.moodboard-builder,.toolbox-card,.space-card').forEach(el=>{if(!el.classList.contains('rv')){el.classList.add('rv');io.observe(el)}})}
reveal();W.hooks=W.hooks||[];W.hooks.push(()=>setTimeout(reveal,30));
new MutationObserver(()=>{if($('#page-myspace').classList.contains('active'))$$('#statsGrid .stat strong').forEach(count)}).observe($('#page-myspace'),{attributes:true,attributeFilter:['class']});
})();
