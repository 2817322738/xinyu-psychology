function cite(c,i,label){
  const r=c.references[i];
  return `<a class="cite" href="${e(r[4])}" title="${e(r[2])}" target="_blank" rel="noopener noreferrer">${e(label)} ${icon('open',13)}</a>`;
}
function academicEnglish(c){
  return `<h2>心理学英语角</h2>
    <section><h3>原文精读</h3><blockquote lang="en">${e(c.quote[0])}<p lang="zh-CN">${e(c.quote[1])}</p></blockquote>
    ${cite(c,0,c.quote[2])}</section>
    <section><h3>用英语解释测试效应</h3><p class="sub">根据研究内容整理的英文定义，供练习改写使用。</p>
      <p lang="en">${e(c.englishDefinition)}</p>
      <h4>简明表达</h4><p lang="en">${e(c.sentence[0])}<br>${e(c.sentence[1])}</p>
    </section>
    <section><h3>学术表达</h3>${buildTable([['英文','中文'],...c.phrases])}</section>
    <section><h3>专业术语</h3>${buildTable([['English','中文'],...c.words])}</section>
    <button class="secondary" data-tab="practice">教学应用 ${icon('arrow',17)}</button>`
}
function memoryMap(c){
  const leap=(kind,name,idx='')=>`<button data-jump="${kind}" data-idx="${idx}">${e(name)}</button>`;
  return `<details class="map"><summary>知识图谱</summary>
  <div class="tree">
    <div>认知心理学</div>
    <div class="branch"><div>学习与记忆</div>
    <div class="branch">
      <div>${leap('process','编码',0)}<small>转化信息</small></div>
      <div>${leap('process','储存',1)}<small>保留信息</small></div>
      <div>${leap('process','提取',2)}<small>调用信息</small></div>
      <div class="branch">
        <div>${leap('tasks','回忆')}</div>
        <div class="branch inline">${c.tasks.slice(0,3).map(([name])=>leap('tasks',name)).join('')}</div>
        <div>${leap('tasks','再认')}</div>
        <div>${leap('definition','提取练习')}<small>学习方法</small></div>
        <div class="branch">
          <div>${leap('study','测试效应')}<small>可观察的结果</small></div>
          <div class="branch">${c.hypotheses.map((h,i)=>`<div>${leap('theory'+i,h.name)}</div>`).join('')}</div>
        </div>
      </div>
    </div></div>
  </div>
  <div class="map-end">${leap('study','原始实验与数据')}${leap('limits','研究结论的适用范围')}</div></details>`;
}
function processBody(c,i){
  const [name,en,what,example]=c.processes[i];
  return `<b>${e(name)}</b>　${e(what)}<p>${e(example)}</p>`;
}
function researchChart(c){
  return `<figure class="experiment">
    <figcaption>最终测验中正确回忆的要点比例</figcaption>
    <div role="group" class="timing" aria-label="最终测验间隔">
      ${c.intervals.map(([label],i)=>`<button data-time="${i}" aria-pressed="${i===0}">${label}后</button>`).join('')}
    </div>
    <div class="plot" aria-live="polite">
    ${['重读','回忆练习'].map((s,i)=>`<div class="barline"><span>${s}</span><span class="rail"><span style="width:${c.intervals[0][i+1]}%"></span></span><b>${c.intervals[0][i+1]}%</b></div>`).join('')}
    <p id="gap">${explain(c.intervals[0])}</p>
    </div>
    <small>条形长度表示平均成绩，范围为 0% 到 100%。</small>
    ${cite(c,0,'Roediger 与 Karpicke（2006），实验一，图 1')}
  </figure>`
}
function explain([when,read,test]){
  return when+'后，'+(read>test?'重读':'回忆练习')+'条件下的平均成绩高出 '+Math.abs(read-test)+' 个百分点。'
}
function theories(c){
  return c.hypotheses.map((h,i)=>`<section class="hypothesis" id="unit-theory${i}">
    <h4>${e(h.name)}<small lang="en">${e(h.en)}</small></h4>
    ${paras(h.explanation)}
    <div class="example"><b>教学示例</b><p>${e(h.example)}</p>
      ${h.associations?`<div class="associations"><strong>meticulous</strong><span>${h.associations.map(t=>`<span>${e(t)}</span>`).join('')}</span></div>`:
      `<div class="bridge">${h.bridge.map(t=>`<span>${e(t)}</span>`).join(icon('arrow',14))}</div>`}
    </div>
    ${paras(h.evidence)}
    ${i===0?cite(c,h.link,'Carpenter（2009）'):cite(c,h.link,'Pyc 与 Rawson（2010）')+cite(c,6,'Carpenter（2011）')}
  </section>`).join('')
}
function advanced(c){
  return `<h2>${e(c.field)}</h2>
    <p class="sub">${e(c.fieldEn)}<span class="dot"></span>${e(c.title)} · ${e(c.en)}<span class="dot"></span>全课建议 10–15 分钟</p>
    ${memoryMap(c)}
    <section id="unit-definition">
      <h3>测试效应的学术定义</h3>${paras(c.definition)}
      <div class="term-pair"><p><b>提取练习 · Retrieval Practice</b>学习者做了什么？例如，合上书，试着把刚才的内容写出来。</p>
      <p><b>测试效应 · Testing Effect</b>与重读相比，练习提取后是否记得更好？要看后续测验的表现，单凭一次练习还判断不了。</p></div>
      ${cite(c,0,'原始研究 · 2006')}${cite(c,2,'课堂研究元分析 · 2021')}
    </section>
    <section id="unit-process">
      <h3>记忆的三个基本过程</h3>
      <p>同一个单词，在你第一次读到它和后来写作时，经历了什么？</p>
      <div class="sequence" role="group" aria-label="查看记忆过程中的例子">${c.processes.map(([cn,en],i)=>`<button data-step="${i}" aria-pressed="${i===0}">${e(cn)}<small>${e(en)}</small></button>`).join(icon('arrow',17))}</div>
      <div id="process-answer" aria-live="polite">${processBody(c,0)}</div>
      <p>一次提取失败，不足以证明记忆已经消失。比如独立写作时想不起某个词，看到它的首字母却想起来了。换一条线索，提取结果就可能改变。</p>
      ${cite(c,3,'OpenStax · 第 8 章')}
    </section>
    <section id="unit-tasks">
      <h3>四种常见的记忆任务</h3>
      ${pairs(c.tasks)}
      <p>这几类任务区分的是线索、顺序和反应要求，现实测验常把它们放在一起。选出 meticulous 的意思，还可能用到推理和语义理解，不能单凭选择题得分判断一个人有多擅长再认。</p>
      ${cite(c,7,'APA 心理学词典')}
    </section>
    <section id="unit-study">
      <h3>拆解一个实验</h3>
      <p>2006 年研究的实验一招募了 120 名大学生，使用两篇取自托福备考书的短文，主题分别是太阳和海獭。每人读完两篇文章后，一篇用 7 分钟重读，另一篇用相同时间合上文章做自由回忆，没有答案反馈。</p>
      <p>这叫作 <b>2 × 3 混合设计</b>。两种学习方式由同一个人体验，属于被试内比较。三个测试间隔分配给不同的人，属于被试间比较。每个人只参加其中一个时间点的最终测验。</p>
      ${researchChart(c)}
      <p><b>怎样读懂交互作用？</b> 如果只看 5 分钟后的测验，你会选重读。把测试时间改到一周后，领先的就变成回忆练习了。学习方式的效果随测验间隔而改变，这就是这里的交互作用。</p>
      <h4>把实验翻译成研究术语</h4>
      ${pairs(c.design.map(([a,b,q,r])=>[a,b,q+' '+r]))}
      <p>图上的 56% 指一周后平均正确回忆了文章中 56% 的要点。它既不表示 56% 的学生及格，也不能用来预测你能记住几个单词。</p>
      <a class="cite" href="https://psychnet.wustl.edu/memory/wp-content/uploads/2018/04/Roediger-Karpicke-2006_PsychSci.pdf#page=3" target="_blank" rel="noopener noreferrer">实验一原文与图表 ${icon('open',13)}</a>
    </section>
    <section><h3>为什么提取练习可能有用？</h3>
      <p>下面是两种可能并存的解释。它们得到了一些实验支持，单靠上面的成绩差异还无法确定哪种机制在起作用。下面的英语单词用于帮助理解，和原实验材料不同。</p>
      ${theories(c)}
    </section>
    <section id="unit-limits">
      <h3>这些研究能证明什么？</h3>
      <p>2021 年的元分析整合了 222 项独立研究、48,478 名学生的数据，整体上支持课堂测试的学习收益。纠正性反馈、测试形式是否匹配、练习次数和测验时机等，都会影响观察到的效应。</p>
      <p>以下说法超出了这些证据能支持的范围。</p>
      <ul>${c.limits.map(t=>`<li>${e(t)}</li>`).join('')}</ul>
      <p>以考试压力为例，2006 年实验操纵了学习方式和测试间隔，没有单独操纵压力。要判断压力有没有帮助，还需要直接比较压力水平的研究。</p>
      ${cite(c,2,'Yang 等（2021）')}
    </section>
    <button class="secondary" data-tab="words">阅读论文原句 ${icon('arrow',17)}</button>`
}
function pairs(list){
  return `<dl class="pairs">${list.map(([a,b,d])=>`<div><dt>${e(a)}<small>${e(b)}</small></dt><dd>${e(d)}</dd></div>`).join('')}</dl>`
}
function selectProcess(c,i){
  $$('[data-step]',reader).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.step===i));
  $('#process-answer').innerHTML=processBody(c,i);
}
reader.addEventListener('click',ev=>{
  const t=ev.target.closest('button');if(!t||!currentId)return;
  const c=card(currentId),{step,time,jump,idx}=t.dataset;
  if(step!==undefined)selectProcess(c,+step);
  if(time!==undefined){
    let values=c.intervals[+time];
    $$('[data-time]',reader).forEach(b=>b.setAttribute('aria-pressed',b===t));
    $$('.barline',reader).forEach((el,i)=>{
      let pct=values[i+1]+'%';$('b',el).textContent=pct;$('.rail span',el).style.width=pct;
    });
    $('#gap').textContent=explain(values);
  }
  if(jump){
    if(jump==='process')selectProcess(c,+idx);
    let section=$('#unit-'+jump,reader);
    section.tabIndex=-1;section.focus({preventScroll:true});
    section.scrollIntoView({block:'start',behavior:reduceMotion.matches||!prefs.motion?'instant':'smooth'});
  }
});
