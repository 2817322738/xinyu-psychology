'use strict';
const exhibit=$('#exhibit');
const plateFor=id=>window.AtlasPlates?.find(p=>p.id===id);
const ornament=`<span class="flourish" aria-hidden="true"></span>`;
const artIcon=`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8V4a1 1 0 0 1 1-1h4m8 0h4a1 1 0 0 1 1 1v4m0 8v4a1 1 0 0 1-1 1h-4m-8 0H4a1 1 0 0 1-1-1v-4M3 12Q12 1 21 12Q12 23 3 12Z"/><circle cx="12" cy="12" r="2.8"/></svg>`;
function layoutControls(){
  return `<div class="switch" role="group" aria-label="浏览方式">${['grid','list'].map((key,i)=>{
    const label=i?'列表视图':'书架视图';
    return `<button data-action="layout" data-id="${key}" class="icon-button" title="${label}" aria-label="${label}" aria-pressed="${prefs.layout===key}">${icon(key,18)}</button>`
  }).join('')}</div>`;
}
function inspectButton(id=''){
  return `<button class="inspect" data-action="exhibit" data-id="${e(id)}" title="放大欣赏领域卡" aria-label="放大欣赏领域卡">${artIcon}<span>赏卡</span></button>`;
}
function collectionHead(latest){
  const resume=latest?`<button class="resume" data-action="read" data-id="${e(latest.id)}">
    <span class="mini" style="${covers.colors(artIndex(latest))}">${artwork(latest,false)}</span>
    <span class="resume-copy"><span>${card(prefs.last)?'继续阅读':'最新收录'}</span>
      <span class="book-link"><b>${e(latest.title)}</b>${icon('arrow',16)}</span>
    </span>
  </button>`:'';
  return `${resume}<div class="titles">
    <h1>${ornament}<span>心理学书架</span>${ornament}</h1>
    <span class="stats">${subjects.length} 个领域<span class="dot"></span>已收录 ${lessonCount(cards)}</span>
  </div>
  <div class="display-tools">${window.AtlasPlates?.length?inspectButton():''}${layoutControls()}</div>`
}

// The shelf's front and upper surfaces share a single small, seamless wood grain.
function grain(){
  const t=document.createElement('canvas');
  t.width=768;t.height=64;
  const g=t.getContext('2d'),pixels=g.createImageData(t.width,t.height);
  let seed=31;
  function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  const bands=Array.from({length:200},()=>rnd());
  for(let x=0;x<t.width;x++){
    const a=Math.PI*2*x/t.width,drift=2*Math.sin(a*2)+Math.sin(5*a)+.28*Math.cos(11*a);
    for(let y=0;y<t.height;y++){
      const i=(y*t.width+x)*4;
      const ring=y+drift+2*Math.cos(4*a+y*.07)+.25*rnd();
      const tone=116+15*Math.sin(ring*2.7)+19*(rnd()-.5)+45*(bands[34+Math.floor(ring*1.8)]-.5);
      pixels.data[i]=tone;pixels.data[i+1]=tone;pixels.data[i+2]=tone;pixels.data[i+3]=255;
    }
  }
  g.putImageData(pixels,0,0);
  document.documentElement.style.setProperty('--grain','url('+t.toDataURL()+')');
}
grain();

let plateIndex=0;
function openExhibit(id){
  if(!window.AtlasPlates?.length)return;
  const series=window.AtlasPlates;
  const pos=series.findIndex(p=>p.id===id);
  if(pos>=0)plateIndex=pos;
  exhibit.innerHTML=`<div class="showcase">
    <div class="show-head"><span>心灵秘典</span><span id="plate-index"></span>${closeButton}</div>
    <div class="plate-stage">
      <button data-step="-1" class="turn-plate" aria-label="上一张领域卡" title="上一张 · 左方向键">${icon('back',23)}</button>
      <div id="plate-mount"></div>
      <button data-step="1" class="turn-plate" aria-label="下一张领域卡" title="下一张 · 右方向键">${icon('arrow',23)}</button>
    </div>
    <div class="plate-sign" aria-live="polite"></div>
  </div>`;
  setPlate(0);
  exhibit.showModal();
  $('[data-action=close]',exhibit).focus({preventScroll:true});
}
function setPlate(delta){
  const all=window.AtlasPlates;
  plateIndex=(plateIndex+all.length+delta)%all.length;
  const plate=all[plateIndex],s=subject(plate.id);
  const count=cards.filter(c=>c.subject===s.id).length;
  $('#plate-index').textContent=pad(plateIndex+1)+' / '+pad(all.length);
  // The original engraved card uses its own pointer and focus handlers.
  const hadFocus=$('#plate-mount').contains(document.activeElement);
  $('#plate-mount').innerHTML=`<button data-action="group" data-id="${s.id}" class="tile tilt" aria-label="打开${e(s.name)}"><span class="rigid">${face(s,true)}</span></button>`;
  $('.plate-sign',exhibit).innerHTML=`<h2 id="plate-name">${ornament}<span>${e(plate.name)}</span>${ornament}</h2>
    <button data-action="group" data-id="${s.id}">${e(s.name)}<span class="dot"></span>${count} 个知识点 ${icon('arrow',16)}</button>`;
  if(hadFocus)$('#plate-mount button').focus({preventScroll:true});
}
exhibit.addEventListener('keydown',ev=>{
  if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){
    ev.preventDefault();setPlate(ev.key==='ArrowLeft'?-1:1)
  }
});
exhibit.addEventListener('click',ev=>{
  const turn=ev.target.closest('.turn-plate');
  if(turn)setPlate(Number(turn.dataset.step));
  if(ev.target===exhibit)exhibit.close();
});
let touchStart=null;
exhibit.addEventListener('touchstart',ev=>{
  touchStart=ev.touches.length===1?ev.touches[0]:null;
},{passive:true});
exhibit.addEventListener('touchend',ev=>{
  if(!touchStart)return;
  const t=ev.changedTouches[0],x=t.clientX-touchStart.clientX,y=t.clientY-touchStart.clientY;
  touchStart=null;
  if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.4){
    if(ev.cancelable)ev.preventDefault();
    setPlate(x>0?-1:1);
  }
},{passive:false});
exhibit.addEventListener('close',()=>{exhibit.replaceChildren();touchStart=null});
window.addEventListener('hashchange',()=>{if(exhibit.open)exhibit.close()});
