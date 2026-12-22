// 进阶页和原卡使用同一个 id，避免把补充资料计为第二个知识点。
(() => {
  const lesson=window.library.items.find(c=>c.id==='day-01-testing-effect');
  lesson.original='闪卡/Day 01 测试效应/测试效应.html';
  lesson.art='闪卡/Day 01 测试效应/原画.png';
  lesson.field='学习与记忆';
  lesson.nextId='day-02-spacing-effect';
  lesson.fieldEn='Learning and Memory';
  lesson.definition='在一定条件下，相较于再次学习相同的材料，先前通过测试主动提取信息，能使学习者在后续测试中表现出更好的记忆保持。这一现象称为测试效应。研究者也常用 test-enhanced learning（测试促进学习）来描述这种学习收益。';
  lesson.englishDefinition='The testing effect refers to the finding that retrieving previously learned information can enhance its long-term retention more effectively than restudying it.';
  lesson.summary='相比用同样的时间重读，主动回忆往往更有助于长期记忆。能否看到这种优势，和测试间隔、任务类型等因素有关。';
  lesson.sections[1].text='2006 年，Henry L. Roediger III 和 Jeffrey D. Karpicke 让学生学习两篇科普短文。在实验一中，每人对其中一篇重读，对另一篇则合上原文，尽量写出记得的内容。回忆之后没有提供答案反馈。';
  lesson.sections[1].after='在同一篇论文的实验二中，反复阅读的学生对自己一周后的表现更有信心，实际的延迟测验成绩却没有这种优势。\n2008 年，两位研究者在《Science》发表了外语词汇研究。即使已经正确答出过一个单词，继续提取练习仍有助于之后的记忆保持。';
  lesson.sections[2].after='选择题给出了候选答案。答对它可能用到了熟悉感、词义理解和推理，不能直接把它当成纯粹的再认测验。\n回忆（Recall）要求你从记忆里找出没有直接呈现的答案。挡住上面那道题，试着用英语说出「一丝不苟的」。中文词义就是这次回忆的线索。\n阅读时认得的词，到了写作和口语时却想不起来，部分原因可能是可用的线索变了。';
  lesson.processes=[
    ['编码','Encoding','把外界信息转化为记忆系统能够处理和保存的表征。','初学 meticulous 时，留意它的拼写、发音、含义和使用场景。'],
    ['储存','Storage','让有关信息在一段时间内得以保留。','一周过去了，你仍然保留着有关 meticulous 的信息。'],
    ['提取','Retrieval','调动已经储存的信息，让它重新进入意识或用于当前任务。','写英语作文时，你想到 meticulous，并用它形容一个做事细致的人。']
  ];
  lesson.tasks=[
    ['自由回忆','Free Recall','写出昨天学过的所有单词，顺序不限。'],
    ['线索回忆','Cued Recall','看到「一丝不苟的」，写出对应的英文单词。'],
    ['系列回忆','Serial Recall','按原来的顺序背诵一段英文。'],
    ['再认','Recognition','在混合词表中辨认哪些词是昨天学过的。']
  ];
  lesson.hypotheses=[
    {
      name:'精细化提取假说',en:'Elaborative Retrieval Hypothesis',
      explanation:'回忆目标答案时，相关知识也可能被激活。这些额外联系将来有机会成为新的提取线索。',
      example:'试着想起 meticulous 时，下列联想都可能被唤起。',
      associations:['一丝不苟','careful','attention to detail','读过的例句','做事细致的朋友'],
      evidence:'Carpenter（2009）比较了强关联词对和弱关联词对。强线索让最初的回忆更容易，但在最后的自由回忆测试中，这一优势消失，甚至发生逆转。结果与精细化提取的解释相符。',
      link:4
    },
    {
      name:'中介有效性假说',en:'Mediator Effectiveness Hypothesis',
      explanation:'中介信息把线索和目标答案联系起来。要发挥作用，学习者得先想起这个中介，还得能借助它想起目标。提取练习可能改善其中的环节。',
      example:'为了想起 benevolent，你把「仁慈的」和熟悉的 benefit 联系起来。这只是个人记忆线索，不是词源解释。',
      bridge:['仁慈的','benefit（使人受益）','benevolent'],
      evidence:'Pyc 与 Rawson（2010）在外语词对学习中分别考察了这两个环节。Carpenter（2011）进一步发现，和重学相比，练习过提取的人在得到语义中介作提示时，更容易回忆出目标词。',
      link:5
    }
  ];
  lesson.design=[
    ['自变量','Independent Variables','研究者改变了什么？','学习方式（重读或回忆）与最终测试间隔（5 分钟、2 天或 1 周）。'],
    ['因变量','Dependent Variable','研究者测量了什么？','最终自由回忆时，正确写出的文章要点占全部 30 个要点的比例。'],
    ['研究假设','Hypothesis','预期出现什么结果？','与重读相比，初次学习后练习回忆可能提高延迟测试时的保持水平。'],
    ['控制因素','Controlled Factors','怎样尽量公平比较？','统一学习时长和评分方法，平衡不同文章与学习方式的搭配，减少材料难度的干扰。']
  ];
  lesson.intervals=[['5 分钟',81,75],['2 天',54,68],['1 周',42,56]];
  lesson.limits=['测试次数越多越好。','考试压力越大，学习效果越好。','阅读和重复学习毫无价值。','所有知识都适合用同一种测试方法。','回忆越痛苦，记忆一定越牢固。'];
  lesson.quiz.forEach((q,i)=>q.level=['基础理解','情境应用','开放思考'][i]);
  lesson.quiz.push({
    level:'实验读图',
    prompt:'一周后，重读和回忆练习的两条柱分别是 42% 和 56%。哪一句最准确？',
    options:['回忆练习让每个人都多记住了 14% 的内容。','练习回忆的文章，平均正确回忆的要点比例高出 14 个百分点。','有 56% 的学生通过了测试。','隔得越久，回忆练习的优势就一定越大。'],
    correct:1,
    feedback:'这里比较的是两种条件下的平均要点回忆率。两个百分数直接相减，差距用「百分点」表示。平均值无法说明每个人的变化。'
  });
  lesson.words.push(['Test-Enhanced Learning','测试促进学习'],['Encoding','编码'],['Storage','储存'],['Retrieval','提取'],['Free Recall','自由回忆'],['Cued Recall','线索回忆'],['Serial Recall','系列回忆'],['Mediator','中介信息'],['Independent Variable','自变量'],['Dependent Variable','因变量'],['Hypothesis','研究假设'],['Controlled Factors','控制因素']);
  lesson.quote=['Testing is a powerful means of improving learning, not just assessing it.','测试是促进学习的有力手段，其用途也超出了评估学习成果。','Roediger 与 Karpicke（2006），摘要末句'];
  lesson.phrases=[['a means of doing sth.','做某事的一种手段'],['assess','评估'],['enhance retention','提高记忆保持水平'],['empirical evidence','实证证据'],['theoretical framework','理论框架']];
  lesson.references.push(
    ['原始研究 · 精细化提取','Carpenter, S. K. (2009).','Cue Strength as a Moderator of the Testing Effect: The Benefits of Elaborative Retrieval.','Journal of Experimental Psychology: Learning, Memory, and Cognition, 35(6), 1563–1569.','https://doi.org/10.1037/a0017021'],
    ['原始研究 · 中介有效性','Pyc, M. A., & Rawson, K. A. (2010).','Why Testing Improves Memory: Mediator Effectiveness Hypothesis.','Science, 330(6002), 335.','https://doi.org/10.1126/science.1191465'],
    ['原始研究 · 语义中介','Carpenter, S. K. (2011).','Semantic Information Activated During Retrieval Contributes to Later Retention: Support for the Mediator Effectiveness Hypothesis of the Testing Effect.','Journal of Experimental Psychology: Learning, Memory, and Cognition, 37(6), 1547–1552.','https://doi.org/10.1037/a0024140'],
    ['专业词典','American Psychological Association.','Memory abilities.','APA Dictionary of Psychology.','https://dictionary.apa.org/memory-abilities']
  );
})();
