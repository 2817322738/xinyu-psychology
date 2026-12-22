const paras=(s,cls='')=>s?String(s).split(/\n+/).filter(Boolean).map(t=>`<p class="${cls}">${e(t)}</p>`).join(''):'';
function favoriteButton(c){
  return `<button type="button" class="icon-button favorite" aria-pressed="${fav(c.id)}" data-read="favorite" aria-label="${fav(c.id)?'取消收藏':'收藏闪卡'}" title="${fav(c.id)?'取消收藏':'收藏闪卡'}">${icon('star',20,fav(c.id))}</button>`;
}
function interactiveCard(c){
  if(waitingForArt(c))return waitingPanel(c);
  let i=artIndex(c);
  return `<div class="focus-panel ${c.original&&!c.html?'embedded':''}">
    ${c.original&&!c.html?`<iframe class="native-card" title="${e(c.title)}互动原卡" sandbox="allow-scripts" referrerpolicy="no-referrer" src="${e(c.original)}"></iframe>`:''}
    <button type="button" class="big-card tilt" data-read="flip" aria-label="翻看卡背" aria-pressed="false">
      <span class="rigid"><span class="flipper">${face(c,false,true)}
        <span class="reverse" style="${covers.colors(i)}">
          <span class="issue">${e(c.en||subject(c.subject).name)}</span>
          <b>${e(c.title)}</b><span class="definition">${e(c.summary||c.notes||subject(c.subject).name)}</span>
          <span class="back-mark">${icon('book',24)}</span>
        </span>
      </span></span>
    </button>
    <div class="card-buttons"><button class="flip" data-read="flip">${icon('flip',17)}<span>翻看卡背</span></button>
      ${c.original&&!c.html?`<button data-read="focus" class="flip zoom-control">${icon('expand',16)}<span>放大原卡</span></button>`:''}</div>
  </div>`;
}
function choice(q,key){
  const ans=prefs.answers[key], selected=Number.isInteger(ans);
  return `<div class="choice" data-key="${e(key)}"><h4>${e(q.prompt)}</h4>
    ${q.options.map((t,i)=>`<button data-read="answer" data-n="${i}" aria-pressed="${ans===i}" class="option ${ans===i?(i===q.correct?'right':'miss'):''}"><span>${String.fromCharCode(65+i)}</span>${e(t)}${ans===i&&i===q.correct?icon('check',17):''}</button>`).join('')}
    <p class="feedback" aria-live="polite" ${selected?'':'hidden'}>${selected?(ans===q.correct?'选对了。':'参考选项是 '+String.fromCharCode(65+q.correct)+'。')+e(q.feedback):''}</p>
  </div>`;
}
function buildTable(rows){
  return `<table>${rows.map((r,i)=>{
    let t=i===0?'th':'td';
    return `<tr>${r.map(cell=>`<${t}>${e(cell)}</${t}>`).join('')}</tr>`
  }).join('')}</table>`
}
function bodyHTML(c,tab){
  if(c.guideStudy&&["text","advanced","words"].includes(tab))return GuideLesson.render(c,tab);
  if(tab==='practice')return teachingPage(c);
  if(tab==='advanced')return c.research?spacingResearch(c):advanced(c);
  if(tab==='words'&&c.quote)return academicEnglish(c);
  if(tab==='words')return `<h2>${c.research?'间隔效应的专业术语':'心理学英语角'}</h2>${buildTable([['English','中文'],...c.words])}
     ${c.sentence?`<blockquote lang="en">${e(c.sentence[0])}<p>${e(c.sentence[1])}</p></blockquote>`:''}<button class="secondary" data-tab="practice">教学应用 ${icon('arrow',16)}</button>`;
  if(tab==='quiz')return `<h2>合上笔记，试试能回忆起多少</h2><p class="sub">回答会自动保存在这台设备的当前浏览器中。</p>
    ${c.quiz.map((q,i)=>{
      let key=c.id+'-q'+i;
      return `<section tabindex="-1" data-question="${i}"><h3>第 ${i+1} 题${q.level?' · '+e(q.level):''}</h3>${q.reason?reasonChoice(q,key):q.options?choice(q,key):`<label class="writing">${e(q.prompt)}
        <textarea rows="4" data-answer="${key}" placeholder="用自己的话写下想法…" maxlength="8000">${e(prefs.answers[key]||'')}</textarea></label>
        <details><summary>看看提示</summary><p>${e(q.hint)}</p></details>`}${q.practicePart!==undefined?`<button class="work-next" data-part="${q.practicePart}">回看${e(teaching.parts[q.practicePart][0])} ${icon('arrow',16)}</button>`:''}</section>`
    }).join('')}
    ${c.nextId?relatedLesson(c.nextId,'下一课'):''}
    ${c.next?`<section><h3>${c.nextId?'其他预告':'下一课预告'}</h3><p>${e(c.next)}</p><p class="sub">${e(c.nextTerm)}</p></section>`:''}`;
  if(tab==='sources')return `<h2>参考资料</h2><p class="sub">打开论文或教材原文需要联网。</p>
    ${c.handout?`<a class="related-lesson" href="${e(c.handout)}" download>${icon('download',16)} 下载本课原讲义（Word）</a>`:''}
    ${c.references.map(([kind,author,title,pub,url])=>`<section class="reference"><span>${e(kind)}</span><p>${e(author)}</p>
    <a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(title)} ${icon('open',16)}</a><p>${e(pub)}</p></section>`).join('')}`;
  return `<h2>${e(c.lead||c.title)}</h2>
    <p class="sub">${[c.en,c.minutes?(c.definition?'入门 ':'')+c.minutes+' 分钟':'',...(c.tags||[])].filter(Boolean).map(e).join('<span class="dot"></span>')}</p>
    ${c.sections?c.sections.map((s,i)=>`<section>
      <h3>${e(s.title)}</h3>
      ${s.highlight?`<blockquote>${e(s.text)}</blockquote>`:paras(s.text)}
      ${s.table?buildTable(s.table):''}
      ${s.steps?`<ol>${s.steps.map(t=>`<li>${e(t)}</li>`).join('')}</ol>`:''}
      ${s.choice?choice(s.choice,c.id+'-s'+i):''}
      ${paras(s.after)}
      ${s.related?relatedLesson(s.related,'回看'):''}
      ${s.intervalDemo?intervalDemo():''}
    </section>`).join(''):paras(c.summary)}
    ${c.notes?`<section><h3>我的笔记</h3>${paras(c.notes)}</section>`:''}
    ${!c.sections&&!c.summary&&!c.notes?'<p>还没有文字笔记。</p><button class="secondary" data-read="edit">添加笔记</button>':''}
    ${c.definition?'<button class="secondary" data-tab="advanced">进入专业进阶 '+icon('arrow',16)+'</button>':c.words?'<button class="secondary" data-tab="words">进入英语角 '+icon('arrow',16)+'</button>':''}`
}
function loadFrame(c){
  // User files run only in this sandbox, never as scripts of the library.
  let frame=$('#original');
  let security=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' data: blob:; style-src 'unsafe-inline' data:; font-src data: blob:; img-src data: blob:; media-src data: blob:; worker-src blob: data:; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'none'">`;
  frame.srcdoc='<!doctype html>'+security+c.html.replace(/^\s*<!doctype[^>]*>/i,'');
}
function readTab(tab){
  let c=card(currentId);
  const compact=matchMedia('(max-width:680px)').matches;
  const spread=$('.spread',reader);
  const keepTabs=reader.open&&compact&&(panel==='original'||spread.scrollTop>100);
  panel=tab;
  const original=panel==='original';
  reader.classList.toggle('playing',original);
  if(!original)reader.classList.remove('expanded');
  $$('.read-tabs [data-tab]',reader).forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.tab===tab));
  $('.paper',reader).hidden=original;
  if(original){
    let frame=$('#original');frame.hidden=false;if(!frame.srcdoc)loadFrame(c);
    if(c.html)$('#grow').hidden=false;
  }else{
    if(c.html){
      $('#original').hidden=true;$('#grow').hidden=true;
      $('#grow').innerHTML=icon('expand');
    }
    let page=$('.reading',reader);
    page.innerHTML=bodyHTML(c,tab);window.GardenReview?.notes(page,c,tab);page.scrollTop=0;
  }
  spread.scrollTop=(keepTabs||compact&&tab==='practice')&&tab!=='original'?$('.focus-panel',reader).offsetHeight:0;
  let here=$('.read-tabs [aria-pressed="true"]',reader);
  if(here)here.parentElement.scrollLeft=Math.max(0,here.offsetLeft-here.parentElement.clientWidth/2+here.offsetWidth/2);
}
function matchTab(c){
  if(!query)return;
  let match=parts=>JSON.stringify(parts).toLowerCase().includes(query.toLowerCase());
  if(c.guideStudy&&match([c.title,c.en,c.artTitle,c.lead,c.sections]))return "text";
  if(c.guideStudy&&match([c.guideStudy]))return "advanced";
  if(c.research&&match([c.research]))return 'advanced';
  if(match(practiceSearch(c))&&!match([c.title,c.en,c.field,c.fieldEn,subject(c.subject).name]))return 'practice';
  if(c.html)return;
  if(match([c.title,c.en,c.lead,c.sections,c.notes,c.summary]))return 'text';
  if(match([c.field,c.fieldEn,c.definition,c.processes,c.tasks,c.hypotheses,c.design,c.limits,c.research]))return 'advanced';
  if(match([c.words,c.phrases,c.englishDefinition,c.sentence,c.quote]))return 'words';
  if(match([c.references]))return 'sources';
  if(match([c.quiz]))return 'quiz';
}
function markReading(){
  if(!currentId||!reader.open)return;
  const small=matchMedia('(max-width:680px)').matches;
  const area=small?$('.spread',reader):$('.reading',reader);
  const top=small?$('.focus-panel',reader).offsetHeight:0;
  prefs.bookmark={id:currentId,tab:panel,y:Math.max(0,area.scrollTop-top),map:!!$('.map[open]',reader),...(panel==='practice'?{part:practicePart,age:practiceAge,evidence:!!$('.teaching-evidence[open]',reader)}:{}),skip:small&&area.scrollTop>=top};
  savePrefs();
}
let markTimer;
reader.addEventListener('scroll',event=>{
  if(!event.target.matches('.reading,.spread'))return;
  clearTimeout(markTimer);markTimer=setTimeout(markReading,260);
},true);
reader.addEventListener('cancel',markReading);
reader.addEventListener('click',ev=>{
  if(ev.target.closest('[data-action="close"]')||ev.target===reader)markReading();
},true);
function openReader(id,tab,bookmark,part){
  const c=card(id);if(!c)return;
  currentId=id;prefs.last=id;tab=tab||matchTab(c);
  initialPractice(c,bookmark,part);
  const s=subject(c.subject);
  let tabs=[['original','互动原卡',c.html],['text',c.definition?'入门笔记':'学习笔记',true],['advanced','专业进阶',c.definition],['words',c.quote||c.research||c.guideStudy?'学术英语':'英语角',c.words],['practice','教学应用',true],['quiz','课后练习',c.quiz],['sources','参考资料',c.references]].filter(t=>t[2]);
  reader.className='';
  reader.innerHTML=`<div class="reader-top">
    <div class="book-title"><span>${e(s.name)}</span><span class="breadcrumb">/</span><b id="card-title">${c.day?'Day '+pad(c.day)+' · ':''}${e(c.title)}</b></div>
    <div class="row-actions">${favoriteButton(c)}
      <button data-read="edit" class="icon-button" aria-label="编辑或替换原卡" title="编辑或替换原卡">${icon('edit')}</button>
      ${c.html?`<button data-read="download" class="icon-button" aria-label="下载原卡" title="下载原卡">${icon('download')}</button>
      <button data-read="expand" class="icon-button" aria-label="放大或还原" title="放大或还原" id="grow">${icon('expand')}</button>`:''}
      ${c.original&&!c.html?`<a class="icon-button" href="${e(c.original)}" title="下载互动原卡" aria-label="下载互动原卡" download>${icon('download')}</a>`:''}
      ${closeButton}
    </div></div>
    <div class="spread">${interactiveCard(c)}
    <div class="turning">
      <div class="read-tabs">${tabs.map(([key,label])=>`<button data-tab="${key}">${label}</button>`).join('')}</div>
      ${c.html?`<iframe id="original" title="${e(c.title)}互动原卡" referrerpolicy="no-referrer" sandbox="allow-scripts" allow="fullscreen" hidden></iframe>`:''}
      <div class="paper"><article class="reading" tabindex="0" aria-label="学习资料"></article></div>
    </div></div>`;
  readTab(tabs.some(x=>x[0]===tab)?tab:tabs[0][0]);
  if(!reader.open)reader.showModal();
  if(panel==='practice'&&matchMedia('(max-width:680px)').matches)$('.spread',reader).scrollTop=$('.focus-panel',reader).offsetHeight;
  if(bookmark&&panel!=='original'){
    if(bookmark.evidence&&$('.teaching-evidence',reader))$('.teaching-evidence',reader).open=true;
    if(bookmark.map&&$('.map',reader))$('.map',reader).open=true;
    if(matchMedia('(max-width:680px)').matches){
      if(bookmark.y||bookmark.skip)$('.spread',reader).scrollTop=$('.focus-panel',reader).offsetHeight+bookmark.y;
    }else $('.reading',reader).scrollTop=bookmark.y;
  }
  markReading();
  $('[data-action=close]',reader).focus({preventScroll:true});
}
reader.addEventListener('close',()=>{
  let id=currentId;
  clearTimeout(markTimer);
  reader.innerHTML='';currentId=null;render();
  let target=$$('#gallery [data-action=read]').find(b=>b.dataset.id===id)||Array.from(document.querySelectorAll('#gallery [data-lesson]')).find(b=>b.dataset.id===id&&Number(b.dataset.lesson)===practicePart)||$('.resume')||$('#intro .icon-button');
  target?.focus({preventScroll:true});
});
reader.addEventListener('input',ev=>{
  let key=ev.target.dataset.answer;
  if(key){prefs.answers[key]=ev.target.value;savePrefs()}
});
reader.addEventListener('click',ev=>{
  let btn=ev.target.closest('button');if(!btn)return;
  if(btn.dataset.tab){readTab(btn.dataset.tab);markReading();return}
  let c=card(currentId);
  switch(btn.dataset.read){
    case 'favorite':
      toggleFavorite(c.id);btn.outerHTML=favoriteButton(c);$('.favorite',reader).focus({preventScroll:true});break;
    case 'edit':openEditor(c);break;
    case 'download':downloadFile(c.html,c.title+'.html','text/html');break;
    case 'expand':
      btn.innerHTML=icon(reader.classList.toggle('expanded')?'collapse':'expand');break;
    case 'focus':{
      const big=reader.classList.toggle('native-zoom');
      btn.innerHTML=icon(big?'collapse':'expand',16)+'<span>'+(big?'返回笔记':'放大原卡')+'</span>';
      if(big)$('.spread',reader).scrollTop=0;
      break;
    }
    case 'flip':{
      let tile=$('.big-card',reader),flipped=tile.classList.toggle('flipped');
      $('.focus-panel',reader).classList.toggle('show-back',flipped);
      let txt=flipped?'翻回正面':'翻看卡背';
      tile.setAttribute('aria-label',txt);tile.setAttribute('aria-pressed',flipped);
      $('.flip span',reader).textContent=txt;
      if(c.original&&!c.html)$('[data-read=flip]',reader).focus({preventScroll:true});
      break;
    }
    case 'answer':{
      let box=btn.closest('.choice'),key=box.dataset.key,n=Number(btn.dataset.n);
      prefs.answers[key]=n;savePrefs();
      let part=key.slice(c.id.length+1);
      let q=part[0]==='s'?c.sections[+part.slice(1)].choice:c.quiz[+part.slice(1)];
      box.outerHTML=choice(q,key);
      $('[data-key="'+key+'"] [data-n="'+n+'"]',reader)?.focus({preventScroll:true});
      break;
    }
  }
});
[reader,settings].forEach(d=>d.addEventListener('click',ev=>{
  if(ev.target===d){let r=d.getBoundingClientRect();if(ev.clientX<r.left||ev.clientY<r.top||ev.clientX>r.right||ev.clientY>r.bottom)d.close()}
}));
