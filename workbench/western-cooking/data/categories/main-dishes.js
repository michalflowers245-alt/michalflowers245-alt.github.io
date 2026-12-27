/**
 * 暖炉厨房 · 汇总演示站数据模块：家常西式主菜（鸡肉 / 鱼 / 蔬菜）
 * 由 scripts/generate_consolidated.py 自只读并行成果自动规范化生成，请勿手动改源目录。
 */
(function (global) {
  'use strict';
  global.WesternKitchenRegistry.registerCategory(
    {
      "id": "main-dishes",
      "group": "main",
      "title": "家常西式主菜（鸡肉 / 鱼 / 蔬菜）",
      "subtitle": "汇总上线 · 6 道两人份（鸡肉 2 · 鱼类 2 · 蔬菜 2）",
      "sceneTag": "平底锅 · 烤箱 · 约会正餐",
      "description": "以国内易购的鸡胸、去骨鸡腿、三文鱼、鳕鱼与时令蔬菜为主角，重点讲透控水、美拉德上色、安全中心温度与清爽少油酱汁。"
    },
    [
      {
        "id": "main-01-lemon-garlic-chicken",
        "order": 1,
        "categoryId": "main-dishes",
        "group": "main",
        "proteinType": "chicken",
        "proteinLabel": "鸡肉",
        "title": "香煎柠檬蒜香鸡胸配锅底清汁",
        "subtitle": "片匀厚度 + 锅底焦化清汁，替代厚重奶油白酱",
        "summary": "用一口普通平底锅解决鸡胸肉“发柴没味道”的痛点：表面吸干上色、加盖焖熟至 74°C，再借锅底焦化层做出微酸明亮的柠檬蒜香清汁。",
        "tags": [
          "高蛋白低脂搭配",
          "一锅快手",
          "少油清汁"
        ],
        "image": "assets/images/dishes/main-01-lemon-garlic-chicken.svg",
        "imageType": "diagram-illustration",
        "imageLabel": "原创教学矢量示意图 · 非实拍照片",
        "servings": "2 人份",
        "prepTime": "10 分钟",
        "cookTime": "14 分钟",
        "restTime": "5 分钟",
        "totalTime": "29 分钟",
        "difficulty": "零基础推荐",
        "cookwareType": "pan",
        "cookwareLabel": "仅需平底锅（带盖）",
        "safeTempShort": "74°C / 165°F",
        "safeTemp": "USDA FSIS 标准：所有禽类最厚处安全最低中心温度为 74°C (165°F)。",
        "overlay": {
          "heatZones": [
            {
              "x": 43,
              "y": 49,
              "r": 12,
              "label": "中高火金黄焦壳位",
              "lx": 25,
              "ly": 17,
              "anchor": "middle"
            }
          ],
          "nutritionZones": [
            {
              "x": 58,
              "y": 27,
              "w": 23,
              "h": 35,
              "label": "深绿高纤维蔬菜"
            },
            {
              "x": 25,
              "y": 31,
              "w": 30,
              "h": 42,
              "label": "瘦蛋白主力"
            }
          ],
          "donenessCues": [
            {
              "x": 41,
              "y": 58,
              "label": "切厚片看汁水：中心74°C",
              "lx": 43,
              "ly": 86,
              "anchor": "middle"
            },
            {
              "x": 58,
              "y": 66,
              "label": "锅底琥珀清汁轻挂",
              "lx": 79,
              "ly": 80,
              "anchor": "middle"
            }
          ]
        },
        "timeline": [
          {
            "phase": "片平控水腌制",
            "minutes": 10,
            "heat": "室温备菜",
            "heatLevel": "prep"
          },
          {
            "phase": "单面上色定型",
            "minutes": 4,
            "heat": "中高火",
            "heatLevel": "high"
          },
          {
            "phase": "翻面加盖焖熟",
            "minutes": 6,
            "heat": "中小火",
            "heatLevel": "mid"
          },
          {
            "phase": "离火静置锁汁",
            "minutes": 5,
            "heat": "静置（同步收汁）",
            "heatLevel": "rest"
          },
          {
            "phase": "锅底柠檬蒜香汁",
            "minutes": 4,
            "heat": "中火微沸",
            "heatLevel": "mid"
          }
        ],
        "ingredients": [
          {
            "group": "主料（2 人份）",
            "items": [
              {
                "name": "去皮鸡胸肉",
                "amount": "320g（2 小块）",
                "note": "盒马/超市常见规格，较厚时水平对半片平至 1.5–1.8 cm 均匀厚度"
              },
              {
                "name": "海盐 / 食盐",
                "amount": "3g（约 1/2 茶匙）",
                "note": "两面均匀薄撒"
              },
              {
                "name": "现磨黑胡椒",
                "amount": "1g（约 1/3 茶匙）",
                "note": "最后少量补撒更香"
              },
              {
                "name": "精炼橄榄油 / 菜籽油",
                "amount": "10ml（2 茶匙）",
                "note": "耐煎烟点比冷榨油更稳定"
              }
            ]
          },
          {
            "group": "蔬菜配菜",
            "items": [
              {
                "name": "西蓝花苗 / 普通西蓝花",
                "amount": "200g",
                "note": "切小朵并沥干水分，煎完鸡肉同锅加两勺水焖熟"
              }
            ]
          },
          {
            "group": "柠檬蒜香锅底清汁",
            "items": [
              {
                "name": "大蒜",
                "amount": "3 瓣（约 12g）",
                "note": "切细末，别切太碎以免下锅秒焦"
              },
              {
                "name": "黄柠檬",
                "amount": "1 个",
                "note": "挤汁 15ml + 擦少许黄皮屑（避开白色苦层）+ 2 薄片装饰"
              },
              {
                "name": "低钠鸡高汤 / 温水",
                "amount": "100ml",
                "note": "核对高汤配料表钠含量与过敏原"
              },
              {
                "name": "无盐黄油（可选）",
                "amount": "8g（约一小拇指块）",
                "note": "离火融化乳化增亮；忌乳制品可换 5ml 特级初榨橄榄油"
              },
              {
                "name": "新鲜百里香",
                "amount": "2 枝",
                "note": "或干意式混合香草 1/2 茶匙"
              }
            ]
          }
        ],
        "tools": {
          "essential": [
            "24–28cm 平底不粘锅或不锈钢锅（带盖）",
            "厨房纸巾",
            "菜刀与生熟分开案板",
            "夹子或锅铲",
            "木铲/硅胶铲（刮锅底用）"
          ],
          "optional": [
            "速读探针食物温度计（强烈推荐）",
            "细孔擦丝器（擦柠檬皮屑）"
          ],
          "alternative": "没有带盖平底锅时，可用耐高温大平盘临时盖住锅口代替焖熟；用不锈钢锅煎出的焦化层（Fond）最香，用不粘锅也能完成但焦化层稍浅。"
        },
        "steps": [
          {
            "title": "片匀厚度并彻底拍干",
            "heat": "备菜",
            "time": "10 分钟",
            "detail": "鸡胸肉若一头厚一头薄，用菜刀从厚侧水平片平，或垫保鲜膜用擀面杖轻敲至全片约 1.5–1.8 cm。两面用厨房纸压干水分（切勿用水龙头冲洗生鸡肉！），均匀撒 3g 盐和黑胡椒。同步切好蒜末、擦柠檬皮屑、挤好柠檬汁。",
            "cue": "肉面干爽不反光、厚度接近才不会边缘老而中间生。"
          },
          {
            "title": "中高火单面上色定型",
            "heat": "中高火",
            "time": "3–4 分钟",
            "detail": "平底锅烧热后倒入 10ml 油，油面微微起波纹时放入鸡胸肉。前 3 分钟不要来回推动或翻面，让表面蛋白质与糖分发生美拉德反应形成焦香层。",
            "cue": "边缘一圈变白且底部呈深金黄色、轻推能自然脱离锅底即可翻面。"
          },
          {
            "title": "翻面转中小火加盖焖熟",
            "heat": "中小火",
            "time": "5–6 分钟",
            "detail": "翻面后立刻转中小火，盖上锅盖利用内部水汽温柔焖透鸡胸肉，同时放入西蓝花苗在锅边（加 1–2 汤匙清水同焖最后 3 分钟）。",
            "cue": "探针插入鸡胸肉最厚处接近并达到 74°C (165°F) 即取出；勿死等“再多煎两分钟”。"
          },
          {
            "title": "移出静置锁住肉汁",
            "heat": "离火静置",
            "time": "5 分钟",
            "detail": "将鸡胸肉盛到温热的干净熟食盘中松松静置 5 分钟（不要放回装过生肉的盘子！），期间让内部肌纤维回缩、肉汁重新分布。利用这 5 分钟同步做锅底清汁。",
            "cue": "刚出锅直接切会流满案板汤汁，静置后切面更湿润。"
          },
          {
            "title": "刮起焦化层做柠檬蒜香清汁",
            "heat": "中火微沸",
            "time": "3–4 分钟",
            "detail": "保留锅底余油和浅褐色焦化层，转中小火下蒜末和百里香炒香 20 秒（别炒焦），倒入 100ml 高汤/温水，用木铲刮松锅底焦化层。微沸收汁至约剩一半量，加入柠檬汁和静置盘里的鸡肉清汁，关火后搅入 8g 冷黄油（或 5ml 橄榄油）晃匀乳化。",
            "cue": "酱汁呈清亮琥珀色、能轻轻挂在勺背即可淋在斜切鸡胸上。"
          }
        ],
        "doneness": {
          "probe": "将速读温度计斜插进最厚处中心（避开锅底热源）：读数须达 74°C (165°F) 即可安全食用。若你使用较厚带皮鸡胸先煎后烤，通常在 68°C–70°C 取出盖锡纸依靠余热也有可能升至 74°C，但对新手来说直接测到 74°C 最稳妥安全。",
          "visual": [
            "没有温度计时，切开最厚位置观察：整个横切面应完全不透明、呈均匀瓷白，没有任何粉红或果冻状半透明生肉。",
            "用叉尖或刀尖轻压切口，渗出的肉汁应清澈透明，不带血色浑浊。",
            "熟度刚好的鸡胸肉用手指轻按富有弹性，不会像生肉那样一按塌陷，也不会像煮过头那样发硬像木塞。"
          ]
        },
        "substitutions": [
          {
            "original": "去皮鸡胸肉",
            "substitute": "去皮去骨鸡腿肉",
            "note": "鸡腿脂肪略高一点但容错率极高，煎烤更不容易柴。"
          },
          {
            "original": "无盐黄油（8g）",
            "substitute": "特级初榨橄榄油（5ml）",
            "note": "乳糖不耐受或乳制品过敏者适用，同样柔和增亮。"
          },
          {
            "original": "低钠鸡高汤",
            "substitute": "温水 + 1 小撮盐 + 少许蒜粉",
            "note": "避免市售浓汤宝过咸或引入大豆/麸质过敏原。"
          },
          {
            "original": "新鲜百里香",
            "substitute": "干牛至 / 迷迭香 / 欧芹碎",
            "note": "干香草香气浓缩，用量减半并在下蒜时一起激活香味。"
          }
        ],
        "failures": [
          {
            "issue": "鸡胸肉切开外干内柴，像嚼纸",
            "cause": "厚度不均或反复煎太久超过 78–80°C",
            "fix": "下锅前必须片匀至 1.5–1.8 cm；翻面后加盖中小火并用温度计盯着 74°C 出锅。若已煎柴，切成细丝拌进暖沙拉或意面里淋足柠檬清汁缓解干口感。"
          },
          {
            "issue": "外皮已焦黑但里面还是粉红生肉",
            "cause": "全程大火过猛，热来不及传到中心",
            "fix": "上色阶段只用中高火 3–4 分钟，翻面后必须降中小火加盖焖熟；焦黑碎屑倒掉，另起一点油做清汁。"
          },
          {
            "issue": "蒜末发苦、锅底清汁发黑",
            "cause": "下蒜末时锅温太高或炒太久",
            "fix": "煎完鸡肉先离火 20 秒降温，再下蒜末只炒 20 秒闻到香气立刻倒高汤降温。"
          },
          {
            "issue": "酱汁清汤寡水像白水",
            "cause": "水加多了且没收汁/没乳化",
            "fix": "高汤别超过 100ml，开中火蒸发至约一半，最后关火搅入冷黄油或极少量橄榄油摇晃乳化。"
          }
        ],
        "healthNotes": "本菜用 10ml 植物油完成两份鸡胸肉煎制，并用「高汤 + 柠檬汁 + 锅底焦化层」替代常见奶油蘑菇浓酱，减少额外饱和脂肪与多余热量负担，同时搭配深绿色西蓝花补充膳食纤维。以上仅描述烹饪与食材构成事实，不保证特定减重或医疗效果。",
        "allergenCodes": [
          "dairy"
        ],
        "allergens": [
          "可选黄油含乳制品（用橄榄油替代可无乳）",
          "使用成品高汤前请核对是否含大豆 / 小麦麸质 / 芹菜"
        ],
        "foodSafety": [
          "严禁在水龙头下冲洗生鸡胸肉，以免细菌随水花飞溅污染水槽和周围餐具。",
          "生鸡肉处理完后，案板、菜刀与双手须立即用洗洁精和温热水清洗干净，再处理柠檬和西蓝花。",
          "盛放煎熟鸡胸肉必须换干净新盘子，绝不放回腌制过生肉的旧盘。",
          "未吃完的熟鸡肉需在 2 小时内密封冷藏，复热至中心 74°C (165°F) 再食用。"
        ],
        "pairing": [
          "主食搭配：少量全麦法棍切片蘸锅底柠檬蒜香清汁，或半碗杂粮饭 / 藜麦（见本汇总站「意面与全谷物主食」6 道）。",
          "前菜/配菜：油醋汁小番茄芝麻菜沙拉（见本汇总站「轻食沙拉」2 道）。"
        ],
        "sources": [
          {
            "title": "Serious Eats — Easy Pan-Seared Chicken Breasts With White Wine and Fines Herbes Pan Sauce",
            "url": "https://www.seriouseats.com/easy-pan-seared-chicken-breast-white-wine-fines-herbes-pan-sauce-food-lab-recipe",
            "note": "参考鸡胸控水煎上色、离火静置与利用锅底焦化层（Fond）制作快手清汁的原理；本教程简化为无酒精、少黄油家常版。"
          },
          {
            "title": "USDA FSIS — Safe Minimum Internal Temperature Chart",
            "url": "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart",
            "note": "核对禽类最低安全中心温度 74°C (165°F) 及测温规范。"
          },
          {
            "title": "FoodSafety.gov — Safe Minimum Internal Temperatures",
            "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures",
            "note": "交叉核对鸡肉熟度与静置卫生准则。"
          }
        ],
        "categoryTitle": "家常西式主菜（鸡肉 / 鱼 / 蔬菜）",
        "totalMinutes": 29,
        "dietStyle": "protein",
        "nutritionEstimate": null
      },
      {
        "id": "main-02-rosemary-mustard-thighs",
        "order": 2,
        "categoryId": "main-dishes",
        "group": "main",
        "proteinType": "chicken",
        "proteinLabel": "鸡肉",
        "title": "迷迭香蜂蜜芥末烤鸡腿配彩椒与小土豆",
        "subtitle": "一盘端零油烟，容错率最高的约会懒人主菜",
        "summary": "去骨鸡腿肉搭配耐熟小土豆、甜彩椒与紫洋葱，刷上清爽比例的蜂蜜第戎芥末釉。一盘推进烤箱/空气炸锅，几乎不盯火就能端出满屋香气的两人晚餐。",
        "tags": [
          "一盘端省洗锅",
          "高容错不柴",
          "自带主食碳水"
        ],
        "image": "assets/images/dishes/main-02-rosemary-mustard-thighs.svg",
        "imageType": "diagram-illustration",
        "imageLabel": "原创教学矢量示意图 · 非实拍照片",
        "servings": "2 人份",
        "prepTime": "12 分钟",
        "cookTime": "26 分钟",
        "restTime": "5 分钟",
        "totalTime": "43 分钟",
        "difficulty": "零基础推荐",
        "cookwareType": "oven",
        "cookwareLabel": "烤箱 / 空气炸锅",
        "safeTempShort": "74°C+ / 165°F+",
        "safeTemp": "USDA FSIS 标准：鸡腿最厚处安全最低中心温度为 74°C (165°F)；75–80°C 口感依然多汁软嫩。",
        "overlay": {
          "heatZones": [
            {
              "x": 40,
              "y": 40,
              "r": 12,
              "label": "最后6分钟刷釉防焦",
              "lx": 24,
              "ly": 15,
              "anchor": "middle"
            }
          ],
          "nutritionZones": [
            {
              "x": 14,
              "y": 55,
              "w": 32,
              "h": 28,
              "label": "带皮小土豆慢碳水"
            },
            {
              "x": 58,
              "y": 24,
              "w": 28,
              "h": 52,
              "label": "彩椒洋葱抗氧化蔬果"
            }
          ],
          "donenessCues": [
            {
              "x": 43,
              "y": 50,
              "label": "测最厚处≥74°C",
              "lx": 43,
              "ly": 86,
              "anchor": "middle"
            }
          ]
        },
        "timeline": [
          {
            "phase": "切块拌油与调釉",
            "minutes": 12,
            "heat": "室温备菜",
            "heatLevel": "prep"
          },
          {
            "phase": "土豆垫烤预熟",
            "minutes": 8,
            "heat": "200°C 高温",
            "heatLevel": "high"
          },
          {
            "phase": "同烤鸡腿与蔬菜",
            "minutes": 12,
            "heat": "200°C 热风",
            "heatLevel": "high"
          },
          {
            "phase": "刷蜂蜜芥末釉收色",
            "minutes": 6,
            "heat": "190°C 降温防焦",
            "heatLevel": "mid"
          },
          {
            "phase": "出炉静置增香",
            "minutes": 5,
            "heat": "离火静置",
            "heatLevel": "rest"
          }
        ],
        "ingredients": [
          {
            "group": "主料（2 人份）",
            "items": [
              {
                "name": "去骨鸡腿肉（带皮或去皮均可）",
                "amount": "360g（约 2 块）",
                "note": "选带皮版本会自然逼出油脂烤香表皮；追求更低油可选去皮"
              },
              {
                "name": "小土豆",
                "amount": "220g（约 5–6 颗）",
                "note": "洗净带皮切 2.5 cm 滚刀块，别切太大以免鸡熟土豆还硬"
              },
              {
                "name": "红 / 黄彩椒",
                "amount": "1 个（约 180g）",
                "note": "去籽切 3 cm 方块"
              },
              {
                "name": "紫洋葱",
                "amount": "半个（约 80g）",
                "note": "切粗瓣保留焦脆边缘"
              }
            ]
          },
          {
            "group": "蜂蜜芥末釉与调味",
            "items": [
              {
                "name": "第戎芥末酱 / 颗粒芥末酱",
                "amount": "15g（1 汤匙）",
                "note": "不要误用呛鼻绿芥末（山葵）！"
              },
              {
                "name": "蜂蜜",
                "amount": "10g（约 2 茶匙）",
                "note": "控糖少甜，仅用于提亮焦糖风味"
              },
              {
                "name": "特级初榨橄榄油",
                "amount": "12ml（分两份用）",
                "note": "蔬菜 8ml + 鸡腿/釉汁 4ml"
              },
              {
                "name": "黄柠檬汁",
                "amount": "10ml（2 茶匙）",
                "note": "平衡蜂蜜甜味与鸡皮油脂"
              },
              {
                "name": "大蒜末",
                "amount": "2 瓣",
                "note": "混入釉酱，后半段刷上防焦"
              },
              {
                "name": "新鲜迷迭香",
                "amount": "1 枝（切碎）",
                "note": "或干迷迭香 1/2 茶匙，用量宁少勿多防发苦"
              },
              {
                "name": "盐 / 现磨黑胡椒",
                "amount": "3.5g / 1.5g",
                "note": "鸡腿与蔬菜分开撒均匀"
              }
            ]
          }
        ],
        "tools": {
          "essential": [
            "烤箱与烤盘（或空气炸锅）",
            "烘焙纸",
            "拌菜大碗",
            "小碗与勺/硅胶刷",
            "生熟分开案板与刀"
          ],
          "optional": [
            "速读探针食物温度计"
          ],
          "alternative": "没有烤箱？① 空气炸锅分两批或用大炸篮 190°C 烤，土豆先炸 8 分钟再下鸡腿与彩椒；② 仅用平底锅时，鸡腿煎至金黄盛出，余油煎小土豆加盖焖软后再下彩椒与鸡腿回锅刷釉焖 3 分钟。"
        },
        "steps": [
          {
            "title": "预热烤箱并切匀食材大小",
            "heat": "烤箱预热 200°C",
            "time": "12 分钟",
            "detail": "烤箱提前上下火或热风 200°C 预热，烤盘铺烘焙纸。小土豆洗净擦干切 2.5 cm 小块，彩椒与紫洋葱切大块。小碗里把第戎芥末、蜂蜜、柠檬汁、蒜末和 4ml 橄榄油拌成顺滑釉酱备用。鸡腿肉拍干水分，两面抹盐、黑胡椒与迷迭香。",
            "cue": "土豆先单独用 4ml 橄榄油和少许盐拌匀，准备提前进炉。"
          },
          {
            "title": "耐熟小土豆先行垫烤",
            "heat": "200°C",
            "time": "8 分钟",
            "detail": "先把小土豆单层铺在烤盘上先烤 8 分钟，让表面微干并开始变软。这是避免“鸡肉都熟了土豆还夹生”的关键一步。",
            "cue": "土豆切面微微泛油光即可拉出烤盘进入下一步。"
          },
          {
            "title": "同盘铺开烤鸡腿与彩椒",
            "heat": "200°C",
            "time": "12 分钟",
            "detail": "拉出烤盘，把土豆往两侧拨一拨，中间放鸡腿肉（带皮则皮朝上），空隙处平铺拌好剩余 4ml 油和盐的彩椒与紫洋葱。所有食材尽量单层摊开不堆叠，推入中层烤 12 分钟。",
            "cue": "鸡皮开始紧致微金黄，彩椒边缘出现一点焦糖色。"
          },
          {
            "title": "降温刷蜂蜜芥末釉收色",
            "heat": "190°C",
            "time": "6 分钟",
            "detail": "取出烤盘，把蜂蜜芥末釉均匀刷在鸡腿表面（多余的一点刷在洋葱上）。**温度略降至 190°C** 继续烤 6 分钟，避免蜂蜜高温提前烤黑发苦。",
            "cue": "鸡腿最厚处中心温度达 74°C (165°F) 以上（带皮鸡腿在 75–80°C 更软嫩），小土豆可用叉子轻松戳透。"
          },
          {
            "title": "静置 5 分钟并撇去多余油脂",
            "heat": "离火静置",
            "time": "5 分钟",
            "detail": "烤盘出炉静置 5 分钟后即可连盘上桌或分装两盘。若用带皮鸡腿逼出较多盘底油脂，装盘时可避开底部积油，保留彩椒洋葱烤出的香甜汁液。",
            "cue": "表面琥珀釉色发亮、迷迭香扑鼻而不焦黑。"
          }
        ],
        "doneness": {
          "probe": "将温度计插入鸡腿肉最厚中心（若带骨切勿抵住骨头）。安全底线为 74°C (165°F)；去骨鸡腿肌间油脂比鸡胸丰富，烤到 76–80°C 依然汁水充沛且口感更柔滑。",
          "visual": [
            "用小刀划开鸡腿最厚处查看：肉色均匀不透粉，切面渗出清澈肉汁而非红褐浑浊液体。",
            "用筷子或餐叉扎小土豆最大的一块：能顺畅扎穿无明显硬芯阻力即熟。",
            "若蜂蜜釉层出现深黑泡点，立刻取出并用纸巾轻吸焦斑，以免带苦味。"
          ]
        },
        "substitutions": [
          {
            "original": "第戎芥末酱",
            "substitute": "颗粒法式芥末酱或无糖苹果醋 + 少量黑胡椒",
            "note": "如对芥末敏感，可改用「柠檬蒜香迷迭香」干腌版跳过芥末。"
          },
          {
            "original": "蜂蜜（10g）",
            "substitute": "枫糖浆或直接省略",
            "note": "省略糖分同样香脆，风味偏咸鲜草本。"
          },
          {
            "original": "小土豆",
            "substitute": "贝贝南瓜块 / 胡萝卜块 / 熟鹰嘴豆",
            "note": "换南瓜块可与鸡肉同时入炉，无需提前垫烤 8 分钟。"
          },
          {
            "original": "迷迭香",
            "substitute": "百里香或干牛至",
            "note": "新鲜迷迭香较呛口，不爱松木味可换百里香。"
          }
        ],
        "failures": [
          {
            "issue": "鸡腿表面釉酱发黑变苦",
            "cause": "一开始就把蜂蜜刷上去，高温长时间烤焦糖分",
            "fix": "务必在最后 6 分钟才刷蜂蜜芥末釉，并把炉温降到 190°C。"
          },
          {
            "issue": "彩椒和洋葱软趴趴出一盘水",
            "cause": "烤盘太小把菜全堆在一起变成闷蒸",
            "fix": "尽量用大烤盘铺平留空隙；若烤盘小，宁可把土豆和蔬菜分两盘或两批烤。"
          },
          {
            "issue": "鸡肉熟了但小土豆中心硬邦邦",
            "cause": "土豆切太大且与鸡肉同时入炉",
            "fix": "切 2.5 cm 以内的小块并提前单独烤 8 分钟；已夹生时把鸡腿先夹出静置，土豆单独回烤 6–8 分钟。"
          }
        ],
        "healthNotes": "一盘同时包含优质动物蛋白（鸡腿）、复合碳水（带皮小土豆）与多色蔬菜（彩椒/紫洋葱），减少额外另炒配菜和重复刷油。蜂蜜总量克制在两人共 10g，装盘时可撇去烤出的多余鸡油，口感香浓不腻。仅说明客观做法与食材结构，不承诺减脂疗效。",
        "allergenCodes": [],
        "allergens": [
          "含芥末（欧盟列为主要过敏原，部分人敏感）",
          "核对成品第戎芥末酱标签是否含亚硫酸盐 / 大豆",
          "默认不含乳制品、鱼类、坚果、花生与麸质"
        ],
        "foodSafety": [
          "刷过生鸡肉表面的剩余釉酱绝不能直接淋在烤熟的食物上，须丢弃或彻底煮沸后再用。",
          "处理完生鸡腿后清洗双手、剪刀与接触表面；生熟分开摆盘。",
          "烤盘刚出炉温度极高，请戴厚隔热手套平稳端出，远离桌边。",
          "若分次复热食用，需确保鸡腿与土豆中心重新达到 74°C (165°F)。"
        ],
        "pairing": [
          "因为本道菜已自带小土豆主食，建议只需搭配一碗清脆绿叶沙拉或清爽西式蔬菜清汤即可成餐。"
        ],
        "sources": [
          {
            "title": "BBC Good Food — Lemon & Herb Chicken Traybake with Butter Beans & Potato Wedges",
            "url": "https://www.bbcgoodfood.com/recipes/lemon-herb-chicken-traybake-with-butter-beans-potato-wedges",
            "note": "参考一盘端鸡肉与耐熟主食（土豆角）分步入炉烘烤的家常结构。"
          },
          {
            "title": "BBC Good Food — Za'atar & Lemon Chicken Traybake",
            "url": "https://www.bbcgoodfood.com/recipes/zaatar-lemon-chicken-traybake",
            "note": "核对 200°C 级烤盘热量分布与蔬菜单层上色的控水技巧。"
          },
          {
            "title": "FoodSafety.gov — Safe Minimum Internal Temperatures",
            "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures",
            "note": "核对鸡腿最低安全中心温度 74°C (165°F)。"
          }
        ],
        "categoryTitle": "家常西式主菜（鸡肉 / 鱼 / 蔬菜）",
        "totalMinutes": 43,
        "dietStyle": "protein",
        "nutritionEstimate": null
      },
      {
        "id": "main-03-crispy-skin-salmon",
        "order": 3,
        "categoryId": "main-dishes",
        "group": "main",
        "proteinType": "fish",
        "proteinLabel": "鱼类",
        "title": "脆皮香煎三文鱼配柠檬莳萝酸奶酱与芦笋",
        "subtitle": "90% 时间留在鱼皮面慢煎，希腊酸奶酱取代重蛋黄酱",
        "summary": "掌握“彻底吸干水分 + 下锅轻压 15 秒 + 鱼皮朝上装盘”三个动作，在家就能煎出咔嚓作响的脆皮与湿润不柴的粉嫩鱼肉，搭配清爽柠檬莳萝希腊酸奶酱解腻提鲜。",
        "tags": [
          "约会仪式感",
          "22分钟快手",
          "酸奶轻酱汁"
        ],
        "image": "assets/images/dishes/main-03-crispy-skin-salmon.svg",
        "imageType": "diagram-illustration",
        "imageLabel": "原创教学矢量示意图 · 非实拍照片",
        "servings": "2 人份",
        "prepTime": "10 分钟",
        "cookTime": "10 分钟",
        "restTime": "2 分钟",
        "totalTime": "22 分钟",
        "difficulty": "家常进阶",
        "cookwareType": "pan",
        "cookwareLabel": "仅需平底锅",
        "safeTempShort": "63°C / 145°F",
        "safeTemp": "USDA FSIS 标准：鱼类安全最低中心温度为 63°C (145°F)，或肉质完全不透明且用叉轻拨成瓣状。",
        "overlay": {
          "heatZones": [
            {
              "x": 34,
              "y": 40,
              "r": 12,
              "label": "鱼皮朝下轻压15秒",
              "lx": 24,
              "ly": 15,
              "anchor": "middle"
            }
          ],
          "nutritionZones": [
            {
              "x": 52,
              "y": 61,
              "w": 30,
              "h": 19,
              "label": "希腊酸奶替代蛋黄酱"
            },
            {
              "x": 64,
              "y": 24,
              "w": 22,
              "h": 33,
              "label": "余油快煎芦笋"
            }
          ],
          "donenessCues": [
            {
              "x": 45,
              "y": 63,
              "label": "侧面变色至3/4再翻面",
              "lx": 30,
              "ly": 86,
              "anchor": "middle"
            }
          ]
        },
        "timeline": [
          {
            "phase": "鱼皮吸干与调酱",
            "minutes": 10,
            "heat": "室温备菜",
            "heatLevel": "prep"
          },
          {
            "phase": "鱼皮面慢煎定型",
            "minutes": 6,
            "heat": "中高转中小火",
            "heatLevel": "high"
          },
          {
            "phase": "翻面轻吻收熟",
            "minutes": 1,
            "heat": "中小火",
            "heatLevel": "mid"
          },
          {
            "phase": "余油煎芦笋",
            "minutes": 3,
            "heat": "中火",
            "heatLevel": "mid"
          },
          {
            "phase": "鱼皮朝上装盘",
            "minutes": 2,
            "heat": "离火静置",
            "heatLevel": "rest"
          }
        ],
        "ingredients": [
          {
            "group": "主料与配菜（2 人份）",
            "items": [
              {
                "name": "带皮三文鱼排",
                "amount": "2 块（共约 320g）",
                "note": "每块 150–170g、厚度约 2.5 cm，提前确认拔清鱼刺"
              },
              {
                "name": "绿芦笋",
                "amount": "200g",
                "note": "手掰去底部发硬老根，洗净彻底擦干"
              },
              {
                "name": "菜籽油 / 精炼橄榄油",
                "amount": "10ml（2 茶匙）",
                "note": "耐高温中性油优先，不易冒烟"
              },
              {
                "name": "海盐 / 黑胡椒",
                "amount": "2.5g / 1g",
                "note": "临下锅前再撒，避免提前出水"
              }
            ]
          },
          {
            "group": "柠檬莳萝希腊酸奶酱",
            "items": [
              {
                "name": "无糖原味希腊酸奶",
                "amount": "80g",
                "note": "质地浓稠，清爽替代塔塔酱/蛋黄酱"
              },
              {
                "name": "黄柠檬汁 + 皮屑",
                "amount": "10ml + 少许",
                "note": "另留 2 块柠檬角挤汁上桌"
              },
              {
                "name": "新鲜莳萝（Dill）",
                "amount": "5g（切碎）",
                "note": "买不到可换欧芹或极少量小葱青叶"
              },
              {
                "name": "大蒜蓉",
                "amount": "1/2 小瓣",
                "note": "压泥提味，怕冲可减半或用蒜粉"
              },
              {
                "name": "海盐",
                "amount": "1g",
                "note": "拌匀后冷藏待用"
              }
            ]
          }
        ],
        "tools": {
          "essential": [
            "平底不粘锅 / 不锈钢锅 / 铸铁锅",
            "柔韧平铲（煎鱼铲优先）",
            "厨房纸巾",
            "小碗与勺",
            "生熟分开案板"
          ],
          "optional": [
            "拔刺镊子",
            "速读探针食物温度计"
          ],
          "alternative": "如果不粘锅涂层已磨损，建议优先用预热充足的薄底不锈钢锅或换干净不粘锅；鱼肉娇嫩，没有烤盘需求，一口平底锅即可完成全部。"
        },
        "steps": [
          {
            "title": "彻底擦干鱼皮并提前拌好酸奶酱",
            "heat": "备菜",
            "time": "10 分钟",
            "detail": "先把希腊酸奶、柠檬汁、柠檬皮屑、莳萝碎、蒜蓉与 1g 盐拌匀放冰箱冷藏。再用厨房纸反复按压吸干三文鱼正反两面，尤其是**鱼皮表面**；可以在鱼皮面浅划 2–3 刀（只划透皮不切深肉）防止受热卷曲。下锅前 1 分钟再撒盐与黑胡椒。",
            "cue": "鱼皮摸起来干爽发哑光，这是能否煎脆的核心前提。"
          },
          {
            "title": "热油下锅，立刻轻压 15 秒",
            "heat": "中高火 → 中火",
            "time": "第 1 分钟",
            "detail": "中大火烧热平底锅，倒入 10ml 油，油面发亮微微波动时放入三文鱼（**鱼皮朝下**）。立刻用锅铲背面均匀轻压鱼背约 15 秒，让收缩的鱼皮全程平贴热锅底，随即转中火/中小火。",
            "cue": "听到均匀绵密的滋滋声且没有剧烈黑烟说明油温正好。"
          },
          {
            "title": "耐心停在鱼皮面慢煎 80–90% 时间",
            "heat": "中小火",
            "time": "5–6 分钟",
            "detail": "煎制期间**忍住不要翻动**！用视线观察三文鱼侧面：不透明的浅粉红色会从底部缓缓向上爬升。同时蛋白质煎熟后会自然从锅底松开。",
            "cue": "侧面变色升至总高度约 3/4、轻铲边缘鱼皮轻松脱落且发出脆响，就是翻面信号。"
          },
          {
            "title": "翻面轻煎 45–60 秒收熟",
            "heat": "中小火",
            "time": "1 分钟",
            "detail": "用鱼铲稳稳翻面，肉面只需短暂煎 45–60 秒至微金色、中心达到 63°C (145°F) 立即取出。**注意装盘时务必鱼皮朝上**，避免鱼肉蒸汽闷软脆皮。",
            "cue": "切面温润呈瓣状不生冷，表面几乎不渗出大量白色凝固蛋白（渗太多说明火力偏大煎老了）。"
          },
          {
            "title": "余油快煎芦笋并摆盘",
            "heat": "中火",
            "time": "3 分钟",
            "detail": "利用锅里逼出的三文鱼油脂直接下芦笋，撒一小撮盐和黑胡椒晃煎 2–3 分钟至翠绿脆嫩。盘底先抹一勺冷藏酸奶酱，摆芦笋，最后放上**鱼皮朝上**的三文鱼排与柠檬角。",
            "cue": "趁热立即上桌，脆皮效果最好。"
          }
        ],
        "doneness": {
          "probe": "将探针斜插进鱼排最厚位置：USDA FSIS 推荐鱼类安全最低中心温度为 63°C (145°F)。三文鱼达到 63°C 时仍具柔和弹性，避免为了追求极脆皮把鱼肉一路煎到 70°C 以上而发干。",
          "visual": [
            "侧面颜色由下往上变为均匀不透明的浅粉色，最中心没有明显透明生肉芯。",
            "用餐叉轻拨侧面鱼肉，肉瓣能顺畅沿着白色筋膜纹理层层分开。",
            "关于常见“白色蛋白凝结物（Albumin）”：它是受热挤压析出的无害可食用鱼蛋白，通常在温度过猛或过熟时大量冒出，并不代表坏掉。"
          ]
        },
        "substitutions": [
          {
            "original": "无糖希腊酸奶",
            "substitute": "柠檬汁 + 特级初榨橄榄油 + 莳萝香草清汁",
            "note": "乳制品过敏者适用，同样清爽解腻。"
          },
          {
            "original": "新鲜莳萝",
            "substitute": "欧芹 / 欧式香草碎 / 细香葱青叶",
            "note": "味道更柔和，普通菜场容易买到。"
          },
          {
            "original": "带皮三文鱼",
            "substitute": "带皮海鲈鱼或虹鳟鱼排",
            "note": "厚度若较薄（1.5 cm），鱼皮面煎 3–4 分钟即可。"
          },
          {
            "original": "绿芦笋",
            "substitute": "四季豆 / 西蓝花苗 / 荷兰豆",
            "note": "同样用余油快煎 2–3 分钟保持脆绿。"
          }
        ],
        "failures": [
          {
            "issue": "翻面时鱼皮黏在锅底被撕烂",
            "cause": "油温不够、鱼皮没擦干，或时间没到硬铲",
            "fix": "耐心等鱼皮油脂逼出并脆化后再铲，它会自动释放；新手先用状态良好的不粘锅练习最稳妥。"
          },
          {
            "issue": "鱼皮还没脆，鱼肉已经干老发柴",
            "cause": "反复两面翻煎，或火力太小在锅里憋蒸太久",
            "fix": "坚持 90% 时间都在鱼皮面、只翻面 1 次；如果鱼肉冒大量白浆，立刻降低火力检查温度。"
          },
          {
            "issue": "端上桌五分钟脆皮就变软了",
            "cause": "把鱼皮压在盘底或浇了酸奶酱在皮上",
            "fix": "酸奶酱抹在盘底或鱼肉旁，三文鱼永远“鱼皮朝上”并尽快上桌。"
          }
        ],
        "healthNotes": "鱼类（尤其油脂较丰润的三文鱼）是日常优质蛋白与不饱和脂肪酸（包括 Omega-3）的常见食物来源之一（参见 NHS 鱼类营养说明）；本配方用无糖希腊酸奶搭配柠檬汁替代常见高油蛋黄酱/奶油酱，减少额外油脂与糖分，配菜芦笋提供膳食纤维。不作具体疾病预防或治疗承诺。",
        "allergenCodes": [
          "dairy",
          "fish"
        ],
        "allergens": [
          "含鱼类（三文鱼）",
          "酸奶酱含乳制品（改用柠檬橄榄油汁可去乳）"
        ],
        "foodSafety": [
          "买回的冷冻三文鱼须提前放入冰箱冷藏室解冻，切勿在室温台面久放；不建议在水龙头下冲洗生鱼。",
          "生鱼与即食酸奶酱、柠檬片务必分开案板与刀具处理，避免交叉污染。",
          "家用烹饪建议熟透至 63°C (145°F)，尤其家中成员若为孕妇、长者或免疫力较弱人群更不宜追求半生口感。",
          "自制酸奶酱未吃完请密封冷藏，建议 1–2 天内食用完。"
        ],
        "pairing": [
          "主食搭配：少量烤小土豆角或全麦藜麦沙拉（见本汇总站「意面与全谷物主食」6 道）。",
          "汤品搭配：清爽玉米/蔬菜清汤（见本汇总站「清爽无奶油浓汤」2 道）。"
        ],
        "sources": [
          {
            "title": "Serious Eats — The Food Lab: How to Pan-Fry Salmon Fillets",
            "url": "https://www.seriouseats.com/how-to-pan-fry-salmon-fillets",
            "note": "参考彻底吸干鱼皮、下锅轻压防卷曲、鱼皮面占主导时长与皮朝上装盘的核心原理。"
          },
          {
            "title": "USDA FSIS — Safe Minimum Internal Temperature Chart",
            "url": "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart",
            "note": "核对鱼类最低安全中心温度 63°C (145°F) 标准。"
          },
          {
            "title": "NHS Live Well — Fish and shellfish nutrition",
            "url": "https://www.nhs.uk/live-well/eat-well/food-types/fish-and-shellfish-nutrition/",
            "note": "参考鱼类在均衡饮食中的常见营养特征描述（保持克制不夸大）。"
          }
        ],
        "categoryTitle": "家常西式主菜（鸡肉 / 鱼 / 蔬菜）",
        "totalMinutes": 22,
        "dietStyle": "protein",
        "nutritionEstimate": null
      },
      {
        "id": "main-04-mediterranean-cod-parcel",
        "order": 4,
        "categoryId": "main-dishes",
        "group": "main",
        "proteinType": "fish",
        "proteinLabel": "鱼类",
        "title": "地中海纸包烤鳕鱼配小番茄与西葫芦",
        "subtitle": "法式 en papillote 密封蒸烤，几乎零油烟极低翻车",
        "summary": "用烘焙纸把厚切鳕鱼柳、爆汁圣女果、西葫芦与柠檬片密封装包，送入烤箱靠自身水汽温柔蒸熟。撕开纸包那一刻香气扑鼻，洗锅负担几乎为零。",
        "tags": [
          "零油烟",
          "极低失败率",
          "温和清鲜"
        ],
        "image": "assets/images/dishes/main-04-mediterranean-cod-parcel.svg",
        "imageType": "diagram-illustration",
        "imageLabel": "原创教学矢量示意图 · 非实拍照片",
        "servings": "2 人份",
        "prepTime": "12 分钟",
        "cookTime": "15 分钟",
        "restTime": "2 分钟",
        "totalTime": "29 分钟",
        "difficulty": "零基础推荐",
        "cookwareType": "oven",
        "cookwareLabel": "烤箱 / 空气炸锅",
        "safeTempShort": "63°C / 145°F",
        "safeTemp": "USDA FSIS 标准：鱼类中心温度达 63°C (145°F)，鱼肉雪白不透明、叉拨成瓣状。",
        "overlay": {
          "heatZones": [
            {
              "x": 50,
              "y": 20,
              "r": 9,
              "label": "折边锁密防漏蒸汽",
              "lx": 50,
              "ly": 13,
              "anchor": "middle"
            }
          ],
          "nutritionZones": [
            {
              "x": 24,
              "y": 40,
              "w": 22,
              "h": 32,
              "label": "西葫芦薄片垫底吸汁"
            },
            {
              "x": 56,
              "y": 34,
              "w": 20,
              "h": 34,
              "label": "爆汁小番茄天然酸鲜"
            }
          ],
          "donenessCues": [
            {
              "x": 49,
              "y": 51,
              "label": "避开脸部剪开纸包",
              "lx": 50,
              "ly": 86,
              "anchor": "middle"
            }
          ]
        },
        "timeline": [
          {
            "phase": "切蔬菜与折叠纸包",
            "minutes": 12,
            "heat": "室温备菜",
            "heatLevel": "prep"
          },
          {
            "phase": "密封蒸烤至鼓包",
            "minutes": 15,
            "heat": "200°C 中层",
            "heatLevel": "high"
          },
          {
            "phase": "离火静置泄压",
            "minutes": 2,
            "heat": "防烫静置",
            "heatLevel": "rest"
          }
        ],
        "ingredients": [
          {
            "group": "主料（2 人份，分装 2 包）",
            "items": [
              {
                "name": "真鳕鱼 / 银鳕鱼 / 鲈鱼柳",
                "amount": "300g（2 块，厚 2–2.5 cm）",
                "note": "提前冰箱冷藏室解冻，按压吸干表面冰水"
              },
              {
                "name": "圣女果（樱桃番茄）",
                "amount": "140g",
                "note": "对半切开，烤后自然爆出清甜红汤"
              },
              {
                "name": "西葫芦",
                "amount": "半根（约 150g）",
                "note": "切 3mm 半月薄片，切太厚鱼熟菜还生"
              },
              {
                "name": "大蒜",
                "amount": "2 瓣",
                "note": "切薄片"
              },
              {
                "name": "黄柠檬",
                "amount": "4 薄片",
                "note": "去籽防微苦"
              }
            ]
          },
          {
            "group": "调味与香草",
            "items": [
              {
                "name": "特级初榨橄榄油",
                "amount": "15ml（每包 7.5ml）",
                "note": "锁香并形成清亮地中海汤汁"
              },
              {
                "name": "干白葡萄酒 / 饮用水",
                "amount": "20ml（每包 10ml）",
                "note": "不喝酒用清水 + 几滴柠檬汁等量替代"
              },
              {
                "name": "海盐 / 现磨黑胡椒",
                "amount": "2.5g / 1g",
                "note": "均匀分配进两包"
              },
              {
                "name": "新鲜罗勒或欧芹",
                "amount": "少许（可选）",
                "note": "也可选加 6–8 颗去核黑橄榄增咸香"
              }
            ]
          }
        ],
        "tools": {
          "essential": [
            "两张耐高温烘焙纸（各约 35×40 cm）",
            "烤箱烤盘（或空气炸锅炸篮）",
            "厨房纸巾",
            "厨房剪刀（上桌剪包防烫）"
          ],
          "optional": [
            "速读探针食物温度计"
          ],
          "alternative": "没有烤箱？① 空气炸锅 190°C 烤 11–13 分钟，务必压紧纸边防吹进发热管；② 中式蒸锅/大平底锅垫蒸架，把纸包放盘内大火隔水蒸 9–11 分钟，效果非常接近。"
        },
        "steps": [
          {
            "title": "备好蔬菜与完全吸干鱼柳",
            "heat": "烤箱预热 200°C",
            "time": "12 分钟",
            "detail": "烤箱提前 200°C 预热。圣女果对半切，西葫芦切 3mm 薄片，蒜切片。鳕鱼柳用厨房纸吸干解冻渗出的多余水分，避免蒸完满包腥水。",
            "cue": "鱼柳两面干爽，厚度尽量接近方便同时熟透。"
          },
          {
            "title": "折叠纸包并分层码放",
            "heat": "备菜",
            "time": "3 分钟（计入备菜）",
            "detail": "取两张 35×40 cm 烘焙纸分别对折再展开，在纸的一半侧依次铺西葫芦片 → 对半圣女果 → 少许蒜片，放上鳕鱼柳，均匀撒盐与黑胡椒，摆上 2 片柠檬、香草，淋入橄榄油与 10ml 干白葡萄酒（或清水）。",
            "cue": "四周留出至少 5 cm 空白纸边用于折叠封口。"
          },
          {
            "title": "严密折边锁住蒸汽",
            "heat": "备菜",
            "time": "2 分钟（计入备菜）",
            "detail": "把另一半烘焙纸盖回，从一端开始小段多次重叠翻折成紧密的半月饺子状，最后把尾角折向底部压紧。将两个纸包并排放在烤盘上（避免重叠）。",
            "cue": "轻提晃动不漏液体、边缝紧实不弹开。"
          },
          {
            "title": "中层蒸烤至纸包微微鼓起",
            "heat": "200°C",
            "time": "13–16 分钟",
            "detail": "送入预热好的烤箱中层烤 13–16 分钟。若鱼柳特别厚（超过 3 cm），可延长 2–3 分钟。期间透过玻璃门能看到纸包被内部蒸汽鼓成饱满小枕头。",
            "cue": "时间到立刻出炉，避免久烤让白鱼肉变干硬。"
          },
          {
            "title": "静置后避开脸部安全剪开",
            "heat": "离火静置",
            "time": "2 分钟",
            "detail": "先静置 2 分钟略微泄压。**剪刀开包时切口务必朝向远离自己与伴侣手脸的方向**，小心瞬间冒出的高温蒸汽烫伤！用温度计测中心达 63°C (145°F) 即可端上桌趁热享用原汤。",
            "cue": "雪白鳕鱼轻拨即散成饱满瓣状，汤底清甜酸香。"
          }
        ],
        "doneness": {
          "probe": "剪开纸包侧口后，探针快速插入鱼柳最厚处中心：达 63°C (145°F) 且保持几秒即可食用。",
          "visual": [
            "生鳕鱼半透明灰白；熟透的鳕鱼呈干净明亮的乳白色不透明质感。",
            "用叉尖轻压鱼肉顶部，能够沿着自然纹理毫不费力地分离成大块鱼瓣。",
            "垫底的西葫芦薄片变软微微透明，圣女果皮皱裂开释放出红润茄汁。"
          ]
        },
        "substitutions": [
          {
            "original": "真鳕鱼 / 银鳕鱼",
            "substitute": "去刺龙利鱼柳、巴沙鱼柳或鲜鲈鱼片",
            "note": "较薄鱼片请把烤制时间缩短至 10–12 分钟。"
          },
          {
            "original": "干白葡萄酒（20ml）",
            "substitute": "饮用水 + 半茶匙柠檬汁",
            "note": "零酒精版同样清爽，避开对酒精或亚硫酸盐敏感。"
          },
          {
            "original": "烘焙纸",
            "substitute": "食用级锡纸",
            "note": "锡纸同样可密封，但注意别用强酸柠檬直接长时间包裹锡纸过久，烤 15 分钟内及时食用更稳妥。"
          },
          {
            "original": "西葫芦",
            "substitute": "口蘑薄片 / 细芦笋段 / 嫩菠菜",
            "note": "口蘑鲜味更足，同样需切薄片。"
          }
        ],
        "failures": [
          {
            "issue": "纸包一打开全是浑浊腥水",
            "cause": "冷冻鳕鱼解冻水没吸干，或液体倒太多",
            "fix": "务必提前压干鱼肉表面水分，每包只加 10ml 液体（番茄本身也会出水）。"
          },
          {
            "issue": "鱼肉熟了但蔬菜还脆生生的",
            "cause": "西葫芦切太厚块或叠放太高",
            "fix": "垫底蔬菜一律切 3mm 左右薄片；如果喜欢极软口感，可提前用微波炉叮 1 分钟再入包。"
          },
          {
            "issue": "烤箱里纸包干瘪漏气",
            "cause": "折边太少、没压紧，蒸汽跑光导致鱼变干",
            "fix": "每次折边要小段叠压上一折，把最后封口塞到纸包底下利用食材重量压住。"
          },
          {
            "issue": "撕包瞬间被蒸汽烫到手",
            "cause": "刚出炉立刻正对上方徒手撕开",
            "fix": "先离火静置 2 分钟，再持剪刀朝远离人体的方向轻轻剪开小口放汽。"
          }
        ],
        "healthNotes": "纸包蒸烤属于典型低温差少油烹饪：无需翻炒油烟，每人仅用约 7.5ml 橄榄油就能保留鱼肉本身的鲜嫩汁水与蔬菜本味。鱼肉脂肪比例较低、适合作为晚间轻负担蛋白质主菜；不作任何减重或医疗承诺。",
        "allergenCodes": [
          "fish"
        ],
        "allergens": [
          "含鱼类（鳕鱼等）",
          "若使用干白葡萄酒，可能含微量亚硫酸盐（用清水+柠檬替代即可去除）",
          "默认不含乳制品、坚果、花生、麸质与芝麻"
        ],
        "foodSafety": [
          "冷冻鱼柳必须在冰箱冷藏室解冻，勿室温敞放。",
          "生鱼与柠檬、西葫芦分开案板刀具准备，处理完及时洗手。",
          "空气炸锅中使用烘焙纸务必压紧防纸张上浮接触顶部发热管引起焦糊起火。",
          "出炉剪包严防高温水蒸气烫伤手脸；吃剩的鱼菜 2 小时内密封冷藏，复热至 74°C (165°F)。"
        ],
        "pairing": [
          "主食搭配：烤法棍薄片蘸纸包里的番茄橄榄油清汤非常出彩，也适合搭配一小份意面或杂粮饭。"
        ],
        "sources": [
          {
            "title": "BBC Good Food — Mediterranean Fish Parcels",
            "url": "https://www.bbcgoodfood.com/recipes/mediterranean-fish-parcels",
            "note": "参考地中海小番茄、香草、橄榄油与鱼柳纸包密封烤制的家常比例。"
          },
          {
            "title": "Serious Eats — How to Cook Food En Papillote",
            "url": "https://www.seriouseats.com/how-to-cook-food-en-papillote-packages-vegetables-meat-fish",
            "note": "参考纸包折法密封原理、蒸汽传热与控制蔬菜切片厚度的方法。"
          },
          {
            "title": "FoodSafety.gov — Safe Minimum Internal Temperatures",
            "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures",
            "note": "核对鱼类安全中心温度 63°C (145°F) 标准。"
          }
        ],
        "categoryTitle": "家常西式主菜（鸡肉 / 鱼 / 蔬菜）",
        "totalMinutes": 29,
        "dietStyle": "protein",
        "nutritionEstimate": null
      },
      {
        "id": "main-05-provencal-ratatouille-beans",
        "order": 5,
        "categoryId": "main-dishes",
        "group": "main",
        "proteinType": "veg",
        "proteinLabel": "蔬菜主菜",
        "title": "法式烤普罗旺斯炖菜配白豆",
        "subtitle": "高温烤取代油炸茄子，加白芸豆让素菜真能当主菜",
        "summary": "经典的南法五色蔬菜炖菜改成省事少油的烤盘版：紫茄、西葫芦、彩椒、紫洋葱和爆汁圣女果高温焦化浓缩甜味，最后拌入熟白芸豆补充植物蛋白与饱腹感。",
        "tags": [
          "天然无麸无乳",
          "高纤维饱腹",
          "少油烤制"
        ],
        "image": "assets/images/dishes/main-05-provencal-ratatouille-beans.svg",
        "imageType": "diagram-illustration",
        "imageLabel": "原创教学矢量示意图 · 非实拍照片",
        "servings": "2 人份",
        "prepTime": "15 分钟",
        "cookTime": "32 分钟",
        "restTime": "2 分钟",
        "totalTime": "47 分钟",
        "difficulty": "零基础推荐",
        "cookwareType": "oven",
        "cookwareLabel": "烤箱（可转平底锅版）",
        "safeTempShort": "茄子绵软 · 番茄爆汁",
        "safeTemp": "蔬果类充分冲洗后高温烤至软嫩焦化（210–220°C 共约 32 分钟）；隔夜复热须达 74°C。",
        "overlay": {
          "heatZones": [
            {
              "x": 35,
              "y": 40,
              "r": 11,
              "label": "单层摊开才焦化不水煮",
              "lx": 24,
              "ly": 15,
              "anchor": "middle"
            }
          ],
          "nutritionZones": [
            {
              "x": 56,
              "y": 48,
              "w": 22,
              "h": 26,
              "label": "白芸豆补充植物蛋白"
            },
            {
              "x": 24,
              "y": 46,
              "w": 24,
              "h": 28,
              "label": "多色时令蔬果"
            }
          ],
          "donenessCues": [
            {
              "x": 64,
              "y": 31,
              "label": "圣女果裂开出天然红酱",
              "lx": 76,
              "ly": 16,
              "anchor": "middle"
            }
          ]
        },
        "timeline": [
          {
            "phase": "切块拌油与香草",
            "minutes": 15,
            "heat": "室温备菜",
            "heatLevel": "prep"
          },
          {
            "phase": "高温焦化首段",
            "minutes": 18,
            "heat": "215°C 中层",
            "heatLevel": "high"
          },
          {
            "phase": "拌入白豆收浓汁",
            "minutes": 14,
            "heat": "210°C 中层",
            "heatLevel": "high"
          },
          {
            "phase": "淋黑醋撒鲜罗勒",
            "minutes": 2,
            "heat": "出炉调味",
            "heatLevel": "rest"
          }
        ],
        "ingredients": [
          {
            "group": "五色蔬菜主料（2 人份）",
            "items": [
              {
                "name": "紫茄子",
                "amount": "1 根（约 200g）",
                "note": "切 2 cm 方块（留皮更好保持形状）"
              },
              {
                "name": "西葫芦",
                "amount": "1 根（约 200g）",
                "note": "切 1.5 cm 半月块"
              },
              {
                "name": "红 / 黄彩椒",
                "amount": "1 个（约 160g）",
                "note": "切 2.5 cm 方块"
              },
              {
                "name": "圣女果",
                "amount": "180g",
                "note": "洗净整颗入烤盘，高温自然爆汁形成酱底"
              },
              {
                "name": "紫洋葱",
                "amount": "半个（约 80g）",
                "note": "切块散开"
              },
              {
                "name": "大蒜",
                "amount": "4 瓣",
                "note": "保留外皮轻拍裂（防焦苦，出炉挤出烤蒜泥极香）"
              }
            ]
          },
          {
            "group": "植物蛋白升级与调味",
            "items": [
              {
                "name": "熟白芸豆 / 罐头白豆",
                "amount": "180g（沥干后）",
                "note": "清水冲洗控水后半段拌入；也可用熟鹰嘴豆"
              },
              {
                "name": "特级初榨橄榄油",
                "amount": "20ml（约 1.5 汤匙）",
                "note": "比传统油炸茄子大幅减油"
              },
              {
                "name": "意大利黑醋 / 苹果醋",
                "amount": "10ml（2 茶匙）",
                "note": "出炉趁热拌入，提亮蔬菜甜味"
              },
              {
                "name": "干普罗旺斯香草 / 百里香",
                "amount": "1 茶匙",
                "note": "或干牛至 + 少许迷迭香"
              },
              {
                "name": "海盐 / 现磨黑胡椒",
                "amount": "3g / 1g",
                "note": "分匀拌裹"
              },
              {
                "name": "新鲜罗勒叶",
                "amount": "1 小把",
                "note": "出炉后再手撕撒上，避免烤黑"
              }
            ]
          }
        ],
        "tools": {
          "essential": [
            "大号浅口烤盘或暖陶焗盘",
            "烘焙纸",
            "拌菜大碗",
            "沥水滤网（冲洗白豆）"
          ],
          "optional": [
            "刮刀/铲子（中途翻拌用）"
          ],
          "alternative": "没有烤箱？用深口不粘平底锅/铸铁炖锅，先中火分批把茄子和西葫芦各煎软上色盛出，再用余油炒洋葱彩椒、压破圣女果熬出汁，最后全部倒回加白豆中小火炖 10–12 分钟即可。"
        },
        "steps": [
          {
            "title": "切匀蔬菜并充分裹油",
            "heat": "烤箱预热 215°C",
            "time": "15 分钟",
            "detail": "烤箱提前 215°C 预热。所有蔬菜流水洗净擦干水分（带水烤易蒸烂）。茄子切 2 cm 块、西葫芦 1.5 cm 块、彩椒与洋葱切块，放入大碗中连同整颗圣女果、带皮拍裂的大蒜一起加入 20ml 橄榄油、干香草、盐和黑胡椒彻底翻拌匀。白豆提前沥水冲洗备用。",
            "cue": "每块茄子表面薄薄沾有油光即可，无需汪着油。"
          },
          {
            "title": "单层摊开高温烤出焦糖甜味",
            "heat": "215°C",
            "time": "18 分钟",
            "detail": "把拌好的蔬菜平铺在大烤盘上，**确保尽量单层、彼此留一点透气缝隙**（别堆成小山）。推入中层先烤 18 分钟，期间水分挥发、边缘开始起焦边。",
            "cue": "厨房弥漫香草烤番茄香气，茄子体积略缩小。"
          },
          {
            "title": "翻拌并加入白芸豆续烤",
            "heat": "210°C",
            "time": "12–14 分钟",
            "detail": "拉出烤盘，用铲子把蔬菜翻动均匀，倒入沥干的白芸豆轻轻拌开，让白豆裹上番茄和橄榄油汁。续烤 12–14 分钟至圣女果大量爆裂成柔和浓汁。",
            "cue": "用叉尖扎茄子块已呈奶油般绵软，白豆温热入味但不烂泥。"
          },
          {
            "title": "出炉淋醋、挤烤蒜、撒罗勒",
            "heat": "出炉调味",
            "time": "2 分钟",
            "detail": "取出烤盘，挑出带皮烤蒜轻轻挤出软糯蒜泥拌匀，趁热淋入 10ml 意大利黑醋或苹果醋提鲜，最后手撕新鲜罗勒叶点缀上桌。",
            "cue": "色泽红绿紫黄分明，吃起来酸甜明亮、层次扎实。"
          }
        ],
        "doneness": {
          "probe": "纯植物性蔬菜主菜无需动物肉类中心温度探测；只需确认全部根茎/茄块彻底软透即可。若隔夜冷藏后复热食用，仍应加热至中心 74°C (165°F) 以上滚烫。",
          "visual": [
            "紫茄子块用叉子轻压即可轻松压扁，内心绵软无发白生涩感。",
            "多数圣女果表皮起皱爆开，底部形成明亮的少许红橙色蔬果汁液。",
            "彩椒与洋葱边缘带有局部焦糖褐色，说明实现了烤香而非闷煮。"
          ]
        },
        "substitutions": [
          {
            "original": "熟白芸豆",
            "substitute": "熟鹰嘴豆 / 烘烤嫩豆腐块 / 熟鸡胸丝（非素）",
            "note": "核心目的是补充蛋白质让两人吃得饱，可按喜好灵活切换。"
          },
          {
            "original": "意大利黑醋（Balsamic）",
            "substitute": "苹果醋 / 新鲜柠檬汁",
            "note": "最后一步加酸非常提神，千万别省略。"
          },
          {
            "original": "新鲜罗勒叶",
            "substitute": "新鲜欧芹或少量葱绿",
            "note": "新鲜香草一律出炉后放，保持翠绿清香。"
          },
          {
            "original": "紫茄子",
            "substitute": "口蘑块 / 杏鲍菇块",
            "note": "如果不爱茄子软滑口感，换成菌菇同样好吃吸汁。"
          }
        ],
        "failures": [
          {
            "issue": "烤出来像一盆清汤水煮菜",
            "cause": "烤盘太小蔬菜叠得太厚，水汽散不出去",
            "fix": "换更大烤盘或分两盘摊平；若已出水，把温度调到 220°C 再敞烤 6 分钟收水。"
          },
          {
            "issue": "茄子烤得干瘪像海绵",
            "cause": "切块太小或拌油完全不均",
            "fix": "茄子切 2 cm 以上稍大块；拌油时先倒一半在茄子上抓匀，再放其余耐水蔬菜。"
          },
          {
            "issue": "整体味道偏淡寡",
            "cause": "少加了出炉的酸味（黑醋/柠檬）或盐不够",
            "fix": "试吃一口补一小撮海盐和半勺黑醋，蔬菜天然甜味立刻立体起来。"
          }
        ],
        "healthNotes": "传统普罗旺斯炖菜常需大量油分煎软茄子，本版改用 20ml 橄榄油高温烘烤，保留多色蔬菜风味与口感并显著控制额外用油。加入 180g 熟白芸豆补充植物蛋白和膳食纤维，让一盘素菜也能撑起两人晚餐饱腹感。仅陈述具体配比，不作医疗功效宣称。",
        "allergenCodes": [],
        "allergens": [
          "默认不含 FDA 9 大主要过敏原（天然无麸质、无乳、无鱼、无坚果、无蛋、无芝麻）",
          "若额外撒帕玛森芝士或烤松子，将分别引入乳制品或树坚果"
        ],
        "foodSafety": [
          "所有新鲜蔬果均应在流动清水下仔细冲洗，西葫芦与茄子表面污物须搓洗干净。",
          "罐头白豆打开后请彻底沥水冲洗，如未用完请倒入干净密封盒冷藏，勿连铁罐直接久存。",
          "烤蒜外皮出炉时较烫，略晾 1–2 分钟再挤出蒜肉。",
          "本菜冷藏风味更好，但室温放置不超过 2 小时；再次食用需彻底复热至 74°C (165°F)。"
        ],
        "pairing": [
          "本道菜搭配烤全麦面包片蘸红汤非常经典，也可与香煎鸡胸或脆皮三文鱼拼成“一肉一蔬丰盛约会双拼”。"
        ],
        "sources": [
          {
            "title": "BBC Good Food — Ratatouille",
            "url": "https://www.bbcgoodfood.com/recipes/ratatouille",
            "note": "参考经典普罗旺斯炖菜蔬菜组合、少油处理思路与醋/罗勒收尾调味。"
          },
          {
            "title": "Serious Eats — Traditional Provençal Ratatouille",
            "url": "https://www.seriouseats.com/ratatouille-provence-vegetable-stew-recipe",
            "note": "核对茄子/西葫芦/彩椒避免一锅水煮化并保留各自口感的原则。"
          },
          {
            "title": "CDC — Food Safety",
            "url": "https://www.cdc.gov/food-safety/",
            "note": "参考新鲜蔬果清洗、冷却与剩菜冷藏（2 小时法则）规范。"
          }
        ],
        "categoryTitle": "家常西式主菜（鸡肉 / 鱼 / 蔬菜）",
        "totalMinutes": 47,
        "dietStyle": "veg",
        "nutritionEstimate": null
      },
      {
        "id": "main-06-cauliflower-steak-hummus",
        "order": 6,
        "categoryId": "main-dishes",
        "group": "main",
        "proteinType": "veg",
        "proteinLabel": "蔬菜主菜",
        "title": "烟熏红椒烤花菜排配鹰嘴豆泥",
        "subtitle": "先预热烤盘滋滋上色，丝滑豆泥托底像精致小馆",
        "summary": "选一颗紧实大白花菜沿主茎厚切成两片“素牛排”，刷烟熏红椒橄榄油放进预热滚烫的烤盘，烤至边缘焦香坚果味十足，铺在温润鹰嘴豆泥上配烤爆圣女果，摆盘高级感拉满。",
        "tags": [
          "高颜值摆盘",
          "预热烤盘技法",
          "坚果香气"
        ],
        "image": "assets/images/dishes/main-06-cauliflower-steak-hummus.svg",
        "imageType": "diagram-illustration",
        "imageLabel": "原创教学矢量示意图 · 非实拍照片",
        "servings": "2 人份",
        "prepTime": "15 分钟",
        "cookTime": "26 分钟",
        "restTime": "2 分钟",
        "totalTime": "41 分钟",
        "difficulty": "家常进阶",
        "cookwareType": "oven",
        "cookwareLabel": "烤箱 / 空气炸锅",
        "safeTempShort": "主茎用叉轻松刺入",
        "safeTemp": "高温烤至花朵边缘深焦香、中心粗茎叉刺无硬阻力；常温鹰嘴豆泥须现吃现抹并及时冷藏。",
        "overlay": {
          "heatZones": [
            {
              "x": 40,
              "y": 40,
              "r": 12,
              "label": "保留主茎厚切防散架",
              "lx": 24,
              "ly": 15,
              "anchor": "middle"
            }
          ],
          "nutritionZones": [
            {
              "x": 22,
              "y": 60,
              "w": 54,
              "h": 22,
              "label": "鹰嘴豆泥垫底提供植物蛋白"
            }
          ],
          "donenessCues": [
            {
              "x": 56,
              "y": 47,
              "label": "花茎交叉处能轻松刺穿",
              "lx": 77,
              "ly": 20,
              "anchor": "middle"
            },
            {
              "x": 73,
              "y": 63,
              "label": "圣女果与籽类点缀增脆",
              "lx": 79,
              "ly": 78,
              "anchor": "middle"
            }
          ]
        },
        "timeline": [
          {
            "phase": "切厚片花菜排与刷油",
            "minutes": 15,
            "heat": "烤盘同步预热",
            "heatLevel": "prep"
          },
          {
            "phase": "第一面热盘焦化",
            "minutes": 14,
            "heat": "220°C 高温",
            "heatLevel": "high"
          },
          {
            "phase": "翻面加圣女果同烤",
            "minutes": 12,
            "heat": "215°C 中层",
            "heatLevel": "high"
          },
          {
            "phase": "抹泥装盘撒籽",
            "minutes": 2,
            "heat": "离火摆盘",
            "heatLevel": "rest"
          }
        ],
        "ingredients": [
          {
            "group": "主料与配菜（2 人份）",
            "items": [
              {
                "name": "紧实大白花菜（椰菜花）",
                "amount": "1 颗（约 700–800g）",
                "note": "挑花头紧密不松散的，沿中心茎切出 2 片约 2.5 cm 厚完整“排”，边角散花一同烤熟不浪费"
              },
              {
                "name": "圣女果",
                "amount": "150g",
                "note": "带枝或整颗后半段入炉"
              },
              {
                "name": "特级初榨橄榄油",
                "amount": "18ml",
                "note": "刷面用，让烟熏香料充分贴附"
              }
            ]
          },
          {
            "group": "烟熏香料油",
            "items": [
              {
                "name": "烟熏甜椒粉（Smoked Paprika）",
                "amount": "1 茶匙",
                "note": "无烟熏版可换普通甜椒粉 + 少许孜然粉"
              },
              {
                "name": "蒜粉",
                "amount": "1/2 茶匙",
                "note": "比新鲜蒜末耐高温不易烤焦"
              },
              {
                "name": "海盐 / 黑胡椒",
                "amount": "3g / 1g",
                "note": "先与油和香料拌匀再刷"
              }
            ]
          },
          {
            "group": "打底鹰嘴豆泥与点缀",
            "items": [
              {
                "name": "原味鹰嘴豆泥（Hummus）",
                "amount": "140g（市售或自制）",
                "note": "自制参考：熟鹰嘴豆 150g + 柠檬汁 10ml + 橄榄油 10ml + 温水 30ml + 芝麻酱 10g 打顺滑；过敏可省芝麻酱"
              },
              {
                "name": "烤南瓜籽（或松子）",
                "amount": "10g",
                "note": "增加坚果脆口层次；无坚果过敏可选"
              },
              {
                "name": "新鲜欧芹 / 香菜碎 + 柠檬角",
                "amount": "少许 + 2 块",
                "note": "出炉提色提香"
              }
            ]
          }
        ],
        "tools": {
          "essential": [
            "大号长主厨刀（稳定厚切花菜）",
            "重型烤盘（先预热）与烘焙纸",
            "硅胶刷",
            "宽平锅铲（翻面防散）"
          ],
          "optional": [
            "食物料理机（若自制鹰嘴豆泥）"
          ],
          "alternative": "没有烤箱？① 空气炸锅 200°C 炸篮铺纸烤 10 分钟翻面再烤 8–10 分钟；② 平底锅加少量油两面各中小火煎 3 分钟上色，然后加 2 汤匙清水盖锅盖焖 5–6 分钟至茎部软透。"
        },
        "steps": [
          {
            "title": "带烤盘一起预热至 220°C",
            "heat": "烤箱预热 220°C",
            "time": "15 分钟（同步切菜）",
            "detail": "把空烤盘提前放进烤箱一起预热到 220°C（至少提前 3 分钟以上烫热），让花菜片接触烤盘瞬间就产生滋滋上色效果。",
            "cue": "拿烤盘务必戴厚手套，防烫。"
          },
          {
            "title": "保留中心主茎厚切两片花菜排",
            "heat": "备菜",
            "time": "6 分钟（计入备菜）",
            "detail": "去掉外层绿叶，底部修平保留整根主茎。从花菜**正中竖直一分为二**，再分别向左右各切下 2.5 cm 厚的一片，这样中间两片都有完整茎干连着不会散架！两侧散落的小花朵一并收好同烤。",
            "cue": "洗净后务必用厨房纸彻底拍干，别带着水刷油。"
          },
          {
            "title": "刷匀烟熏红椒香料油",
            "heat": "备菜",
            "time": "3 分钟（计入备菜）",
            "detail": "小碗里把 18ml 橄榄油、烟熏甜椒粉、蒜粉、盐与黑胡椒调匀，两面均匀刷满花菜排与小花朵。",
            "cue": "香料油呈温暖橘红色，切面缝隙也轻刷到位。"
          },
          {
            "title": "热盘焦化首面 14 分钟",
            "heat": "220°C",
            "time": "14 分钟",
            "detail": "戴隔热手套取出热烤盘铺上烘焙纸（或直接薄刷油放金属盘），小心放下花菜排，能听到明显滋滋声。推入烤箱中层先烤 14 分钟不挪动。",
            "cue": "底面接触面应烤出漂亮深焦糖色。"
          },
          {
            "title": "翻面加入圣女果与散花同烤",
            "heat": "215°C",
            "time": "10–12 分钟",
            "detail": "用宽平铲从底部稳稳铲起翻面，空隙处摆入散花朵与圣女果，烤温微调至 215°C 继续烤 10–12 分钟至花菜排主茎能被叉子轻松戳入。",
            "cue": "边缘带自然微焦感、圣女果皮裂出亮油汁即可出炉。"
          },
          {
            "title": "温润豆泥打底摆盘",
            "heat": "离火摆盘",
            "time": "2 分钟",
            "detail": "在每个盘底用勺背抹一圈室温回温的鹰嘴豆泥，斜放烤好的花菜排，旁配散花朵与烤圣女果，撒上烤南瓜籽、欧芹碎与柠檬角即可开动。",
            "cue": "外焦里软、酸香丝滑与籽类酥脆同时入口。"
          }
        ],
        "doneness": {
          "probe": "蔬菜排无需使用动物肉类温度计；关键看中心较粗花茎是否熟透。",
          "visual": [
            "用餐叉刺入靠近底部主茎最粗的位置：应轻松扎入无咔嚓生脆阻力。",
            "外缘细小花簇呈金褐至深焦琥珀色（但不是发苦黑炭）。",
            "圣女果微微起皱爆皮即可，不用烤干扁。"
          ]
        },
        "substitutions": [
          {
            "original": "烟熏甜椒粉",
            "substitute": "普通甜椒粉 + 少许孜然粉 / 黑胡椒",
            "note": "同样带来温暖西式烘烤香气，超市调料区易购。"
          },
          {
            "original": "鹰嘴豆泥（含芝麻酱）",
            "substitute": "无芝麻酱自制鹰嘴豆泥或希腊酸奶蒜香酱",
            "note": "避开 FDA 第 9 大过敏原芝麻（Tahini），若换酸奶酱则引入乳制品。"
          },
          {
            "original": "松子",
            "substitute": "烤南瓜籽 / 葵花籽",
            "note": "避免树坚果过敏，成本也更亲民。"
          },
          {
            "original": "白花菜",
            "substitute": "厚切紫甘蓝排或贝贝南瓜瓣",
            "note": "同样可用 220°C 热盘法烤焦香。"
          }
        ],
        "failures": [
          {
            "issue": "花菜排一翻面就散成一地碎花",
            "cause": "切太薄（<2 cm）或切偏没有带上中心主茎",
            "fix": "务必先从正中一刀对开，紧贴中轴切 2.5 cm 厚片；散下来的花朵不用扔，一起放盘边烤香当配菜。"
          },
          {
            "issue": "外面焦苦了但根茎还咬不动",
            "cause": "温度过高或花菜切太厚且没擦干",
            "fix": "若边缘提前深褐，在烤盘上方松松盖一张锡纸继续烤 6–8 分钟焖软中心。"
          },
          {
            "issue": "豆泥铺盘口感冰冷发硬",
            "cause": "从冰箱直接挖出来抹盘",
            "fix": "提前 15 分钟取出鹰嘴豆泥回温，或拌入 1 茶匙温水搅顺滑后再抹盘。"
          }
        ],
        "healthNotes": "白花菜烘烤焦化后风味浓厚、热量密度低；以鹰嘴豆泥作为盘底酱料，相比传统奶油汁或黄油煎烤额外提供了植物蛋白与可溶性膳食纤维。市售鹰嘴豆泥的钠和油含量因品牌而异，建议看一眼营养成分表选择配方简洁款式。不保证任何减重或治病功效。",
        "allergenCodes": [
          "sesame"
        ],
        "allergens": [
          "传统鹰嘴豆泥含芝麻（Tahini，属 FDA 第 9 大过敏原）",
          "若选用松子 / 杏仁点缀则含树坚果（默认推荐改用南瓜籽）"
        ],
        "foodSafety": [
          "白花菜内部缝隙易藏尘土或小虫，切前先流水彻底冲洗，切后再检查花簇内侧并吸干。",
          "市售即食鹰嘴豆泥开封后请使用干净干勺取用，并在包装标注日期内冷藏保存；不要在室温暴露超过 2 小时。",
          "预热烤盘温度高达 220°C，操作及翻面务必佩戴隔热手套。"
        ],
        "pairing": [
          "可搭配一道清爽地中海沙拉，或与迷迭香烤鸡腿 / 纸包烤鳕鱼组合成“一荤一素约会餐”。"
        ],
        "sources": [
          {
            "title": "Serious Eats — Roasted Cauliflower With Pine Nut, Raisin, and Caper Vinaigrette (The Food Lab)",
            "url": "https://www.seriouseats.com/recipes/2013/12/roasted-cauliflower-pine-nut-raisin-caper-food-lab-recipe.html",
            "note": "替代此前已返回 404 的 BBC 链接；参考高温烤制厚切花菜获得焦香边缘与坚果风味的做法。"
          },
          {
            "title": "BBC Good Food — Cauliflower Steaks with Crispy Leaves & Hazelnuts",
            "url": "https://www.bbcgoodfood.com/premium/cauliflower-steaks-with-crispy-leaves-hazelnuts",
            "note": "参考沿主茎厚切完整花菜排并充分利用边角花叶的家常结构（已从原 404 地址修复为同文现行地址；注：BBC Good Food 该页为会员专享，isAccessibleForFree=False）。"
          },
          {
            "title": "FDA — Food Allergens (9 Major Food Allergens)",
            "url": "https://www.fda.gov/food/food-allergens",
            "note": "核对芝麻（鹰嘴豆泥常用芝麻酱）已列入 FDA 9 大主要过敏原清单。"
          },
          {
            "title": "CDC — Food Safety",
            "url": "https://www.cdc.gov/food-safety/",
            "note": "参考新鲜蔬果流水清洗及冷藏即食酱料 2 小时放置上限。"
          }
        ],
        "categoryTitle": "家常西式主菜（鸡肉 / 鱼 / 蔬菜）",
        "totalMinutes": 41,
        "dietStyle": "veg",
        "nutritionEstimate": null
      }
    ]
  );
})(window);
