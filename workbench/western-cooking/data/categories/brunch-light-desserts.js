/**
 * 暖炉厨房 · 汇总演示站数据模块：西式早餐与轻甜点
 * 由 scripts/generate_consolidated.py 自只读并行成果自动规范化生成，请勿手动改源目录。
 */
(function (global) {
  'use strict';
  global.WesternKitchenRegistry.registerCategory(
    {
      "id": "brunch-light-desserts",
      "group": "brunch-dessert",
      "title": "西式早餐与轻甜点",
      "subtitle": "汇总上线 · 4 道早餐 + 2 道偶尔轻甜点",
      "sceneTag": "水波蛋 · 隔夜燕麦 · 偶尔控量甜点",
      "description": "区分「日常均衡早餐（4 道）」与「偶尔享用的控量减糖轻甜点（2 道）」。按 WHO 与哈佛公卫学院指引，明确轻甜点不是每日健康必需品。"
    },
    [
      {
        "id": "bd-01-poached-egg-avocado-toast",
        "order": 1,
        "categoryId": "brunch-light-desserts",
        "categoryTitle": "西式早餐与轻甜点",
        "group": "brunch-dessert",
        "dietStyle": "brunch",
        "proteinType": "veg",
        "proteinLabel": "日常早餐",
        "isLightDessert": false,
        "consumptionNote": "可作为工作日或周末日常早餐轮换；若血脂异常或需严格控钠，可减少额外海盐并省略奶酪变体。",
        "title": "牛油果水波蛋全麦酸种吐司",
        "subtitle": "Poached Egg & Smashed Avocado Whole-Grain Sourdough Toast",
        "summary": "日常均衡西式早餐首选之一：以全谷物复合碳水、牛油果不饱和脂肪、鸡蛋优质蛋白及芝麻菜小番茄组成四维平衡。",
        "tags": [
          "咸口早餐",
          "15分钟快手",
          "均衡四维",
          "复合碳水",
          "可改全熟"
        ],
        "image": "assets/images/diagrams/bd-01-poached-egg-avocado-toast-diagram.svg",
        "imageType": "diagram-illustration",
        "imageLabel": "原创教学示意图（非实拍照片；AI 案例图已因许可核验暂缓排除）：吐司分层与水波蛋微沸控温",
        "relatedDiagrams": [
          {
            "path": "assets/images/diagrams/bd-category-breakfast-vs-light-dessert.svg",
            "title": "日常均衡早餐 vs 偶尔轻甜点边界总览"
          }
        ],
        "servings": "2 人份",
        "prepTime": "5 分钟",
        "cookTime": "10 分钟",
        "restTime": "无需静置",
        "totalTime": "主动 15 分钟",
        "totalMinutes": 15,
        "difficulty": "零基础推荐",
        "cookwareType": "pan",
        "cookwareLabel": "汤锅 / 平底锅（免烤箱）",
        "safeTempShort": "微沸 82–86°C · 敏感者全凝 ≥71°C",
        "safeTemp": "水波煮水约 82–88°C；如需完全杀菌（尤其高危人群）须煮至蛋黄蛋白双凝固（≥71°C）。",
        "ingredients": [
          {
            "group": "主食与蛋白",
            "items": [
              {
                "name": "厚切全麦酸种吐司（或全麦籽类面包）",
                "amount": "共 100–120g（2 厚片）（2 片（每片约 1.5–2cm 厚））",
                "note": "烤至双面微脆 · 配料表首位应为全麦粉（Whole Wheat/Whole Grain），切片扎实才不易被牛油果压塌"
              },
              {
                "name": "新鲜大号鸡蛋",
                "amount": "共约 100–110g（2 枚）",
                "note": "冷藏取出即可，先打入细网筛 · 若做溏心口感，建议优先选购正规巴氏杀菌可生食鸡蛋；普通蛋可改做全熟"
              }
            ]
          },
          {
            "group": "牛油果抹酱",
            "items": [
              {
                "name": "熟透哈斯牛油果（Hass）",
                "amount": "果肉约 130–150g（1 大个）",
                "note": "去皮去核后压泥 · 轻按果蒂处略微软弹且无塌陷发黑者为佳；切面如出现大量褐丝则说明过熟"
              },
              {
                "name": "新鲜柠檬汁（或青柠汁）",
                "amount": "10ml（约 2 小勺）",
                "note": "现挤 · 酸度既能提鲜解腻，也能显著延缓牛油果氧化变褐"
              },
              {
                "name": "细海盐",
                "amount": "1.5g（分两部分）（约 ¼ 小勺）",
                "note": "一半入果泥、一半撒蛋面 · 若额外撒羊乳酪，请将海盐减半"
              },
              {
                "name": "现磨黑胡椒与干辣椒碎",
                "amount": "少许（各 1 小撮）",
                "note": "可选 · 出锅点缀 · 不吃辣可省略辣椒碎"
              }
            ]
          },
          {
            "group": "配菜与淋油",
            "items": [
              {
                "name": "芝麻菜（Arugula / Rocket）",
                "amount": "30g（约 1 大把）",
                "note": "洗净甩干 · 可用嫩菠菜叶或混合沙拉叶替代"
              },
              {
                "name": "小番茄",
                "amount": "100g（8–10 颗）",
                "note": "洗净对半切 · 选紧实有清香的圣女果或樱桃番茄"
              },
              {
                "name": "特级初榨橄榄油",
                "amount": "5ml（1 小勺）",
                "note": "可选 · 最后轻淋于配菜或蛋面 · 冷拌提香，控制总量避免脂肪超标"
              }
            ]
          }
        ],
        "tools": {
          "essential": [
            "口径 16–18cm 中号汤锅（水深需达 6–8cm）",
            "细网筛/漏勺（滤除稀蛋清用，水波蛋成形神器）",
            "2 个小碗或烤盅（承接滤后的鸡蛋，便于贴水面滑入）",
            "带孔漏勺（捞取水波蛋）",
            "多士炉、烤箱或干净平底锅（烤吐司）",
            "小碗与叉子（压牛油果泥）",
            "厨房纸（吸干水波蛋表面多余水分）"
          ],
          "optional": [],
          "alternative": [
            "若没有细网筛：尽量挑极新鲜鸡蛋，在微沸水中加 ½ 小勺白醋并轻搅轻柔水流",
            "若没有多士炉：用干平底锅中小火每面干烘 1.5–2 分钟即可"
          ]
        },
        "steps": [
          {
            "title": "烧水",
            "heat": "中火转小火",
            "time": "5 分钟",
            "detail": "汤锅倒入 6–8cm 深清水（可加极少许盐），中火加热至锅底布满细密小气泡、水面仅轻微起伏后立刻转小火。",
            "cue": "锅底有细泡但水面不翻大浪花 水太沸时先关火等 30 秒再下蛋。"
          },
          {
            "title": "滤蛋",
            "heat": "常温",
            "time": "2 分钟",
            "detail": "将第 1 枚鸡蛋打入细网筛，放在小碗上方静置 30–60 秒，让稀薄如水的最外层蛋清滴掉；紧实的浓蛋清会稳稳包住蛋黄。轻倒入小杯备用，重复处理第 2 枚蛋。",
            "cue": "碗底滴出 1–2 茶匙透明水状蛋白 滤过的蛋煮出几乎没有漂浮蛋花丝，也无需加大量醋带酸味。"
          },
          {
            "title": "备菜与烤面包",
            "heat": "中小火/中档",
            "time": "3 分钟",
            "detail": "将 2 片全麦酸种吐司放入多士炉或干平底锅烤至双面金黄微脆；同时在小碗中把芝麻菜与对半切小番茄摆放在两个餐盘侧边。",
            "cue": "吐司挺括微脆，不易折弯 烤好的吐司斜立在碟边透气 30 秒，可防底面被热气焖软。"
          },
          {
            "title": "滑蛋水波煮",
            "heat": "小火微沸",
            "time": "3 分钟",
            "detail": "将小杯杯口尽量贴近微沸水面，顺势分别滑入 2 枚滤好的鸡蛋，拉开距离防粘连。前 30 秒不要搅动，若轻微贴底再用勺背轻推。",
            "cue": "蛋白迅速乳白凝固并包裹成圆润枕头状 溏心版计时 3–4 分钟；孕妇、婴幼儿、老人或普通非可生食蛋建议延长至 5–6 分钟至蛋黄完全凝固。"
          },
          {
            "title": "压牛油果泥",
            "heat": "常温",
            "time": "2 分钟",
            "detail": "煮蛋期间挖出 1 个熟牛油果果肉，立刻淋入 10ml 新鲜柠檬汁、约一半海盐和少许黑胡椒，用叉背压成带细腻颗粒感的果泥，均匀厚抹在 2 片烤脆吐司上。",
            "cue": "果泥呈亮翠绿色，略带小块纹理 保留少量颗粒比完全打泥更有咀嚼满足感。"
          },
          {
            "title": "沥干装盘",
            "heat": "趁热",
            "time": "1 分钟",
            "detail": "用带孔漏勺逐个捞出热腾腾的水波蛋，底部隔着漏勺轻贴折叠厨房纸 3–5 秒吸干滴水，再小心放在牛油果吐司上。撒剩余海盐、黑胡椒与辣椒碎，配菜轻淋 5ml 橄榄油即刻享用。",
            "cue": "吐司边脆、牛油果翠绿、水波蛋光滑饱满 一定要吸干水波蛋的水，否则切开时面包会瞬间泡软。"
          }
        ],
        "timeline": [
          {
            "phase": "烧水",
            "minutes": 5,
            "heat": "中火转小火",
            "heatLevel": "mid"
          },
          {
            "phase": "滤蛋",
            "minutes": 2,
            "heat": "常温",
            "heatLevel": "prep"
          },
          {
            "phase": "备菜与烤面包",
            "minutes": 3,
            "heat": "中小火/中档",
            "heatLevel": "mid"
          },
          {
            "phase": "滑蛋水波煮",
            "minutes": 3,
            "heat": "小火微沸",
            "heatLevel": "mid"
          },
          {
            "phase": "压牛油果泥",
            "minutes": 2,
            "heat": "常温",
            "heatLevel": "prep"
          },
          {
            "phase": "沥干装盘",
            "minutes": 1,
            "heat": "趁热",
            "heatLevel": "prep"
          }
        ],
        "doneness": {
          "probe": "如需确保完全杀灭沙门氏菌，蛋白与蛋黄均需完全凝固（全蛋中心温度约 ≥71°C）。",
          "visual": [
            "蛋白整体呈不透明乳白色，表面紧致无透明生蛋清。",
            "用漏勺轻晃水波蛋：3–4 分钟版边缘稳固、中心柔软弹性明显（切开流心）；5–6 分钟版轻按中心坚实不回陷（全熟）。",
            "健康成人且选用正规巴氏杀菌可生食蛋：可煮 3–4 分钟享受温热流心。",
            "孕妇、婴幼儿、老年人、免疫力低下者或不确定蛋源安全性时：必须煮 5–6 分钟至蛋白蛋黄双凝固。"
          ]
        },
        "substitutions": [
          {
            "original": "全麦酸种吐司",
            "substitute": "无麸质全谷物吐司或蒸熟去皮切片红薯（烘烤至微脆）",
            "note": "[无麸质] 红薯片更清甜且自带β-胡萝卜素，承托力稍弱建议切 1.2cm 厚片。"
          },
          {
            "original": "水波蛋",
            "substitute": "水煮溏心/全熟蛋（去壳对半切）或嫩煎鹰嘴豆泥配炒豆腐",
            "note": "[蛋过敏/植物基/极简操作] 水煮蛋成功率 100% 更省心；若蛋过敏，改用 80g 碎老豆腐加姜黄粉嫩炒可模拟蛋白口感。"
          },
          {
            "original": "牛油果",
            "substitute": "蒸熟压泥豌豆 + 少许橄榄油与薄荷柠檬汁",
            "note": "[低成本/无牛油果] 脂肪与热量更低，清香微甜，适合季节性买不到好牛油果时使用。"
          },
          {
            "original": "芝麻菜",
            "substitute": "嫩菠菜叶、罗马生菜碎或黄瓜薄片",
            "note": "[本地易得] 去掉芝麻菜轻微辛辣感，更温和耐吃。"
          }
        ],
        "failures": [
          {
            "issue": "下锅瞬间散成一锅蛋花丝",
            "cause": "水温滚沸大泡冲散蛋白，或鸡蛋不新鲜稀蛋清过多。",
            "fix": "下次务必用细网筛先滤稀蛋清，并确认水温仅 82–88°C 微沸。已散开可捞出压碎做成牛油果鸡蛋泥三明治，不浪费。"
          },
          {
            "issue": "捞出来蛋白熟过头、边缘像橡胶，蛋黄硬邦邦",
            "cause": "煮时超过 5 分钟或水面持续沸腾高温。",
            "fix": "立刻捞出泡温水降停止受热；下次严格用手机计时器从入水开始倒数 3–3.5 分钟。"
          },
          {
            "issue": "牛油果泥刚压完就发灰发褐",
            "cause": "备料太早接触空气且柠檬汁未及时拌匀。",
            "fix": "烤好吐司、蛋快出锅前再压牛油果并第一时间淋柠檬汁；褐化表面通常只是氧化不影响安全，但有异味酸腐则弃置。"
          },
          {
            "issue": "吐司底部吃起来湿塌软烂",
            "cause": "水波蛋未吸干水分直接上吐司，或吐司本身切太薄烤不够脆。",
            "fix": "选用厚切扎实酸种吐司烤至挺括，且漏勺在厨房纸上多停 5 秒彻底吸去滴水。"
          }
        ],
        "healthNotes": "日常均衡西式早餐首选之一：以全谷物复合碳水、牛油果不饱和脂肪、鸡蛋优质蛋白及芝麻菜小番茄组成四维平衡。 可作为工作日或周末日常早餐轮换；若血脂异常或需严格控钠，可减少额外海盐并省略奶酪变体。",
        "nutritionEstimate": {
          "isEstimated": true,
          "label": "340–420 kcal/人 | 蛋白 13–17g | 纤维 8–11g | 添加糖 0g",
          "note": "单人份按 1 片厚切全麦酸种吐司（约 55g）+ ½ 个牛油果 + 1 枚大蛋 + 2.5ml 橄榄油 + 芝麻菜与小番茄估算，非实验室检测值。 仅供结构参考，非实验室检测值或医疗营养处方。"
        },
        "allergenCodes": [
          "egg",
          "gluten"
        ],
        "allergens": [
          "FDA 9 大过敏原：小麦（含麸质，全麦酸种吐司）",
          "FDA 9 大过敏原：鸡蛋",
          "交叉接触提醒：部分市售全麦面包表面或产线可能接触芝麻、牛奶、大豆或树坚果，选购请查看配料表。",
          "其他注意：极少数对乳胶敏感人群可能对牛油果产生交叉反应（乳胶-水果综合征），如既往过敏请避开。"
        ],
        "foodSafety": [
          "主要风险：沙门氏菌风险（尤其在溏心未全熟蛋黄中）；牛油果表皮细菌被刀具带入果肉",
          "温度标准：微沸水波煮水约 82–88°C；若需完全杀菌，应煮至蛋黄蛋白双凝固（≥71°C）。",
          "保存期限：本菜品现做现吃口感与安全最佳，不宜提前装配隔夜；切开后未用完牛油果可挤柠檬汁贴面覆保鲜膜 ≤4°C 冷藏，24 小时内吃完。",
          "高危人群警示：孕妇、婴幼儿、老年人及免疫力低下者必须选用巴氏杀菌蛋或将蛋黄彻底煮至凝固，切勿食用生/溏心蛋。"
        ],
        "pairing": [
          "早餐建议配一杯无糖黑咖啡、无糖热茶或温水，保留足够蔬果与优质蛋白。"
        ],
        "sources": [
          {
            "title": "Serious Eats — Foolproof Poached Eggs Recipe (The Food Lab)",
            "url": "https://www.seriouseats.com/foolproof-poached-eggs-food-lab-recipe",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "BBC Good Food — Poached eggs with smashed avocado & tomatoes",
            "url": "https://www.bbcgoodfood.com/recipes/poached-eggs-smashed-avocado-tomatoes",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "BBC Good Food — Poached eggs, avocado & feta toast",
            "url": "https://www.bbcgoodfood.com/recipes/poached-eggs-avocado-feta-toast",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "British Heart Foundation — Avocado and poached egg on toast",
            "url": "https://www.bhf.org.uk/informationsupport/support/healthy-living/healthy-eating/recipe-finder/avocado-and-poached-egg-on-toast",
            "note": "已跨源核对双人份配比与技法"
          }
        ],
        "crossCheckNote": "融合 Serious Eats（细网筛滤稀蛋清免涡流/少醋）的高成功率技法，与 BBC Good Food 及 British Heart Foundation 的全麦基底+柠檬牛油果+番茄绿叶菜均衡方案，将常见欧式单人份精确规范为双人克重并补充安全熟度分流。"
      },
      {
        "id": "bd-02-greek-yogurt-overnight-oats",
        "order": 2,
        "categoryId": "brunch-light-desserts",
        "categoryTitle": "西式早餐与轻甜点",
        "group": "brunch-dessert",
        "dietStyle": "brunch",
        "proteinType": "veg",
        "proteinLabel": "日常早餐",
        "isLightDessert": false,
        "consumptionNote": "可作为工作日日常早餐；建议控制蜂蜜/枫糖浆用量甚至完全省略，改由次日鲜果提供自然甜香。",
        "title": "希腊酸奶奇亚籽隔夜燕麦杯",
        "subtitle": "Greek Yogurt & Chia Overnight Oats",
        "summary": "工作日零早起压力的免开火高纤高蛋白早餐：燕麦与奇亚籽提供可溶性膳食纤维与稳糖饱腹感，希腊酸奶提供优质蛋白。",
        "tags": [
          "免开火",
          "提前备餐",
          "高纤维",
          "高蛋白",
          "工作日快手"
        ],
        "image": "assets/images/diagrams/bd-02-greek-yogurt-overnight-oats-diagram.svg",
        "imageType": "diagram-illustration",
        "imageLabel": "原创教学示意图（非实拍照片；AI 案例图已因许可核验暂缓排除）：双人罐分层配比、燕麦选型与冷链时效",
        "relatedDiagrams": [
          {
            "path": "assets/images/diagrams/bd-category-breakfast-vs-light-dessert.svg",
            "title": "日常均衡早餐 vs 偶尔轻甜点边界总览"
          }
        ],
        "servings": "2 人份",
        "prepTime": "7 分钟",
        "cookTime": "免开火",
        "restTime": "冷藏 ≥8 小时",
        "totalTime": "主动 7 分钟 · 冷藏 ≥8 小时",
        "totalMinutes": 7,
        "difficulty": "零基础推荐",
        "cookwareType": "no-cook",
        "cookwareLabel": "免开火 · 密封冷藏",
        "safeTempShort": "全程 ≤4°C · 2–3 天内吃完",
        "safeTemp": "易腐乳制品免火浸泡全程置 ≤4°C 冷藏，室温停留不超过 2 小时。",
        "ingredients": [
          {
            "group": "双人份隔夜基底（提前一晚拌匀）",
            "items": [
              {
                "name": "传统压片燕麦（Old-Fashioned Rolled Oats）",
                "amount": "90g（约 1 杯（每罐 45g））",
                "note": "直接干用 · 配料表只有燕麦本身；绝不要买成即食碎燕麦或钢切燕麦粒"
              },
              {
                "name": "奇亚籽",
                "amount": "20g（约 2 汤匙（每罐 1 汤匙））",
                "note": "直接干拌 · 吸水量很大，需配合下方足量液体"
              },
              {
                "name": "无糖纯希腊酸奶",
                "amount": "120g（约 ½ 杯（每罐 60g））",
                "note": "冷藏取出 · 检查营养标签确认无添加蔗糖、果胶与香精"
              },
              {
                "name": "纯牛奶或无糖植物奶（杏仁奶/燕麦奶/豆奶）",
                "amount": "320ml（约 1⅓ 杯（每罐 160ml））",
                "note": "冷藏倒入 · 次日晨起若偏稠可额外补 1–2 汤匙调顺"
              },
              {
                "name": "纯香草精",
                "amount": "2.5ml（½ 小勺（每罐 ¼ 小勺））",
                "note": "可选 · 提香 · 选用天然香草精，没有可省略"
              },
              {
                "name": "肉桂粉与细盐",
                "amount": "肉桂 ¼ 小勺 + 盐 1 小撮（极少量）",
                "note": "可选 · 提亮层次 · 微盐能放大天然奶香与果香，不显咸"
              },
              {
                "name": "纯枫糖浆或蜂蜜",
                "amount": "0–15g（0–1 汤匙（每人最多 1.5 小勺））",
                "note": "可选 · 控糖建议减半或省去 · 两者皆属游离糖；含蜂蜜版本严禁 1 岁以下婴儿食用"
              }
            ]
          },
          {
            "group": "次日现加配料（防变软氧化）",
            "items": [
              {
                "name": "新鲜蓝莓或草莓",
                "amount": "120g（约 1 小碗（每人 60g））",
                "note": "洗净控干，草莓切片 · 尽量吃前再铺在顶层，保持脆嫩多汁"
              },
              {
                "name": "原味烤核桃碎或扁桃仁碎",
                "amount": "20g（约 2 汤匙（每人 10g））",
                "note": "可选 · 粗切 · 无盐原味更健康；坚果过敏可改用南瓜籽或省略"
              }
            ]
          }
        ],
        "tools": {
          "essential": [
            "2 个 350ml 以上的带盖密封玻璃罐/保鲜盒",
            "厨房电子秤（或量杯量勺）",
            "2 把长柄勺（搅拌至罐底无结块）"
          ],
          "optional": [],
          "alternative": [
            "也可用普通陶瓷大杯加紧密保鲜膜冷藏，但带盖罐子防冰箱串味更佳"
          ]
        },
        "steps": [
          {
            "title": "分装干料",
            "heat": "常温",
            "time": "2 分钟",
            "detail": "在 2 个 350ml 密封罐中，分别加入 45g 传统压片燕麦、10g 奇亚籽、⅛ 小勺肉桂粉和一小撮盐，干拌一下让奇亚籽分散均匀。",
            "cue": "燕麦片与黑色奇亚籽分布均匀 先干拌能极大降低奇亚籽吸水后结团的概率。"
          },
          {
            "title": "加入湿料",
            "heat": "常温",
            "time": "2 分钟",
            "detail": "每罐加入 60g 无糖希腊酸奶、160ml 牛奶（或无糖植物奶）、¼ 小勺香草精及可选的 0–7.5g 枫糖浆/蜂蜜。",
            "cue": "液面略高于燕麦约 1–1.5cm 如果不爱太甜，建议先不放糖浆，次日吃时若真需要再淋少许。"
          },
          {
            "title": "两次搅拌防结块",
            "heat": "常温（静置 5 分钟）",
            "time": "2 分钟",
            "detail": "用长柄勺充分搅拌直至罐底与边角无干燕麦、无酸奶大坨。盖上盖子先静置 5 分钟，然后开盖再认真搅拌 15 秒，把刚开始凝结抱团的奇亚籽彻底打散。",
            "cue": "质地呈均匀乳白流动性稠浆 静置 5 分钟后二搅，是做出丝滑布丁质地而非底部一坨硬胶的秘诀。"
          },
          {
            "title": "冷藏浸泡",
            "heat": "≤4°C 冷藏",
            "time": "1 分钟",
            "detail": "拧紧罐盖放入 ≤4°C 冰箱冷藏室中层（避免放在温度波动大的门格），至少冷藏 4 小时，最佳为 8–12 小时。",
            "cue": "罐体无漏液、密封严实防串味 可以一次性多做两天份，但鲜果一定要吃前再加。"
          },
          {
            "title": "晨起调稠与装点",
            "heat": "冷食或微温",
            "time": "2 分钟",
            "detail": "次日开盖先拌一下检查稠度；如果偏好顺滑稀一点，每罐补入 1–2 汤匙牛奶拌匀。表面铺洗净控干的新鲜蓝莓/草莓和烤坚果碎即可享用。",
            "cue": "用勺舀起能挂住勺背不稀汤、也不会硬得挖不动 冬天觉得冰胃，可转可微波碗加热 45–60 秒至温热。"
          }
        ],
        "timeline": [
          {
            "phase": "分装干料",
            "minutes": 2,
            "heat": "常温",
            "heatLevel": "prep"
          },
          {
            "phase": "加入湿料",
            "minutes": 2,
            "heat": "常温",
            "heatLevel": "prep"
          },
          {
            "phase": "两次搅拌防结块",
            "minutes": 2,
            "heat": "常温（静置 5 分钟）",
            "heatLevel": "rest"
          },
          {
            "phase": "冷藏浸泡",
            "minutes": 1,
            "heat": "≤4°C 冷藏",
            "heatLevel": "rest"
          },
          {
            "phase": "晨起调稠与装点",
            "minutes": 2,
            "heat": "冷食或微温",
            "heatLevel": "prep"
          }
        ],
        "doneness": {
          "probe": "冷藏保持 ≤4°C。",
          "visual": [
            "液态牛奶已被充分吸收，整体呈浓稠酸奶布丁状，奇亚籽周围可见透明水合凝胶层。",
            "勺子垂直插入后能缓慢倾倒或稳稳立住（偏厚时补奶调匀），嚼食燕麦软糯无生硬芯。",
            "偏好软糯者泡足 10–12 小时；胃肠较敏感者建议改用微波温热至 55°C 左右再食用。"
          ]
        },
        "substitutions": [
          {
            "original": "牛奶与希腊酸奶",
            "substitute": "无糖浓稠豆乳/椰子酸奶/燕麦酸奶 + 无糖豆奶/杏仁奶",
            "note": "[无乳糖/纯素] 植物酸奶蛋白通常低于希腊酸奶，可加 1 汤匙原味豆粉或南瓜籽补蛋白。"
          },
          {
            "original": "传统压片燕麦",
            "substitute": "明确标注「Certified Gluten-Free」的无麸质压片燕麦",
            "note": "[乳糜泻/无麸质] 燕麦本身不含麸质，但普通产线常与小麦交叉污染，必须看认证标签。"
          },
          {
            "original": "烤核桃/扁桃仁",
            "substitute": "原味南瓜籽、葵花籽或省略",
            "note": "[坚果过敏] 依然保有酥脆对比口感与健康脂肪。"
          },
          {
            "original": "蓝莓/草莓",
            "substitute": "切丁熟梨、猕猴桃、芒果或苹果丁",
            "note": "[应季替代] 苹果与梨可略拌少许肉桂粉提前一晚压在顶层，但易轻微氧化。"
          }
        ],
        "failures": [
          {
            "issue": "第二天打开硬得像水泥块，几乎挖不动",
            "cause": "奇亚籽放多或液体偏少，或不小心用了更吸水的快熟燕麦。",
            "fix": "每罐分次拌入 2–4 汤匙牛奶或温水，静置 2 分钟即可立刻变顺滑。"
          },
          {
            "issue": "罐底出现一坨硬邦邦的黑色奇亚籽结块",
            "cause": "前一晚搅拌不彻底，未执行「静置 5 分钟再二搅」。",
            "fix": "本次用勺背耐心压散拌入牛奶；下次先干拌燕麦与奇亚籽，再倒液体并务必二搅。"
          },
          {
            "issue": "燕麦发糊像婴儿米糊、没有嚼劲",
            "cause": "买成了即食/快熟燕麦（Quick/Instant Oats）。",
            "fix": "下次换用厚实的传统压片燕麦（Old-Fashioned Rolled Oats）；已做糊的可加一把脆坚果增加口感。"
          },
          {
            "issue": "酸味过重或有异味",
            "cause": "存放超过 3–4 天、冰箱温度高于 4°C 或未密封串味。",
            "fix": "出现发酸、分层冒泡或腐败气味务必整罐丢弃，不可侥幸食用。"
          }
        ],
        "healthNotes": "工作日零早起压力的免开火高纤高蛋白早餐：燕麦与奇亚籽提供可溶性膳食纤维与稳糖饱腹感，希腊酸奶提供优质蛋白。 可作为工作日日常早餐；建议控制蜂蜜/枫糖浆用量甚至完全省略，改由次日鲜果提供自然甜香。",
        "nutritionEstimate": {
          "isEstimated": true,
          "label": "330–410 kcal/人 | 蛋白 15–20g | 纤维 8–11g | 添加糖 0–7g",
          "note": "单人份按压片燕麦 45g + 奇亚籽 10g + 无糖希腊酸奶 60g + 低脂/全脂奶 160ml + 鲜浆果 60g + 坚果碎 10g + 0–7.5g 枫糖浆估算，非实验室检测值。 仅供结构参考，非实验室检测值或医疗营养处方。"
        },
        "allergenCodes": [
          "dairy",
          "treenut"
        ],
        "allergens": [
          "FDA 9 大过敏原：牛奶（牛奶与希腊酸奶）",
          "FDA 9 大过敏原：树坚果（核桃/扁桃仁，可选配料）",
          "交叉接触提醒：普通燕麦常与小麦/大麦交叉接触；若选植物奶（如豆奶/杏仁奶）则引入大豆或树坚果过敏原。",
          "其他注意：如添加蜂蜜，严禁给 1 岁以下婴儿食用（肉毒杆菌芽孢风险）。"
        ],
        "foodSafety": [
          "主要风险：乳制品常温细菌滋生（危险温区 4–60°C）；蜂蜜中的肉毒杆菌芽孢（针对 <1 岁婴儿）",
          "温度标准：全程密封 ≤4°C 冷藏保存；夏季携带通勤务必使用冰袋保温包。",
          "保存期限：基底密封冷藏最佳口感在 8–48 小时内，最迟不超过 3–4 天（参照 FoodSafety.gov 冷藏建议）；脱离冷藏在室温不得超过 2 小时（>32°C 环境不超过 1 小时）。",
          "高危人群警示：1 岁以下婴儿绝对禁用蜂蜜；免疫力低下人群请务必确保冷链连续且新鲜食用。"
        ],
        "pairing": [
          "早餐建议配一杯无糖黑咖啡、无糖热茶或温水，保留足够蔬果与优质蛋白。"
        ],
        "sources": [
          {
            "title": "Love and Lemons — Overnight Oats Recipe",
            "url": "https://www.loveandlemons.com/overnight-oats/",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "BBC Good Food — Overnight oats",
            "url": "https://www.bbcgoodfood.com/recipes/overnight-oats",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "Love and Lemons — Overnight Oats with Blueberry Chia Jam",
            "url": "https://www.loveandlemons.com/overnight-oats-blueberry-chia-jam/",
            "note": "已跨源核对双人份配比与技法"
          }
        ],
        "crossCheckNote": "交叉比对 Love and Lemons 的奇亚籽增稠加液比例与 BBC Good Food 的基础隔夜燕麦配方，明确区分三种燕麦选型，补充「静置 5 分钟二搅」防结块法及 2 小时室温红线。"
      },
      {
        "id": "bd-03-spinach-mushroom-feta-frittata",
        "order": 3,
        "categoryId": "brunch-light-desserts",
        "categoryTitle": "西式早餐与轻甜点",
        "group": "brunch-dessert",
        "dietStyle": "brunch",
        "proteinType": "veg",
        "proteinLabel": "日常早餐",
        "isLightDessert": false,
        "consumptionNote": "适合周末早午餐或工作日快手晚餐；可搭配一片全麦面包或小份烤番茄补足复合碳水。",
        "title": "菠菜蘑菇羊乳酪平底锅烘蛋",
        "subtitle": "Spinach, Mushroom & Feta Skillet Frittata",
        "summary": "一锅出高蛋白多蔬菜咸口早午餐：双人 4 枚蛋与蘑菇菠菜提供极高饱腹感，搭配少量羊乳酪增香控盐。",
        "tags": [
          "咸口早午餐",
          "高蛋白",
          "一锅出",
          "无烤箱可选",
          "多蔬菜"
        ],
        "image": "assets/images/diagrams/bd-03-spinach-mushroom-feta-frittata-diagram.svg",
        "imageType": "diagram-illustration",
        "imageLabel": "原创教学示意图（非实拍照片；AI 案例图已因许可核验暂缓排除）：20cm 平底锅切角、控水与双路线收顶",
        "relatedDiagrams": [
          {
            "path": "assets/images/diagrams/bd-category-breakfast-vs-light-dessert.svg",
            "title": "日常均衡早餐 vs 偶尔轻甜点边界总览"
          }
        ],
        "servings": "2 人份",
        "prepTime": "10 分钟",
        "cookTime": "15 分钟",
        "restTime": "静置/冷却 3 分钟",
        "totalTime": "主动 25 分钟",
        "totalMinutes": 25,
        "difficulty": "零基础推荐",
        "cookwareType": "pan",
        "cookwareLabel": "平底锅（可选烤箱炙烤）",
        "safeTempShort": "71°C / 160°F",
        "safeTemp": "FoodSafety.gov / USDA：蛋类混合菜品最低安全中心温度 71°C（160°F）。",
        "ingredients": [
          {
            "group": "蔬菜底料",
            "items": [
              {
                "name": "口蘑或褐蘑菇（Cremini/Button）",
                "amount": "120g（约 6–8 朵中号）",
                "note": "擦净切片（约 0.5cm 厚） · 尽量用湿布/厨房纸擦净而非长时间泡水，炒起来更香不出水"
              },
              {
                "name": "红葱头或小洋葱",
                "amount": "30g（约 ¼ 个小洋葱）",
                "note": "切细丁 · 增香提甜，也可换成葱白"
              },
              {
                "name": "蒜瓣",
                "amount": "1 瓣",
                "note": "可选 · 切末 · 不喜蒜香可省"
              },
              {
                "name": "嫩菠菜（Baby Spinach）",
                "amount": "60g（约 2 满把）",
                "note": "洗净彻底甩干，大叶略切 · 若用老菠菜，建议先焯水挤干水分后再切段"
              },
              {
                "name": "特级初榨或纯橄榄油",
                "amount": "10ml（2 小勺）",
                "note": "润锅炒菜 · 用不粘锅可略减至 7–8ml"
              }
            ]
          },
          {
            "group": "蛋液与奶酪",
            "items": [
              {
                "name": "大号鸡蛋",
                "amount": "共约 200–220g（4 枚）",
                "note": "打散至蛋黄蛋白完全融合 · 稍微打出少量细泡可让烘蛋更松软"
              },
              {
                "name": "纯牛奶",
                "amount": "15–20ml（1 汤匙）",
                "note": "拌入蛋液 · 增加嫩度；不要放太多水或奶，否则蛋饼发水难成型"
              },
              {
                "name": "羊乳酪（Feta Cheese）",
                "amount": "30g（约 ¼ 杯松散碎块）",
                "note": "捏碎撒表层 · Feta 自带明显咸度，因此蛋液请少放盐"
              },
              {
                "name": "细盐、现磨黑胡椒与干百里香",
                "amount": "盐 1–1.5g，胡椒与百里香少许（盐约 ⅕ 小勺）",
                "note": "分次调味 · 无百里香可用现切小葱或黑胡椒代替"
              }
            ]
          }
        ],
        "tools": {
          "essential": [
            "口径 20cm（8 英寸）平底锅（路线 A 需全金属柄/铸铁可入烤箱；路线 B 需带严密锅盖）",
            "大碗与手动打蛋器/筷子",
            "耐热硅胶铲",
            "砧板、主厨刀与厨房纸"
          ],
          "optional": [],
          "alternative": [
            "食物探针温度计（检测中心 71°C 最准确）",
            "无烤箱家庭若采用翻面法，请备一只直径 ≥22cm 的平盘"
          ]
        },
        "steps": [
          {
            "title": "备好蛋液与烤箱",
            "heat": "常温",
            "time": "3 分钟",
            "detail": "若用烤箱收顶，预热至 200°C。大碗里打入 4 枚鸡蛋、15ml 牛奶、约 1g 盐、现磨黑胡椒与干百里香，用打蛋器打至均匀且表面起细泡备用。",
            "cue": "无明显拉丝蛋白团 千万别按平时炒蛋量放很多盐，因为羊乳酪本身偏咸。"
          },
          {
            "title": "炒干蘑菇",
            "heat": "中火",
            "time": "4 分钟",
            "detail": "20cm 平底锅中火加热 10ml 橄榄油，平铺蘑菇片先静置煎 2 分钟不要急着翻，等水汽逼出、边缘微金黄后再翻炒 1–2 分钟至锅底基本干爽。",
            "cue": "蘑菇缩水、呈焦香褐色且锅底无汤水 这是防止烘蛋出水塌陷的第一关键步骤。"
          },
          {
            "title": "炒香洋葱与菠菜",
            "heat": "中小火",
            "time": "2 分钟",
            "detail": "加入红葱头碎和蒜末翻炒 1 分钟至香味散发、变软透明；分把倒入嫩菠菜翻拌约 1 分钟至塌软。如锅底仍有明显水渍，稍微倾斜锅体用厨房纸吸走或倾倒。",
            "cue": "菠菜鲜绿塌软且不积水 把蔬菜平铺均匀覆盖锅底，切出来每一块都会分布均衡。"
          },
          {
            "title": "倒蛋液定边",
            "heat": "中小火",
            "time": "3 分钟",
            "detail": "转中小火，把打好的蛋液均匀淋在蔬菜上（可轻晃锅子让蛋液填满缝隙），再把捏碎的羊乳酪 Feta 均匀撒在表面。静置不搅动煎 3–4 分钟。",
            "cue": "边缘约 1.5–2cm 凝固发白并微微脱离锅壁，中间仍呈嫩软晃动 用硅胶铲沿锅边轻刮一圈确保不粘，方便出炉整块滑出。"
          },
          {
            "title": "收顶定型（二选一）",
            "heat": "烤箱 200°C 或灶台最小火",
            "time": "6 分钟",
            "detail": "路线 A（烤箱）：确认锅柄耐烤后移入 200°C 烤箱中层烤 5–7 分钟（或用炙烤挡盯紧 2–3 分钟）至膨起微黄。路线 B（无烤箱）：转灶台最小火盖严锅盖焖 6–8 分钟；若喜欢双面金黄，可在顶部微凝时扣上大平盘倒扣翻面再煎 1–2 分钟。",
            "cue": "中心不再流动、牙签插入干净无蛋液，表面呈浅金黄色 用烤箱取锅时务必戴厚隔热手套，切记放台面后提醒另一半「锅柄滚烫」！"
          },
          {
            "title": "静置切块",
            "heat": "关火静置",
            "time": "3 分钟",
            "detail": "离开热源静置 3 分钟让内部余热收稳结构，沿锅滑出至砧板，十字切成 4 个三角块（每人 2 块）趁热享用。",
            "cue": "切面清晰可见蛋层、蘑菇与菠菜交错且不渗水 刚出炉轻微膨起、冷却 3 分钟略微回落属完全正常物理现象。"
          }
        ],
        "timeline": [
          {
            "phase": "备好蛋液与烤箱",
            "minutes": 3,
            "heat": "常温",
            "heatLevel": "prep"
          },
          {
            "phase": "炒干蘑菇",
            "minutes": 4,
            "heat": "中火",
            "heatLevel": "mid"
          },
          {
            "phase": "炒香洋葱与菠菜",
            "minutes": 2,
            "heat": "中小火",
            "heatLevel": "mid"
          },
          {
            "phase": "倒蛋液定边",
            "minutes": 3,
            "heat": "中小火",
            "heatLevel": "mid"
          },
          {
            "phase": "收顶定型（二选一…",
            "minutes": 6,
            "heat": "烤箱 200°C 或灶台最小火",
            "heatLevel": "high"
          },
          {
            "phase": "静置切块",
            "minutes": 3,
            "heat": "关火静置",
            "heatLevel": "rest"
          }
        ],
        "doneness": {
          "probe": "食品探针插入烘蛋正中心，安全最低内部温度达 71°C（160°F）。",
          "visual": [
            "表面干燥无流动生蛋液光泽，边缘金黄微离锅壁。",
            "轻轻晃动平底锅中心不再像波浪一样抖动；牙签或小刀插入中心拔出后干净。",
            "所有人群均建议彻底煮熟至中心 71°C，烘蛋本身也不以生溏心为最佳口感。"
          ]
        },
        "substitutions": [
          {
            "original": "羊乳酪 Feta",
            "substitute": "低脂马苏里拉碎、帕玛森 15g，或改用营养酵母 1 汤匙",
            "note": "[无乳制品/低钠可选] 马苏里拉偏拉丝清淡；若去乳酪改营养酵母，需在蛋液中补 ½ 小勺盐提鲜。"
          },
          {
            "original": "牛奶",
            "substitute": "无糖燕麦奶、豆奶或等量清水",
            "note": "[无乳糖/去奶] 15ml 液体量极少，几乎不影响风味与结构。"
          },
          {
            "original": "蘑菇与菠菜",
            "substitute": "彩椒丁、芦笋段、西葫芦薄片（同样须先炒干水分）",
            "note": "[冰箱清库存] 高含水蔬菜如西葫芦、番茄必须充分炒干或去籽再倒蛋液。"
          }
        ],
        "failures": [
          {
            "issue": "切开后底部出水湿嗒嗒，蛋饼松散",
            "cause": "蘑菇未炒干水分，或菠菜洗后带太多水直接入锅。",
            "fix": "下次严格执行蘑菇干炒微焦 + 菠菜彻底甩干。已出水可先倒掉表面明水并回小火烘烤 1–2 分钟。"
          },
          {
            "issue": "底部烤焦发苦，但顶面还是生蛋液",
            "cause": "灶台火候过大，底部提前糊掉。",
            "fix": "无烤箱必须切到最小火并加盖靠蒸汽焖熟顶面；如顶部仍湿，可立即刮除未焦部分改用盘扣翻面快煎。"
          },
          {
            "issue": "整体吃起来太咸",
            "cause": "忘记羊乳酪本身含盐较高，仍按常规分量在蛋液与蔬菜中加盐。",
            "fix": "吃时搭配无盐全麦吐司、小番茄或牛油果中和咸度；下次全锅额外盐量控在 1g 以内。"
          },
          {
            "issue": "烘蛋牢牢粘死在平底锅底挖不出来",
            "cause": "用普通不锈钢锅且油太少/锅不够热，或铸铁锅开锅不佳。",
            "fix": "新手首选涂层完好的 20cm 不粘锅；出锅前先用硅胶铲探一圈边缘再滑出。"
          }
        ],
        "healthNotes": "一锅出高蛋白多蔬菜咸口早午餐：双人 4 枚蛋与蘑菇菠菜提供极高饱腹感，搭配少量羊乳酪增香控盐。 适合周末早午餐或工作日快手晚餐；可搭配一片全麦面包或小份烤番茄补足复合碳水。",
        "nutritionEstimate": {
          "isEstimated": true,
          "label": "250–320 kcal/人 | 蛋白 16–20g | 纤维 2–3g | 添加糖 0g",
          "note": "单人份按 2 枚大蛋 + 牛奶 10ml + 橄榄油 5ml + 蘑菇 60g + 菠菜 30g + 羊乳酪 15g 估算；若额外搭配全麦面包请自行累加主食热量。 仅供结构参考，非实验室检测值或医疗营养处方。"
        },
        "allergenCodes": [
          "dairy",
          "egg"
        ],
        "allergens": [
          "FDA 9 大过敏原：鸡蛋",
          "FDA 9 大过敏原：牛奶（纯牛奶与羊乳酪 Feta，羊乳酪通常含绵羊/山羊或牛乳蛋白，对乳蛋白过敏者亦需规避）",
          "交叉接触提醒：如另配面包请另行核查小麦/麸质与芝麻。",
          "其他注意：蘑菇与菠菜不含 FDA 九大过敏原。"
        ],
        "foodSafety": [
          "主要风险：蛋类混合菜品未熟透导致沙门氏菌风险；金属锅柄从烤箱取出造成严重手部烫伤",
          "温度标准：烘蛋中心最低安全温度 71°C（160°F）；剩菜复热需达 74°C（165°F）。",
          "保存期限：室温放置不超过 2 小时；剩余烘蛋晾至温凉后密封 ≤4°C 冷藏，建议 2–3 天内复热吃完。",
          "高危人群警示：请确保中心完全凝固达 71°C 以上再给孕妇、老人或幼童食用。"
        ],
        "pairing": [
          "早餐建议配一杯无糖黑咖啡、无糖热茶或温水，保留足够蔬果与优质蛋白。"
        ],
        "sources": [
          {
            "title": "BBC Good Food — Spinach & pepper frittata",
            "url": "https://www.bbcgoodfood.com/recipes/spinach-pepper-frittata",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "Serious Eats — Flipped Frittata Recipe",
            "url": "https://www.seriouseats.com/flipped-frittata-egg-spanish-tortilla-asparagus-ham-spinach-cheese",
            "note": "已跨源核对双人份配比与技法"
          }
        ],
        "crossCheckNote": "融合 BBC Good Food（平底锅先定边再烤箱收顶）与 Serious Eats（大盘倒扣纯灶台翻面），精准定为 20cm 锅双人 4 枚蛋规格，并强化蘑菇菠菜前置控水教学。"
      },
      {
        "id": "bd-04-whole-wheat-banana-oat-pancakes",
        "order": 4,
        "categoryId": "brunch-light-desserts",
        "categoryTitle": "西式早餐与轻甜点",
        "group": "brunch-dessert",
        "dietStyle": "brunch",
        "proteinType": "veg",
        "proteinLabel": "日常早餐",
        "isLightDessert": false,
        "consumptionNote": "适合周末慢早餐；如需控糖，淋面枫糖浆每人严格控制在 ≤5–8g（1 小勺）或完全省略。",
        "title": "全麦香蕉燕麦松饼配蓝莓酸奶",
        "subtitle": "Whole-Wheat Banana Oat Pancakes with Blueberries & Greek Yogurt",
        "summary": "周末仪式感全谷物早餐：用全麦粉+压片燕麦代替精制白面粉，用熟透香蕉自带甜度显著压低添加糖，配希腊酸奶与蓝莓代替重黄油糖浆。",
        "tags": [
          "周末早餐",
          "全谷物",
          "减糖",
          "儿童也爱",
          "需控火"
        ],
        "image": "assets/images/diagrams/bd-04-whole-wheat-banana-oat-pancakes-diagram.svg",
        "imageType": "diagram-fallback",
        "imageLabel": "原创教学示意图（AI 案例图因服务 503 待补）· 非实拍照片",
        "secondaryDiagram": null,
        "relatedDiagrams": [
          {
            "path": "assets/images/diagrams/bd-category-breakfast-vs-light-dessert.svg",
            "title": "日常均衡早餐 vs 偶尔轻甜点边界总览"
          }
        ],
        "servings": "2 人份",
        "prepTime": "10 分钟",
        "cookTime": "15 分钟",
        "restTime": "静置/冷却 5 分钟",
        "totalTime": "主动 25 分钟",
        "totalMinutes": 25,
        "difficulty": "零基础推荐",
        "cookwareType": "pan",
        "cookwareLabel": "汤锅 / 平底锅（免烤箱）",
        "safeTempShort": "中心熟透 · 防烫伤",
        "safeTemp": "严格控糖控量；生面糊禁尝；热烤盅出炉防烫伤。",
        "ingredients": [
          {
            "group": "干料",
            "items": [
              {
                "name": "全麦面粉（Whole Wheat Flour）",
                "amount": "65g（约 ½ 杯）",
                "note": "松散勺入后刮平 · 想更软可选白全麦粉（White Whole Wheat Flour）"
              },
              {
                "name": "传统压片燕麦",
                "amount": "45g（约 ½ 杯）",
                "note": "可原片直入或用搅拌机打成燕麦粉 · 打碎后口感更细密，保留整片更有嚼劲"
              },
              {
                "name": "无铝泡打粉（Baking Powder）",
                "amount": "5g（1 小勺）",
                "note": "确认未过期 · 提升全麦重面糊蓬松度的关键"
              },
              {
                "name": "肉桂粉",
                "amount": "约 1g（½ 小勺）",
                "note": "可选 · 与干料混匀 · 肉桂能自然放大香蕉的香甜感，减少用糖欲望"
              },
              {
                "name": "细盐",
                "amount": "1g（约 ⅕ 小勺）",
                "note": "提味 · 微盐让全谷物香更突出"
              }
            ]
          },
          {
            "group": "湿料与煎油",
            "items": [
              {
                "name": "熟透带黑斑香蕉",
                "amount": "果肉约 110–120g（1 大根）",
                "note": "叉子压成尽量顺滑的泥 · 果皮带棕斑的香蕉甜度最高、天然增甜效果最佳"
              },
              {
                "name": "大号鸡蛋",
                "amount": "约 50–55g（1 枚）",
                "note": "回温后更易混匀 · 提供结构支撑，防松饼散裂"
              },
              {
                "name": "无糖纯希腊酸奶",
                "amount": "60g（约 ¼ 杯）",
                "note": "拌入湿料 · 让全麦松饼湿润软嫩的秘密武器"
              },
              {
                "name": "牛奶或无糖燕麦奶",
                "amount": "110–130ml（约 ½ 杯（视稠度微调））",
                "note": "先加 110ml · 燕麦吸水后若过稠，再补 1–2 汤匙调至缓滴缎带状"
              },
              {
                "name": "纯香草精",
                "amount": "2.5ml（½ 小勺）",
                "note": "可选 · 提香 · 没有可省"
              },
              {
                "name": "刷锅用橄榄油或少量黄油",
                "amount": "5ml（约 1 小勺（分次薄刷））",
                "note": "仅薄涂防粘 · 切勿大量倒油，否则成煎油饼且上色过黑"
              }
            ]
          },
          {
            "group": "双人健康淋面",
            "items": [
              {
                "name": "无糖纯希腊酸奶",
                "amount": "60g（每人 2 汤匙（30g））",
                "note": "出锅舀在松饼顶 · 替代高饱和脂肪的打发奶油或黄油块"
              },
              {
                "name": "新鲜蓝莓（可另加少量香蕉片）",
                "amount": "80g（每人 40g）",
                "note": "洗净沥干 · 增加花青素与鲜爽酸甜"
              },
              {
                "name": "纯枫糖浆（可选）",
                "amount": "0–15g（每人 ≤1 小勺（5–8g））",
                "note": "可选 · 轻淋 · 属游离糖，按控糖需求自行减免"
              }
            ]
          }
        ],
        "tools": {
          "essential": [
            "平底不粘锅（24–28cm 大锅可一锅煎 3 张）",
            "两个搅拌碗（分别放干料与湿料）",
            "叉子或压泥器（压香蕉）、硅胶铲、薄平锅铲（翻面用）",
            "约 ¼ 杯（60ml）量勺或汤勺（保证每张大小均匀熟度一致）"
          ],
          "optional": [],
          "alternative": [
            "破壁机/搅拌机（想把燕麦打成更细腻面糊时可选）",
            "保温小盘 + 干净布巾（盖住煎好的第一批松饼防变凉）"
          ]
        },
        "steps": [
          {
            "title": "混干料",
            "heat": "常温",
            "time": "2 分钟",
            "detail": "大碗中放入 65g 全麦粉、45g 压片燕麦（或打碎燕麦粉）、5g 泡打粉、½ 小勺肉桂粉和 1g 盐，用蛋抽拌匀。",
            "cue": "香料与泡打粉分布均匀 预先把泡打粉拌匀，松饼才能张张蓬起整齐。"
          },
          {
            "title": "混湿料",
            "heat": "常温",
            "time": "3 分钟",
            "detail": "另一碗中将熟透香蕉彻底压成泥，加入 1 枚鸡蛋、60g 希腊酸奶、110ml 牛奶和香草精，打匀至顺滑。",
            "cue": "呈柔和乳黄色，允许有细微香蕉果粒 香蕉越熟，越无需额外加糖。"
          },
          {
            "title": "轻拌与静置",
            "heat": "常温静置",
            "time": "5 分钟",
            "detail": "把湿料倒入干料碗中，用硅胶铲翻拌约 8–10 下至刚看不到干粉立刻停手（允许存在少许小疙瘩）。盖布静置 5 分钟让燕麦吸水、泡打粉启动。",
            "cue": "舀起呈厚缎带状缓慢滑落；太稠可轻补 1–2 汤匙牛奶 绝不要用打蛋器狂搅，否则全麦起筋变韧变硬；也严禁尝生面糊！"
          },
          {
            "title": "薄刷油摊饼",
            "heat": "中小火",
            "time": "1 分钟",
            "detail": "不粘锅中小火预热后用厨房纸薄擦一层油。每张用约 ¼ 杯（60ml）量勺垂直缓慢倒下，自然摊开成 9–10cm 小圆饼（小张最好翻面）。每批间距留开防粘连。",
            "cue": "刚下锅边缘湿亮、几乎无声大泡 若锅太热导致第一张底面过深，第二批立刻调小火并短暂离火降温 15 秒。"
          },
          {
            "title": "等气泡翻面",
            "heat": "中小火偏小",
            "time": "4 分钟",
            "detail": "耐心煎 2–3 分钟，切勿提前偷翻。等到饼边转哑光微干、表面冒出密集小气泡并开始破裂成小孔时，用薄铲快速插到饼底果断翻面，再煎 1–2 分钟至熟。",
            "cue": "翻面后呈柔和琥珀金黄，再煎 1 分钟饼身明显鼓起 绝对不要用锅铲向下死压松饼！压扁会把泡打粉撑出来的气全挤跑。"
          },
          {
            "title": "复煎与分盘",
            "heat": "中小火 / 装盘",
            "time": "5 分钟",
            "detail": "锅面若有残渣先用厨房纸擦净再薄刷油煎完第 2 批。两个餐盘各叠放 3 张松饼，顶部舀 30g 无糖希腊酸奶、铺 40g 新鲜蓝莓，按需轻淋 ≤1 小勺枫糖浆。",
            "cue": "两盘色泽均匀、结构松软不焦黑 第一张出锅可以先掰开一半验一下中心是否彻底熟透无生泥感。"
          }
        ],
        "timeline": [
          {
            "phase": "混干料",
            "minutes": 2,
            "heat": "常温",
            "heatLevel": "prep"
          },
          {
            "phase": "混湿料",
            "minutes": 3,
            "heat": "常温",
            "heatLevel": "prep"
          },
          {
            "phase": "轻拌与静置",
            "minutes": 5,
            "heat": "常温静置",
            "heatLevel": "rest"
          },
          {
            "phase": "薄刷油摊饼",
            "minutes": 1,
            "heat": "中小火",
            "heatLevel": "mid"
          },
          {
            "phase": "等气泡翻面",
            "minutes": 4,
            "heat": "中小火偏小",
            "heatLevel": "mid"
          },
          {
            "phase": "复煎与分盘",
            "minutes": 5,
            "heat": "中小火 / 装盘",
            "heatLevel": "mid"
          }
        ],
        "doneness": {
          "probe": "含蛋与面粉的面糊须彻底熟透（内部 ≥71°C 且无生糊口感）。",
          "visual": [
            "双面均匀琥珀金黄色（而非焦黑），饼边哑光不湿润。",
            "指腹轻按松饼正中心能迅速微回弹；掰开检查内芯呈蓬松面包感，没有黏湿发亮的生面糊或湿香蕉泥。",
            "所有人群务必确保煎至内芯熟透，并严禁品尝生面糊。"
          ]
        },
        "substitutions": [
          {
            "original": "全麦面粉",
            "substitute": "全部改为打碎的认证无麸质燕麦粉（共 110g）",
            "note": "[无麸质] Cookie & Kate 常用做法：口感略微更扎实柔软，但一样香甜。"
          },
          {
            "original": "希腊酸奶与牛奶",
            "substitute": "无糖椰子/大豆酸奶 + 无糖燕麦奶或豆奶",
            "note": "[无乳糖/去奶] 蓬松度相近，建议保持相同稠度不要过稀。"
          },
          {
            "original": "鸡蛋",
            "substitute": "亚麻籽蛋（1 汤匙亚麻籽粉 + 3 汤匙温水静置 5 分钟成胶）",
            "note": "[蛋过敏/植物基] 略微减少膨胀度、口感更湿软，建议煎成直径更小的 7–8cm 迷你松饼便于翻面。"
          }
        ],
        "failures": [
          {
            "issue": "外面焦黑发苦，掰开里面还是湿泥状夹生",
            "cause": "火力过大（香蕉糖分高上色极快），或松饼倒太厚太稠。",
            "fix": "立刻调至中小火偏小；面糊补 1–2 汤匙奶稍微稀一点，且加盖焖 1 分钟可帮助内部熟透。"
          },
          {
            "issue": "煎出来像死面大饼一样又扁又硬",
            "cause": "混合面糊时过度搅拌起筋、泡打粉失效过期，或用锅铲压扁了松饼。",
            "fix": "严格轻拌至刚无干粉停手，并检查泡打粉活性（舀半勺泡打粉入温水应立刻剧烈冒泡）。"
          },
          {
            "issue": "一翻面就裂成好几块",
            "cause": "翻面时机太早底部尚未定型，或单张倒太大（>12cm）。",
            "fix": "控制在 9–10cm 小张，必须等边缘变哑光微干、表层气泡破裂再翻面。"
          },
          {
            "issue": "冷掉后口感变干",
            "cause": "全麦粉天然吸水性更强，久放易干。",
            "fix": "趁温热配希腊酸奶蓝莓享用；吃剩冷藏密封，次日小火复热或用吐司机低档烤温润即可。"
          }
        ],
        "healthNotes": "周末仪式感全谷物早餐：用全麦粉+压片燕麦代替精制白面粉，用熟透香蕉自带甜度显著压低添加糖，配希腊酸奶与蓝莓代替重黄油糖浆。 适合周末慢早餐；如需控糖，淋面枫糖浆每人严格控制在 ≤5–8g（1 小勺）或完全省略。",
        "nutritionEstimate": {
          "isEstimated": true,
          "label": "350–430 kcal/人 | 蛋白 13–17g | 纤维 7–9g | 添加糖 0–6g",
          "note": "单人份按 3 张松饼 + 30g 无糖希腊酸奶 + 40g 蓝莓 + 0–6g 枫糖浆估算；香蕉自带天然果糖不计入添加糖，非实验室检测值。 仅供结构参考，非实验室检测值或医疗营养处方。"
        },
        "allergenCodes": [
          "dairy",
          "egg",
          "gluten"
        ],
        "allergens": [
          "FDA 9 大过敏原：小麦（全麦面粉，含麸质）",
          "FDA 9 大过敏原：鸡蛋",
          "FDA 9 大过敏原：牛奶（希腊酸奶与纯牛奶）",
          "交叉接触提醒：普通燕麦与泡打粉产线可能存在麸质或大豆交叉接触。",
          "其他注意：严禁品尝生面糊（生面粉和生鸡蛋均存在致病菌风险）。"
        ],
        "foodSafety": [
          "主要风险：生面糊含生鸡蛋与生面粉（沙门氏菌及产志贺毒素大肠杆菌风险）；未彻底煎熟导致中心夹生",
          "温度标准：饼心完全熟透无流动生糊，参考蛋面制品安全熟透标准（≥71°C）。",
          "保存期限：煎熟放凉后密封 ≤4°C 冷藏可存 2–3 天，也可垫烘焙纸冷冻保存 1 个月，吃前彻底复热。",
          "高危人群警示：切勿让儿童舔舐刮刀或碗壁上的生面糊。"
        ],
        "pairing": [
          "早餐建议配一杯无糖黑咖啡、无糖热茶或温水，保留足够蔬果与优质蛋白。"
        ],
        "sources": [
          {
            "title": "Sally's Baking Addiction — Healthy Banana Pancakes",
            "url": "https://sallysbakingaddiction.com/healthy-banana-pancakes/",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "Cookie and Kate — Whole Wheat Banana Pancakes Recipe",
            "url": "https://cookieandkate.com/whole-wheat-banana-pancakes-recipe/",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "BBC Good Food — Best healthy pancake recipes",
            "url": "https://www.bbcgoodfood.com/health/healthy-food-guides/best-healthy-pancakes-recipes",
            "note": "已跨源核对双人份配比与技法"
          }
        ],
        "crossCheckNote": "整合 Sally's Baking Addiction（希腊酸奶与泡打粉保蓬松湿润）、Cookie and Kate（全麦粉+重度成熟香蕉减糖）及 BBC Good Food 健康松饼指南，精确换算为双人 6 张用量并强化禁尝生面糊提示。"
      },
      {
        "id": "bd-05-baked-cinnamon-apple-crisp",
        "order": 5,
        "categoryId": "brunch-light-desserts",
        "categoryTitle": "西式早餐与轻甜点",
        "group": "brunch-dessert",
        "dietStyle": "light-dessert",
        "proteinType": "veg",
        "proteinLabel": "偶尔轻甜点",
        "isLightDessert": true,
        "consumptionNote": "定位为周末或节日的偶尔控量享受；即使大幅减糖，单份仍含约 7–9g 估算添加糖及水果天然糖，不应作为每日健康必需品。",
        "title": "肉桂烤苹果燕麦酥杯（轻甜点）",
        "subtitle": "Lighter Baked Cinnamon Apple Oat Crisp for Two",
        "summary": "【非健康必需品】偶尔享用的温热水果轻甜点：保留整果苹果膳食纤维，并用燕麦、少量坚果与全麦/杏仁粉替代传统苹果派的厚重精制酥皮与大量黄油。",
        "tags": [
          "轻甜点",
          "非健康必需品",
          "偶尔享用",
          "控量双烤盅",
          "空气炸锅可选"
        ],
        "image": "assets/images/diagrams/bd-05-baked-cinnamon-apple-crisp-diagram.svg",
        "imageType": "diagram-fallback",
        "imageLabel": "原创教学示意图（AI 案例图因服务 503 待补）· 非实拍照片",
        "secondaryDiagram": null,
        "relatedDiagrams": [
          {
            "path": "assets/images/diagrams/bd-category-breakfast-vs-light-dessert.svg",
            "title": "日常均衡早餐 vs 偶尔轻甜点边界总览"
          }
        ],
        "servings": "2 人份",
        "prepTime": "12 分钟",
        "cookTime": "28 分钟",
        "restTime": "静置/冷却 7 分钟",
        "totalTime": "主动 12 分钟",
        "totalMinutes": 12,
        "difficulty": "零基础推荐",
        "cookwareType": "oven",
        "cookwareLabel": "烤箱 / 空气炸锅",
        "safeTempShort": "中心熟透 · 防烫伤",
        "safeTemp": "严格控糖控量；生面糊禁尝；热烤盅出炉防烫伤。",
        "ingredients": [
          {
            "group": "肉桂苹果馅（双人 2 烤盅底层）",
            "items": [
              {
                "name": "中号偏脆甜酸苹果（富士/嘎啦/蜜脆/澳洲青苹）",
                "amount": "去核后约 280–300g（2 个中号苹果）",
                "note": "切 1.5cm 均匀小丁（可留皮增纤维，或去皮求软糯） · 太面的粉苹果容易烤化成一摊果泥；脆甜或微酸品种更有口感"
              },
              {
                "name": "肉桂粉",
                "amount": "约 1g（½ 小勺）",
                "note": "拌匀苹果丁 · 带来浓郁温暖香气，降低对甜度的依赖"
              },
              {
                "name": "新鲜柠檬汁",
                "amount": "5ml（1 小勺）",
                "note": "拌入防氧化并平衡甜味 · 微酸能显著提亮烤苹果层次"
              },
              {
                "name": "玉米淀粉",
                "amount": "3g（约 1 小勺）",
                "note": "拌匀裹粉 · 帮助烘烤时苹果析出的果汁收浓挂壁不水汪汪"
              },
              {
                "name": "纯枫糖浆或红糖",
                "amount": "0–8g（0–1.5 小勺）",
                "note": "可选 · 视苹果甜度调整 · 特别甜的富士苹果可以只放一半甚至完全省略"
              }
            ]
          },
          {
            "group": "燕麦坚果酥顶（双人表层）",
            "items": [
              {
                "name": "传统压片燕麦",
                "amount": "40g（约 ⅓–½ 杯）",
                "note": "干用 · 形成香脆颗粒酥顶"
              },
              {
                "name": "全麦面粉或杏仁粉",
                "amount": "15g（约 2 汤匙）",
                "note": "与燕麦混匀 · 杏仁粉更酥香；全麦粉无坚果过敏原且更易买"
              },
              {
                "name": "核桃碎或碧根果碎",
                "amount": "15g（约 1.5 汤匙）",
                "note": "可选 · 粗切碎 · 坚果烤香是解馋利器；坚果过敏请省略或改用南瓜籽"
              },
              {
                "name": "红糖或椰糖",
                "amount": "10g（约 2 小勺）",
                "note": "拌入酥顶 · 少量糖有助于燕麦酥顶焦糖化变脆"
              },
              {
                "name": "肉桂粉与海盐",
                "amount": "肉桂 ¼ 小勺 + 盐 1 小撮（极少量）",
                "note": "提味 · 微盐让酥顶焦香更立体"
              },
              {
                "name": "融化无盐黄油或淡味橄榄油",
                "amount": "12–15g（约 1 汤匙）",
                "note": "均匀淋入拌成小团 · 黄油奶香更正；橄榄油/融化椰子油可降低饱和脂肪或实现纯素"
              }
            ]
          },
          {
            "group": "出炉冷热搭配",
            "items": [
              {
                "name": "无糖纯希腊酸奶",
                "amount": "60g（每人 2 汤匙（30g））",
                "note": "可选 · 冷却 5–8 分钟后再放顶上 · 替代传统高糖香草冰淇淋，形成微酸冷热对比"
              }
            ]
          }
        ],
        "tools": {
          "essential": [
            "2 个 180–200ml 耐烤箱陶瓷烤盅（Ramekins，确认耐热 ≥220°C）",
            "烤箱（或 3.5L 以上空气炸锅）",
            "隔热手套、小烤盘（垫底防溢出汁液弄脏烤箱）",
            "两个拌料小碗、砧板与削皮刀（可选）"
          ],
          "optional": [],
          "alternative": [
            "也可合烤在 1 个约 10×15cm 小型耐烤陶瓷碗中，出炉分装 2 碗"
          ]
        },
        "steps": [
          {
            "title": "准备容器与预热",
            "heat": "预热 175°C",
            "time": "2 分钟",
            "detail": "烤箱预热至 175°C。在 2 个 180–200ml 耐烤盅内壁薄涂极少许油（防粘易洗），并放在一个小烤盘上备用。",
            "cue": "烤盘垫底可接住可能沸溢的果汁 空气炸锅版可直接跳至第 4 步控温。"
          },
          {
            "title": "拌肉桂苹果馅",
            "heat": "常温",
            "time": "5 分钟",
            "detail": "中碗中放入切好的 280–300g 苹果丁、½ 小勺肉桂粉、5ml 柠檬汁、3g 玉米淀粉和 0–8g 枫糖浆/红糖，充分拌匀至每一块苹果均匀挂粉。平分装入 2 个烤盅并轻轻压实（约七分满）。",
            "cue": "苹果丁均匀裹上肉桂色薄层 苹果丁切约 1.5cm 大小，既能烤透又保留一点果肉口感。"
          },
          {
            "title": "拌燕麦坚果酥顶",
            "heat": "常温",
            "time": "4 分钟",
            "detail": "小碗中混合 40g 压片燕麦、15g 全麦/杏仁粉、15g 核桃碎、10g 红糖、¼ 小勺肉桂和一小撮盐，淋入 12–15g 融化黄油或橄榄油，用叉子拌揉至无干粉、呈松散小团颗粒状。均匀撒盖在苹果丁上。",
            "cue": "表面呈松散颗粒团而非平整面皮 不要用力压死酥顶，留出透气缝隙才能烤出香脆感。"
          },
          {
            "title": "烘烤至翻泡酥脆",
            "heat": "烤箱 175°C / 空气炸锅 165°C",
            "time": "28 分钟",
            "detail": "烤箱版：175°C 中层烤 25–30 分钟（20 分钟时观察顶色，偏深则轻盖锡纸）。空气炸锅版：165°C 先虚盖铝箔纸烤 10 分钟（压好防飞），再揭开烤 5–8 分钟至酥顶金黄。",
            "cue": "苹果边缘冒泡翻浆、满屋肉桂香气、燕麦酥顶浅金黄 如果苹果偏脆硬，烤足时间至叉子能顺滑戳透。"
          },
          {
            "title": "静置防烫与点缀",
            "heat": "静置降温",
            "time": "7 分钟",
            "detail": "戴隔热手套取出烤盅，放隔热垫上静置 5–8 分钟让沸腾果汁略微收稠并降温至安全适口温度。食用前每盅一侧舀 30g 冰凉无糖希腊酸奶即可享用。",
            "cue": "果汁浓稠挂在苹果上，酸奶在温热酥顶上微微柔和 千万不要刚出炉就一大勺入口，滚烫糖汁极易烫伤上颚。"
          }
        ],
        "timeline": [
          {
            "phase": "准备容器与预热",
            "minutes": 2,
            "heat": "预热 175°C",
            "heatLevel": "mid"
          },
          {
            "phase": "拌肉桂苹果馅",
            "minutes": 5,
            "heat": "常温",
            "heatLevel": "prep"
          },
          {
            "phase": "拌燕麦坚果酥顶",
            "minutes": 4,
            "heat": "常温",
            "heatLevel": "prep"
          },
          {
            "phase": "烘烤至翻泡酥脆",
            "minutes": 28,
            "heat": "烤箱 175°C / 空气炸锅 165°C",
            "heatLevel": "mid"
          },
          {
            "phase": "静置防烫与点缀",
            "minutes": 7,
            "heat": "静置降温",
            "heatLevel": "rest"
          }
        ],
        "doneness": {
          "probe": "烤透内部滚烫（≥90°C），务必降温后再入口。",
          "visual": [
            "烤盅边缘可见细密沸腾的琥珀色苹果糖汁气泡，燕麦与坚果酥顶呈浅金黄琥珀色。",
            "用叉子或牙签穿透表层插入最底部苹果丁，顺滑无明显脆硬阻力。",
            "老年或幼儿食用建议苹果去皮且烤得更软糯，并务必充分放温避免烫伤。"
          ]
        },
        "substitutions": [
          {
            "original": "杏仁粉 / 核桃碎",
            "substitute": "全麦粉替代杏仁粉；南瓜籽或直接省略核桃碎",
            "note": "[坚果过敏] 依然可做出酥脆谷物表层且完全不含树坚果。"
          },
          {
            "original": "全麦面粉",
            "substitute": "杏仁粉或认证无麸质燕麦粉",
            "note": "[无麸质] 杏仁粉更浓郁酥香，注意热量略高于全麦粉。"
          },
          {
            "original": "黄油与希腊酸奶",
            "substitute": "橄榄油或融化椰子油 + 无糖植物酸奶（或省略酸奶单吃）",
            "note": "[无乳糖/纯素] 完全植物基，风味更清爽。"
          },
          {
            "original": "苹果",
            "substitute": "较紧实的脆梨或苹果+梨各半",
            "note": "[应季替换] 梨水分略多，建议玉米淀粉增加至 4–5g。"
          }
        ],
        "failures": [
          {
            "issue": "燕麦酥顶烤黑发苦，但底下苹果还是硬生生的",
            "cause": "温度过高或空气炸锅热风直吹未先盖箔纸。",
            "fix": "立刻覆盖铝箔纸并降 10–15°C 续烤至苹果软透；焦苦顶层请刮掉不要硬吃。"
          },
          {
            "issue": "烤完底部全是稀汤水",
            "cause": "玉米淀粉忘放/放太少，或苹果品种水分极大。",
            "fix": "出炉务必静置 5–8 分钟让淀粉冷却收稠；下次加 1 小勺玉米淀粉。"
          },
          {
            "issue": "酥顶散成干面粉不脆不结团",
            "cause": "油脂量太少或未充分拌揉均匀。",
            "fix": "拌酥顶时要确保所有燕麦微湿发亮、轻捏能微微成团；不要直接倒干粉上去。"
          },
          {
            "issue": "烤盅太满，果汁溢得烤箱底冒烟",
            "cause": "烤盅装太满未留空间且未垫烤盘。",
            "fix": "烤盅苹果馅装至七分满即可，烤箱版务必垫底盘。"
          }
        ],
        "healthNotes": "【非健康必需品】偶尔享用的温热水果轻甜点：保留整果苹果膳食纤维，并用燕麦、少量坚果与全麦/杏仁粉替代传统苹果派的厚重精制酥皮与大量黄油。 定位为周末或节日的偶尔控量享受；即使大幅减糖，单份仍含约 7–9g 估算添加糖及水果天然糖，不应作为每日健康必需品。",
        "nutritionEstimate": {
          "isEstimated": true,
          "label": "230–290 kcal/人 | 蛋白 5–8g | 纤维 5–7g | 添加糖 7–9g",
          "note": "单人份按 1 个 180ml 烤盅 + 30g 冷无糖希腊酸奶估算（不含传统冰淇淋）。若苹果本身很甜并减半/省略枫糖浆，添加糖可降至 4–5g。数值仅为估算，非检测值。 仅供结构参考，非实验室检测值或医疗营养处方。"
        },
        "allergenCodes": [
          "dairy",
          "gluten",
          "treenut"
        ],
        "allergens": [
          "FDA 9 大过敏原：小麦（若酥顶选全麦粉，含麸质）",
          "FDA 9 大过敏原：树坚果（若选杏仁粉或核桃/碧根果）",
          "FDA 9 大过敏原：牛奶（若选黄油与希腊酸奶）",
          "交叉接触提醒：普通燕麦可能接触小麦/麸质。",
          "其他注意：若馅料用蜂蜜替代枫糖浆，严禁给 1 岁以下婴儿食用。"
        ],
        "foodSafety": [
          "主要风险：高温糖汁口腔与食道烫伤（出炉可达 95°C 以上）；误用非耐热器皿在烤箱或空气炸锅内爆裂",
          "温度标准：烘烤熟透即可，入口前务必静置 5–8 分钟降温。",
          "保存期限：温热现吃最脆；剩余彻底放凉后密封 ≤4°C 冷藏可存 2–3 天，回烤 160°C 5–8 分钟恢复部分酥脆（不建议反复加热）。",
          "高危人群警示：给孩子或老人食用前请亲自试温；即使减糖，糖尿病或严格控糖人群也需将其计入全天碳水与游离糖预算。"
        ],
        "pairing": [
          "轻甜点非每日健康必需品，建议与双人正餐适量分享，并注意 WHO 游离糖建议（<总能量 10%，<5% 更佳）。"
        ],
        "sources": [
          {
            "title": "Love and Lemons — Apple Crisp Recipe",
            "url": "https://www.loveandlemons.com/apple-crisp/",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "BBC Good Food — Oaty apple crumble",
            "url": "https://www.bbcgoodfood.com/recipes/oaty-apple-crumble",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "BBC Good Food — Easy apple crumble",
            "url": "https://www.bbcgoodfood.com/recipes/best-apple-crumble",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "World Health Organization (WHO) — WHO calls on countries to reduce sugars intake among adults and children",
            "url": "https://www.who.int/news/item/04-03-2015-who-calls-on-countries-to-reduce-sugars-intake-among-adults-and-children",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "Harvard T.H. Chan School of Public Health — Added Sugar in the Diet",
            "url": "https://nutritionsource.hsph.harvard.edu/carbohydrates/added-sugar-in-the-diet/",
            "note": "已跨源核对双人份配比与技法"
          }
        ],
        "crossCheckNote": "结合 Love and Lemons（燕麦+杏仁/全麦+坚果酥顶）与 BBC Good Food Oaty Apple Crumble / Easy Apple Crumble，按双人 2 个 180ml 烤盅精算并明显减少糖与黄油占比，补充空气炸锅方案与“甜点非健康必需品”声明。"
      },
      {
        "id": "bd-06-greek-yogurt-panna-cotta",
        "order": 6,
        "categoryId": "brunch-light-desserts",
        "categoryTitle": "西式早餐与轻甜点",
        "group": "brunch-dessert",
        "dietStyle": "light-dessert",
        "proteinType": "veg",
        "proteinLabel": "偶尔轻甜点",
        "isLightDessert": true,
        "consumptionNote": "适合偶尔双人晚餐收尾或周末待客；单份仍含约 6–10g 估算添加糖及奶制品脂肪，不可作为日常必需健康食品。",
        "title": "香草希腊酸奶奶冻配浆果酱（轻甜点）",
        "subtitle": "Vanilla Greek Yogurt Panna Cotta with Berry Compote",
        "summary": "【非健康必需品】免烤箱冷藏系轻意式甜点：以高蛋白无糖希腊酸奶替代传统奶冻中超过一半的重淡奶油，保留丝滑微颤感同时降低饱和脂肪，配合整果熬煮浆果酱。",
        "tags": [
          "轻甜点",
          "非健康必需品",
          "免烤箱",
          "冷藏甜点",
          "提前半天制备"
        ],
        "image": "assets/images/diagrams/bd-06-greek-yogurt-panna-cotta-diagram.svg",
        "imageType": "diagram-illustration",
        "imageLabel": "原创教学示意图（非实拍照片；AI 案例图已因许可核验暂缓排除）：乳基减负担对比与吉利丁温控四步线",
        "relatedDiagrams": [
          {
            "path": "assets/images/diagrams/bd-category-breakfast-vs-light-dessert.svg",
            "title": "日常均衡早餐 vs 偶尔轻甜点边界总览"
          }
        ],
        "servings": "2 人份",
        "prepTime": "18 分钟",
        "cookTime": "10 分钟",
        "restTime": "冷藏 ≥4 小时",
        "totalTime": "主动 18 分钟 · 冷藏 ≥4 小时",
        "totalMinutes": 18,
        "difficulty": "零基础推荐",
        "cookwareType": "pan",
        "cookwareLabel": "汤锅 / 平底锅（免烤箱）",
        "safeTempShort": "冷藏定型 ≥4h · ≤4°C 保存",
        "safeTemp": "吉利丁离火融化防沸腾失活；成品全程 ≤4°C 冷藏，2–3 天内食用完。",
        "ingredients": [
          {
            "group": "希腊酸奶奶冻体（双人 2 个 160ml 杯）",
            "items": [
              {
                "name": "吉利丁粉（或吉利丁片）",
                "amount": "粉 3.5g（或片 3.5–4g）（约 1 小勺粉（或 1.5–2 片））",
                "note": "提前冷水泡发 · 吉利丁为动物胶原提取物，非素食；请勿用果冻粉替代以免比例错乱"
              },
              {
                "name": "冷水",
                "amount": "15ml（1 汤匙（仅吉利丁粉用））",
                "note": "均匀撒粉泡发 · 用吉利丁片则改为一碗冰冷水完全浸没软化后挤干"
              },
              {
                "name": "纯牛奶",
                "amount": "100ml（约 ⅓–½ 杯）",
                "note": "加热溶糖溶胶 · 全脂牛奶香气更柔润，低脂牛奶热量略低"
              },
              {
                "name": "动物淡奶油（Heavy/Double Cream）",
                "amount": "40ml（约 2⅔ 汤匙）",
                "note": "与牛奶同温 · 选无糖纯动物淡奶油（勿用植物植脂奶油）"
              },
              {
                "name": "细砂糖或蜂蜜",
                "amount": "12–15g（约 1 汤匙（每人 6–7.5g））",
                "note": "溶入温奶液 · 蜂蜜版本严禁 1 岁以下婴儿食用；糖皆属游离糖"
              },
              {
                "name": "纯香草精（或香草籽酱）",
                "amount": "2.5ml（½ 小勺）",
                "note": "可选 · 离火拌入 · 香草膏会出现细腻黑色天然香草籽点，颜值更高"
              },
              {
                "name": "无糖纯希腊酸奶",
                "amount": "150g（约 ⅔ 杯）",
                "note": "提前 15 分钟取出回温并搅顺 · 冰冷酸奶直接遇热奶液易结小疙瘩或油水分离"
              }
            ]
          },
          {
            "group": "快手整果浆果酱",
            "items": [
              {
                "name": "新鲜或冷冻混合浆果（蓝莓/覆盆子/草莓）",
                "amount": "100g（约 ¾ 杯）",
                "note": "草莓对半或四分切 · 冷冻浆果便宜又出汁浓，无需提前解冻"
              },
              {
                "name": "新鲜柠檬汁",
                "amount": "5ml（1 小勺）",
                "note": "提亮酸香 · 平衡甜味并保持深红光泽"
              },
              {
                "name": "细砂糖或蜂蜜（可选）",
                "amount": "0–5g（0–1 小勺）",
                "note": "可选 · 视浆果酸度决定 · 蓝莓成熟甜度够时可省略"
              },
              {
                "name": "清水",
                "amount": "15ml（1 汤匙（仅新鲜浆果需加））",
                "note": "可选 · 防干锅 · 冷冻浆果自身出水充足可不加水"
              }
            ]
          }
        ],
        "tools": {
          "essential": [
            "2 个 150–180ml 玻璃杯或布丁杯（推荐直接杯吃免脱模更友好新手）",
            "口径 14–16cm 小奶锅 1 个",
            "小碗 1 个（泡吉利丁）、中碗 1 个（盛希腊酸奶）",
            "手动打蛋器或硅胶刮刀"
          ],
          "optional": [],
          "alternative": [
            "细网筛（将拌好的奶冻液过滤入杯可消除小气泡更镜面顺滑）",
            "如需传统倒扣脱模，杯内壁须极薄刷一层无味油，吃前浸温水 5–8 秒"
          ]
        },
        "steps": [
          {
            "title": "冷水泡发吉利丁",
            "heat": "冷水常温",
            "time": "5 分钟",
            "detail": "吉利丁粉 3.5g 均匀撒在 15ml 冷水上，轻晃浸湿静置 5–10 分钟至吸饱水膨胀成海绵状。（若用吉利丁片，完全浸入冰冷水 5–10 分钟至柔软，捞出轻挤干水分。）",
            "cue": "呈均匀胀发软胶状，无干白粉粒 千万不要把吉利丁粉堆成一座小山倒入，否则内芯进不了水。"
          },
          {
            "title": "温热奶液并离火溶胶",
            "heat": "小火至离火",
            "time": "4 分钟",
            "detail": "小奶锅倒入 100ml 牛奶、40ml 淡奶油、12–15g 细砂糖和香草精，小火加热并搅拌至糖完全融化、锅边刚冒细泡（约 55–65°C）立刻离火。加入泡发好的吉利丁搅至彻底融化透明无颗粒。",
            "cue": "液体温热均匀，切忌滚沸冒泡 沸腾会让吉利丁失活，导致冷藏一夜依然稀如牛奶。"
          },
          {
            "title": "室温酸奶慢速冲调",
            "heat": "温热混合",
            "time": "2 分钟",
            "detail": "取回温并搅顺的 150g 希腊酸奶放中碗里。将温热的吉利丁奶液呈细线状缓缓倒入酸奶中，另一只手用打蛋器轻轻画圈拌匀（切忌剧烈搅打以免进大量空气起泡沫）。",
            "cue": "呈丝滑细腻乳白色奶液，无白色酸奶疙瘩 如果不小心有极细小颗粒，通过细网筛滤一遍即可瞬间救回丝滑。"
          },
          {
            "title": "分杯冷藏定型",
            "heat": "≤4°C 冷藏 ≥4h",
            "time": "2 分钟",
            "detail": "将混合奶液平均倒入 2 个 160ml 玻璃杯中（如有浮沫用小勺撇掉）。加盖或覆保鲜膜放入 ≤4°C 冰箱中层冷藏至少 4 小时（过夜定型更稳）。",
            "cue": "液面平整光滑，冷藏空间水平避免倾斜凝固 直接杯装食用比倒扣脱模更适合新手且不损造型。"
          },
          {
            "title": "熬煮放凉浆果酱",
            "heat": "中小火微沸",
            "time": "8 分钟",
            "detail": "小奶锅放入 100g 混合浆果、5ml 柠檬汁、0–5g 糖及可选 15ml 清水（冷冻浆果免加）。中小火微沸煮 5–8 分钟至果实爆开变浓稠，离火彻底放凉后密封冷藏。",
            "cue": "酱汁呈宝石深红色，微凉后会更稠 必须等浆果酱完全放凉再淋到奶冻上！热酱会瞬间把奶冻表面融化成水。"
          },
          {
            "title": "组合享用",
            "heat": "冷食",
            "time": "1 分钟",
            "detail": "上桌前取出定型奶冻，每杯轻舀一半放凉浆果酱铺顶，可放 1 小片薄荷叶点缀（可选）。",
            "cue": "乳白奶冻微颤与深红果酱分层鲜明 建议先吃一口感受微微酸甜清爽，无需再额外淋炼乳或糖浆。"
          }
        ],
        "timeline": [
          {
            "phase": "冷水泡发吉利丁",
            "minutes": 5,
            "heat": "冷水常温",
            "heatLevel": "prep"
          },
          {
            "phase": "温热奶液并离火溶…",
            "minutes": 4,
            "heat": "小火至离火",
            "heatLevel": "mid"
          },
          {
            "phase": "室温酸奶慢速冲调",
            "minutes": 2,
            "heat": "温热混合",
            "heatLevel": "prep"
          },
          {
            "phase": "分杯冷藏定型",
            "minutes": 2,
            "heat": "≤4°C 冷藏 ≥4h",
            "heatLevel": "rest"
          },
          {
            "phase": "熬煮放凉浆果酱",
            "minutes": 8,
            "heat": "中小火微沸",
            "heatLevel": "mid"
          },
          {
            "phase": "组合享用",
            "minutes": 1,
            "heat": "冷食",
            "heatLevel": "prep"
          }
        ],
        "doneness": {
          "probe": "制作中奶液不超过 65°C，定型冷藏保持 ≤4°C。",
          "visual": [
            "轻晃玻璃杯，奶冻中心如柔滑豆腐脑/果冻般整体轻颤但表面不流动、不倾斜变形。",
            "小勺背轻触表面有温柔阻力且不沾液体。",
            "若给素食者吃需改用琼脂替代吉利丁；含蜂蜜版严禁 1 岁以下婴儿食用。"
          ]
        },
        "substitutions": [
          {
            "original": "吉利丁（动物胶原）",
            "substitute": "琼脂粉 1.5g（需在奶液中煮沸 1–2 分钟激活，冷却后先略降温至 ~60°C 再拌室温酸奶）",
            "note": "[素食/清真友好] 琼脂质感偏爽脆硬挺、不会像吉利丁那样颤巍巍，且在室温更耐放。"
          },
          {
            "original": "淡奶油 40ml",
            "substitute": "等量全脂牛奶",
            "note": "[进一步减脂] 热量和饱和脂肪更低，奶香稍清淡，但靠希腊酸奶依旧够细腻。"
          },
          {
            "original": "牛奶与希腊酸奶",
            "substitute": "无糖椰浆（稀释）+ 植物酸奶 + 琼脂",
            "note": "[无乳糖/纯素] 转为热带椰香风味，椰浆饱和脂肪较高同样宜控量。"
          }
        ],
        "failures": [
          {
            "issue": "冷藏一夜依然是稀的，完全没凝固",
            "cause": "溶吉利丁时不小心把奶液煮沸破坏胶原结构，或吉利丁用量称错/未泡透。",
            "fix": "本次可作为冰凉香草酸奶浆果饮品喝掉不浪费；下次务必准备温度计或一冒微泡就离火再加胶。"
          },
          {
            "issue": "喝/吃起来有明显白色酸奶颗粒感，像豆花碎",
            "cause": "酸奶直接从冰箱取出过冰，或奶液还滚烫就快速倒入造成局部结块。",
            "fix": "酸奶务必提前回温 15 分钟且缓慢细线冲调；尚未冷藏前用细网筛过滤即可补救大半。"
          },
          {
            "issue": "口感太硬像橡胶果冻，一点不丝滑",
            "cause": "吉利丁放太多（双人 290g 乳液仅需 3.5g 左右）或冷藏过久轻微失水。",
            "fix": "严格用 0.1g 精度秤量取 3.5g 吉利丁粉，并用保鲜膜贴杯口防冷藏风干。"
          },
          {
            "issue": "淋完果酱奶冻表面立刻融塌出水",
            "cause": "浆果酱还未彻底放凉就倒在冷奶冻上。",
            "fix": "吉利丁在 30–35°C 左右就会开始软化融化，务必等果酱完全凉透甚至冷藏过再淋面。"
          }
        ],
        "healthNotes": "【非健康必需品】免烤箱冷藏系轻意式甜点：以高蛋白无糖希腊酸奶替代传统奶冻中超过一半的重淡奶油，保留丝滑微颤感同时降低饱和脂肪，配合整果熬煮浆果酱。 适合偶尔双人晚餐收尾或周末待客；单份仍含约 6–10g 估算添加糖及奶制品脂肪，不可作为日常必需健康食品。",
        "nutritionEstimate": {
          "isEstimated": true,
          "label": "190–250 kcal/人 | 蛋白 9–12g | 纤维 1–2g | 添加糖 6–10g",
          "note": "单人份按 1 杯 160ml 奶冻（含半脂或全脂希腊酸奶 75g + 牛奶 50ml + 淡奶油 20ml + 糖 6–7.5g）+ 浆果酱（糖 0–2.5g）估算，非实验室检测值。 仅供结构参考，非实验室检测值或医疗营养处方。"
        },
        "allergenCodes": [
          "dairy"
        ],
        "allergens": [
          "FDA 9 大过敏原：牛奶（纯牛奶、淡奶油、希腊酸奶）",
          "交叉接触提醒：一般无额外常见交叉接触，选购纯酸奶与吉利丁请留意标签。",
          "其他注意：吉利丁来自猪/牛等动物胶原提取，非素食；若选用蜂蜜调味，严禁 1 岁以下婴儿食用。"
        ],
        "foodSafety": [
          "主要风险：乳制品常温细菌滋生与结构融化；蜂蜜中的肉毒杆菌芽孢（针对 <1 岁婴儿）",
          "温度标准：定型及保存全程 ≤4°C；脱离冷藏室温放置不超过 2 小时（>32°C 环境不超过 1 小时）。",
          "保存期限：加盖密封 ≤4°C 冷藏建议 2–3 天内食完；浆果酱可密封冷藏 4–5 天（用干净勺取用）。",
          "高危人群警示：含蜂蜜版本禁用于 1 岁以下婴儿；请确保全过程使用洁净厨具并保持冷链。"
        ],
        "pairing": [
          "轻甜点非每日健康必需品，建议与双人正餐适量分享，并注意 WHO 游离糖建议（<总能量 10%，<5% 更佳）。"
        ],
        "sources": [
          {
            "title": "The Kitchn — Greek Yogurt Panna Cotta Recipe",
            "url": "https://www.thekitchn.com/greek-yogurt-panna-cotta-recipe-23385732",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "BBC Good Food — Yogurt panna cotta with Hunza apricots & popcorn",
            "url": "https://www.bbcgoodfood.com/recipes/yogurt-panna-cotta-hunza-apricots-popcorn",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "World Health Organization (WHO) — WHO calls on countries to reduce sugars intake among adults and children",
            "url": "https://www.who.int/news/item/04-03-2015-who-calls-on-countries-to-reduce-sugars-intake-among-adults-and-children",
            "note": "已跨源核对双人份配比与技法"
          },
          {
            "title": "Harvard T.H. Chan School of Public Health — Added Sugar in the Diet",
            "url": "https://nutritionsource.hsph.harvard.edu/carbohydrates/added-sugar-in-the-diet/",
            "note": "已跨源核对双人份配比与技法"
          }
        ],
        "crossCheckNote": "交叉比对 The Kitchn 希腊酸奶奶冻（高酸奶占比、离火溶胶、室温酸奶冲调）与 BBC Good Food 酸奶奶冻冷藏定型流程，精准缩比为双人 2 杯规格，减糖并明确标注动物吉利丁属性与“轻甜点非健康必需品”定位。"
      }
    ]
  );
})(window);
