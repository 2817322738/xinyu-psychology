'use strict';
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const escapeText=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e=escapeText;
const pad=n=>String(n).padStart(2,'0');
const icons={
 search:'M20.5 20.5 16 16 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',
 plus:'M5 12h14M12 5v14', close:'M5 5l14 14M19 5 5 19',
 arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',
 open:'M6 18 18 6M7 6h11v11',
 recent:'M3 12a9 9 0 1 0 2.6-6.4L3 8m0-5v5h5m4-1v5l3.5 2',
 cards:'M6 7v12a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2ZM3 17V5a3 3 0 0 1 3-3h9',
 star:'M12 2.6l2.96 6.07 6.68.99-4.82 4.7 1.13 6.65L12 17.86l-5.95 3.15 1.13-6.65-4.82-4.7 6.68-.99Z',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 list:'M4 5h.1M4 12h.1M4 19h.1M9 5h11M9 12h11M9 19h11',
 settings:'M2.7 9.8 5 9l1-1.8-.45-2.38 3.6-2.04 1.78 1.58H13l1.87-1.58 3.6 2.04-.46 2.4L19 9l2.3.8v4.4L19 15l-1 1.8.45 2.38-3.6 2.04-1.8-1.57h-2.1l-1.8 1.57-3.6-2.04L6 16.8 5 15l-2.3-.8zM15.45 12a3.45 3.45 0 1 1-6.9 0 3.45 3.45 0 0 1 6.9 0',
 flip:'M3 9l4 4 4-4M7 12a7 7 0 0 1 13-3M21 15l-4-4-4 4m4-3A7 7 0 0 1 4 15',
 edit:'M14 6l4 4M4 20l4.5-.9L20 7.5A2.83 2.83 0 0 0 16 3.5L4.9 15z',
 expand:'M3 9V3h6M15 3h6v6M9 21H3v-6M21 15v6h-6',
 collapse:'M9 3v6H3M21 9h-6V3M3 15h6v6M15 21v-6h6',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 upload:'M12 16V3M7 8l5-5 5 5M4 15v5h16v-5',
 check:'M4 12l5 5L20 6',
 folder:'M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 shelf:'M3.5 4v16M8 4v16M13 6v14M16 5l4.5 15'
};
const icon=(name,size=19,fill=false)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
const closeButton=`<button data-action="close" type="button" class="icon-button" title="关闭" aria-label="关闭">${icon('close',21)}</button>`;
const {subjects,items:builtins}=window.library;
const subject=id=>subjects.find(s=>s.id===id);
const card=id=>cards.find(c=>c.id===id);
const isSeed=id=>builtins.some(c=>c.id===id);
let db, cards=[], changes=[], currentId, route='shelf', query='', panel='', prefs={favorites:[],answers:{},motion:true,layout:'grid',last:''};
let ready=false;
const fav=id=>prefs.favorites.includes(id);
const editor=$('#editor'),reader=$('#reader'),settings=$('#settings');
const colQuery=matchMedia('(max-width:600px)'), tabletQuery=matchMedia('(max-width:920px)');
const columns=()=>colQuery.matches?2:tabletQuery.matches?3:5;
const reduceMotion=matchMedia('(prefers-reduced-motion:reduce)');
function toast(msg){
  $$('.toast').forEach(el=>el.remove());
  let node=document.createElement('div');node.className='toast';node.textContent=msg;
  ($$('dialog[open]').at(-1)||document.body).append(node);
  $('#notifications').textContent=msg;
  setTimeout(()=>node.remove(),3200);
}
function openDB(){
  return new Promise((resolve,reject)=>{
    let req=indexedDB.open('psyche-archive-v1',1);
    req.onupgradeneeded=()=>{
      req.result.createObjectStore('library',{keyPath:'id'});
      req.result.createObjectStore('prefs');
    };
    req.onerror=()=>reject(req.error);
    req.onsuccess=()=>resolve(req.result);
  });
}
function readDB(name,key){
  return new Promise((resolve,reject)=>{
    let store=db.transaction(name).objectStore(name);
    let req=key?store.get(key):store.getAll();
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error);
  });
}
function save({rows=[],remove=[],state=prefs}={}){
  return new Promise((resolve,reject)=>{
    if(!db){reject(new Error('本地存储不可用，请使用普通模式的 Edge 或 Chrome。'));return}
    let tx=db.transaction(['library','prefs'],'readwrite');
    tx.oncomplete=resolve;
    tx.onabort=()=>reject(new Error('写入失败，请检查浏览器剩余空间，或先导出备份。'));
    let store=tx.objectStore('library');
    for(let key of remove)store.delete(key);
    for(let row of rows)store.put(row);
    tx.objectStore('prefs').put(state,'user');
  })
}
async function savePrefs(){
  try{await save()}catch(err){toast('变更仅在本次打开时有效。'+err.message)}
}
function rebuild(){
  let map=new Map(builtins.map(c=>[c.id,c]));
  for(let row of changes)map.set(row.id,{...map.get(row.id),...row});
  cards=[...map.values()].sort((a,b)=>(b.created||0)-(a.created||0)||(b.day||0)-(a.day||0));
}
function setMotion(){document.body.classList.toggle('static',!prefs.motion)}
function targetURL(){let id=location.hash.slice(1);return ['cards','stars','teaching'].includes(id)||subject(id)?id:'shelf'}
function selectRoute(){
  route=targetURL();if(route!=='teaching')areaFilter='';query='';$('#search').value='';
  render();window.scrollTo({top:0,behavior:'instant'});
}
function navigate(id){
  if(location.hash==='#'+id)selectRoute();
  else location.hash=id;
}
function matchCard(c,needle){
  let s=subject(c.subject);
  return JSON.stringify([c.title,c.en,c.artTitle,c.summary,c.notes,c.sections,c.quiz,c.tags,c.lead,c.words,c.sentence,c.references,c.field,c.fieldEn,c.definition,c.englishDefinition,c.processes,c.tasks,c.hypotheses,c.design,c.limits,c.guideStudy,c.research,c.phrases,c.quote,practiceSearch(c),c.day?'Day '+pad(c.day):'',s.name,s.en])
    .toLowerCase().includes(needle);
}
function collection(){
  if(query)return cards.filter(c=>matchCard(c,query.toLowerCase()));
  if(route==='shelf')return subjects;
  if(route==='stars')return cards.filter(c=>fav(c.id));
  if(route==='cards'||route==='teaching')return cards;
  return cards.filter(c=>c.subject===route);
}
const artIndex=c=>c.id==='day-01-testing-effect'?10:subject(c.subject).index;
function coverOf(item,group){
  if(group && window.AtlasCards?.art(item.id))return window.AtlasCards.art(item.id);
  const source=group?cards.find(c=>c.subject===item.id&&(c.cover||(!c.html&&c.art))):item;
  return source?.cover||(!source?.html&&source?.art)||'';
}
function artwork(item,group,picture=coverOf(item,group)){
  const i=group?item.index:artIndex(item);
  if(!group&&waitingForArt(item))return `<span class="note-spine" aria-hidden="true"><span>DAY ${pad(item.day)}</span>${icon('book',24)}<small>闪卡制作中</small></span>`;
  return picture?`<img class="picture" src="${e(picture)}" alt="" draggable="false">`:
    `<img class="pattern" src="${covers.render(i)}" alt="" draggable="false">`;
}
function labelOf(c){return c.day?'Day '+pad(c.day):subject(c.subject).name}
function face(item,group=false,large=false){
  const i=group?item.index:artIndex(item),pic=coverOf(item,group);
  if(!group&&waitingForArt(item))return `<span class="face note-face">${artwork(item,false)}</span>`;
  const printing=large&&!pic?`<span class="print">
      <span class="face-top"><span class="issue">${e(labelOf(item))}</span></span>
      <span class="caption"><span class="name">${e(item.title)}</span>
      <span class="translation" lang="en">${e(item.en||subject(item.subject)?.name||'')}</span></span>
    </span>`:'';
  return `<span class="face ${group?'area':'topic'} ${pic?'pictured':''}" ${pic?'':`style="${covers.colors(i)}"`}>
    ${artwork(item,group,pic)}${printing}
    <span class="light"></span><span class="glint"></span>
  </span>`
}
function tile(c,group=false){
  if(!c)return `<button class="tile slot" data-action="new">${icon('plus',26)}导入闪卡</button>`;
  const action=group?'group':'read',title=group?c.name:c.title;
  const count=group?cards.filter(k=>k.subject===c.id).length:0;
  const detail=!group&&fav(c.id)?icon('star',14,true):'';
  const marker=count?`<span class="shelf-count" title="已收录 ${count} 个知识点" aria-hidden="true">${count}</span>`:'';
  return `<button class="tile tilt" data-action="${action}" data-id="${e(c.id)}" aria-label="${e(title)} ${e(c.en)}${group?'，'+count+' 个知识点':waitingForArt(c)?'，学习笔记，闪卡制作中':''}">
    <span class="rigid">${face(c,group)}</span>
    ${marker}<span class="shelf-caption">
      <span class="shelf-title"><span>${e(title)}</span>${detail}</span>
      <span class="shelf-english" lang="en">${e(c.en||'')}</span>
    </span>
  </button>`
}
function listItem(c,group){
  let num=group?cards.filter(t=>t.subject===c.id).length:0;
  return `<button class="record" data-action="${group?'group':'read'}" data-id="${e(c.id)}">
    <span class="mini" style="${covers.colors(group?c.index:artIndex(c))}">${artwork(c,group)}</span>
    <span class="record-name"><b>${e(c.name||c.title)}</b><span>${e(c.en)}</span></span>
    ${group&&plateFor(c.id)?`<span class="print-name">${e(plateFor(c.id).name)}</span>`:''}
    <span class="record-extra">${group?num+' 个知识点':waitingForArt(c)?'闪卡制作中':subject(c.subject).name}</span>${icon('arrow',17)}</button>`
}
function render(){
  setMotion();
  let group=route==='shelf'&&!query;
  let data=collection(), n=data.length;
  let s=subject(route),active=s?'shelf':route;
  let title=query?'搜索结果':s?.name||({shelf:'心理学书架',cards:'全部闪卡',stars:'我的收藏',teaching:'教学应用'})[route];
  let count=lessonCount(data);
  document.title=title+' · 心屿';
  $$('#nav a').forEach(a=>{
    if(!query&&a.dataset.page===active)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  $('#clear').hidden=!$('#search').value;$('.search kbd').hidden=!!$('#search').value;
  let latest=card(prefs.last)||cards[0];
  const isTeaching=route==='teaching'&&!query;
  $('#intro').classList.toggle('collection-head',group||isTeaching);
  $('#intro').classList.toggle('teaching-head',isTeaching);
  if(isTeaching){teachingIndex();return}
  $('#intro').innerHTML=group?collectionHead(latest):`<div class="titles">
    ${s&&!query?`<button class="icon-button" data-action="home" aria-label="返回分类书架">${icon('back',22)}</button>`:''}
    <h1>${e(title)}</h1><span class="stats">${count}</span></div>
    <div class="display-tools">${s&&!query&&plateFor(s.id)?inspectButton(s.id):''}${layoutControls()}</div>`;
  $('#status').textContent=title+'，'+(group?subjects.length+' 个领域，'+lessonCount(cards):count);
  let out='';
  if(!n){
    let empty=query?'没有找到相关闪卡':route==='stars'?'还没有收藏的闪卡':s.question;
    let tip=query?'试试知识点名称、英文术语或笔记里的关键词。':route==='stars'?'打开一张闪卡，点击星标就能在这里找到它。':'这个领域还没有闪卡。';
    let action=query?'clear':s?'new':'all';
    out=`<div class="empty">${s&&!query?`<button class="tile tilt bare-print" data-action="group" data-id="${s.id}" aria-label="放大欣赏${e(plateFor(s.id)?.name||s.name)}"><span class="rigid">${face(s,true)}</span></button>`:icon(query?'search':'star',36)}<h2>${e(empty)}</h2><p>${tip}</p><button class="secondary" data-action="${action}">${query?'清空搜索':s?'导入第一张闪卡':'浏览全部闪卡'}</button></div>`
  }else if(prefs.layout==='list'){
    out=`<div class="records">${data.map(c=>listItem(c,group)).join('')}</div>`;
  }else{
    let size=columns(),items=[...data];
    if(!group&&!query&&route!=='stars'&&n%size!==0)items.push(null);
    for(let i=0;i<items.length;i+=size){
      out+=`<div class="shelf-row">${items.slice(i,i+size).map(c=>tile(c,group)).join('')}<div class="ledge" aria-hidden="true"><span></span></div></div>`
    }
  }
  $('#gallery').innerHTML=out;
}
function tiltAt(el,x,y){
  if(el.dataset.id==="day-03-desirable-difficulties"&&el.querySelector(".picture")?.getAttribute("src")==="闪卡/Day 03 合意困难/逆风之翼/原画.png")return;
  if(window.GardenReview&&el.dataset.id==='day-02-spacing-effect'&&el.querySelector('.picture')?.getAttribute('src')==='闪卡/Day 02 间隔效应/原画.png')return;
  if(el.matches('.tile[data-id="day-01-testing-effect"]')&&el.querySelector('.picture')?.getAttribute('src')==='闪卡/Day 01 测试效应/原画.png'&&window.MemoryArt)return;
  if(el.dataset.action==='group'&&window.AtlasCards)return;
  const rig=$('.rigid',el); if(!rig||!prefs.motion||reduceMotion.matches)return;
  let r=el.getBoundingClientRect(),norm=n=>Math.max(-1,Math.min(n,1));
  let u=norm((x-r.left)/r.width*2-1),v=norm((y-r.top)/r.height*2-1);
  rig.style.setProperty('--ry',u*13+'deg');rig.style.setProperty('--rx',-v*11+'deg');
  rig.style.setProperty('--mx',(50+u*52)+'%');rig.style.setProperty('--my',(50+v*52)+'%');
  rig.style.setProperty('--dx',u*5+'px');rig.style.setProperty('--dy',v*4+'px');
  el.classList.add('lit');
}
function rest(el){if(el.dataset.action==='group'&&window.AtlasCards)return;el.classList.remove('lit');$('.rigid',el)?.removeAttribute('style')}
document.addEventListener('pointermove',ev=>{
  let el=ev.target.closest('.tilt');
  if(el&&ev.pointerType!=='touch')tiltAt(el,ev.clientX,ev.clientY);
});
document.addEventListener('pointerout',ev=>{
  let el=ev.target.closest('.tilt');if(el&&(!ev.relatedTarget||!el.contains(ev.relatedTarget)))rest(el);
});
function resetSearch(){query='';$('#search').value='';render()}
function toggleFavorite(id){
  prefs.favorites=fav(id)?prefs.favorites.filter(x=>x!==id):[...prefs.favorites,id];savePrefs();
}
document.addEventListener('click',ev=>{
  let btn=ev.target.closest('[data-action]');
  if(!btn)return;
  let {action,id}=btn.dataset;
  switch(action){
    case 'close':btn.closest('dialog')?.close();break;
    case 'new':openEditor();break;
    case 'settings':openSettings();break;
    case 'home':navigate('shelf');break;
    case 'all':navigate('cards');break;
    case 'group':
      if(btn.classList.contains('bare-print')){openExhibit(id);break}
      if(exhibit.open)exhibit.close();
      navigate(id);break;
    case 'exhibit':openExhibit(id);break;
    case 'read':
      if(btn.classList.contains('resume')&&prefs.bookmark?.id===id)openReader(id,prefs.bookmark.tab,prefs.bookmark);
      else openReader(id);
      break;
    case 'clear':resetSearch();break;
    case 'layout':
      prefs.layout=id;savePrefs();render();
      $('#intro [aria-pressed=true]').focus({preventScroll:true});break;
  }
});
$('#clear').onclick=()=>{resetSearch();$('#search').focus()};
$('#search').oninput=ev=>{query=ev.target.value.trim();render()};
$('#nav').onclick=ev=>{if(ev.target.closest('a')?.dataset.page===route&&query)resetSearch()};
$('.brand').onclick=()=>{if(route==='shelf'&&query)resetSearch()};
window.addEventListener('hashchange',selectRoute);
document.addEventListener('keydown',ev=>{
  if($('dialog[open]'))return;
  if(ev.key==='Escape'&&query){resetSearch();$('#search').blur()}
  if(ev.key==='/'&&ev.target!==$('#search')&&!ev.ctrlKey){ev.preventDefault();$('#search').focus()}
  if(ev.key==='Enter'&&ev.target===$('#search')&&query){$('#gallery button')?.click()}
});
[tabletQuery,colQuery].forEach(q=>q.addEventListener('change',()=>{if(ready)render()}));
document.addEventListener('DOMContentLoaded',async()=>{
  $$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
  covers.texture();
  try{
    db=await openDB();
    let [stored,options]=await Promise.all([readDB('library'),readDB('prefs','user')]);
    changes=stored;prefs={...prefs,...options};
  }catch(err){toast('本地保存不可用，请用普通模式的 Edge 或 Chrome 打开。')}
  rebuild();ready=true;window.GardenReview?.update();selectRoute();
});
