/**
 * 全站场景目录与新手速查参考图（由 scripts/integrate_sources.py 自动生成）
 */
(function (global) {
  'use strict';
  global.CompositionRegistry.registerPlannedStyles([
    { id: 'dining-portrait', subject: 'portrait', title: '吃饭 · 餐厅与咖啡馆人像', sceneTag: '窗边对坐 · 早午餐 · 吧台 · 夜间桌灯' },
    { id: 'travel-portrait', subject: 'portrait', title: '旅行 · 户外自然风人像', sceneTag: '海边 · 栈道 · 公园 · 高山 · 古镇 · 湖畔' },
    { id: 'indoor-portrait', subject: 'portrait', title: '室内 · 居家自然光人像', sceneTag: '白纱窗 · 门框 · 沙发 · 木桌 · 飘窗 · 光影墙' },
    { id: 'street-portrait', subject: 'portrait', title: '街拍 · 城市街头人像', sceneTag: '斑马线 · 骑楼 · 窗框 · 天桥 · 巷道 · 栏杆' },
    { id: 'night-portrait', subject: 'portrait', title: '夜景 · 城市氛围感人像', sceneTag: '街灯 · 夜市 · 窗景 · 便利店 · 车流光斑 · 蓝调天台' },
    { id: 'still-life-objects', subject: 'object', title: '静物 · 生活物体与美食拍物', sceneTag: '咖啡甜点 · 早午餐 · 陶瓷器物 · 香水 · 花瓶书本' }
  ]);
  global.SITE_REFERENCE_DATA = {
  "cheatsheets": [
    {
      "id": "dining-overview",
      "title": "餐饮 8 大构图与机位速查总览",
      "category": "吃饭人像",
      "image": "assets/images/dining/overview_cheatsheet.jpg",
      "label": "教学示意总览 · 非实拍照片",
      "desc": "一图看懂对坐餐桌、45° 三角早午餐、吧台纵深、门窗框中框与暗光桌灯 8 大机位与 4 条清桌铁律。"
    },
    {
      "id": "travel-mistakes",
      "title": "户外旅拍 4 组经典错误 vs 改进对照",
      "category": "旅行人像",
      "image": "assets/images/travel/common_mistakes_comparison.svg",
      "label": "纯矢量教学示意 · 非实拍照片",
      "desc": "直观看懂海平线切头、居中撞墙、正午顶光、俯拍五五开 4 大旅拍翻车雷区与修正方法。"
    },
    {
      "id": "indoor-lighting-matrix",
      "title": "室内四大窗光角度与机位矩阵",
      "category": "室内人像",
      "image": "assets/images/indoor/indoor_lighting_matrix.svg",
      "label": "纯矢量教学示意 · 非实拍照片",
      "desc": "对照 45° 前侧短光、90° 纯侧光、柔和顺光、白纱逆光的光比与曝光补偿参考。"
    },
    {
      "id": "indoor-mistakes",
      "title": "室内人像 4 组高频翻车 vs 改进对照",
      "category": "室内人像",
      "image": "assets/images/indoor/common_mistakes_compare.svg",
      "label": "纯矢量教学示意 · 非实拍照片",
      "desc": "快速排查混色温顶灯、广角贴脸、俯拍压缩比例和阴影切脸 4 大室内通病。"
    }
  ],
  "gaps": [
    {
      "style": "吃饭 · 餐厅与咖啡馆人像",
      "source": "并行_餐饮人像",
      "photoReady": "6 / 8（含最新双栏解析卡与 review_note）",
      "missing": "2 个案例缺照片示例：case05 吧台纵深、case07 半脸与手部特写；另 case03 头顶留白略紧（实拍建议退半步留 8%–10%）。",
      "reason": "原会话生图遇服务端 HTTP 503 容量不足；当前均以高清矢量教学示意图替代。"
    },
    {
      "style": "旅行 · 户外自然风人像",
      "source": "并行_旅行人像",
      "photoReady": "6 / 6（本次已全部从 assets/photos/ 找回挂接）",
      "missing": "无缺图；细微备注：case01 实图海平线约 y=60%（高于理想下 1/3 线）；case04 示例人物约占画高 1/3，实拍可退远至 1/5–1/4；均已按实图校准标注。",
      "reason": "均为 AI 生成照片风格示例（非真实相机实拍）。"
    },
    {
      "style": "室内 · 居家自然光人像",
      "source": "并行_室内人像",
      "photoReady": "6 / 6（AI 照片风格示例齐备）",
      "missing": "无缺图；细微备注：case06 实图底边裁切约在膝下/小腿上端过渡处（略高于理想七分身）。",
      "reason": "均为 AI 生成非实拍，后续如用于真实作品集可替换为实拍成片。"
    },
    {
      "style": "街拍 · 城市街头人像",
      "source": "演示网站",
      "photoReady": "6 / 6（AI 照片风格示例齐备）",
      "missing": "无缺图。",
      "reason": "均为 AI 生成非实拍。"
    },
    {
      "style": "夜景 · 城市氛围感人像",
      "source": "并行_夜景人像",
      "photoReady": "6 / 6（AI 照片风格示例齐备）",
      "missing": "无缺图；细微备注：04 便利店橱窗加强青/粉霓虹边光第 2 次重试遇 503，现采用暖白柔光箱 + 玻璃倒影首版合格成图。",
      "reason": "均为 AI 生成非实拍。"
    },
    {
      "style": "静物 · 生活物体与美食拍物",
      "source": "并行_静物",
      "photoReady": "4 / 6（AI 照片风格示例）",
      "missing": "2 个案例缺 3 张照片示例：case04 极简香水瓶（缺 1 张）、case06 同一只马克杯翻车 vs 改进（缺正反例 2 张）",
      "reason": "原会话生图遇服务端 HTTP 503 容量不足；当前展示纯矢量构图占位与正反对照示意。"
    }
  ]
};
})(window);
