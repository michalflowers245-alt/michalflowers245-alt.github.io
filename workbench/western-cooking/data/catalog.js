/**
 * 暖炉厨房 · 汇总演示站 6 大西餐类别清单（全部已上线）
 */
(function (global) {
  'use strict';

  global.WesternKitchenRegistry.registerPlannedCategories([
    {
      id: 'main-dishes',
      group: 'main',
      title: '家常西式主菜（鸡肉 / 鱼 / 蔬菜）',
      subtitle: '汇总上线 · 6 道两人份',
      sceneTag: '平底锅 · 烤箱 · 约会正餐',
      description: '以国内易购的鸡胸、去骨鸡腿、三文鱼、鳕鱼与时令蔬菜为主角，讲透控水、美拉德上色、安全中心温度与清爽少油酱汁。',
      plannedPoints: []
    },
    {
      id: 'pasta-grains',
      group: 'staple',
      title: '意面与全谷物主食',
      subtitle: '汇总上线 · 6 道两人份',
      sceneTag: '全麦意面 · 藜麦 · 大麦烩饭',
      description: '拆解煮面水盐比例、留存高淀粉煮面水乳化挂汁、免淡奶油顺滑酱汁与全谷物水粮比，适配家用灶台。',
      plannedPoints: []
    },
    {
      id: 'salads-bowls',
      group: 'salad-soup-side',
      title: '轻食沙拉',
      subtitle: '汇总上线 · 2 道两人份',
      sceneTag: '油醋汁乳化 · 藜麦 · 羽衣甘蓝',
      description: '重点讲透控水、耐放蔬菜搭配、手工揉捏羽衣甘蓝与 2:1 / 3:1 自制乳化油醋汁，告别水塌沙拉。',
      plannedPoints: []
    },
    {
      id: 'soups-starters',
      group: 'salad-soup-side',
      title: '清爽无奶油浓汤',
      subtitle: '汇总上线 · 2 道两人份',
      sceneTag: '烤番茄汤 · 红扁豆汤 · 免淡奶油',
      description: '依靠烤胡萝卜自然甜度或红扁豆自身淀粉增稠，无需淡奶油与精制糖也能熬出温润顺滑的西式暖汤。',
      plannedPoints: []
    },
    {
      id: 'sides-sauces',
      group: 'salad-soup-side',
      title: '快手配菜与轻蘸酱',
      subtitle: '汇总上线 · 3 道两人份',
      sceneTag: '脆烤西兰花 · 红薯角酸奶酱 · 煎口蘑芦笋',
      description: '覆盖烤箱脆烤控水留缝与平底锅干煎技巧，附无糖希腊酸奶柠檬蘸酱替代高脂蛋黄酱。',
      plannedPoints: []
    },
    {
      id: 'brunch-light-desserts',
      group: 'brunch-dessert',
      title: '西式早餐与轻甜点',
      subtitle: '汇总上线 · 4 道早餐 + 2 道偶尔轻甜点',
      sceneTag: '水波蛋 · 隔夜燕麦 · 偶尔控量甜点',
      description: '明确区分日常均衡早餐与偶尔享用的控量减糖轻甜点；轻甜点不是每日健康必需品。',
      plannedPoints: []
    }
  ]);
})(window);
