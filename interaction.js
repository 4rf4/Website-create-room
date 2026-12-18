/* CREATE ROOM v9 — global interaction polish. No dependencies. */
(()=>{'use strict';
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s);
/* Animate navigation while preserving the existing WHIMSY router and all its hooks. */
const W=window.WHIMSY;
let routeBusy=false;
function animatedGo(page){
 if(!W||typeof W.go!=="function")return;
 if(reduce){W.go(page);return}
 const current=$('.page.active'),target=$('#page-'+page);
 if(!target||current===target){W.go(page);return}
 if(routeBusy)return;routeBusy=true;current?.classList.add('page-leaving');
 setTimeout(()=>{current?.classList.remove('page-leaving');W.go(page);const active=$('.page.active');active?.classList.add('page-entering');requestAnimationFrame(()=>requestAnimationFrame(()=>active?.classList.remove('page-entering')));routeBusy=false},150);
}
/* Capture navigation clicks before the legacy delegated click handler. */
document.addEventListener('click',e=>{
 const link=e.target.closest('[data-go],[data-page]');if(!link||!W)return;
 const page=link.dataset.go||link.dataset.page;if(!page)return;
 e.preventDefault();e.stopImmediatePropagation();animatedGo(page);
},true);
/* Catch page changes initiated by keyboard shortcuts or existing feature scripts. */
if(W){const original=W.go;W.go=function(page){if(reduce||routeBusy){original(page);return}const old=$('.page.active'),next=$('#page-'+page);if(!next||old===next){original(page);return}old?.classList.add('page-leaving');setTimeout(()=>{old?.classList.remove('page-leaving');original(page);const active=$('.page.active');active?.classList.add('page-entering');requestAnimationFrame(()=>requestAnimationFrame(()=>active?.classList.remove('page-entering')))},150)}}
/* A tactile ripple on every button-like control, not only primary CTA buttons. */
document.addEventListener('pointerdown',e=>{
 if(reduce||e.pointerType==='mouse'&&e.button!==0)return;
 const el=e.target.closest('button:not(:disabled),[role="button"],.tabs button,.sp-row');
 if(!el||el.classList.contains('mobile-menu'))return;
 const rect=el.getBoundingClientRect(),diam=Math.max(rect.width,rect.height)*1.7;
 const ripple=document.createElement('span');ripple.className='cr-ripple';
 ripple.style.width=ripple.style.height=diam+'px';
 ripple.style.left=(e.clientX-rect.left-diam/2)+'px';ripple.style.top=(e.clientY-rect.top-diam/2)+'px';
 el.appendChild(ripple);setTimeout(()=>ripple.remove(),720);
},{passive:true});
/* Keep the mobile menu's state accessible and close it after navigation. */
const menu=$('#mobileMenu'),nav=$('#mainNav');
if(menu&&nav){
 menu.setAttribute('aria-controls','mainNav');menu.setAttribute('aria-expanded','false');
 const sync=()=>{const open=nav.classList.contains('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')};
 new MutationObserver(sync).observe(nav,{attributes:true,attributeFilter:['class']});sync();
 menu.addEventListener('click',()=>setTimeout(sync,0));
 nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');sync()}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');sync()}});
 document.addEventListener('click',e=>{if(innerWidth<=680&&nav.classList.contains('open')&&!e.target.closest('#mainNav,#mobileMenu')){nav.classList.remove('open');sync()}});
}
/* Make native disclosure panels animate from their current height. */
document.addEventListener('toggle',e=>{
 const d=e.target;if(!(d instanceof HTMLDetailsElement)||reduce||!d.open)return;
 const content=[...d.children].filter(x=>x.tagName!=='SUMMARY');
 content.forEach(el=>{el.animate([{opacity:0,transform:'translateY(-5px)',clipPath:'inset(0 0 100% 0)'},{opacity:1,transform:'none',clipPath:'inset(0)'}],{duration:360,easing:'cubic-bezier(.2,.78,.18,1)'})});
},true);
/* Ensure dynamically inserted controls receive a title-safe accessible transition. */
document.addEventListener('click',e=>{
 const trigger=e.target.closest('[aria-expanded]');if(!trigger)return;
 const expanded=trigger.getAttribute('aria-expanded')==='true';
 trigger.dataset.crState=expanded?'expanded':'collapsed';
});
})();
