/**
 * 暖炉厨房 · 跨类别双人餐搭配方案与 8 张全站通识教学原理图
 */
(function (global) {
  'use strict';
  global.WesternKitchenGuides = {
  "mealPlans": [
    {
      "id": "plan-date-night",
      "title": "方案 A · 约会正餐（香煎三文鱼 + 烤红薯角 + 羽衣甘蓝沙拉）",
      "time": "约 42 分钟（烤箱与平底锅并行）",
      "scene": "周末双人纪念日 / 轻松约会",
      "note": "先烤红薯角，最后 15 分钟煎三文鱼并干拌羽衣甘蓝苹果牛油果沙拉；酸甜脆爽平衡鱼油风味。",
      "recipeIds": [
        "main-03-crispy-skin-salmon",
        "side-02-herb-sweet-potato-wedges-yogurt-dip",
        "salad-02-massaged-kale-apple-avocado-walnut"
      ]
    },
    {
      "id": "plan-weekday-fast",
      "title": "方案 B · 工作日 30 分钟快手锅（柠檬蒜香鸡胸 + 口蘑芦笋）",
      "time": "约 30 分钟（仅需平底锅，免烤箱）",
      "scene": "下班后零压力双人晚餐",
      "note": "全程无烤箱！先做蒜香百里香嫩煎口蘑芦笋保温，再同锅煎鸡胸刮焦化层做柠檬蒜香清汁。",
      "recipeIds": [
        "main-01-lemon-garlic-chicken",
        "side-03-garlic-thyme-mushrooms-asparagus"
      ]
    },
    {
      "id": "plan-mediterranean-warm",
      "title": "方案 C · 地中海温暖素食餐（烤番茄浓汤 + 鹰嘴豆藜麦沙拉）",
      "time": "约 52 分钟（烤箱烤番茄期间煮藜麦）",
      "scene": "清爽少油 / 备餐友好",
      "note": "烤番茄和胡萝卜时同步煮藜麦与切配黄瓜彩椒，一碗暖汤配一碗谷物豆类沙拉，温冷互补。",
      "recipeIds": [
        "soup-01-roasted-tomato-basil",
        "salad-01-mediterranean-quinoa-chickpea"
      ]
    },
    {
      "id": "plan-weekend-brunch",
      "title": "方案 D · 周末双人早午餐（水波蛋吐司 + 菠菜烘蛋 + 偶尔轻甜点）",
      "time": "主动约 25 分钟（奶冻需提前冷藏 ≥4h）",
      "scene": "周末慢节奏 Brunch",
      "note": "先备好隔夜燕麦或提前冷藏酸奶奶冻；早餐煎烘蛋与煮水波蛋搭配全麦吐司。轻甜点仅供偶尔享用。",
      "recipeIds": [
        "bd-01-poached-egg-avocado-toast",
        "bd-03-spinach-mushroom-feta-frittata",
        "bd-06-greek-yogurt-panna-cotta"
      ]
    }
  ],
  "diagrams": [
    {
      "path": "assets/images/diagrams/pasta-diagram-pasta-emulsion-al-dente.svg",
      "title": "意面少油乳化与 Al Dente 熟度判据",
      "category": "意面与全谷物主食",
      "note": "原创教学矢量示意图（非实拍）· 解释高淀粉煮面水如何替代重奶油。"
    },
    {
      "path": "assets/images/diagrams/pasta-diagram-grain-ratios-doneness.svg",
      "title": "全谷物水粮比与熟度对照表",
      "category": "意面与全谷物主食",
      "note": "原创教学矢量示意图（非实拍）· 藜麦 1:1.5–1.6、珍珠大麦仁等关键比例。"
    },
    {
      "path": "assets/images/diagrams/pasta-diagram-food-safety-timeline.svg",
      "title": "意面与全谷物食安时间线",
      "category": "意面与全谷物主食",
      "note": "原创教学矢量示意图（非实拍）· 涵盖 4–60°C 危险温区与 2 小时冷藏规则。"
    },
    {
      "path": "assets/images/diagrams/sss-category_pairing_timeline.svg",
      "title": "两人份 35 分钟并行出餐排程与搭配矩阵",
      "category": "沙拉、汤与配菜",
      "note": "原创教学矢量示意图（非实拍）· 灶台 + 烤箱 + 冷拌同步推进。"
    },
    {
      "path": "assets/images/diagrams/sss-vinaigrette_emulsion.svg",
      "title": "低负担油醋汁比例与第戎芥末乳化原理",
      "category": "沙拉、汤与配菜",
      "note": "原创教学矢量示意图（非实拍）· 3:1 / 2:1 / 1:1 酸油比自由调节。"
    },
    {
      "path": "assets/images/diagrams/sss-roasting_heat_spacing.svg",
      "title": "控水 + 单层留缝脆烤 vs 挤锅焖软对比",
      "category": "沙拉、汤与配菜",
      "note": "原创教学矢量示意图（非实拍）· 烤西兰花、红薯角与煎口蘑共用铁律。"
    },
    {
      "path": "assets/images/diagrams/sss-doneness_food_safety.svg",
      "title": "沙拉汤配菜熟度判断与 USDA 安全温度尺",
      "category": "沙拉、汤与配菜",
      "note": "原创教学矢量示意图（非实拍）· 7 道菜熟度与 74°C 复热参考。"
    },
    {
      "path": "assets/images/diagrams/bd-category-breakfast-vs-light-dessert.svg",
      "title": "日常均衡早餐 vs 偶尔轻甜点定位边界",
      "category": "西式早餐与轻甜点",
      "note": "原创教学矢量示意图（非实拍）· 轻甜点不是每日健康必需品。"
    }
  ]
};
})(window);
