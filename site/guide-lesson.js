'use strict'
const GuideLesson=(()=>{
 function experiment(c,i){
   const r=c.guideStudy
   const result=i===0?r.early:r.late
   return '<strong>'+['刚学完，谁记得多？','隔了两天，优势转到哪一组？','一周之后，优势还在吗？'][i]+'</strong>'+paras(result+(i===0?' 如果只看这次测验，你会怎样预测一周后的结果？':''))
 }
 function controls(key,options,label){
    return '<div class="timing" role="group" aria-label="'+e(label)+'">'+options.map((opt,i)=>'<button type="button" data-guide="'+key+'" data-choice-num="'+i+'" aria-pressed="'+(i===0)+'">'+e(opt)+'</button>').join('')+'</div>'
 }
 function demo(key,options,title,content){
   return '<figure class="interval-demo guide-demo"><figcaption>'+e(title)+'</figcaption>'+controls(key,options,title)+'<div class="guide-result" aria-live="polite">'+content+'</div></figure>'
 }
 const nav=(tab,text)=>'<button class="secondary" data-tab="'+tab+'">'+text+' '+icon('arrow',16)+'</button>'
 function render(c,tab){
   let r=c.guideStudy
   if(tab==='advanced')return '<h2>'+e(r.heading)+'</h2><section><h3>'+e(r.experiment)+'</h3>'+paras(r.task)+
    demo('exam',['5 分钟后','2 天后','1 周后'],'换个时间测验',experiment(c,0))+
    '<p>学生对重读更有信心。研究把测验安排在不同的时间，才看到了两组表现的反转。</p>'+cite(c,1,'Roediger 与 Karpicke · 2006')+
    '</section><section><h3>'+e(r.distinction)+'</h3>'+paras(r.performance)+paras(r.learning)+cite(c,0,'Soderstrom 与 Bjork · 2015')+
    '<h4>一种可能的解释</h4>'+paras(r.theory)+'</section><section><h3>'+e(r.children)+'</h3>'+paras(r.finding)+'<blockquote>'+e(r.limits)+'</blockquote>'+cite(c,2,'Karpicke 等 · 2014')+'</section>'+nav('words','查看学术英语')
   if(tab==='words')return '<h2>合意困难的专业术语</h2>'+buildTable([['English','中文'],...c.words])+'<section><h3>讲义例句</h3><blockquote lang="en">'+e(c.sentence[0])+'<p lang="zh-CN">'+e(c.sentence[1])+'</p></blockquote></section>'+nav('practice','教学应用')
   const [a,b,f]=c.sections,k=c.id+'-s0'
   return '<h2>'+e(c.lead)+'</h2><p class="sub">'+[c.en,...c.tags].map(e).join('<span class="dot"></span>')+'</p>'+
    '<details class="wind-hint"><summary>赏卡 · 逆风之翼</summary><p>把鼠标移向风神，再移向金雕、峡谷、太阳或顶部风纹。观察它怎样从迎风受阻转为借势滑翔。触屏可按住移动。</p><p>借风攀升是学习的比喻。判断一份困难有没有价值，要看它是否练到了目标能力，以及孩子能否在适当帮助下完成任务。</p></details><section>'+paras(a.text)+'<h3>'+e(a.title)+'</h3>'+demo('help',a.choices.map(x=>x[0]),'看果果的反应，试试怎样接话',paras(a.choices[0][1]))+paras(a.after)+'</section>'+
    '<section><h3>'+e(b.title)+'</h3><blockquote>'+e(b.text)+'</blockquote>'+paras(b.after)+cite(c,0,'学习与表现综述 · 2015')+'</section>'+
    '<section><h3>'+e(f.title)+'</h3>'+f.steps.map((v,i)=>'<p>'+e(v)+'</p>'+(i<2?relatedLesson(['day-01-testing-effect','day-02-spacing-effect'][i],'回看'):'')).join('')+
    '<label class="writing">'+e(f.after)+'<textarea rows="3" data-answer="'+k+'" maxlength="8000" placeholder="写下课堂上的第一步…">'+e(prefs.answers[k]||'')+'</textarea></label><small class="work-privacy">自动保存在本机浏览器。</small></section>'+
    (c.notes?'<section><h3>我的笔记</h3>'+paras(c.notes)+'</section>':'')+nav('advanced','进入专业进阶')
 }
 reader.addEventListener('click',ev=>{
   const b=ev.target.closest('button[data-guide]')
   if(!b||!currentId)return
   const c=card(currentId),i=Number(b.dataset.choiceNum),fig=b.closest('.guide-demo')
   if(!c?.guideStudy||!fig)return
   for(let btn of fig.querySelectorAll('[data-guide]'))btn.setAttribute('aria-pressed',String(btn===b))
   fig.querySelector('.guide-result').innerHTML=b.dataset.guide==='exam'?experiment(c,i):paras(c.sections[0].choices[i][1])
 })
 return {render}
})()
