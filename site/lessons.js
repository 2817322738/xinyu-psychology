'use strict';
// A note is readable before the user supplies the original artwork.
function waitingForArt(c){return !!c?.pendingArt&&!c.original&&!c.html}
function lessonCount(list){
  const waiting=list.filter(waitingForArt).length;
  return waiting?`${list.length} 个知识点 · ${list.length-waiting} 张闪卡`:list.length+' 张闪卡';
}
function waitingPanel(c){
  return `<aside class="focus-panel note-panel">
    <div class="bound-note">
      <span class="note-volume">DAY ${pad(c.day)}<span></span>${e(c.field)}</span>
      <h2>${e(c.title)}</h2><p lang="en">${e(c.en)}</p>
      <div class="note-rule" aria-hidden="true"></div>
      <p class="note-abstract">${e(c.summary)}</p>
      <span class="note-status">${icon('book',17)}闪卡制作中</span>
    </div>
  </aside>`;
}
function relatedLesson(id,label){
  const other=card(id);
  if(!other)return '';
  return `<button class="related-lesson" data-related="${e(id)}">${e(label)}　Day ${pad(other.day)} · ${e(other.title)} ${icon('arrow',16)}</button>`;
}
function studyIntervals(later=false){
  return `<div class="date-strip${later?' is-later':''}">
    <div><strong>周一</strong><small>初学</small></div>
    <span>2 天</span>
    <div><strong>周三</strong><small>复习</small></div>
    <span>${later?'11':'4'} 天</span>
    <div><strong>${later?'下周日':'周日'}</strong><small>测验</small></div>
  </div>
  <p>${later?'学习间隔仍为 2 天。改变的是保持间隔，从 4 天延长到了 11 天。':'第一次学习到最后一次学习相隔 2 天，最后一次学习到测验相隔 4 天。'}</p>`;
}
function intervalDemo(){
  return `<figure class="interval-demo">
    <figcaption>改变测验日期</figcaption>
    <div class="timing" role="group" aria-label="测验日期">
      <button data-exam="0" aria-pressed="true">本周日</button>
      <button data-exam="1" aria-pressed="false">下周日</button>
    </div>
    <div class="date-result" aria-live="polite">${studyIntervals()}</div>
  </figure>`;
}
function spacingResearch(c){
  const r=c.research;
  return `<h2>${e(r.title)}</h2><p class="sub">${e(c.field)}<span class="dot"></span>${e(c.en)}</p>
  <section><h3>${e(r.trial)}</h3>${paras(r.method)}
    <dl class="task-reading">
      ${r.results.map(([task,observed])=>`<div><dt>${e(task)}</dt><dd>${e(observed)}</dd></div>`).join('')}
    </dl>
    ${paras(r.finding)}${paras(r.limits)}
    ${cite(c,1,'Wegener 等（2022）')}
  </section>
  <section><h3>${e(r.mechanisms)}</h3><p class="sub">三种理论解释</p>${pairs(r.models)}</section>
  <section><h3>${e(r.question)}</h3>${paras(r.review)}${cite(c,0,'Cepeda 等（2006）')}
    <h4>教学建议</h4>${paras(r.suggestion)}
  </section>
  <button class="secondary" data-tab="words">查看专业术语 ${icon('arrow',16)}</button>`;
}
function reasonChoice(q,key){
  const selected=prefs.answers[key],why=key.replace(/-q(\d+)$/,'-r$1');
  return `<div class="choice" data-key="${e(key)}" role="group" aria-label="选择复习方案">
    <h4>${e(q.prompt)}</h4>
    ${q.options.map((t,i)=>`<button data-pick="${i}" class="option" aria-pressed="${i===selected}"><span>${String.fromCharCode(65+i)}</span>${e(t)}</button>`).join('')}
    <label class="writing">我的理由<textarea rows="3" maxlength="8000" data-answer="${e(why)}" placeholder="写下你的考虑…">${e(prefs.answers[why]||'')}</textarea></label>
  </div>`;
}
reader.addEventListener('click',ev=>{
  const btn=ev.target.closest('button');if(!btn||!currentId)return;
  const {related,exam,pick}=btn.dataset;
  if(related&&card(related)){
    clearTimeout(markTimer);openReader(related,'text');
  }else if(exam!==undefined){
    const demo=btn.closest('.interval-demo');
    $$('[data-exam]',demo).forEach(el=>el.setAttribute('aria-pressed',el===btn));
    $('.date-result',demo).innerHTML=studyIntervals(exam==='1');
  }else if(pick!==undefined){
    const box=btn.closest('.choice');
    $$('[data-pick]',box).forEach(el=>el.setAttribute('aria-pressed',el===btn));
    prefs.answers[box.dataset.key]=Number(pick);
    savePrefs();
  }
});
