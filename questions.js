/**
 * DBTI Questions - 28 questions, 7 per dimension, interleaved order.
 * Dimensions: CS (核心/辅助), AD (莽/苟), TI (团/独), EL (速/稳)
 * Higher score = C, A, T, E direction respectively.
 * reversed: true means agreeing lowers the dimension score.
 */
const QUESTIONS = [
  // ---- Round 1 ----
  { id: 1,  text: "选英雄的时候，你的第一反应永远是：「这把我来C。」",                           dimension: "CS", reversed: false },
  { id: 2,  text: "对线期对面残血了，就算不确定能不能杀掉，也要先冲上去再说。",                   dimension: "AD", reversed: false },
  { id: 3,  text: "你更喜欢和队友五人抱团推进，而不是一个人偷偷带线。",                           dimension: "TI", reversed: false },
  { id: 4,  text: "15分钟打出巨大优势后，你的第一反应是推高地结束比赛。",                         dimension: "EL", reversed: false },

  // ---- Round 2 ----
  { id: 5,  text: "你觉得「买鸡买眼拉野堆野」这套流程充满了成就感。",                            dimension: "CS", reversed: true },
  { id: 6,  text: "你最认同的一句话是「猥琐发育，别浪」。",                                       dimension: "AD", reversed: true },
  { id: 7,  text: "队友在激烈打团，你在对面野区刷钱，内心毫无波动。",                             dimension: "TI", reversed: true },
  { id: 8,  text: "你觉得60分钟的大后期翻盘才是Dota的精髓。",                                    dimension: "EL", reversed: true },

  // ---- Round 3 ----
  { id: 9,  text: "队伍已经有四个核心了，你选第五个的时候毫无心理负担。",                         dimension: "CS", reversed: false },
  { id: 10, text: "买活CD好了以后，你的第一反应是「又可以莽了」。",                                dimension: "AD", reversed: false },
  { id: 11, text: "你觉得开麦和队友沟通是赢得比赛最重要的因素。",                                 dimension: "TI", reversed: false },
  { id: 12, text: "出装时你更倾向于选打架装备，而不是刷钱装备。",                                 dimension: "EL", reversed: false },

  // ---- Round 4 ----
  { id: 13, text: "团战结束后你第一时间看的是经济面板，确认自己是不是全场最高。",                   dimension: "CS", reversed: false },
  { id: 14, text: "你宁可多死几次，也不想缩在塔下什么都不做。",                                   dimension: "AD", reversed: false },
  { id: 15, text: "你经常一个人深入敌方野区探险，从不在意队友的位置。",                            dimension: "TI", reversed: true },
  { id: 16, text: "你会在前10分钟就开始带队游走抓人，制造节奏。",                                 dimension: "EL", reversed: false },

  // ---- Round 5 ----
  { id: 17, text: "你经常主动对队友说「我买眼吧」或者「鸡给你用」。",                             dimension: "CS", reversed: true },
  { id: 18, text: "出装的时候，你总是优先出保命装（比如BKB、林肯）。",                            dimension: "AD", reversed: true },
  { id: 19, text: "看到队友被gank，哪怕要冒生命危险你也会马上去支援。",                           dimension: "TI", reversed: false },
  { id: 20, text: "你觉得游戏后期才是体现真正实力的阶段。",                                       dimension: "EL", reversed: true },

  // ---- Round 6 ----
  { id: 21, text: "如果必须在「全场经济最高」和「全场助攻最多」之间选一个荣誉，你选经济最高。",     dimension: "CS", reversed: false },
  { id: 22, text: "队友疯狂ping你撤退的时候，你经常选择无视，继续往前走。",                       dimension: "AD", reversed: false },
  { id: 23, text: "你觉得「团战可以输，但我必须活着离开」是完全合理的策略。",                      dimension: "TI", reversed: true },
  { id: 24, text: "比赛拖过40分钟你就开始焦虑，总觉得要输了。",                                   dimension: "EL", reversed: false },

  // ---- Round 7 ----
  { id: 25, text: "你觉得辅助才是队伍里最有战略价值的位置。",                                     dimension: "CS", reversed: true },
  { id: 26, text: "你觉得「活着就是胜利」这句话非常有道理。",                                     dimension: "AD", reversed: true },
  { id: 27, text: "你喜欢选有大范围团控的英雄，比如潮汐、谜团。",                                 dimension: "TI", reversed: false },
  { id: 28, text: "你更喜欢选前期强势的英雄，从对线阶段就开始压制对面。",                          dimension: "EL", reversed: false },
];
