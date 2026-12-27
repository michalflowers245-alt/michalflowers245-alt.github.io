/**
 * 暖炉厨房 · 汇总演示站主交互控制器与 Hash 路由
 * 支持：
 *  - 首页：4 大导航组 + 6 个全激活类别卡片 + 多维筛选（饮食定位 / 厨具 / 难度 / ≤25分钟快手 / 7 大过敏原排除 / 实时搜索）
 *  - 菜谱详情页（#recipe/<id>）：主菜 3 图层叠加开关、早餐 AI 案例图 ⇄ 原创示意图切换、食材勾选、步骤进度、火候时间轴、熟度双标准、替代、补救、过敏原与食安、来源核验徽章
 *  - 双人搭配与通识图解页（#guides）：4 套跨类别双人餐组合 + 8 张全站通识原理图 SVG
 *  - 食品安全速查页（#safety）：温度标准表、卫生四步法、9 大过敏原与权威来源
 */
(function (global) {
  'use strict';

  var REG = global.WesternKitchenRegistry;
  var DGM = global.WesternKitchenDiagrams;
  var GUIDES = global.WesternKitchenGuides || { mealPlans: [], diagrams: [] };
  var URL_AUDIT = global.WesternKitchenUrlAudit || {};
  var URL_AUDIT_META = global.WesternKitchenUrlAuditMeta || {};

  var appRoot = document.getElementById('appRoot');
  var groupNav = document.getElementById('groupNav');
  var headerStats = document.getElementById('headerStats');
  var guidesNavBtn = document.getElementById('guidesNavBtn');
  var safetyNavBtn = document.getElementById('safetyNavBtn');

  var state = {
    view: 'home',            // 'home' | 'recipe' | 'guides' | 'safety'
    group: 'all',
    categoryId: 'all',
    dietStyle: 'all',        // 'all' | 'protein' | 'grain' | 'veg' | 'brunch' | 'light-dessert'
    cookware: 'all',         // 'all' | 'pan' | 'oven' | 'no-cook'
    difficulty: 'all',       // 'all' | '零基础推荐' | '家常进阶'
    quickOnly: false,        // totalMinutes <= 25
    excludeAllergens: [],    // ['fish', 'dairy', 'egg', 'gluten', 'treenut', 'sesame', 'soy']
    query: '',
    activeRecipeId: null,
    activeMediaMode: {},     // { recipeId: 'case' | 'diagram' }
    layers: {
      heatZones: true,
      nutritionZones: true,
      donenessCues: true
    },
    checkedIngredients: {},
    doneSteps: {}
  };

  var DIET_OPTIONS = [
    { id: 'all', label: '全部定位' },
    { id: 'protein', label: '禽肉/鱼类主菜' },
    { id: 'grain', label: '意面与全谷物' },
    { id: 'veg', label: '蔬食/浓汤/配菜' },
    { id: 'brunch', label: '日常早餐' },
    { id: 'light-dessert', label: '偶尔轻甜点' }
  ];

  var COOKWARE_OPTIONS = [
    { id: 'all', label: '全部厨具' },
    { id: 'pan', label: '平底锅 / 灶台' },
    { id: 'oven', label: '烤箱 / 空气炸锅' },
    { id: 'no-cook', label: '免开火 / 冷拌冷藏' }
  ];

  var ALLERGEN_EXCLUDE_OPTIONS = [
    { id: 'fish', label: '不含鱼类' },
    { id: 'dairy', label: '不含乳制品' },
    { id: 'egg', label: '不含鸡蛋' },
    { id: 'gluten', label: '不含麸质' },
    { id: 'treenut', label: '不含树坚果' },
    { id: 'sesame', label: '不含芝麻' },
    { id: 'soy', label: '不含大豆' }
  ];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function dishBadgeClass(r) {
    if (r.isLightDessert || r.dietStyle === 'light-dessert') return 'badge-dessert';
    if (r.proteinType === 'chicken') return 'badge-chicken';
    if (r.proteinType === 'fish') return 'badge-fish';
    if (r.dietStyle === 'grain') return 'badge-grain';
    if (r.dietStyle === 'brunch') return 'badge-brunch';
    return 'badge-veg';
  }

  function imageBadgeInfo(r) {
    if (r.imageType === 'ai-generated') {
      return { cls: 'badge-ai', text: 'AI 案例图 · 非实拍' };
    }
    if (r.imageType === 'diagram-fallback') {
      return { cls: 'badge-diagram', text: '示意图 (AI图待补) · 非实拍' };
    }
    return { cls: 'badge-diagram', text: '原创示意图 · 非实拍' };
  }

  function renderUrlStatusBadge(url) {
    var info = URL_AUDIT[url];
    if (!info) return '<span class="url-badge is-unverified">未测</span>';
    if (info.status === 'verified') {
      return '<span class="url-badge is-verified">本机直连 200</span>';
    }
    if (info.status === 'verified-browser') {
      return '<span class="url-badge is-verified">用户 Chrome 已验（加载较慢）</span>';
    }
    if (info.status === 'paywalled') {
      return '<span class="url-badge is-restricted">可打开 200 · 会员专享受限</span>';
    }
    if (info.status === 'broken') {
      return '<span class="url-badge is-broken">疑似失效 ' + esc(info.httpCode) + '</span>';
    }
    if (info.status === 'restricted') {
      return '<span class="url-badge is-restricted">反爬/受限 ' + esc(info.httpCode) + '</span>';
    }
    return '<span class="url-badge is-unverified">超时未直连</span>';
  }

  function renderHeader() {
    var stats = REG.getStats();
    groupNav.innerHTML = REG.groups.map(function (g) {
      var count = (stats.groupCounts && stats.groupCounts[g.id]) || 0;
      var active = state.group === g.id && state.view === 'home';
      return (
        '<button type="button" class="group-tab' + (active ? ' is-active' : '') + '" data-group="' + esc(g.id) + '">' +
          esc(g.label) + ' <span class="tab-count">' + count + '</span>' +
        '</button>'
      );
    }).join('');

    guidesNavBtn.classList.toggle('is-active', state.view === 'guides');
    safetyNavBtn.classList.toggle('is-active', state.view === 'safety');

    headerStats.innerHTML =
      '<span class="stat-chip">已上线 <b>' + stats.activeCategories + '</b> 类</span>' +
      '<span class="stat-chip">精选 <b>' + stats.totalRecipes + '</b> 道</span>';
  }

  function renderCategoryCard(cat) {
    var isSelected = state.categoryId === cat.id && state.view === 'home';
    return (
      '<button type="button" class="category-card' + (isSelected ? ' is-selected' : '') + '" data-open-category="' + esc(cat.id) + '">' +
        '<div class="category-card-top">' +
          '<span class="mini-tag">' + esc(cat.sceneTag || '西餐模块') + '</span>' +
          '<span class="badge badge-active">已上线 · ' + esc(cat.recipeCount) + ' 道</span>' +
        '</div>' +
        '<h3>' + esc(cat.title) + '</h3>' +
        '<p>' + esc(cat.description) + '</p>' +
        '<div class="category-card-meta">' +
          '<span>' + esc(cat.subtitle || '') + '</span>' +
          '<span>' + (isSelected ? '已筛选 ✓（点击取消）' : '筛选本类菜谱 →') + '</span>' +
        '</div>' +
      '</button>'
    );
  }

  function renderRecipeCard(r) {
    var imgBadge = imageBadgeInfo(r);
    var isAi = r.imageType === 'ai-generated';
    var hasOv = DGM.hasOverlay(r);
    var compactOverlay = hasOv
      ? DGM.renderDishOverlaySVG(r, { heatZones: true, nutritionZones: false, donenessCues: true, compact: true })
      : '';
    var tags = (r.tags || []).filter(Boolean).slice(0, 3).map(function (t) {
      return '<span class="mini-tag">' + esc(t) + '</span>';
    }).join('');

    return (
      '<button type="button" class="recipe-card" data-open-recipe="' + esc(r.id) + '">' +
        '<div class="recipe-thumb ' + (isAi ? 'is-photo' : 'is-diagram') + '">' +
          '<img src="' + esc(r.image) + '" alt="' + esc(r.title) + ' — ' + esc(r.imageLabel) + '" loading="lazy" />' +
          (compactOverlay ? '<div class="recipe-thumb-overlay">' + compactOverlay + '</div>' : '') +
          '<span class="badge ' + dishBadgeClass(r) + ' thumb-badge-tl">' + esc(r.proteinLabel || r.categoryTitle) + '</span>' +
          '<span class="badge badge-gold thumb-badge-tr">' + esc(r.difficulty) + '</span>' +
          '<span class="badge ' + imgBadge.cls + ' thumb-badge-br">' + esc(imgBadge.text) + '</span>' +
        '</div>' +
        '<div class="recipe-body">' +
          '<div class="recipe-meta-row">' +
            '<span class="recipe-num">' + esc(r.categoryTitle) + '</span>' +
            '<span>' + esc(r.cookwareLabel || '') + '</span>' +
          '</div>' +
          '<h3>' + esc(r.title) + '</h3>' +
          '<p class="recipe-summary">' + esc(r.summary) + '</p>' +
          '<div class="recipe-quick-metrics">' +
            '<span class="metric-dot">' + esc(r.servings) + '</span>' +
            '<span class="metric-dot">' + esc(r.totalTime) + '</span>' +
            '<span class="metric-dot">' + esc(r.safeTempShort || r.safeTemp) + '</span>' +
          '</div>' +
          '<div class="tag-row">' + tags + '</div>' +
          '<div class="recipe-foot">' +
            '<span>' + esc((r.sources || []).length) + ' 个参考来源</span>' +
            '<span class="recipe-open-link">查看完整教程 →</span>' +
          '</div>' +
        '</div>' +
      '</button>'
    );
  }

  function renderFilterBar() {
    var hasActive =
      state.dietStyle !== 'all' ||
      state.cookware !== 'all' ||
      state.difficulty !== 'all' ||
      state.quickOnly ||
      state.excludeAllergens.length > 0 ||
      state.query.trim() !== '' ||
      state.categoryId !== 'all';

    return (
      '<div class="filter-bar">' +
        '<div class="filter-row">' +
          '<span class="filter-label">餐品定位</span>' +
          '<div class="chip-group">' +
            DIET_OPTIONS.map(function (o) {
              return '<button type="button" class="filter-chip' + (state.dietStyle === o.id ? ' is-active' : '') + '" data-diet="' + esc(o.id) + '">' + esc(o.label) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="search-wrap">' +
            '<input type="search" class="search-input" id="recipeSearchInput" value="' + esc(state.query) + '" placeholder="搜菜名、食材（如 三文鱼 / 藜麦 / 苹果）…" aria-label="搜索菜谱" />' +
            (hasActive ? '<button type="button" class="reset-filters-btn" id="resetFiltersBtn">重置筛选</button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="filter-row">' +
          '<span class="filter-label">厨具/耗时</span>' +
          '<div class="chip-group">' +
            COOKWARE_OPTIONS.map(function (o) {
              return '<button type="button" class="filter-chip' + (state.cookware === o.id ? ' is-active' : '') + '" data-cookware="' + esc(o.id) + '">' + esc(o.label) + '</button>';
            }).join('') +
            '<button type="button" class="filter-chip' + (state.difficulty === '零基础推荐' ? ' is-active' : '') + '" data-difficulty="零基础推荐">零基础推荐</button>' +
            '<button type="button" class="filter-chip' + (state.difficulty === '家常进阶' ? ' is-active' : '') + '" data-difficulty="家常进阶">家常进阶</button>' +
            '<button type="button" class="filter-chip' + (state.quickOnly ? ' is-active' : '') + '" id="quickOnlyBtn">≤25 分钟快手</button>' +
          '</div>' +
        '</div>' +
        '<div class="filter-row">' +
          '<span class="filter-label">忌口排除</span>' +
          '<div class="chip-group">' +
            ALLERGEN_EXCLUDE_OPTIONS.map(function (o) {
              var on = state.excludeAllergens.indexOf(o.id) !== -1;
              return '<button type="button" class="filter-chip is-exclude' + (on ? ' is-active' : '') + '" data-exclude="' + esc(o.id) + '">' + esc(o.label) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderHome() {
    var categories = REG.getCategories(state.group);
    var stats = REG.getStats();
    var filteredRecipes = REG.getRecipes({
      group: state.group,
      categoryId: state.categoryId,
      dietStyle: state.dietStyle,
      cookware: state.cookware,
      difficulty: state.difficulty,
      quickOnly: state.quickOnly,
      excludeAllergens: state.excludeAllergens,
      query: state.query
    });

    var recipeGridHtml = filteredRecipes.length > 0
      ? '<div class="recipe-grid">' + filteredRecipes.map(renderRecipeCard).join('') + '</div>'
      : '<div class="empty-state">' +
          '<h3>没有匹配当前筛选条件的菜谱</h3>' +
          '<p>试试放宽忌口排除项、切换厨具或餐品定位筛选，或清空搜索关键词。</p>' +
          '<button type="button" class="btn btn-primary" id="emptyResetBtn">清空全部筛选</button>' +
        '</div>';

    var activeCatObj = state.categoryId !== 'all' ? REG.getCategoryById(state.categoryId) : null;
    var activeNotice = activeCatObj
      ? ' · 当前仅看「' + esc(activeCatObj.title) + '」'
      : '';

    appRoot.innerHTML =
      '<div class="container">' +
        '<section class="hero">' +
          '<div class="hero-card">' +
            '<div>' +
              '<span class="hero-eyebrow">独立汇总演示版 · 6 大西餐类别全上线 · 统一 2 人份</span>' +
              '<h1 class="hero-title">在家给她做一顿好看、<br/>好吃又克制健康的西餐</h1>' +
              '<p class="hero-desc">已只读整合主菜（6）、意面谷物（6）、沙拉（2）、无奶油浓汤（2）、快手配菜与蘸酱（3）及早餐轻甜点（6），共 <strong>' + stats.totalRecipes + ' 道双人份完整教程</strong>。每道均配备公制与家常用量、工具替代、火候时间轴、熟度食安、过敏原及来源核验状态。</p>' +
              '<div class="hero-pills">' +
                '<span class="hero-pill">25 道两人份 · 6 大类别</span>' +
                '<span class="hero-pill">32 张原创 SVG 示意图（纯静态公开候选 · 已排除 AI 案例图）</span>' +
                '<span class="hero-pill">0 张实拍照片 · 如实标注</span>' +
                '<span class="hero-pill">营养估算不作医学结论</span>' +
              '</div>' +
            '</div>' +
            '<aside class="hero-panel" aria-label="核心食品安全温度速览">' +
              '<div class="hero-panel-title">' +
                '<span>核心安全中心温度速览</span>' +
                '<span class="badge badge-danger">USDA / FDA</span>' +
              '</div>' +
              '<div class="temp-mini-grid">' +
                '<div class="temp-mini-box">' +
                  '<span class="lbl">禽类（鸡胸/腿）</span>' +
                  '<span class="val">74°C</span>' +
                  '<span class="sub">165°F · 测最厚处</span>' +
                '</div>' +
                '<div class="temp-mini-box">' +
                  '<span class="lbl">鱼类（三文鱼/鳕鱼）</span>' +
                  '<span class="val">63°C</span>' +
                  '<span class="sub">145°F · 不透明成瓣</span>' +
                '</div>' +
                '<div class="temp-mini-box">' +
                  '<span class="lbl">蛋类混合菜品</span>' +
                  '<span class="val">71°C</span>' +
                  '<span class="sub">160°F · 敏感者全凝</span>' +
                '</div>' +
                '<div class="temp-mini-box">' +
                  '<span class="lbl">剩菜复热 / 冷藏</span>' +
                  '<span class="val">74°C</span>' +
                  '<span class="sub">室温放置 ≤2 小时</span>' +
                '</div>' +
              '</div>' +
              '<p class="hero-panel-note">生鸡肉与生鱼<strong>不要在水龙头下冲洗</strong>；生面糊禁尝；自煮干白芸豆务必沸水煮透（破坏 PHA）。</p>' +
              '<div class="hero-panel-links">' +
                '<button type="button" class="hero-panel-link" id="heroGuidesLink">查看 4 套双人搭配与 8 张通识图 →</button>' +
                '<button type="button" class="hero-panel-link" id="heroSafetyLink">完整食安与 9 大过敏原速查 →</button>' +
              '</div>' +
            '</aside>' +
          '</div>' +
        '</section>' +

        '<section class="section">' +
          '<div class="section-head">' +
            '<div>' +
              '<h2>6 大西餐类别总览（点击筛选）</h2>' +
              '<p>所有类别均已整合上线，无预留空槽；点击任意卡片即可筛选对应类别菜谱。</p>' +
            '</div>' +
          '</div>' +
          '<div class="category-grid">' + categories.map(renderCategoryCard).join('') + '</div>' +
        '</section>' +

        '<section class="section" id="recipeSection">' +
          '<div class="section-head">' +
            '<div>' +
              '<h2>精选菜谱库 · 点击卡片查看完整教学</h2>' +
              '<p>支持按饮食定位、厨具、难度、≤25 分钟快手、7 类过敏原排除与关键词实时组合筛选。</p>' +
            '</div>' +
          '</div>' +
          renderFilterBar() +
          '<div class="results-summary" id="recipeResultsSummary">当前匹配 <b>' + filteredRecipes.length + '</b> / ' + stats.totalRecipes + ' 道菜谱' + activeNotice + '</div>' +
          '<div id="recipeGridContainer">' + recipeGridHtml + '</div>' +
        '</section>' +
      '</div>';

    bindHomeEvents();
  }

  function renderRecipeDetail() {
    var r = REG.getRecipeById(state.activeRecipeId);
    if (!r) {
      navigateHome();
      return;
    }
    var adj = REG.getAdjacentRecipes(r.id, r.categoryId);
    var checkedMap = state.checkedIngredients[r.id] || {};
    var doneMap = state.doneSteps[r.id] || {};
    var hasOv = DGM.hasOverlay(r);
    var hasSecondary = Boolean(r.secondaryDiagram && r.secondaryDiagram.path);
    var mediaMode = state.activeMediaMode[r.id] || 'case';
    var showingDiagram = hasSecondary && mediaMode === 'diagram';

    var currentImgSrc = showingDiagram ? r.secondaryDiagram.path : r.image;
    var currentImgLabel = showingDiagram ? r.secondaryDiagram.label : r.imageLabel;
    var currentIsPhoto = !showingDiagram && r.imageType === 'ai-generated';
    var imgBadge = imageBadgeInfo(r);

    var overlaySvg = (hasOv && !showingDiagram)
      ? DGM.renderDishOverlaySVG(r, {
          heatZones: state.layers.heatZones,
          nutritionZones: state.layers.nutritionZones,
          donenessCues: state.layers.donenessCues,
          compact: false
        })
      : '';
    var timelineSvg = DGM.renderTimelineSVG(r);

    var toolbarHtml = '';
    if (hasOv) {
      toolbarHtml =
        '<div class="stage-toolbar">' +
          '<span class="stage-toolbar-lbl">叠加教学标注开关：</span>' +
          '<div class="layer-toggles">' +
            '<button type="button" class="layer-btn' + (state.layers.heatZones ? ' is-on' : '') + '" data-layer="heatZones"><span class="swatch" style="background:#C95B34;"></span>火候上色位</button>' +
            '<button type="button" class="layer-btn' + (state.layers.nutritionZones ? ' is-on' : '') + '" data-layer="nutritionZones"><span class="swatch" style="background:#2F5D50;"></span>餐盘结构</button>' +
            '<button type="button" class="layer-btn' + (state.layers.donenessCues ? ' is-on' : '') + '" data-layer="donenessCues"><span class="swatch" style="background:#C48A2B;"></span>熟度与摆盘</button>' +
          '</div>' +
        '</div>';
    } else if (hasSecondary) {
      toolbarHtml =
        '<div class="stage-toolbar">' +
          '<span class="stage-toolbar-lbl">双图切换（均非实拍照片）：</span>' +
          '<div class="layer-toggles">' +
            '<button type="button" class="layer-btn' + (!showingDiagram ? ' is-on' : '') + '" data-media-mode="case">AI 视觉案例图</button>' +
            '<button type="button" class="layer-btn' + (showingDiagram ? ' is-on' : '') + '" data-media-mode="diagram">原创教学示意图</button>' +
          '</div>' +
        '</div>';
    } else {
      toolbarHtml =
        '<div class="stage-toolbar">' +
          '<span class="stage-toolbar-lbl">' + esc(r.imageLabel) + '</span>' +
          '<span class="badge ' + imgBadge.cls + '">' + esc(imgBadge.text) + '</span>' +
        '</div>';
    }

    var dessertBanner = r.isLightDessert
      ? '<div class="dessert-banner">' +
          '<strong>偶尔享用的轻甜点（非每日健康必需品）：</strong>' +
          '本道虽已减糖并搭配整果/无糖希腊酸奶，但仍含游离糖（含蜂蜜/枫糖浆）与额外热量。按 WHO 建议，游离糖应低于总能量 10%（进一步低于 5% 更佳），日常营养请优先来自正餐。' +
        '</div>'
      : '';

    var ingHtml = (r.ingredients || []).map(function (grp, gIdx) {
      var listHtml = (grp.items || []).map(function (it, iIdx) {
        var key = gIdx + '-' + iIdx;
        var checked = Boolean(checkedMap[key]);
        return (
          '<li class="ing-item' + (checked ? ' is-checked' : '') + '" data-ing-key="' + key + '">' +
            '<input type="checkbox"' + (checked ? ' checked' : '') + ' aria-label="标记 ' + esc(it.name) + ' 已备好" />' +
            '<span>' +
              '<span class="ing-name">' + esc(it.name) + '</span>' +
              (it.note ? '<span class="ing-note">' + esc(it.note) + '</span>' : '') +
            '</span>' +
            '<span class="ing-amount">' + esc(it.amount) + '</span>' +
          '</li>'
        );
      }).join('');
      return '<div class="ing-group"><h3>' + esc(grp.group) + '</h3><ul class="ing-list">' + listHtml + '</ul></div>';
    }).join('');

    var mustTools = ((r.tools && r.tools.essential) || []).map(function (t) {
      return '<span class="tool-tag">' + esc(t) + '</span>';
    }).join('');
    var optTools = ((r.tools && r.tools.optional) || []).map(function (t) {
      return '<span class="tool-tag is-opt">' + esc(t) + '</span>';
    }).join('');

    var stepsHtml = (r.steps || []).map(function (s, idx) {
      var isDone = Boolean(doneMap[idx]);
      return (
        '<div class="step-item' + (isDone ? ' is-done' : '') + '" data-step-idx="' + idx + '" role="checkbox" aria-checked="' + (isDone ? 'true' : 'false') + '" tabindex="0">' +
          '<div class="step-num">' + (isDone ? '✓' : (idx + 1)) + '</div>' +
          '<div>' +
            '<div class="step-head">' +
              '<h3>' + esc(s.title) + '</h3>' +
              (s.heat ? '<span class="step-meta-pill">' + esc(s.heat) + '</span>' : '') +
              (s.time ? '<span class="step-meta-pill is-time">' + esc(s.time) + '</span>' : '') +
            '</div>' +
            '<p class="step-body">' + esc(s.detail) + '</p>' +
            (s.cue ? '<div class="step-cue"><strong>要点与状态：</strong>' + esc(s.cue) + '</div>' : '') +
          '</div>' +
        '</div>'
      );
    }).join('');

    var visualCues = ((r.doneness && r.doneness.visual) || []).map(function (v) {
      return '<li>' + esc(v) + '</li>';
    }).join('');

    var subsHtml = (r.substitutions || []).map(function (sub) {
      return (
        '<div class="sub-card">' +
          '<div class="sub-from">替代项：' + esc(sub.original) + '</div>' +
          '<div class="sub-to">→ ' + esc(sub.substitute) + '</div>' +
          (sub.note ? '<p class="sub-note">' + esc(sub.note) + '</p>' : '') +
        '</div>'
      );
    }).join('');

    var failuresHtml = (r.failures || []).map(function (f) {
      return (
        '<div class="failure-row">' +
          '<div class="failure-col is-symptom"><span class="lbl">常见翻车现象</span>' + esc(f.issue) + '</div>' +
          '<div class="failure-col is-cause"><span class="lbl">背后原因</span>' + esc(f.cause) + '</div>' +
          '<div class="failure-col is-fix"><span class="lbl">补救与预防</span>' + esc(f.fix) + '</div>' +
        '</div>'
      );
    }).join('');

    var allergenTags = (r.allergens || []).map(function (a) {
      var isNone = String(a).indexOf('无已知') !== -1 || String(a).indexOf('默认不含') !== -1 || String(a).indexOf('：无（') !== -1;
      return '<span class="badge ' + (isNone ? 'badge-active' : 'badge-danger') + ' badge-wrap">' + esc(a) + '</span>';
    }).join('');

    var safetyBullets = (r.foodSafety || []).map(function (s) {
      return '<li>' + esc(s) + '</li>';
    }).join('');

    var sourcesHtml = (r.sources || []).map(function (src) {
      return (
        '<li class="source-item">' +
          '<div class="source-item-top">' +
            '<a href="' + esc(src.url) + '" target="_blank" rel="noopener noreferrer">' + esc(src.title) + '</a>' +
            renderUrlStatusBadge(src.url) +
          '</div>' +
          (src.note ? '<span class="source-note">' + esc(src.note) + '</span>' : '') +
        '</li>'
      );
    }).join('');

    var nutritionEstHtml = r.nutritionEstimate
      ? '<div class="nutrition-est-box">' +
          '<strong>营养参考估算区间（非实验室实测 / 非医学结论）</strong>' +
          '<div class="nutrition-est-val">' + esc(r.nutritionEstimate.label) + '</div>' +
          '<p>' + esc(r.nutritionEstimate.note) + '</p>' +
        '</div>'
      : '<div class="nutrition-est-box is-neutral">' +
          '<strong>营养说明（未做实验室测定）</strong>' +
          '<p>本菜谱不编造精确卡路里或营养克重数字；仅客观说明食材结构与少油减奶油烹饪方式，不可作为医学或减重处方。</p>' +
        '</div>';

    var relatedDiagsHtml = (r.relatedDiagrams && r.relatedDiagrams.length > 0)
      ? '<section class="info-card">' +
          '<div class="info-card-head"><h2>配套通识教学原理图（原创 SVG · 非实拍）</h2><span>点击「搭配与图解」可浏览全站 8 张</span></div>' +
          '<div class="related-diag-grid">' +
            r.relatedDiagrams.map(function (d) {
              return '<figure class="diag-figure"><img src="' + esc(d.path) + '" alt="' + esc(d.title) + '" loading="lazy" /><figcaption>' + esc(d.title) + '（原创教学示意图 · 非实拍）</figcaption></figure>';
            }).join('') +
          '</div>' +
        '</section>'
      : '';

    var pairingHtml = (r.pairing || []).length > 0
      ? '<div class="health-fact-box">' +
          '<strong>二人餐搭配建议</strong>' +
          '<ul style="margin:4px 0 0;padding-left:18px;">' +
            r.pairing.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') +
          '</ul>' +
        '</div>'
      : '';

    var totalIng = 0;
    (r.ingredients || []).forEach(function (g) { totalIng += (g.items || []).length; });
    var doneIngCount = Object.keys(checkedMap).filter(function (k) { return checkedMap[k]; }).length;
    var doneStepCount = Object.keys(doneMap).filter(function (k) { return doneMap[k]; }).length;

    appRoot.innerHTML =
      '<div class="container detail-page">' +
        '<div class="detail-topbar">' +
          '<div class="breadcrumb">' +
            '<button type="button" id="backHomeBtn">← 返回菜谱总览</button>' +
            '<span>/</span>' +
            '<span>' + esc(r.categoryTitle) + '</span>' +
            '<span>/</span>' +
            '<span>第 ' + String(adj.index + 1) + ' / ' + adj.total + ' 道</span>' +
          '</div>' +
          '<div class="adjacent-nav">' +
            '<button type="button" class="btn btn-sm" id="prevRecipeBtn"' + (adj.prev ? '' : ' disabled style="opacity:0.45;cursor:not-allowed;"') + '>← 上一道</button>' +
            '<button type="button" class="btn btn-sm" id="nextRecipeBtn"' + (adj.next ? '' : ' disabled style="opacity:0.45;cursor:not-allowed;"') + '>下一道 →</button>' +
          '</div>' +
        '</div>' +

        dessertBanner +

        '<section class="detail-hero">' +
          '<div class="detail-title-block">' +
            '<div class="detail-badges">' +
              '<span class="badge ' + dishBadgeClass(r) + '">' + esc(r.proteinLabel || r.categoryTitle) + '</span>' +
              '<span class="badge badge-gold">' + esc(r.difficulty) + '</span>' +
              '<span class="badge badge-active">' + esc(r.cookwareLabel) + '</span>' +
              '<span class="badge ' + imgBadge.cls + '">' + esc(currentImgLabel) + '</span>' +
            '</div>' +
            '<h1>' + esc(r.title) + '</h1>' +
            (r.subtitle ? '<p class="detail-en-sub">' + esc(r.subtitle) + '</p>' : '') +
            '<p class="detail-subtitle">' + esc(r.summary) + '</p>' +
          '</div>' +

          '<div class="detail-hero-grid">' +
            '<div class="stage-card">' +
              toolbarHtml +
              '<div class="stage-viewport ' + (currentIsPhoto ? 'is-photo' : 'is-diagram') + '">' +
                '<img src="' + esc(currentImgSrc) + '" alt="' + esc(r.title) + ' — ' + esc(currentImgLabel) + '" />' +
                (overlaySvg ? '<div class="stage-overlay" id="stageOverlay">' + overlaySvg + '</div>' : '') +
              '</div>' +
              '<div class="stage-caption">' +
                '<span><strong>图片来源标注：</strong>' + esc(currentImgLabel) + '</span>' +
                '<span>' + (currentIsPhoto ? 'AI 示意图' : '矢量图完整缩放无裁切') + '</span>' +
              '</div>' +
            '</div>' +

            '<div class="facts-panel">' +
              '<div class="fact-grid">' +
                '<div class="fact-box"><span class="k">默认分量</span><span class="v">' + esc(r.servings) + '</span></div>' +
                '<div class="fact-box"><span class="k">耗时说明</span><span class="v">' + esc(r.totalTime) + '</span></div>' +
                '<div class="fact-box"><span class="k">备菜 / 烹饪</span><span class="v">' + esc(r.prepTime) + ' / ' + esc(r.cookTime) + '</span></div>' +
                '<div class="fact-box"><span class="k">静置 / 冷藏</span><span class="v">' + esc(r.restTime || '无需静置') + '</span></div>' +
              '</div>' +
              '<div class="temp-highlight-card">' +
                '<span class="k">核心熟度 / 安全温度标准</span>' +
                '<span class="v">' + esc(r.safeTempShort || r.safeTemp) + '</span>' +
                '<p>' + esc(r.safeTemp) + '</p>' +
              '</div>' +
              '<div class="health-fact-box">' +
                '<strong>健康与风味取舍（克制客观说明）</strong>' +
                esc(r.healthNotes) +
              '</div>' +
              nutritionEstHtml +
              pairingHtml +
            '</div>' +
          '</div>' +
        '</section>' +

        '<div class="detail-grid-2">' +
          '<section class="info-card">' +
            '<div class="info-card-head">' +
              '<h2>两人份食材与明确用量</h2>' +
              '<div style="display:flex;align-items:center;gap:10px;">' +
                '<span>已勾选 ' + doneIngCount + ' / ' + totalIng + ' 项</span>' +
                (doneIngCount > 0 ? '<button type="button" class="reset-filters-btn" id="resetIngBtn">清空勾选</button>' : '') +
              '</div>' +
            '</div>' +
            ingHtml +
          '</section>' +

          '<section class="info-card">' +
            '<div class="info-card-head">' +
              '<h2>所需工具与厨具替代</h2>' +
              '<span>普通家庭厨房即可完成</span>' +
            '</div>' +
            '<div class="tool-block"><h3>必备工具</h3><div class="tool-tags">' + mustTools + '</div></div>' +
            (optTools ? '<div class="tool-block"><h3>加分 / 推荐工具</h3><div class="tool-tags">' + optTools + '</div></div>' : '') +
            (r.tools && r.tools.alternative ? '<div class="alt-cookware-note"><strong>无对应厨具怎么办：</strong>' + esc(r.tools.alternative) + '</div>' : '') +
          '</section>' +
        '</div>' +

        '<section class="info-card">' +
          '<div class="info-card-head">' +
            '<h2>火候节奏与逐步操作</h2>' +
            '<div style="display:flex;align-items:center;gap:10px;">' +
              '<span>已完成 ' + doneStepCount + ' / ' + (r.steps || []).length + ' 步（点击步骤打勾）</span>' +
              (doneStepCount > 0 ? '<button type="button" class="reset-filters-btn" id="resetStepBtn">重置进度</button>' : '') +
            '</div>' +
          '</div>' +
          '<div class="timeline-wrap">' + timelineSvg + '</div>' +
          '<div class="step-list">' + stepsHtml + '</div>' +
        '</section>' +

        '<section class="info-card">' +
          '<div class="info-card-head">' +
            '<h2>熟度判断双标准</h2>' +
            '<span>探针测温与外观/手感双重确认</span>' +
          '</div>' +
          '<div class="doneness-grid">' +
            '<div class="doneness-box is-probe">' +
              '<h3>温度 / 安全底线标准</h3>' +
              '<p>' + esc(r.doneness && r.doneness.probe) + '</p>' +
            '</div>' +
            '<div class="doneness-box is-visual">' +
              '<h3>外观 / 口感 / 人群判断</h3>' +
              '<ul>' + visualCues + '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="info-card">' +
          '<div class="info-card-head">' +
            '<h2>常见失败现象、原因与补救</h2>' +
            '<span>提前规避新手最容易翻车的点</span>' +
          '</div>' +
          '<div class="failure-list">' + failuresHtml + '</div>' +
        '</section>' +

        '<div class="detail-grid-2">' +
          '<section class="info-card">' +
            '<div class="info-card-head">' +
              '<h2>食材与调味替代方案</h2>' +
              '<span>买不到或有忌口时灵活替换</span>' +
            '</div>' +
            '<div class="sub-grid">' + subsHtml + '</div>' +
          '</section>' +

          '<section class="info-card">' +
            '<div class="info-card-head">' +
              '<h2>过敏原与食品安全清单</h2>' +
              '<span>参考 FDA 9 大过敏原与 USDA / GOV.UK 指南</span>' +
            '</div>' +
            '<div class="allergen-row">' + allergenTags + '</div>' +
            '<ul class="safety-bullet-list">' + safetyBullets + '</ul>' +
          '</section>' +
        '</div>' +

        relatedDiagsHtml +

        '<section class="info-card">' +
          '<div class="info-card-head">' +
            '<h2>交叉核对的参考来源与实测状态</h2>' +
            '<span>核验快照：' + esc(URL_AUDIT_META.checkedAt || '未记录') + '（受限/超时需浏览器人工打开，404 疑似失效）</span>' +
          '</div>' +
          (r.crossCheckNote ? '<p class="cross-check-note"><strong>交叉核对说明：</strong>' + esc(r.crossCheckNote) + '</p>' : '') +
          '<ul class="source-list">' + sourcesHtml + '</ul>' +
        '</section>' +
      '</div>';

    bindDetailEvents(r, adj);
  }

  function renderGuidesPage() {
    var plansHtml = (GUIDES.mealPlans || []).map(function (p) {
      var links = (p.recipeIds || []).map(function (rid) {
        var r = REG.getRecipeById(rid);
        if (!r) return '';
        return '<button type="button" class="plan-recipe-link" data-open-recipe="' + esc(rid) + '">' + esc(r.title) + ' →</button>';
      }).join('');
      return (
        '<div class="plan-card">' +
          '<div class="plan-card-top">' +
            '<span class="mini-tag">' + esc(p.scene) + '</span>' +
            '<span class="badge badge-gold">' + esc(p.time) + '</span>' +
          '</div>' +
          '<h3>' + esc(p.title) + '</h3>' +
          '<p>' + esc(p.note) + '</p>' +
          '<div class="plan-recipe-list">' + links + '</div>' +
        '</div>'
      );
    }).join('');

    var diagsHtml = (GUIDES.diagrams || []).map(function (d) {
      return (
        '<figure class="guide-diag-card">' +
          '<div class="guide-diag-img"><img src="' + esc(d.path) + '" alt="' + esc(d.title) + '" loading="lazy" /></div>' +
          '<figcaption>' +
            '<span class="mini-tag">' + esc(d.category) + '</span>' +
            '<h3>' + esc(d.title) + '</h3>' +
            '<p>' + esc(d.note) + '</p>' +
          '</figcaption>' +
        '</figure>'
      );
    }).join('');

    appRoot.innerHTML =
      '<div class="container detail-page">' +
        '<div class="detail-topbar">' +
          '<div class="breadcrumb">' +
            '<button type="button" id="backHomeBtn">← 返回菜谱总览</button>' +
            '<span>/</span>' +
            '<span>双人搭配方案与通识原理图解</span>' +
          '</div>' +
        '</div>' +

        '<section class="detail-hero" style="margin-bottom:18px;">' +
          '<span class="badge badge-active">跨类别实操联动</span>' +
          '<h1 style="margin:10px 0 8px;font-size:1.7rem;">双人西餐搭配方案与 8 张通识原理图</h1>' +
          '<p class="detail-subtitle" style="margin:0;">把主菜、意面谷物、沙拉、无奶油浓汤、配菜蘸酱与早午餐串成一桌真正省心的两人份餐单。下方 8 张原理图均为<strong>原创 SVG 教学示意图（非实拍照片）</strong>。</p>' +
        '</section>' +

        '<section class="info-card">' +
          '<div class="info-card-head"><h2>4 套跨类别双人餐组合方案</h2><span>点击菜名可直达完整教程</span></div>' +
          '<div class="plan-grid">' + plansHtml + '</div>' +
        '</section>' +

        '<section class="info-card">' +
          '<div class="info-card-head"><h2>8 张全站通识教学原理图（原创 SVG）</h2><span>无损矢量缩放 · 无外部字体依赖</span></div>' +
          '<div class="guide-diag-grid">' + diagsHtml + '</div>' +
        '</section>' +
      '</div>';

    document.getElementById('backHomeBtn').addEventListener('click', navigateHome);
    appRoot.querySelectorAll('[data-open-recipe]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateRecipe(btn.getAttribute('data-open-recipe'));
      });
    });
  }

  function renderSafetyPage() {
    var fs = REG.getFoodSafety();
    if (!fs) {
      navigateHome();
      return;
    }

    var tempRows = (fs.temperatures || []).map(function (t) {
      return (
        '<tr>' +
          '<td><strong>' + esc(t.category) + '</strong><br /><span style="font-size:0.78rem;color:var(--ink-muted);">' + esc(t.examples) + '</span></td>' +
          '<td class="temp-val">' + esc(t.tempC) + ' / ' + esc(t.tempF) + '</td>' +
          '<td style="font-size:0.82rem;color:var(--ink-secondary);">' + esc(t.note) + '</td>' +
        '</tr>'
      );
    }).join('');

    var fourSteps = (fs.fourSteps || []).map(function (s) {
      return '<div class="step4-card"><h3>' + esc(s.title) + '</h3><p>' + esc(s.detail) + '</p></div>';
    }).join('');

    var allergens = (fs.majorAllergens || []).map(function (a) {
      return '<div class="sub-card"><div class="sub-from">' + esc(a.name) + '</div><p class="sub-note">' + esc(a.examples) + '</p></div>';
    }).join('');

    var sourcesHtml = (fs.sources || []).map(function (src) {
      return (
        '<li class="source-item">' +
          '<div class="source-item-top">' +
            '<a href="' + esc(src.url) + '" target="_blank" rel="noopener noreferrer">' + esc(src.title) + '</a>' +
            renderUrlStatusBadge(src.url) +
          '</div>' +
          '<span class="source-note">' + esc(src.note) + '</span>' +
        '</li>'
      );
    }).join('');

    appRoot.innerHTML =
      '<div class="container detail-page">' +
        '<div class="detail-topbar">' +
          '<div class="breadcrumb">' +
            '<button type="button" id="backHomeBtn">← 返回首页</button>' +
            '<span>/</span>' +
            '<span>家庭西餐食品安全与过敏原速查</span>' +
          '</div>' +
        '</div>' +

        '<section class="detail-hero" style="margin-bottom:18px;">' +
          '<span class="badge badge-danger">权威基准汇总</span>' +
          '<h1 style="margin:10px 0 8px;font-size:1.7rem;">家常西餐食品安全、熟度与过敏原速查</h1>' +
          '<p class="detail-subtitle" style="margin:0;">综合 USDA FSIS、FoodSafety.gov、CDC、FDA、GOV.UK、哈佛公卫与 WHO 公开资料整理。所有营养与食安提示仅供家庭烹饪参考，不构成个体医疗意见。</p>' +
        '</section>' +

        '<div class="safety-page-grid">' +
          '<section class="info-card" style="margin-bottom:0;">' +
            '<div class="info-card-head"><h2>安全最低中心温度与冷链红线</h2><span>USDA / FoodSafety.gov</span></div>' +
            '<div class="table-scroll">' +
              '<table class="temp-table">' +
                '<thead><tr><th>食材类型</th><th>最低标准</th><th>说明与适用菜谱</th></tr></thead>' +
                '<tbody>' + tempRows + '</tbody>' +
              '</table>' +
            '</div>' +
          '</section>' +

          '<section class="info-card" style="margin-bottom:0;">' +
            '<div class="info-card-head"><h2>厨房卫生四步原则与特殊风险</h2><span>CDC / GOV.UK</span></div>' +
            '<div class="step4-grid">' + fourSteps + '</div>' +
          '</section>' +
        '</div>' +

        '<section class="info-card" style="margin-top:18px;">' +
          '<div class="info-card-head"><h2>FDA 9 大主要过敏原对照（做给伴侣前先确认忌口）</h2><span>含本汇总站常见原料</span></div>' +
          '<div class="sub-grid allergen-grid-3">' + allergens + '</div>' +
          '<div class="alt-cookware-note" style="margin-top:14px;"><strong>额外提醒：</strong>' + esc(fs.extraNote || '') + '</div>' +
        '</section>' +

        '<section class="info-card">' +
          '<div class="info-card-head"><h2>官方资料来源（附本机直连核验状态）</h2><span>核验快照：' + esc(URL_AUDIT_META.checkedAt || '') + '</span></div>' +
          '<ul class="source-list">' + sourcesHtml + '</ul>' +
        '</section>' +
      '</div>';

    document.getElementById('backHomeBtn').addEventListener('click', navigateHome);
  }

  function bindHomeEvents() {
    var heroSafety = document.getElementById('heroSafetyLink');
    if (heroSafety) heroSafety.addEventListener('click', navigateSafety);
    var heroGuides = document.getElementById('heroGuidesLink');
    if (heroGuides) heroGuides.addEventListener('click', navigateGuides);

    appRoot.querySelectorAll('[data-open-category]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cid = btn.getAttribute('data-open-category');
        state.categoryId = state.categoryId === cid ? 'all' : cid;
        render();
        var sec = document.getElementById('recipeSection');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    appRoot.querySelectorAll('[data-open-recipe]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateRecipe(btn.getAttribute('data-open-recipe'));
      });
    });

    appRoot.querySelectorAll('[data-diet]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.dietStyle = btn.getAttribute('data-diet');
        render();
      });
    });

    appRoot.querySelectorAll('[data-cookware]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.cookware = btn.getAttribute('data-cookware');
        render();
      });
    });

    appRoot.querySelectorAll('[data-difficulty]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-difficulty');
        state.difficulty = state.difficulty === val ? 'all' : val;
        render();
      });
    });

    var quickBtn = document.getElementById('quickOnlyBtn');
    if (quickBtn) {
      quickBtn.addEventListener('click', function () {
        state.quickOnly = !state.quickOnly;
        render();
      });
    }

    appRoot.querySelectorAll('[data-exclude]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var code = btn.getAttribute('data-exclude');
        var idx = state.excludeAllergens.indexOf(code);
        if (idx === -1) state.excludeAllergens.push(code);
        else state.excludeAllergens.splice(idx, 1);
        render();
      });
    });

    var searchInput = document.getElementById('recipeSearchInput');
    var searchWrap = searchInput ? searchInput.parentNode : null;

    function resetAll() {
      state.categoryId = 'all';
      state.dietStyle = 'all';
      state.cookware = 'all';
      state.difficulty = 'all';
      state.quickOnly = false;
      state.excludeAllergens = [];
      state.query = '';
      render();
    }

    function hasActiveFilters() {
      return (
        state.dietStyle !== 'all' ||
        state.cookware !== 'all' ||
        state.difficulty !== 'all' ||
        state.quickOnly ||
        state.excludeAllergens.length > 0 ||
        state.query.trim() !== '' ||
        state.categoryId !== 'all'
      );
    }

    function updateSearchResultsOnly() {
      var stats = REG.getStats();
      var filteredRecipes = REG.getRecipes({
        group: state.group,
        categoryId: state.categoryId,
        dietStyle: state.dietStyle,
        cookware: state.cookware,
        difficulty: state.difficulty,
        quickOnly: state.quickOnly,
        excludeAllergens: state.excludeAllergens,
        query: state.query
      });
      var activeCatObj = state.categoryId !== 'all' ? REG.getCategoryById(state.categoryId) : null;
      var activeNotice = activeCatObj ? ' · 当前仅看「' + esc(activeCatObj.title) + '」' : '';
      var summaryEl = document.getElementById('recipeResultsSummary');
      if (summaryEl) {
        summaryEl.innerHTML = '当前匹配 <b>' + filteredRecipes.length + '</b> / ' + stats.totalRecipes + ' 道菜谱' + activeNotice;
      }
      var gridContainer = document.getElementById('recipeGridContainer');
      if (gridContainer) {
        gridContainer.innerHTML = filteredRecipes.length > 0
          ? '<div class="recipe-grid">' + filteredRecipes.map(renderRecipeCard).join('') + '</div>'
          : '<div class="empty-state">' +
              '<h3>没有匹配当前筛选条件的菜谱</h3>' +
              '<p>试试放宽忌口排除项、切换厨具或餐品定位筛选，或清空搜索关键词。</p>' +
              '<button type="button" class="btn btn-primary" id="emptyResetBtn">清空全部筛选</button>' +
            '</div>';
        gridContainer.querySelectorAll('[data-open-recipe]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            navigateRecipe(btn.getAttribute('data-open-recipe'));
          });
        });
        var newEmptyReset = document.getElementById('emptyResetBtn');
        if (newEmptyReset) newEmptyReset.addEventListener('click', resetAll);
      }
      if (searchWrap) {
        var existingReset = document.getElementById('resetFiltersBtn');
        if (hasActiveFilters() && !existingReset) {
          var rb = document.createElement('button');
          rb.type = 'button';
          rb.className = 'reset-filters-btn';
          rb.id = 'resetFiltersBtn';
          rb.textContent = '重置筛选';
          rb.addEventListener('click', resetAll);
          searchWrap.appendChild(rb);
        } else if (!hasActiveFilters() && existingReset) {
          existingReset.parentNode.removeChild(existingReset);
        }
      }
    }

    if (searchInput) {
      var isComposing = false;
      searchInput.addEventListener('compositionstart', function () {
        isComposing = true;
      });
      searchInput.addEventListener('compositionend', function (e) {
        isComposing = false;
        state.query = e.target.value;
        updateSearchResultsOnly();
      });
      searchInput.addEventListener('input', function (e) {
        state.query = e.target.value;
        if (!isComposing) {
          updateSearchResultsOnly();
        }
      });
    }

    var resetBtn = document.getElementById('resetFiltersBtn');
    if (resetBtn) resetBtn.addEventListener('click', resetAll);
    var emptyReset = document.getElementById('emptyResetBtn');
    if (emptyReset) emptyReset.addEventListener('click', resetAll);
  }

  function bindDetailEvents(recipe, adj) {
    document.getElementById('backHomeBtn').addEventListener('click', navigateHome);

    var prevBtn = document.getElementById('prevRecipeBtn');
    if (prevBtn && adj.prev) {
      prevBtn.addEventListener('click', function () { navigateRecipe(adj.prev.id); });
    }
    var nextBtn = document.getElementById('nextRecipeBtn');
    if (nextBtn && adj.next) {
      nextBtn.addEventListener('click', function () { navigateRecipe(adj.next.id); });
    }

    appRoot.querySelectorAll('[data-layer]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-layer');
        state.layers[key] = !state.layers[key];
        btn.classList.toggle('is-on', state.layers[key]);
        var overlayEl = document.getElementById('stageOverlay');
        if (overlayEl) {
          overlayEl.innerHTML = DGM.renderDishOverlaySVG(recipe, {
            heatZones: state.layers.heatZones,
            nutritionZones: state.layers.nutritionZones,
            donenessCues: state.layers.donenessCues,
            compact: false
          });
        }
      });
    });

    appRoot.querySelectorAll('[data-media-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeMediaMode[recipe.id] = btn.getAttribute('data-media-mode');
        render();
      });
    });

    appRoot.querySelectorAll('[data-ing-key]').forEach(function (row) {
      row.addEventListener('click', function (e) {
        var key = row.getAttribute('data-ing-key');
        if (!state.checkedIngredients[recipe.id]) state.checkedIngredients[recipe.id] = {};
        var checkbox = row.querySelector('input[type="checkbox"]');
        var nextVal = e.target === checkbox ? checkbox.checked : !state.checkedIngredients[recipe.id][key];
        state.checkedIngredients[recipe.id][key] = nextVal;
        render();
      });
    });

    var resetIngBtn = document.getElementById('resetIngBtn');
    if (resetIngBtn) {
      resetIngBtn.addEventListener('click', function () {
        state.checkedIngredients[recipe.id] = {};
        render();
      });
    }

    appRoot.querySelectorAll('[data-step-idx]').forEach(function (row) {
      function toggleStep() {
        var idx = row.getAttribute('data-step-idx');
        if (!state.doneSteps[recipe.id]) state.doneSteps[recipe.id] = {};
        state.doneSteps[recipe.id][idx] = !state.doneSteps[recipe.id][idx];
        render();
      }
      row.addEventListener('click', toggleStep);
      row.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleStep();
        }
      });
    });

    var resetStepBtn = document.getElementById('resetStepBtn');
    if (resetStepBtn) {
      resetStepBtn.addEventListener('click', function () {
        state.doneSteps[recipe.id] = {};
        render();
      });
    }
  }

  function resetScrollTop() {
    var html = document.documentElement;
    var prevBehavior = html ? html.style.scrollBehavior : '';
    if (html) html.style.scrollBehavior = 'auto';
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    if (html) html.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
    if (global.requestAnimationFrame) {
      global.requestAnimationFrame(function () {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        if (html) {
          html.scrollTop = 0;
          html.style.scrollBehavior = prevBehavior;
        }
        if (document.body) document.body.scrollTop = 0;
      });
    } else if (html) {
      html.style.scrollBehavior = prevBehavior;
    }
  }

  function navigateHome() {
    state.view = 'home';
    state.activeRecipeId = null;
    window.location.hash = '#home';
    render();
    resetScrollTop();
  }

  function navigateRecipe(recipeId) {
    if (!REG.getRecipeById(recipeId)) return;
    state.view = 'recipe';
    state.activeRecipeId = recipeId;
    window.location.hash = '#recipe/' + recipeId;
    render();
    resetScrollTop();
  }

  function navigateGuides() {
    state.view = 'guides';
    state.activeRecipeId = null;
    window.location.hash = '#guides';
    render();
    resetScrollTop();
  }

  function navigateSafety() {
    state.view = 'safety';
    state.activeRecipeId = null;
    window.location.hash = '#safety';
    render();
    resetScrollTop();
  }

  function syncFromHash() {
    var h = (window.location.hash || '').replace(/^#/, '');
    if (h.indexOf('recipe/') === 0) {
      var rid = h.slice('recipe/'.length);
      if (REG.getRecipeById(rid)) {
        state.view = 'recipe';
        state.activeRecipeId = rid;
        return;
      }
    }
    if (h === 'guides') {
      state.view = 'guides';
      return;
    }
    if (h === 'safety') {
      state.view = 'safety';
      return;
    }
    state.view = 'home';
    state.activeRecipeId = null;
  }

  function render() {
    renderHeader();
    if (state.view === 'recipe') renderRecipeDetail();
    else if (state.view === 'guides') renderGuidesPage();
    else if (state.view === 'safety') renderSafetyPage();
    else renderHome();
  }

  // Global Header Listeners
  document.getElementById('brandLink').addEventListener('click', function (e) {
    e.preventDefault();
    state.group = 'all';
    state.categoryId = 'all';
    navigateHome();
  });

  groupNav.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-group]');
    if (!btn) return;
    state.group = btn.getAttribute('data-group');
    state.categoryId = 'all';
    state.view = 'home';
    window.location.hash = '#home';
    render();
    resetScrollTop();
  });

  guidesNavBtn.addEventListener('click', navigateGuides);
  safetyNavBtn.addEventListener('click', navigateSafety);

  window.addEventListener('hashchange', function () {
    syncFromHash();
    render();
    resetScrollTop();
  });

  document.addEventListener('keydown', function (e) {
    if (state.view !== 'recipe') return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    var r = REG.getRecipeById(state.activeRecipeId);
    if (!r) return;
    var adj = REG.getAdjacentRecipes(r.id, r.categoryId);
    if (e.key === 'ArrowLeft' && adj.prev) navigateRecipe(adj.prev.id);
    else if (e.key === 'ArrowRight' && adj.next) navigateRecipe(adj.next.id);
  });

  syncFromHash();
  render();
})(window);
