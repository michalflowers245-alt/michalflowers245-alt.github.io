/**
 * 自动整合风格数据模块：旅行 · 户外自然风人像（6 案例：6 照片风格示例 + 0 教学示意图）
 * 来源目录：并行_旅行人像
 */
(function (global) {
  'use strict';
  global.CompositionRegistry.registerStyle(
    {
  "id": "travel-portrait",
  "subject": "portrait",
  "title": "旅行 · 户外自然风人像",
  "shortTitle": "旅行人像",
  "sceneTag": "海边 · 栈道 · 公园 · 高山 · 古镇 · 湖畔",
  "description": "解决游客照痛点：海平线不切头、极简小人+大景、林荫前景虚化、古镇纵深与低机位湖畔坐姿 6 大场景。",
  "sourceDir": "并行_旅行人像",
  "sourceNote": "6/6 案例全部配备 AI 照片风格示例（均已视觉核验并校准构图线坐标，非实拍）。"
},
    [
  {
    "id": "travel-01",
    "order": 1,
    "styleId": "travel-portrait",
    "subject": "portrait",
    "title": "海岸线黄金时刻：侧逆光三分留白",
    "subtitle": "人站右 1/3 竖线，面向左侧开阔海面留白，用夕阳轮廓光拍出通透电影感",
    "summary": "人站右 1/3 竖线，面向左侧开阔海面留白，用夕阳轮廓光拍出通透电影感",
    "rule": "三分法 + 侧逆光留白",
    "difficulty": "入门必学",
    "sceneBadge": "海边 · 入门首选",
    "aspectLabel": "3:2 横构图",
    "tags": [
      "海边",
      "三分法",
      "2x",
      "3:2"
    ],
    "image": "assets/images/travel/case01_seaside_golden_thirds.jpg",
    "imageMeta": {
      "width": 1248,
      "height": 832
    },
    "imageType": "ai-generated",
    "imageLabel": "AI 生成照片风格示例（非真实相机实拍）",
    "honestyNote": "已同步原模块最新 AI 照片风格示例（01:28 校准版），已完成视觉核验与实测叠加坐标校准。非真实相机实拍。",
    "consistencyNotice": "示例图海平线位于胸部下方约 y=60%（略高于理想下 1/3 线），已按实图校准标注；实拍可微蹲压低至下 1/3 线。",
    "hasInteractiveOverlay": true,
    "diagramImage": "assets/images/travel/case01_diagram.svg",
    "diagramImageLabel": "原模块纯矢量机位与俯视构图图解（非实拍）",
    "subjectPosition": "人物站右侧 1/3 竖线（x≈66%），头部靠近右上 1/3 交点上方留足呼吸边；海平线压在偏低位置（y≈60%，位于腰胯高度，远低于肩颈），左侧 2/3 留给开阔海面与暖金天空。",
    "overlay": {
      "showThirdsGrid": true,
      "horizonY": {
        "y": 60,
        "label": "海平线略低于肩部不切头"
      },
      "subjectBox": {
        "x": 54,
        "y": 14,
        "w": 24,
        "h": 84,
        "label": "人物落右 1/3 竖线"
      },
      "spaceBox": {
        "x": 6,
        "y": 16,
        "w": 44,
        "h": 42,
        "label": "左侧海天呼吸留白"
      },
      "focalPoint": {
        "x": 64.5,
        "y": 23.5,
        "label": "对焦：靠光侧眼"
      },
      "arrows": [
        {
          "x1": 62,
          "y1": 24,
          "x2": 32,
          "y2": 24,
          "kind": "teal",
          "label": "视线望向左方开阔海面",
          "labelPos": [
            44,
            30
          ]
        },
        {
          "x1": 12,
          "y1": 14,
          "x2": 58,
          "y2": 22,
          "kind": "light",
          "label": "黄金时刻斜侧暖光",
          "labelPos": [
            29,
            10
          ]
        }
      ],
      "cameraCue": {
        "x": 50,
        "y": 93,
        "label": "齐胸微仰 · 2x（50mm）· 距人 3–4m"
      }
    },
    "diagram": {
      "backgroundLabel": "开阔海面与远方天际线",
      "cam": {
        "x": 50,
        "y": 80
      },
      "subject": {
        "x": 56,
        "y": 36,
        "facingDeg": -65
      },
      "light": {
        "x": 18,
        "y": 58,
        "label": "黄金时刻暖侧光"
      },
      "distanceLabel": "3–4 m",
      "heightLabel": "齐胸 · 微仰 5°",
      "tiltLabel": "横构图 3:2",
      "focalLabel": "50mm / 手机 2x",
      "subjectNote": "海边站位",
      "note": "人物站右侧 1/3 竖线（x≈66%），头部靠近右上 1/3 交点上方留足呼吸边；海平线压在偏低位置（y≈60%，位于腰胯高度，远低于肩颈），左侧 2/3 留给开阔海面与暖金天空。",
      "foreground": null
    },
    "pose": {
      "posture": "人物站右侧 1/3 竖线（x≈66%），头部靠近右上 1/3 交点上方留足呼吸边；海平线压在偏低位置（y≈60%，位于腰胯高度，远低于肩颈），左侧 2/3 留给开阔海面与暖金天空。",
      "handsLegs": "侧身 45° 迎海风，一只手轻撩头发、另一只手自然提草帽，视线看远方海面不要瞪镜头。",
      "gaze": "人站右 1/3 竖线，面向左侧开阔海面留白，用夕阳轮廓光拍出通透电影感",
      "cue": "摄影师喊口令：“你慢慢把头转向大海那边，手顺势压一下被风吹起来的头发，不用看我！”"
    },
    "camera": {
      "distance": "3–4 m",
      "focal": "等效 50mm（手机 2x（人像模式谨慎轻虚化））",
      "height": "齐胸高度，微仰 5°",
      "angle": "横构图 3:2",
      "settings": "打开九宫格与水平仪，海平线/山脊线严禁切割头颈；人物动态时开启连拍或 Live Photo。"
    },
    "background": {
      "choose": "开阔海面与远方天际线",
      "avoid": "避开垃圾桶、电线杆、救生塔、杂乱路牌和密集路人。",
      "separation": "选择人少干净的海岸线，避开救生塔、杂乱遮阳伞和游客群；若右侧有杂物，摄影师向左横移 1–2 步把它甩出画外。"
    },
    "lighting": {
      "time": "日出后 1 小时 / 日落前 1 小时 / 薄云阴天最佳",
      "direction": "黄金时刻暖侧光",
      "exposure": "日落前约 45 分钟暖金侧光（示例中暖光从左前侧洒向面颊、发丝与裙摆，形成柔和明暗立体感）。点击人脸对焦并微降曝光 -0.3 至 -0.7 EV，保住天空云层过渡。"
    },
    "steps": [
      "打开手机九宫格与水平仪，切到横构图并选 2x（等效 50mm）焦段。",
      "请人物站到距你 3–4 米处，身体朝向海面左方，侧身 45° 轻提草帽。",
      "摄影师平移取景：把人放右 1/3 竖线，同时蹲微低把海平线压到下 1/3 线。",
      "确认太阳在人物左后斜方（发丝发亮），轻点脸部锁定对焦并稍微拉低小太阳亮度。",
      "等海风吹动头发或裙摆时连拍 5–8 张，挑眼神最松弛、发丝最轻盈的一张。"
    ],
    "mistakes": [
      "海平线正好穿过眼睛或脖子：强横线割裂主体头颈，画面显得局促且像“断头”。",
      "人物贴边朝右看“撞墙”：视线前方没有留白空间，观看时会感到憋闷压抑。",
      "大逆光拍成黑剪影脸全暗：相机自动测光被明亮天空带偏，导致人物面部欠曝。"
    ],
    "improvements": [
      "稍微蹲低把海平线降到腰腿以下（下 1/3 线），或站高把海平线抬过头顶。",
      "严格遵循“面向哪边，那边留白”：人站右边就面向左侧开阔海面。",
      "改成侧逆光（太阳在斜后方）+ 点人脸对焦测光，或让人物略转向海面反光处。"
    ]
  },
  {
    "id": "travel-02",
    "order": 2,
    "styleId": "travel-portrait",
    "subject": "portrait",
    "title": "滨海栈道：引导线动态回眸",
    "subtitle": "借木栈道栏杆与海岸斜线拉出纵深，边走边回头抓拍清透海风感",
    "summary": "借木栈道栏杆与海岸斜线拉出纵深，边走边回头抓拍清透海风感",
    "rule": "斜向引导线 + 动态抓拍",
    "difficulty": "入门必学",
    "sceneBadge": "海边 · 入门进阶",
    "aspectLabel": "3:4 竖构图",
    "tags": [
      "海边",
      "斜向引导线",
      "1x–1.5x",
      "3:4"
    ],
    "image": "assets/images/travel/case02_seaside_boardwalk_leading.jpg",
    "imageMeta": {
      "width": 864,
      "height": 1152
    },
    "imageType": "ai-generated",
    "imageLabel": "AI 生成照片风格示例（非真实相机实拍）",
    "honestyNote": "已同步原模块最新 AI 照片风格示例（01:28 校准版），已完成视觉核验与实测叠加坐标校准。非真实相机实拍。",
    "consistencyNotice": "",
    "hasInteractiveOverlay": true,
    "diagramImage": "assets/images/travel/case02_diagram.svg",
    "diagramImageLabel": "原模块纯矢量机位与俯视构图图解（非实拍）",
    "subjectPosition": "人物处于偏左下中段（x≈43%），头部完整低于海平线；木栈道双侧扶手与木板纹路从左下斜向右上方远海与岬角，构成清晰引导线。",
    "overlay": {
      "showThirdsGrid": true,
      "horizonY": {
        "y": 22.5,
        "label": "海平线高于头部不切头"
      },
      "lines": [
        {
          "x1": 0,
          "y1": 54,
          "x2": 92,
          "y2": 31,
          "color": "#FF6B42",
          "dashed": false,
          "label": "木栈道扶手引导线"
        },
        {
          "x1": 44,
          "y1": 98,
          "x2": 98,
          "y2": 42,
          "color": "#F2C14E",
          "dashed": true,
          "label": "右侧栏杆透视线"
        }
      ],
      "subjectBox": {
        "x": 23,
        "y": 28,
        "w": 40,
        "h": 70,
        "label": "动态回眸主体位"
      },
      "focalPoint": {
        "x": 46,
        "y": 37,
        "label": "对焦：回眸笑眼"
      },
      "arrows": [
        {
          "x1": 84,
          "y1": 18,
          "x2": 50,
          "y2": 35,
          "kind": "light",
          "label": "柔和晨间漫射光",
          "labelPos": [
            76,
            14
          ]
        }
      ],
      "cameraCue": {
        "x": 50,
        "y": 93,
        "label": "腰部平视 · 1x–1.5x（35mm）· 走3步连拍回眸"
      }
    },
    "diagram": {
      "backgroundLabel": "栈道延伸至青蓝海湾",
      "cam": {
        "x": 30,
        "y": 80
      },
      "subject": {
        "x": 54,
        "y": 36,
        "facingDeg": 35
      },
      "light": {
        "x": 84,
        "y": 56,
        "label": "清晨柔顺侧光"
      },
      "distanceLabel": "2.5–3.5 m",
      "heightLabel": "腰部平视",
      "tiltLabel": "竖构图 3:4",
      "focalLabel": "35mm / 手机 1.5x",
      "subjectNote": "海边站位",
      "note": "人物处于偏左下中段（x≈43%），头部完整低于海平线；木栈道双侧扶手与木板纹路从左下斜向右上方远海与岬角，构成清晰引导线。",
      "foreground": null
    },
    "pose": {
      "posture": "人物处于偏左下中段（x≈43%），头部完整低于海平线；木栈道双侧扶手与木板纹路从左下斜向右上方远海与岬角，构成清晰引导线。",
      "handsLegs": "沿栈道自然向前走 3 步，步幅不要太大，到位置时顺势转头回眸一笑，让发丝自然扬起。",
      "gaze": "借木栈道栏杆与海岸斜线拉出纵深，边走边回头抓拍清透海风感",
      "cue": "摄影师喊口令：“顺着栈道慢慢往前走，我数到 3 你边走边回头看我一下！”"
    },
    "camera": {
      "distance": "2.5–3.5 m",
      "focal": "等效 35mm（手机 1x–1.5x）",
      "height": "腰部平视，贴近木栏杆一侧",
      "angle": "竖构图 3:4",
      "settings": "打开九宫格与水平仪，海平线/山脊线严禁切割头颈；人物动态时开启连拍或 Live Photo。"
    },
    "background": {
      "choose": "栈道延伸至青蓝海湾",
      "avoid": "避开垃圾桶、电线杆、救生塔、杂乱路牌和密集路人。",
      "separation": "选上午 9 点前游客少的栈道段，确保前方拐角没有堆放垃圾桶或杂乱路牌；白衣 + 暖木栈道 + 青蓝海水保持 3 色清爽。"
    },
    "lighting": {
      "time": "日出后 1 小时 / 日落前 1 小时 / 薄云阴天最佳",
      "direction": "清晨柔顺侧光",
      "exposure": "上午柔和侧顺光或薄云阴天散射光最能拍出清透海色；避免中午正顶烈日把栈道木纹晒得刺眼死白。"
    },
    "steps": [
      "让手机切换到竖构图 3:4，焦段选 1x 或 1.5x（等效 35mm），靠近栈道内侧栏杆。",
      "调整站位，让木扶手从画面左下角斜向延伸到右上角远海，形成“视觉跑道”。",
      "请人物走到距你约 3 米的左下 1/3 位置，确认海平线在其肩部以上、不切头。",
      "打开连拍或实况照片（Live Photo），让人物向前走 3 步后自然回头。",
      "从连拍里挑脚步最轻快、回头幅度最自然、背景无路人抢镜的一帧。"
    ],
    "mistakes": [
      "正对着栈道正中间直拍：栏杆对称呆板，人物像卡在通道中央的“路障”。",
      "站着不动假装回眸：脖子拧得生硬、双脚僵死，缺乏旅行的生命力。",
      "穿太花哨的深色图案衣服：和海水、木头、礁石混成一团，主体辨识度下降。"
    ],
    "improvements": [
      "摄影师横移半步贴近一侧栏杆，立刻得到灵动的斜向引导线。",
      "真的走起来再回头，利用连拍或实况照片抓过渡帧。",
      "海边优先白、米、浅蓝或浅黄纯色棉麻，通透且高级。"
    ]
  },
  {
    "id": "travel-03",
    "order": 3,
    "styleId": "travel-portrait",
    "subject": "portrait",
    "title": "林荫花木：前景虚化框式构图",
    "subtitle": "贴近花叶 20–40cm 压出天然奶油画框，把杂乱背景变成梦幻光斑",
    "summary": "贴近花叶 20–40cm 压出天然奶油画框，把杂乱背景变成梦幻光斑",
    "rule": "框式构图 + 长焦虚化",
    "difficulty": "进阶实战",
    "sceneBadge": "公园 · 出片神器",
    "aspectLabel": "3:4 竖构图",
    "tags": [
      "公园",
      "框式构图",
      "3x",
      "3:4"
    ],
    "image": "assets/images/travel/case03_park_foliage_frame.jpg",
    "imageMeta": {
      "width": 864,
      "height": 1152
    },
    "imageType": "ai-generated",
    "imageLabel": "AI 生成照片风格示例（非真实相机实拍）",
    "honestyNote": "已同步原模块最新 AI 照片风格示例（01:28 校准版），已完成视觉核验与实测叠加坐标校准。非真实相机实拍。",
    "consistencyNotice": "",
    "hasInteractiveOverlay": true,
    "diagramImage": "assets/images/travel/case03_diagram.svg",
    "diagramImageLabel": "原模块纯矢量机位与俯视构图图解（非实拍）",
    "subjectPosition": "人物坐于画面偏右中段（x≈52%），头肩与持杯姿态完整落在前景白花绿叶围成的柔焦画框开口内，零花叶遮挡双眼。",
    "overlay": {
      "showThirdsGrid": false,
      "frameRect": {
        "x": 28,
        "y": 21,
        "w": 55,
        "h": 65,
        "label": "花叶围出清晰画框开口"
      },
      "zones": [
        {
          "points": [
            [
              0,
              0
            ],
            [
              60,
              0
            ],
            [
              28,
              36
            ],
            [
              0,
              48
            ]
          ],
          "color": "#1FA5A8",
          "fillOpacity": 0.14,
          "dash": "7 5",
          "label": "左上前景虚化花叶",
          "labelPos": [
            20,
            12
          ]
        },
        {
          "points": [
            [
              65,
              62
            ],
            [
              100,
              62
            ],
            [
              100,
              96
            ],
            [
              65,
              96
            ]
          ],
          "color": "#1FA5A8",
          "fillOpacity": 0.14,
          "dash": "7 5",
          "label": "右下前景点缀叶",
          "labelPos": [
            82,
            68
          ]
        }
      ],
      "subjectBox": {
        "x": 14,
        "y": 23,
        "w": 72,
        "h": 75,
        "label": ""
      },
      "focalPoint": {
        "x": 50,
        "y": 35.5,
        "label": "锁焦：靠光侧眼"
      },
      "arrows": [
        {
          "x1": 48,
          "y1": 36,
          "x2": 29,
          "y2": 39,
          "kind": "teal",
          "label": "放松望向左前方",
          "labelPos": [
            36,
            44
          ]
        },
        {
          "x1": 16,
          "y1": 40,
          "x2": 43,
          "y2": 35,
          "kind": "light",
          "label": "开放阴影柔光",
          "labelPos": [
            25,
            32
          ]
        }
      ],
      "cameraCue": {
        "x": 50,
        "y": 94,
        "label": "眼平拍摄 · 3x（85mm）· 贴近叶距 20–40cm"
      }
    },
    "diagram": {
      "backgroundLabel": "深层绿荫（8m+ 光斑虚化）",
      "cam": {
        "x": 50,
        "y": 84
      },
      "subject": {
        "x": 52,
        "y": 34,
        "facingDeg": -30
      },
      "light": {
        "x": 82,
        "y": 22,
        "label": "树冠过滤柔光"
      },
      "distanceLabel": "3–5 m",
      "heightLabel": "与眼平视",
      "tiltLabel": "竖构图 3:4",
      "focalLabel": "85mm / 手机 3x",
      "subjectNote": "公园站位",
      "note": "人物坐于画面偏右中段（x≈52%），头肩与持杯姿态完整落在前景白花绿叶围成的柔焦画框开口内，零花叶遮挡双眼。",
      "foreground": {
        "x": 50,
        "y": 64,
        "label": "前景花叶"
      }
    },
    "pose": {
      "posture": "人物坐于画面偏右中段（x≈52%），头肩与持杯姿态完整落在前景白花绿叶围成的柔焦画框开口内，零花叶遮挡双眼。",
      "handsLegs": "轻倚公园木长椅或慢坐于林荫下，双手松松端着冰美式/书本，身体微侧，视线略偏离镜头左下方 15°。",
      "gaze": "贴近花叶 20–40cm 压出天然奶油画框，把杂乱背景变成梦幻光斑",
      "cue": "摄影师喊口令：“把杯子拿在胸口附近，想象刚刚听见朋友讲了个好笑的事，自然弯一下嘴角。”"
    },
    "camera": {
      "distance": "3–5 m（前景叶距镜头 20–40cm）",
      "focal": "等效 85mm（手机 3x（光学长焦））",
      "height": "与人物眼睛平视",
      "angle": "竖构图 3:4",
      "settings": "打开九宫格与水平仪，海平线/山脊线严禁切割头颈；人物动态时开启连拍或 Live Photo。"
    },
    "background": {
      "choose": "深层绿荫（8m+ 光斑虚化）",
      "avoid": "避开垃圾桶、电线杆、救生塔、杂乱路牌和密集路人。",
      "separation": "选人物背后 8 米以上仍有深层绿树和树隙高光的位置，长焦压缩后杂乱草坪与行人会直接化为奶油色圆形光斑。"
    },
    "lighting": {
      "time": "日出后 1 小时 / 日落前 1 小时 / 薄云阴天最佳",
      "direction": "树冠过滤柔光",
      "exposure": "务必寻找树荫下的“开放阴影（Open Shade）”——头顶遮住刺眼直射阳光，前方开阔天光柔和照亮眼睛，肤色通透且毫无“熊猫眼”。"
    },
    "steps": [
      "让人物坐在长椅或树荫边缘，确认脸上没有一块亮一块黑的碎斑树影。",
      "摄影师退后 3–5 米并切到 3x（等效 85mm），蹲下或站稳与坐姿眼睛齐平。",
      "在自己面前找一枝低垂的花叶，把镜头贴到离叶子 20–40cm 的斜后方。",
      "边看屏幕边微移手机，确认前景叶子虚化成柔边画框，且绝不遮挡人物双眼。",
      "手动点人物眼睛锁定对焦（别对焦在前景叶子上！），轻按快门即可出片。"
    ],
    "mistakes": [
      "对焦跑到了前面的树叶上：叶子很清楚，后面的人却模糊成一片色块。",
      "树叶挡住鼻子或一只眼睛：像在偷拍，面部表情被破坏且显得凌乱。",
      "在正午斑驳树影下直拍：脸上出现“花猫脸”，明暗反差过强很难修。"
    ],
    "improvements": [
      "长按人物脸部锁定 AE/AF 对焦，再轻轻把叶子挪入边角。",
      "画框开口必须比头肩大一圈，只允许花叶包裹四角和边缘。",
      "让人物再往树荫深处挪半步，直到整张脸受光均匀再拍。"
    ]
  },
  {
    "id": "travel-04",
    "order": 4,
    "styleId": "travel-portrait",
    "subject": "portrait",
    "title": "高山草甸：极简“小人+大景”环境人像",
    "subtitle": "退远把人缩小至画高 1/4，用暖色外套做锚点，把壮阔还给山脊与云海",
    "summary": "退远把人缩小至画高 1/4，用暖色外套做锚点，把壮阔还给山脊与云海",
    "rule": "极简留白 + 对比色锚点",
    "difficulty": "入门必学",
    "sceneBadge": "山景 · 入门必备",
    "aspectLabel": "3:2 横构图",
    "tags": [
      "山景",
      "极简留白",
      "1x 广角",
      "3:2"
    ],
    "image": "assets/images/travel/case04_mountain_scale_minimal.jpg",
    "imageMeta": {
      "width": 1248,
      "height": 832
    },
    "imageType": "ai-generated",
    "imageLabel": "AI 生成照片风格示例（非真实相机实拍）",
    "honestyNote": "已同步原模块最新 AI 照片风格示例（01:28 校准版），已完成视觉核验与实测叠加坐标校准。非真实相机实拍。",
    "consistencyNotice": "示例人物约占画高 1/3（已按实图校准）；大场景实拍可再退远，将人物缩至画高 1/5–1/4。",
    "hasInteractiveOverlay": true,
    "diagramImage": "assets/images/travel/case04_diagram.svg",
    "diagramImageLabel": "原模块纯矢量机位与俯视构图图解（非实拍）",
    "subjectPosition": "人物立于左下 1/3 竖线安全步道上（x≈33%，约占画高 1/3，教学实拍可进一步退远至 1/5–1/4）；右侧与上方大面积留白给层叠山脊与云雾。",
    "overlay": {
      "showThirdsGrid": true,
      "horizonY": {
        "y": 37.5,
        "label": "远山天际线压上 1/3"
      },
      "subjectBox": {
        "x": 28,
        "y": 61,
        "w": 10,
        "h": 34,
        "label": "极简小人（~1/3画高）"
      },
      "spaceBox": {
        "x": 43,
        "y": 12,
        "w": 53,
        "h": 52,
        "label": "壮阔山脊与云海留白"
      },
      "focalPoint": {
        "x": 33,
        "y": 65,
        "label": ""
      },
      "arrows": [
        {
          "x1": 35,
          "y1": 65,
          "x2": 65,
          "y2": 50,
          "kind": "teal",
          "label": "背影视线望向远山",
          "labelPos": [
            52,
            54
          ]
        },
        {
          "x1": 88,
          "y1": 22,
          "x2": 40,
          "y2": 58,
          "kind": "light",
          "label": "午后低角度侧光",
          "labelPos": [
            75,
            22
          ]
        }
      ],
      "cameraCue": {
        "x": 50,
        "y": 93,
        "label": "膝至腰微仰 · 1x（28mm）· 退远 6–10m"
      }
    },
    "diagram": {
      "backgroundLabel": "绵延山脊与云海（500m+）",
      "cam": {
        "x": 36,
        "y": 84
      },
      "subject": {
        "x": 50,
        "y": 38,
        "facingDeg": 35
      },
      "light": {
        "x": 84,
        "y": 28,
        "label": "低角度侧光"
      },
      "distanceLabel": "6–10 m",
      "heightLabel": "膝至腰 · 微仰",
      "tiltLabel": "横构图 3:2",
      "focalLabel": "28–35mm / 1x",
      "subjectNote": "山景站位",
      "note": "人物立于左下 1/3 竖线安全步道上（x≈33%，约占画高 1/3，教学实拍可进一步退远至 1/5–1/4）；右侧与上方大面积留白给层叠山脊与云雾。",
      "foreground": null
    },
    "pose": {
      "posture": "人物立于左下 1/3 竖线安全步道上（x≈33%，约占画高 1/3，教学实拍可进一步退远至 1/5–1/4）；右侧与上方大面积留白给层叠山脊与云雾。",
      "handsLegs": "采用自然的 3/4 侧背影，一手轻扶双肩包带、另一只手自然垂放或指向远方，让山风吹起外套下摆。",
      "gaze": "退远把人缩小至画高 1/4，用暖色外套做锚点，把壮阔还给山脊与云海",
      "cue": "摄影师喊口令：“你背对着我稍微向右转一点看那片山脊，手拉一下包带，站稳别动！”"
    },
    "camera": {
      "distance": "6–10 m",
      "focal": "等效 28–35mm（手机 1x 广角（慎用 0.5x 边缘拉伸））",
      "height": "蹲低至膝盖–腰部微仰，以前景青草托底",
      "angle": "横构图 3:2",
      "settings": "打开九宫格与水平仪，海平线/山脊线严禁切割头颈；人物动态时开启连拍或 Live Photo。"
    },
    "background": {
      "choose": "绵延山脊与云海（500m+）",
      "avoid": "避开垃圾桶、电线杆、救生塔、杂乱路牌和密集路人。",
      "separation": "避开电线杆、指示牌、垃圾桶及密密麻麻的人群；利用草坡弧线把远山层层叠开。安全第一：绝对禁止站在无护栏悬崖边！"
    },
    "lighting": {
      "time": "日出后 1 小时 / 日落前 1 小时 / 薄云阴天最佳",
      "direction": "低角度侧光",
      "exposure": "清晨或傍晚低角度侧光能刻画山脉一明一暗的立体脊线，避免正午平光让山体发灰扁平。人物穿陶土橙/姜黄/正红/米白冲锋衣，在青绿与灰蓝山景里一眼抓睛。"
    },
    "steps": [
      "让人物穿醒目暖色或浅色外套，先确认站立位置为安全平整的草坡/步道。",
      "摄影师切到手机 1x（等效 28mm），向后退远 6–10 米，直到画面里的人只占 1/4 高。",
      "蹲低到接近草尖的高度微仰拍摄，让前景青草托住左下 1/3 处的人物。",
      "调整角度确保远山山脊线起伏舒展，右侧与上方留出充足云海/天空空间。",
      "等云层光斑落在远山或山风扬起发丝时按下快门，拍出大片呼吸感。"
    ],
    "mistakes": [
      "离太近把山挡住一半：背景只剩一小块绿坡，完全浪费了壮阔的高山风景。",
      "穿黑灰绿冲锋衣融进山里：观者要找半天才发现画面里居然有个人。",
      "为了震撼去站危险悬崖边：存在严重人身安全隐患，且完全没必要。"
    ],
    "improvements": [
      "果断多退 5 米！人越小，山海越壮丽（占画高 1/5–1/4 最耐看）。",
      "提前准备暖橙/姜黄/亮白外套或鲜色背包作为视觉锚点。",
      "用低机位在安全草坡边缘拍摄，就能制造同样的开阔纵深感。"
    ]
  },
  {
    "id": "travel-05",
    "order": 5,
    "styleId": "travel-portrait",
    "subject": "portrait",
    "title": "石板老街：纵深透视与明暗借光",
    "subtitle": "站亮处门洞、衬暗处深巷，横平竖直端稳机身拍出电影故事感",
    "summary": "站亮处门洞、衬暗处深巷，横平竖直端稳机身拍出电影故事感",
    "rule": "一点透视 + 亮人暗景",
    "difficulty": "进阶实战",
    "sceneBadge": "古镇街巷 · 进阶推荐",
    "aspectLabel": "3:4 竖构图",
    "tags": [
      "古镇街巷",
      "一点透视",
      "2x",
      "3:4"
    ],
    "image": "assets/images/travel/case05_oldtown_alley_depth.jpg",
    "imageMeta": {
      "width": 864,
      "height": 1152
    },
    "imageType": "ai-generated",
    "imageLabel": "AI 生成照片风格示例（非真实相机实拍）",
    "honestyNote": "已同步原模块最新 AI 照片风格示例（01:28 校准版），已完成视觉核验与实测叠加坐标校准。非真实相机实拍。",
    "consistencyNotice": "",
    "hasInteractiveOverlay": true,
    "diagramImage": "assets/images/travel/case05_diagram.svg",
    "diagramImageLabel": "原模块纯矢量机位与俯视构图图解（非实拍）",
    "subjectPosition": "人物走在右 1/3 受光区（x≈60%），偏头看向右侧老木门；左侧保留通往深处的石板暗巷与双暖灯笼，消失点约在画面左中（x≈19%, y≈48%）。",
    "overlay": {
      "showThirdsGrid": false,
      "vanishingPoint": {
        "x": 19,
        "y": 48,
        "label": "巷道消失点"
      },
      "lines": [
        {
          "x1": 0,
          "y1": 2,
          "x2": 19,
          "y2": 48,
          "color": "#FF6B42",
          "dashed": false
        },
        {
          "x1": 54,
          "y1": 0,
          "x2": 19,
          "y2": 48,
          "color": "#FF6B42",
          "dashed": false,
          "label": "屋檐透视线"
        },
        {
          "x1": 0,
          "y1": 99,
          "x2": 19,
          "y2": 48,
          "color": "#F2C14E",
          "dashed": true,
          "label": "石板路纵深线"
        },
        {
          "x1": 92,
          "y1": 99,
          "x2": 19,
          "y2": 48,
          "color": "#F2C14E",
          "dashed": true
        }
      ],
      "subjectBox": {
        "x": 47,
        "y": 37,
        "w": 25,
        "h": 52,
        "label": "右 1/3 受光区人物"
      },
      "focalPoint": {
        "x": 60,
        "y": 42.5,
        "label": "对焦：亮面侧颜"
      },
      "arrows": [
        {
          "x1": 64,
          "y1": 42.5,
          "x2": 85,
          "y2": 42.5,
          "kind": "teal",
          "label": "自然偏头看古门窗",
          "labelPos": [
            76,
            36
          ]
        },
        {
          "x1": 10,
          "y1": 50,
          "x2": 57,
          "y2": 45,
          "kind": "light",
          "label": "巷口斜射暖光",
          "labelPos": [
            31,
            56
          ]
        }
      ],
      "cameraCue": {
        "x": 50,
        "y": 94,
        "label": "齐胸绝对水平 · 2x（50mm）· 距人 3–4m"
      }
    },
    "diagram": {
      "backgroundLabel": "深邃石板暗巷",
      "cam": {
        "x": 43,
        "y": 84
      },
      "subject": {
        "x": 60,
        "y": 36,
        "facingDeg": 72
      },
      "light": {
        "x": 14,
        "y": 62,
        "label": "巷口斜射暖光"
      },
      "distanceLabel": "3–4 m",
      "heightLabel": "齐胸 · 端平",
      "tiltLabel": "竖构图 3:4",
      "focalLabel": "50mm / 手机 2x",
      "subjectNote": "古镇街巷站位",
      "note": "人物走在右 1/3 受光区（x≈60%），偏头看向右侧老木门；左侧保留通往深处的石板暗巷与双暖灯笼，消失点约在画面左中（x≈19%, y≈48%）。",
      "foreground": null
    },
    "pose": {
      "posture": "人物走在右 1/3 受光区（x≈60%），偏头看向右侧老木门；左侧保留通往深处的石板暗巷与双暖灯笼，消失点约在画面左中（x≈19%, y≈48%）。",
      "handsLegs": "慢步前行中一脚微屈略转侧脸看木门或橱窗，或者轻靠老门框放松肩颈，避免正面直愣愣站着。",
      "gaze": "站亮处门洞、衬暗处深巷，横平竖直端稳机身拍出电影故事感",
      "cue": "摄影师喊口令：“沿着光亮的那块石板慢慢走，顺便偏头看看旁边那扇老木门！”"
    },
    "camera": {
      "distance": "3–4 m",
      "focal": "等效 50mm（手机 2x（建筑畸变小、纵深紧凑））",
      "height": "齐胸端平机身（严禁仰俯倾斜）",
      "angle": "竖构图 3:4",
      "settings": "打开九宫格与水平仪，海平线/山脊线严禁切割头颈；人物动态时开启连拍或 Live Photo。"
    },
    "background": {
      "choose": "深邃石板暗巷",
      "avoid": "避开垃圾桶、电线杆、救生塔、杂乱路牌和密集路人。",
      "separation": "避开现代霓虹大字招牌、空调外机和密集游客；可选择清晨 7:30–9:00 或细雨刚停时石板带微反光的时段拍摄。"
    },
    "lighting": {
      "time": "日出后 1 小时 / 日落前 1 小时 / 薄云阴天最佳",
      "direction": "巷口斜射暖光",
      "exposure": "巧用“亮人暗景”：示例中巷口斜射暖光自左前方打亮人物面部、米色长裤与门前青石板，背后深巷自然压暗，无需强虚化也有立体纵深。"
    },
    "steps": [
      "在老街寻找一处“地面有光斑、背后是暗巷”的门洞或转角位置。",
      "手机切到竖构图 3:4、2x 焦段，开启网格线，齐胸端平机身绝不上仰或俯拍。",
      "先对齐画面边缘与门框、墙体竖线，确保古建筑线条笔直不“倒塌”。",
      "把左侧深邃巷道留在画面左中区域，请人物靠右 1/3 站进阳光光斑区。",
      "点人物亮部面颊锁曝光，抓拍慢步偏头的自然瞬间。"
    ],
    "mistakes": [
      "机身随手仰拍，两侧墙体歪斜：建筑透视失衡，看起来像要倒塌，显得很不专业。",
      "人站巷子正中间把路堵死：阻断视觉向深处延伸，失去了老街最迷人的纵深感。",
      "背景亮、人物站在黑影里：脸部发暗浑浊，反倒被后面亮处抢走全部注意力。"
    ],
    "improvements": [
      "打开水平网格线，宁可往后退半步也要把机身端绝对水平。",
      "把人挪到右侧 1/3 墙边门洞处，把中间到左侧走廊留空。",
      "反过来找“人亮景暗”：跨一步站进斜射光斑里再按快门。"
    ]
  },
  {
    "id": "travel-06",
    "order": 6,
    "styleId": "travel-portrait",
    "subject": "portrait",
    "title": "湖畔草坪：低机位三角形坐姿与倒影",
    "subtitle": "蹲低至距地 50–80cm 与坐姿平视，用稳定三角形坐姿配平静湖面留白",
    "summary": "蹲低至距地 50–80cm 与坐姿平视，用稳定三角形坐姿配平静湖面留白",
    "rule": "三角形构图 + 低机位",
    "difficulty": "入门必学",
    "sceneBadge": "湖畔草坪 · 入门实用",
    "aspectLabel": "3:2 横构图",
    "tags": [
      "湖畔草坪",
      "三角形构图",
      "1x–2x",
      "3:2"
    ],
    "image": "assets/images/travel/case06_lakeside_meadow_lowangle.jpg",
    "imageMeta": {
      "width": 1248,
      "height": 832
    },
    "imageType": "ai-generated",
    "imageLabel": "AI 生成照片风格示例（非真实相机实拍）",
    "honestyNote": "已同步原模块最新 AI 照片风格示例（01:28 校准版），已完成视觉核验与实测叠加坐标校准。非真实相机实拍。",
    "consistencyNotice": "",
    "hasInteractiveOverlay": true,
    "diagramImage": "assets/images/travel/case06_diagram.svg",
    "diagramImageLabel": "原模块纯矢量机位与俯视构图图解（非实拍）",
    "subjectPosition": "人物坐于左 1/3 区域（头顶顶点 x≈32%, y≈19%），撑地左臂与右侧折叠膝腿组成稳定三角形；湖岸线约在 y≈46%，远低于面部；右侧 2/3 留白给平静湖面与远山。",
    "overlay": {
      "showThirdsGrid": false,
      "horizonY": {
        "y": 44.5,
        "label": "远岸线不切头颈"
      },
      "triangle": {
        "points": [
          [
            33,
            18.5
          ],
          [
            14,
            86
          ],
          [
            56,
            84
          ]
        ],
        "labels": [
          "① 头顶顶点",
          "② 撑地手",
          "③ 侧收双腿"
        ],
        "label": "稳定三角形坐姿",
        "color": "#F2C14E"
      },
      "spaceBox": {
        "x": 52,
        "y": 14,
        "w": 45,
        "h": 48,
        "label": "右侧平静湖面留白"
      },
      "focalPoint": {
        "x": 34.5,
        "y": 26,
        "label": "对焦：受光侧眼"
      },
      "arrows": [
        {
          "x1": 37,
          "y1": 27,
          "x2": 66,
          "y2": 29,
          "kind": "teal",
          "label": "浅笑望向湖面",
          "labelPos": [
            54,
            22
          ]
        },
        {
          "x1": 86,
          "y1": 20,
          "x2": 42,
          "y2": 32,
          "kind": "light",
          "label": "午后柔侧光",
          "labelPos": [
            73,
            15
          ]
        }
      ],
      "cameraCue": {
        "x": 50,
        "y": 93,
        "label": "蹲低 50–80cm 平视坐姿 · 1.5–2x（35–50mm）"
      }
    },
    "diagram": {
      "backgroundLabel": "平静湖面与远山倒影",
      "cam": {
        "x": 45,
        "y": 80
      },
      "subject": {
        "x": 38,
        "y": 42,
        "facingDeg": 55
      },
      "light": {
        "x": 85,
        "y": 42,
        "label": "午后柔侧光"
      },
      "distanceLabel": "2–3 m",
      "heightLabel": "蹲低 50–80cm",
      "tiltLabel": "横构图 3:2",
      "focalLabel": "35–50mm / 1.5–2x",
      "subjectNote": "湖畔草坪站位",
      "note": "人物坐于左 1/3 区域（头顶顶点 x≈32%, y≈19%），撑地左臂与右侧折叠膝腿组成稳定三角形；湖岸线约在 y≈46%，远低于面部；右侧 2/3 留白给平静湖面与远山。",
      "foreground": null
    },
    "pose": {
      "posture": "人物坐于左 1/3 区域（头顶顶点 x≈32%, y≈19%），撑地左臂与右侧折叠膝腿组成稳定三角形；湖岸线约在 y≈46%，远低于面部；右侧 2/3 留白给平静湖面与远山。",
      "handsLegs": "侧身坐于野餐布，身体略微前倾显得轻盈，双腿自然折叠偏向右侧（脚尖朝侧绝不脚底对镜头），手轻扶草帽或杯子浅笑看向湖面。",
      "gaze": "蹲低至距地 50–80cm 与坐姿平视，用稳定三角形坐姿配平静湖面留白",
      "cue": "摄影师喊口令：“双腿收向湖边那边，背稍微挺一点往前倾，像在和湖对面的风打招呼一样浅笑。”"
    },
    "camera": {
      "distance": "2–3 m",
      "focal": "等效 35–50mm（手机 1x–2x（1.5x 最均衡））",
      "height": "蹲低至距地面 50–80cm，与坐姿眼睛齐平",
      "angle": "横构图 3:2",
      "settings": "打开九宫格与水平仪，海平线/山脊线严禁切割头颈；人物动态时开启连拍或 Live Photo。"
    },
    "background": {
      "choose": "平静湖面与远山倒影",
      "avoid": "避开垃圾桶、电线杆、救生塔、杂乱路牌和密集路人。",
      "separation": "开拍前花 10 秒清理野餐布旁的塑料袋、纸巾与矿泉水瓶；底部紧贴一点野草或小白花作为虚化前景，氛围感直接翻倍。"
    },
    "lighting": {
      "time": "日出后 1 小时 / 日落前 1 小时 / 薄云阴天最佳",
      "direction": "午后柔侧光",
      "exposure": "下午 4–5 点柔和侧光最舒服，绿草坪本身就像一块天然柔光反光板，能轻轻托亮人物下巴与脸颊阴影。"
    },
    "steps": [
      "先铺好素色棉麻野餐布并收走杂物，只留草帽、书或水杯 1–2 件道具。",
      "请人物侧坐在画面左侧 1/3，双腿自然收向右侧，上身略微前倾形成三角形。",
      "摄影师务必蹲低！把手机降到距地面 50–80cm（和坐着的人眼睛一样高）。",
      "往前挪半步让几株小草或野花模糊地贴在画面底部边缘做前景。",
      "确认湖岸线水平且不切过人物头顶，在浅笑看向湖面时连拍记录。"
    ],
    "mistakes": [
      "摄影师站着直接俯拍坐姿：显得头大身短，背景草皮占满画面，湖面与远山全被切没了。",
      "双腿盘坐或鞋底正对镜头：鞋底离镜头最近会被放大，画面显得粗鲁局促。",
      "野餐布周围乱糟糟满地塑料袋：一眼拉低旅拍质感，再好的构图也救不回杂物穿帮。"
    ],
    "improvements": [
      "果断蹲低到距地 50–80cm！机位降下来，气质和湖景立刻回来。",
      "双腿优雅地折叠向侧面，让脚尖朝向湖面方向。",
      "按下快门前先做“减法”，把无关杂物统一移到摄影师身后。"
    ]
  }
]
  );
})(window);
