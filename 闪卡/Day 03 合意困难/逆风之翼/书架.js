// Use the same self-contained player in the shelf thumbnail as in the reader.
// Keep the reader and hover frame isolated. Messages never carry lesson or user data.
(()=>{
'use strict';
const id='day-03-desirable-difficulties';
const path='闪卡/Day 03 合意困难/逆风之翼/';
const html=path+'逆风之翼.html';
const tileSelector='.tile[data-action="read"][data-id="'+id+'"]';
const media=matchMedia('(prefers-reduced-motion: reduce)');
let active=null;
function disabled(){return document.body.classList.contains('static')||media.matches||document.hidden}
function send(win,msg){win?.postMessage({kind:'windborne:control',off:disabled(),...msg},'*')}
function readyFrame(){
 const s=active;if(!s||!s.ready||!s.hover||!s.warmed)return;
 send(s.frame.contentWindow,{shelf:true,go:true,x:s.x,y:s.y});
 s.tile.classList.add('wind-above');
 s.frame.style.opacity='1';
}
function clean(){
 let s=active;if(!s)return;active=null;
 clearTimeout(s.delay);clearTimeout(s.remove);cancelAnimationFrame(s.raf);
 s.tile.classList.remove('wind-above','wind-hover');s.frame.remove();
}
function move(s,ev){
 if(ev){
   let rect=s.tile.getBoundingClientRect();s.x=(ev.clientX-rect.left)/rect.width;s.y=(ev.clientY-rect.top)/rect.height;
 }
 s.tile.style.setProperty('--wind-x',(0.5-s.y)*7+'deg');
 s.tile.style.setProperty('--wind-y',(s.x-0.5)*10+'deg');
 if(s.ready&&s.hover&&s.warmed&&!s.raf)s.raf=requestAnimationFrame(()=>{s.raf=0;readyFrame()})
}
function play(tile,ev){
 if(!tile||disabled()||document.querySelector('dialog[open]'))return;
 if(tile.querySelector('.picture')?.getAttribute('src')!==path+'原画.png')return;
 if(active?.tile!==tile){
   clean();
   const frame=document.createElement('iframe');
   frame.className='wind-frame';frame.setAttribute('sandbox','allow-scripts');frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;frame.inert=true;
   frame.title='逆风之翼 · 悬停动画';frame.src=html;
   active={frame,tile,ready:false,warmed:false,x:.5,y:.52};
   tile.querySelector('.face').append(frame);
 }
 const s=active;move(s,ev);
 if(s.hover)return;
 clearTimeout(s.remove);s.hover=true;s.tile.classList.add('wind-hover');
 if(s.warmed)readyFrame();else s.delay=setTimeout(()=>{s.warmed=true;readyFrame()},150)
}
function leave(tile){
 const s=active;if(!s||!s.hover||s.tile!==tile)return;
 clearTimeout(s.delay);s.hover=false;
 if(!s.warmed){clean();return}
 s.tile.classList.remove('wind-above');
 send(s.frame.contentWindow,{shelf:true,go:false});
 s.remove=setTimeout(clean,810);
}
document.addEventListener('pointerover',ev=>{if(ev.pointerType!=='touch')play(ev.target.closest?.(tileSelector),ev)},{passive:true});
document.addEventListener('pointermove',ev=>{if(ev.pointerType!=='touch'&&active?.hover)move(active,ev)},{passive:true});
document.addEventListener('pointerout',ev=>{
 const tile=ev.target.closest?.(tileSelector);
 if(tile&&!tile.contains(ev.relatedTarget))leave(tile)
});
document.addEventListener('focusin',ev=>{if(ev.target.matches(tileSelector+':focus-visible'))play(ev.target)});
document.addEventListener('focusout',ev=>{if(ev.target.matches(tileSelector))leave(ev.target)});
document.addEventListener('click',ev=>{if(ev.target.closest?.(tileSelector))clean()},true);
window.addEventListener('message',ev=>{
 if(!ev.source||!['windborne:ready','windborne:escape'].includes(ev.data?.kind))return;
 if(active&&active.frame.contentWindow===ev.source){
   active.ready=true;send(ev.source,{shelf:true});readyFrame();return
 }
 const frame=document.querySelector('#reader .native-card[src="'+html+'"]');
 if(!frame||frame.contentWindow!==ev.source)return;
 if(ev.data.kind==='windborne:escape'){document.querySelector('#reader [data-action=close]')?.click();return}
 send(ev.source,{})
});
function sync(){
 if(disabled())clean();
 send(document.querySelector('#reader .native-card[src="'+html+'"]')?.contentWindow,{});
}
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
new MutationObserver(()=>{if(active&&!active.tile.isConnected)clean()}).observe(document.querySelector('#gallery'),{childList:true});
media.addEventListener('change',sync);
document.addEventListener('visibilitychange',sync);
window.addEventListener('pagehide',clean)
})();
