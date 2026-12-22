'use strict';
const teaching=window.library.teaching;
let practicePart=0, practiceAge=0, areaFilter='';
const practiceKey=(id,n)=>id+'-p'+n;
const practiceAreas=c=>c.teachingAreas||c.practice?.areas||[c.subject];
function areaOptions(c){
  const selected=practiceAreas(c);
  return `<details class="area-options"><summary>教学应用方向（可多选）</summary>
    <p class="hint">同一张卡可用于多个方向。取消所有勾选后，仍可在教学应用的全部记录中找到它。</p>
    <div>${teaching.areas.map(([id,title])=>`<label><input type="checkbox" name="teachingAreas" value="${id}" ${selected.includes(id)?'checked':''}>${e(title)}</label>`).join('')}</div>
  </details>`;
}
const practiceTitle=(c,i)=>[teaching.ages.map(x=>x[0]).join(' / '),c.practice?.scenario?.title,c.practice?.parent?.title,c.practice?.service?.title][i];
function practiceSearch(c){
  const areas=teaching.areas.filter(([id])=>practiceAreas(c).includes(id)).map(x=>x[1]);
  const notes=Array.from({length:6},(_,i)=>prefs.answers[practiceKey(c.id,i)]);
  if(!c.practice&&!notes.some(Boolean))return areas;
  const {ages,lead,scenario,parent,service,evidence}=c.practice||{};
  return [areas,ages,lead,scenario,parent,service,evidence,notes,teaching.parts.map(x=>x.slice(0,2)),teaching.ages];
}
function initialPractice(c,bookmark,part){
  const fits=(n,max)=>Number.isInteger(n)&&n>=0&&n<max;
  practicePart=fits(part,4)?part:fits(bookmark?.part,4)?bookmark.part:0;
  practiceAge=fits(bookmark?.age,3)?bookmark.age:0;
  if(!query||bookmark||part!==undefined)return;
  const p=c.practice||{},find=value=>JSON.stringify(value??'').toLowerCase().includes(query.toLowerCase());
  let age=teaching.ages.findIndex((pair,i)=>find([pair,p.ages?.[i],prefs.answers[practiceKey(c.id,i)]]));
  if(age>=0){practiceAge=age;return}
  const found=[p.ages,p.scenario,p.parent,p.service].findIndex((value,i)=>find([teaching.parts[i].slice(0,2),value,i?prefs.answers[practiceKey(c.id,i+2)]:'']));
  if(found>=0)practicePart=found;
}
function practiceRecord(c){
  return `<article class="lesson-index">
    <button class="lesson-art mini" data-lesson="0" data-id="${e(c.id)}" aria-label="打开${e(c.title)}的教学应用${waitingForArt(c)?'，闪卡制作中':''}" style="${covers.colors(artIndex(c))}">${artwork(c,false)}</button>
    <div class="lesson-index-copy">
      <p class="lesson-issue">${c.day?'Day '+pad(c.day)+'　·　':''}${e(subject(c.subject).name)}</p>
      <h2><button data-lesson="0" data-id="${e(c.id)}">${e(c.title)}</button><small>${e(c.en)}</small></h2>
      ${c.practice?.lead?`<p class="lesson-lead">${e(c.practice.lead)}</p>`:''}
      <div class="lesson-links">${teaching.parts.map(([label],i)=>`<button data-lesson="${i}" data-id="${e(c.id)}"><span>${label}</span><span>${e(practiceTitle(c,i)||'写实践笔记')}</span>${icon('arrow',16)}</button>`).join('')}</div>
    </div>
  </article>`;
}
function teachingIndex(){
  const count=id=>cards.filter(c=>practiceAreas(c).includes(id)).length;
  if(!count(areaFilter))areaFilter='';
  const area=teaching.areas.find(([id])=>id===areaFilter);
  const records=area?cards.filter(c=>practiceAreas(c).includes(areaFilter)):cards;
  $('#intro').innerHTML=`<div class="titles"><h1>${ornament}<span>教学应用</span>${ornament}</h1>
    <p class="stats">儿童英语教学<span class="dot"></span>家长沟通<span class="dot"></span>教育服务</p></div>`;
  $('#status').textContent=(area?.[1]||'教学应用')+'，'+records.length+' 个知识点';
  $('#gallery').innerHTML=`<div class="practice-index">
    <div class="applications">
      <div class="area-caption" id="application-top" tabindex="-1"><h2>${area?e(area[1]):'课堂与家庭'}</h2>${area?`<button data-area="">查看全部 ${icon('close',15)}</button>`:''}</div>
      ${records.map(practiceRecord).join('')}
      <section class="case-questions"><h2>课堂观察问题</h2>
        <ul>${teaching.questions.map(q=>`<li>${e(q)}</li>`).join('')}</ul>
      </section>
    </div>
    <aside aria-labelledby="directions"><h2 id="directions">优先学习方向</h2>
      <ol>${teaching.areas.map(([id,title,desc],i)=>{
        const n=count(id);
        const label=`<span class="area-no">${pad(i+1)}</span><span>${e(title)}<small>${e(desc)}</small></span>`;
        return `<li>${n?`<button data-area="${id}" aria-pressed="${id===areaFilter}">${label}<span class="area-link">${n} 项 ${icon('arrow',14)}</span></button>`:`<div>${label}</div>`}</li>`;
      }).join('')}</ol>
    </aside>
  </div>`;
}
$('#gallery').addEventListener('click',ev=>{
  const btn=ev.target.closest('button');if(!btn)return;
  if(btn.dataset.area!==undefined){
    areaFilter=btn.dataset.area===areaFilter?'':btn.dataset.area;
    teachingIndex();
    const top=$('#application-top');
    top.focus({preventScroll:true});
    if(top.getBoundingClientRect().top<0)top.scrollIntoView({block:'start'});
  }else if(btn.dataset.lesson!==undefined){
    openReader(btn.dataset.id,'practice',null,Number(btn.dataset.lesson));
  }
});
function classroomNotes(c){
  const n=practicePart===0?practiceAge:practicePart+2;
  const key=practiceKey(c.id,n);
  const scope=practicePart?teaching.parts[practicePart][0]:teaching.ages[practiceAge].join(' · ');
  const label='我的实践笔记 · '+scope;
  return `<label class="work-notes">${e(label)}
    <textarea rows="3" data-answer="${e(key)}" maxlength="8000" placeholder="${e(teaching.parts[practicePart][2])}">${e(prefs.answers[key]||'')}</textarea></label>
    <small class="work-privacy">自动保存在本机浏览器。记录课堂时请隐去孩子的姓名和联系方式。</small>`;
}
function evidenceNote(c){
  const research=c.practice?.evidence;
  if(!research)return '';
  return `<details class="teaching-evidence">
    <summary>研究依据与适用范围</summary>
    <dl>${[['研究结论',research.finding],['理论假说',research.theory],['儿童适用性',research.limits]].map(([label,text])=>`<div><dt>${label}</dt><dd>${e(text)}</dd></div>`).join('')}</dl>
    ${(research.sources||[]).map(([idx,label])=>cite(c,idx,label)).join('')}
  </details>`;
}
function teachingSteps(steps){
  return `<dl class="teaching-steps">${steps.map(([a,b])=>`<div><dt>${e(a)}</dt><dd>${e(b)}</dd></div>`).join('')}</dl>`;
}
function moduleBody(c){
  const p=c.practice||{},m=practicePart;
  if(m===0){
    const a=p.ages?.[practiceAge];
    return `<div class="age-picker" role="group" aria-label="选择教学年龄">${teaching.ages.map(([age,name],i)=>`<button data-age="${i}" aria-pressed="${i===practiceAge}">${age}<small>${name}</small></button>`).join('')}</div>
      ${p.agesIntro?`<p class="age-intro">${e(p.agesIntro)}</p>`:''}${a?`<h3>${e(a.goal)}</h3>${paras(a.activity)}<p class="lesson-look"><b>观察重点</b>${e(a.observe)}</p>`:''}`;
  }
  if(m===1&&p.scenario)return `<h3>${e(p.scenario.title)}</h3><blockquote>${e(p.scenario.situation)}</blockquote>${teachingSteps(p.scenario.steps)}`;
  if(m===2&&p.parent)return `<h3>家长的疑问</h3><blockquote>“${e(p.parent.question)}”</blockquote><h3>可以这样回应</h3>${paras(p.parent.script)}${paras(p.parent.action)}<p class="lesson-look"><b>后续沟通</b>${e(p.parent.follow)}</p>`;
  if(m===3&&p.service)return `<h3>${e(p.service.title)}</h3>${teachingSteps(p.service.steps)}`;
  return '';
}
function teachingPage(c){
  const p=c.practice,m=practicePart;
  const q=c.quiz?.findIndex(item=>item.practicePart===m);
  const fields=[p?.ages,p?.scenario,p?.parent,p?.service];
  const type=fields[m]?['教学建议，按实际水平调整',p?.scenarioLabel||'情境练习，来自本课开放题','示例话术，按家庭情况调整','方案示例，尊重家长知情选择'][m]:'实践记录';
  return `<div class="lesson-work">
    <div class="work-switch" role="group" aria-label="教学应用模块">${teaching.parts.map(([label],i)=>`<button data-part="${i}" aria-pressed="${i===m}">${label}</button>`).join('')}</div>
    <h2>${e(teaching.parts[m][1])}</h2><p class="type-line">${e(type)}</p>
    ${moduleBody(c)}
    ${evidenceNote(c)}
    ${q>=0?`<button class="work-next" data-case="${q}">练一练 · ${e(c.quiz[q].level)} ${icon('arrow',16)}</button>`:''}
    ${classroomNotes(c)}
    <div class="work-end">${m<3?`<button class="secondary" data-part="${m+1}">${e(teaching.parts[m+1][0])} ${icon('arrow',16)}</button>`:c.quiz?`<button class="secondary" data-tab="quiz">课后练习 ${icon('arrow',16)}</button>`:''}</div>
  </div>`;
}
reader.addEventListener('click',ev=>{
  const btn=ev.target.closest('button');if(!btn||!currentId)return;
  const d=btn.dataset;
  if(d.case!==undefined){
    readTab('quiz');
    const target=$('[data-question="'+d.case+'"]',reader);
    target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'instant'});
  }else if(d.part!==undefined||d.age!==undefined){
    const ageChange=d.age!==undefined;
    if(ageChange)practiceAge=Number(d.age);else practicePart=Number(d.part);
    readTab('practice');
    const selected=$(ageChange?'[data-age][aria-pressed=true]':'.work-switch [aria-pressed=true]',reader);
    selected?.focus({preventScroll:true});
  }else return;
  markReading();
});
