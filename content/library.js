// 这个文件只记录领域和已收录的笔记。不要在这里保存个人作答或收藏状态。
// 内置卡的 id 为永久标识。后续继续在 items 末尾加入新记录即可。
window.library = {
  subjects: [
    ['cognition','认知心理学','Cognitive Psychology','为什么越想记住，反而越容易忘记？'],
    ['social','社会心理学','Social Psychology','为什么我们会不自觉地从众？'],
    ['emotion','情绪心理学','Psychology of Emotion','为什么有时候明明没发生什么，却很难过？'],
    ['personality','人格心理学','Personality Psychology','人的性格真的可以改变吗？'],
    ['development','发展心理学','Developmental Psychology','童年经历如何影响成年后的我们？'],
    ['intimacy','爱情与亲密关系','Love & Intimacy','为什么我们会喜欢上某个人？'],
    ['language','心理语言学','Psycholinguistics','使用不同语言时，思维会发生变化吗？'],
    ['education','教育心理学','Educational Psychology','什么样的学习方式更有效？'],
    ['clinical','临床心理学','Clinical Psychology','如何科学理解焦虑与抑郁？'],
    ['method','心理学研究方法','Research Methods','如何识别伪心理学？']
  ].map(([id, name, en, question], index) => ({ id, name, en, question, index })),
  items: [
    {
      id: 'day-01-testing-effect',
      day: 1,
      subject: 'cognition',
      title: '测试效应',
      en: 'Testing Effect',
      tags: ['记忆','提取练习','英语学习','教育心理学'],
      minutes: 5,
      lead: '为什么你明明背过单词，却还是想不起来？',
      summary: '学习之后，试着从记忆中提取刚学过的内容，往往能让你在日后记得更牢。',
      sections: [
        { title: '假如明天你要参加英语考试',
          text: '小 A 和小 B 都有 30 分钟背单词。小 A 把不熟悉的词反复读了几遍，越看越眼熟，合上书时信心满满。\n小 B 先读一遍，然后遮住英文，看着中文尝试回忆。想不起来就核对，再合上书重新试。小 B 学得有点吃力，甚至开始怀疑自己的记性。',
          choice: {prompt:'一周后突然测验，你更看好谁？', options:['小 A，反复阅读','小 B，主动回忆'], correct:1,
            feedback:'如果目标是一周后还能想起来，研究结果更支持小 B 的做法。这里的背词故事是一个假设情境，下面是研究者实际做的实验。'}
        },
        { title: '什么时候测，结果会不同',
          text: '2006 年，Henry L. Roediger III 和 Jeffrey D. Karpicke 让学生阅读文章。一组反复阅读，另一组读完后不看原文，尝试回忆文章内容。',
          table: [['最终测试时间','在这项实验中表现更好的方式'],['5 分钟后','反复阅读'],['2 天后','主动回忆'],['1 周后','主动回忆']],
          after: '反复阅读的学生对自己的记忆更有信心。可见，学的时候觉得轻松，未必代表以后记得更久。\n2008 年，两位研究者又在《Science》发表了外语词汇研究。即使已经正确答出过一个单词，继续提取练习仍有助于之后的记忆保持。'
        },
        { title: '眼熟和想得起来，差在哪儿？',
          text: '再认（Recognition）指看到一个东西时，能认出自己见过它。',
          choice:{prompt:'Meticulous 的意思是什么？',options:['粗心的','一丝不苟的','犹豫的','傲慢的'],correct:1, feedback:'Meticulous 的意思是「一丝不苟的」。刚才你有四个选项作为线索。'},
          after:'回忆（Recall）要求你在答案没摆在眼前时，从记忆里把它找出来。试着挡住上面那道题，用英语说出「一丝不苟的」。\n两种任务都涉及记忆提取，可用的线索却不同。这能帮助我们理解，为什么阅读时一路顺畅，写作和口语时却突然找不到合适的词。'
        },
        { title: '测试效应', highlight:true,
          text:'在学习之后进行记忆提取练习，往往能够提高日后的记忆保持效果。',
          after:'2021 年，Yang 等人在《Psychological Bulletin》发表了一项元分析，汇总了 222 项独立研究，涉及 48,478 名学生。结果总体上支持测试练习对学习成绩的促进作用，实际效果也受到练习方式、反馈和测试时间等因素影响。\n元分析会把许多独立研究的结果汇总起来，看看它们整体上支持什么结论。'
        },
        { title:'下次背单词时可以怎么做？',
          steps:['学习 10 个新单词。','合上书，尝试默写。','核对答案，纠正错误。','过一段时间，再次尝试回忆。','第二天重新测试自己。'],
          after:'回忆时觉得吃力，不必急着否定自己的学习能力。'
        }
      ],
      words: [['Cognitive Psychology','认知心理学'],['Memory','记忆'],['Recognition','再认'],['Recall','回忆'],['Retrieval Practice','提取练习'],['Testing Effect','测试效应'],['Long-term Retention','长期记忆保持']],
      sentence: ['Testing can be a powerful tool for learning.','测试可以成为一种非常有效的学习工具。'],
      quiz: [
        {prompt:'为什么有时候我们觉得自己已经背会了单词，考试时却写不出来？',
          hint:'想一想，看到答案时能认出来，和没有答案时自己想起来，各有哪些线索？'},
        {prompt:'如果你想让一段英语演讲稿在一周后仍然记得很牢，你会选择哪种方式？',
          options:['反复朗读 20 遍','阅读几遍后，尝试脱稿复述并核对','把演讲稿抄写 10 遍','睡觉时循环播放录音'], correct:1,
          feedback:'脱稿复述让你练习提取，核对让你发现遗漏和错误。'},
        {prompt:'阅读时明明认识很多高级词汇，写作文时却总用最简单的词。你遇到过这种情况吗？今天的知识能解释其中的哪些原因？',
          hint:'可以写下一个最近读到却没能主动用出来的词。这是一道开放题。'}
      ],
      references: [
        ['原始研究','Roediger, H. L., III, & Karpicke, J. D. (2006).','Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention.','Psychological Science, 17(3), 249–255.','https://doi.org/10.1111/j.1467-9280.2006.01693.x'],
        ['原始研究','Karpicke, J. D., & Roediger, H. L., III. (2008).','The Critical Importance of Retrieval for Learning.','Science, 319(5865), 966–968.','https://doi.org/10.1126/science.1152408'],
        ['系统综述与元分析','Yang, C., Luo, L., Vadillo, M. A., Yu, R., & Shanks, D. R. (2021).','Testing (Quizzing) Boosts Classroom Learning: A Systematic and Meta-Analytic Review.','Psychological Bulletin, 147(4), 399–435.','https://doi.org/10.1037/bul0000309'],
        ['教材','Spielman, R. M., Jenkins, W. J., & Lovett, M. D. (2020).','Psychology 2e, Chapter 8. Memory.','OpenStax.','https://openstax.org/books/psychology-2e/pages/8-introduction']
      ],
      next: '为什么越告诉自己不要想某个人，就越容易想起他？',
      nextTerm: '白熊实验 · White Bear Experiment'
    }
  ]
};

