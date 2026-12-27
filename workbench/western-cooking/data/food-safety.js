/**
 * 暖炉厨房 · 汇总演示站 家庭西餐食品安全与过敏原基准数据
 * 综合 USDA FSIS、FoodSafety.gov、CDC、FDA、GOV.UK、WHO 与哈佛公卫学院公开指引。
 */
(function (global) {
  'use strict';

  global.WesternKitchenRegistry.registerFoodSafety({
    temperatures: [
      {
        category: '禽类（鸡胸 / 鸡腿 / 整鸡）',
        examples: '主菜 01 鸡胸、主菜 02 鸡腿',
        tempC: '74°C',
        tempF: '165°F',
        note: '速读探针插入最厚处（避开骨头与锅底）。生鸡肉切勿在水龙头下冲洗。'
      },
      {
        category: '鱼类（三文鱼 / 真鳕鱼）',
        examples: '主菜 03 三文鱼、主菜 04 鳕鱼、意面 03 三文鱼',
        tempC: '63°C',
        tempF: '145°F',
        note: '或加热至鱼肉完全不透明、用叉子轻拨即可呈瓣状分离。'
      },
      {
        category: '蛋类混合菜品（烘蛋 / 煎蛋）',
        examples: '早餐 03 菠菜蘑菇烘蛋；敏感人群水波蛋',
        tempC: '71°C',
        tempF: '160°F',
        note: '孕妇、婴幼儿、老人及免疫力低下者必须选用巴氏杀菌蛋或将蛋黄蛋白彻底煮至凝固（≥71°C）。'
      },
      {
        category: '剩菜与冷藏熟食复热',
        examples: '意面、谷物碗、浓汤、熟鸡肉、烘蛋、烤蔬菜',
        tempC: '74°C',
        tempF: '165°F',
        note: '再次食用前须彻底加热至滚烫或探针测得 ≥74°C；汤类复热建议煮沸，熟鱼尽量只复热 1 次。'
      },
      {
        category: '危险温度带与室温红线',
        examples: '全部易腐熟食与乳蛋类（如隔夜燕麦 / 奶冻）',
        tempC: '4–60°C',
        tempF: '40–140°F',
        note: '常温放置 ≤2 小时（环境 >32°C 时 ≤1 小时）；及时分装浅盒冷藏 ≤4°C。'
      }
    ],
    fourSteps: [
      {
        title: '1. Clean · 清洁（但不要洗生肉）',
        detail: '处理食材前后用肥皂与流动水洗手 ≥20 秒。生鲜蔬果流水洗净擦干；生鸡肉与生鱼切勿在水龙头下冲洗，防止致病菌水花溅污台面。'
      },
      {
        title: '2. Separate · 生熟分离',
        detail: '生禽肉、生鱼与即食蔬果使用不同案板与刀具（或先切完蔬果移走，再切生肉并热水洗洁精彻底清洗）。煎熟肉类必须换干净新盘。'
      },
      {
        title: '3. Cook · 煮熟关键风险食材',
        detail: '禽类 74°C、鱼类 63°C、蛋菜 71°C。额外注意：若自煮干白芸豆务必沸水彻底煮透以破坏植物凝集素（PHA）；生面糊禁止品尝（生面粉与生蛋均有致病菌风险）。'
      },
      {
        title: '4. Chill · 快速降温与保守冷藏',
        detail: 'USDA 建议剩菜室温 ≤2 小时内浅盘冷藏 3–4 天（熟鱼建议 1–2 天）；GOV.UK 对熟米饭/谷物建议更保守（1 小时内冷藏、24 小时内吃完）。热汤入破壁机须降温至温热并垫毛巾防蒸汽喷溅。'
      }
    ],
    majorAllergens: [
      { name: '1. 乳制品（Milk）', examples: '牛奶、希腊酸奶、淡奶油、黄油、羊乳酪、帕玛森、菲达奶酪' },
      { name: '2. 蛋类（Eggs）', examples: '水波蛋、烘蛋、松饼面糊（生面糊严禁品尝）' },
      { name: '3. 鱼类（Fish）', examples: '三文鱼、真鳕鱼（主菜 03/04、意面 03）' },
      { name: '4. 甲壳类海鲜（Shellfish）', examples: '虾、蟹等（本汇总 25 道菜默认未用）' },
      { name: '5. 树坚果（Tree Nuts）', examples: '核桃、松子（青酱）、杏仁粉、碧根果等' },
      { name: '6. 花生（Peanuts）', examples: '花生及制品（本汇总 25 道菜默认未用）' },
      { name: '7. 小麦 / 麸质（Wheat）', examples: '全麦意面、酸种吐司、全麦粉、大麦仁、普通生抽/酱油' },
      { name: '8. 大豆（Soybeans）', examples: '生抽/酱油、部分加工高汤或植物奶' },
      { name: '9. 芝麻（Sesame）', examples: '鹰嘴豆泥/藜麦碗常用芝麻酱（Tahini）、部分全麦面包' }
    ],
    extraNote: '额外提示：① 欧盟与部分国家还将「芥末（第戎/颗粒芥末）」「芹菜」「亚硫酸盐（部分红酒醋/黑醋）」列为重点提示项；② 如添加蜂蜜调味，严禁给 1 岁以下婴儿食用（肉毒杆菌芽孢风险）；③ WHO 建议成人与儿童游离糖（含蜂蜜、枫糖浆）低于总能量 10%，进一步低于 5% 更佳——本站轻甜点仅供偶尔享用，非健康必需品。',
    sources: [
      {
        title: 'FoodSafety.gov — Safe Minimum Internal Temperatures',
        url: 'https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures',
        note: '禽类 74°C (165°F)、鱼类 63°C (145°F)、蛋类菜品 71°C (160°F) 与剩菜复热标准。'
      },
      {
        title: 'USDA FSIS — Safe Minimum Internal Temperature Chart',
        url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart',
        note: '美国农业部温度计测量位置与静置标准。'
      },
      {
        title: 'USDA FSIS — Leftovers and Food Safety',
        url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety',
        note: '危险温区 4–60°C、2 小时冷藏红线与浅盘降温建议。'
      },
      {
        title: 'USDA FSIS — Shell Eggs from Farm to Table',
        url: 'https://www.fsis.usda.gov/food-safety/food-safety-safeguards/food-poisoning/shell-eggs-farm-table',
        note: '带壳鸡蛋冷藏、防沙门氏菌与高危人群全熟建议。'
      },
      {
        title: 'GOV.UK — Home Food Fact Checker',
        url: 'https://www.gov.uk/government/publications/home-food-fact-checker',
        note: '熟米饭/谷物更保守冷藏建议（1 小时内冷藏、24 小时内食用）。'
      },
      {
        title: 'CDC — Food Safety',
        url: 'https://www.cdc.gov/food-safety/',
        note: 'Clean / Separate / Cook / Chill 厨房卫生四步原则。'
      },
      {
        title: 'FDA — Food Allergens (Big 9 Major Food Allergens)',
        url: 'https://www.fda.gov/food/food-allergens',
        note: '美国法定 9 大食物过敏原清单（含芝麻）。'
      },
      {
        title: 'Harvard T.H. Chan — Healthy Eating Plate',
        url: 'https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/',
        note: '餐盘结构参考（非个体医疗处方）。'
      },
      {
        title: 'WHO — Reduce sugars intake among adults and children',
        url: 'https://www.who.int/news/item/04-03-2015-who-calls-on-countries-to-reduce-sugars-intake-among-adults-and-children',
        note: '游离糖摄入建议（<总能量 10%，<5% 更佳）。'
      }
    ]
  });
})(window);
