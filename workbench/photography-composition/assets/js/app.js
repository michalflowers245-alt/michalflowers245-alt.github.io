/**
 * 构图实验室 · 汇总演示版主控制器
 * 支持：6 大场景 38 案例统一筛选（题材 / 场景 / 素材类型 / 难度 / 实时搜索不丢中文光标）、
 * 案例详情页（实时 SVG 标注开关 / 竖图居中防错位 / 原模块精绘解析图切换 / 键位导航）、
 * 首页新手速查图卡切换与全站透明缺口清单。
 */
(function (global) {
  'use strict';

  var REG = global.CompositionRegistry;
  var OVL = global.CompositionOverlays;
  var REF = global.SITE_REFERENCE_DATA || { cheatsheets: [], gaps: [] };

  var appRoot = document.getElementById('appRoot');
  var subjectNav = document.getElementById('subjectNav');
  var headerStats = document.getElementById('headerStats');

  var state = {
    view: 'home',         // 'home' | 'case'
    subject: 'all',       // 'all' | 'portrait' | 'object'
    styleId: 'all',       // 'all' | style.id
    assetType: 'all',     // 'all' | 'ai-generated' | 'diagram-only'
    difficulty: 'all',    // 'all' | '入门必学' | '进阶实战' | '光影氛围'
    query: '',
    activeCaseId: null,
    activeCheatsheetIdx: 0,
    stageMode: 'main',    // 'main' | 'diagram'
    diagramTab: 'svg',    // 'svg' | 'module'
    layers: {
      guides: true,
      subject: true,
      directions: true
    }
  };

  var DIFFICULTY_OPTIONS = ['all', '入门必学', '进阶实战', '光影氛围'];
  var ASSET_OPTIONS = [
    { id: 'all', label: '全部素材' },
    { id: 'ai-generated', label: '照片风格示例' },
    { id: 'diagram-only', label: '教学示意图' }
  ];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function resolveImageSrc(path) {
    var map = global.INLINE_IMAGES || {};
    if (global.location && global.location.protocol === 'file:' && map[path]) {
      return map[path];
    }
    return path;
  }

  function renderImg(path, altText, className, lazy) {
    var src = resolveImageSrc(path);
    var cls = className ? ' class="' + esc(className) + '"' : '';
    var loadingAttr = lazy ? ' loading="lazy"' : '';
    return (
      '<img src="' + esc(src) + '" data-orig-src="' + esc(path) + '" alt="' + esc(altText) + '"' + cls + loadingAttr +
      ' onerror="if(window.INLINE_IMAGES&amp;&amp;window.INLINE_IMAGES[this.dataset.origSrc]&amp;&amp;!this.dataset.fb){this.dataset.fb=\'1\';this.src=window.INLINE_IMAGES[this.dataset.origSrc];}" />'
    );
  }

  function getImageBadgeMeta(caseItem) {
    var t = caseItem && caseItem.imageType;
    if (t === 'real-photo') return { cls: 'badge-active', short: '实拍照片' };
    if (t === 'diagram-only') return { cls: 'badge-diagram', short: '示意图 · 非实拍' };
    return { cls: 'badge-ai', short: 'AI 照片风格示例' };
  }

  function renderHeader() {
    var stats = REG.getStats();
    subjectNav.innerHTML = REG.subjects.map(function (s) {
      var cnt = s.id === 'all' ? stats.totalCases : (s.id === 'portrait' ? stats.portraitCases : stats.objectCases);
      var active = state.subject === s.id && state.view !== 'case';
      return (
        '<button type="button" class="subject-tab' + (active ? ' is-active' : '') + '" data-subject="' + esc(s.id) + '">' +
          esc(s.label) + ' <span class="tab-count">' + cnt + '</span>' +
        '</button>'
      );
    }).join('');

    headerStats.innerHTML =
      '<span class="stat-chip"><b>' + stats.activeStyles + '</b> 大场景 · <b>' + stats.totalCases + '</b> 案例</span>' +
      '<span class="stat-chip">照片示例 <b>' + stats.photoCases + '</b> · 示意 <b>' + stats.diagramCases + '</b></span>';
  }

  function renderStyleCard(s) {
    var isSelected = state.styleId === s.id;
    var subjectBadge = s.subject === 'object'
      ? '<span class="badge badge-object">拍物体</span>'
      : '<span class="badge badge-portrait">拍人</span>';
    var mixText = s.diagramCount > 0
      ? (s.photoCount + ' 照片示例 + ' + s.diagramCount + ' 示意')
      : (s.photoCount + ' 照片示例');
    var statusBadge = '<span class="badge badge-active">' + s.caseCount + ' 课 · ' + mixText + '</span>';

    return (
      '<button type="button" class="style-card' + (isSelected ? ' is-selected' : '') + '" data-style-id="' + esc(s.id) + '">' +
        '<div class="style-card-top">' + subjectBadge + statusBadge + '</div>' +
        '<h3>' + esc(s.title) + '</h3>' +
        '<p>' + esc(s.description) + '</p>' +
        '<div class="style-card-meta">' +
          '<span>' + esc(s.sceneTag || '') + '</span>' +
          '<span class="style-card-arrow">' + (isSelected ? '当前筛选中' : '查看案例 →') + '</span>' +
        '</div>' +
      '</button>'
    );
  }

  function renderCaseCard(c) {
    var styleObj = REG.getStyleById(c.styleId);
    var isDiag = c.imageType === 'diagram-only';
    var thumbOverlay = (!isDiag && c.hasInteractiveOverlay)
      ? OVL.renderPhotoOverlaySVG(c, { guides: true, subject: true, directions: false, compact: true })
      : '';
    var imgBadge = getImageBadgeMeta(c);
    var tags = (c.tags || []).slice(0, 3).map(function (t) {
      return '<span class="mini-tag">' + esc(t) + '</span>';
    }).join('');
    var thumbCls = isDiag ? 'case-thumb is-diagram' : 'case-thumb';
    var imgCls = isDiag ? 'is-contain' : 'is-cover';

    return (
      '<button type="button" class="case-card" data-open-case="' + esc(c.id) + '">' +
        '<div class="' + thumbCls + '">' +
          renderImg(c.image, c.title + ' — ' + c.imageLabel, imgCls, true) +
          (thumbOverlay ? '<div class="case-thumb-overlay">' + thumbOverlay + '</div>' : '') +
          '<span class="badge ' + imgBadge.cls + ' thumb-badge-tl">' + esc(imgBadge.short) + '</span>' +
          '<span class="badge badge-dark thumb-badge-tr">' + esc(c.difficulty) + '</span>' +
        '</div>' +
        '<div class="case-body">' +
          '<div class="case-meta-row">' +
            '<span class="case-num">' + esc(styleObj ? styleObj.shortTitle : c.styleId) + ' · ' + String(c.order).padStart(2, '0') + '</span>' +
            '<span class="case-rule">' + esc(c.aspectLabel || c.rule || '') + '</span>' +
          '</div>' +
          '<h3>' + esc(c.title) + '</h3>' +
          '<p class="case-summary">' + esc(c.summary || '') + '</p>' +
          '<div class="tag-row">' + tags + '</div>' +
          '<div class="case-foot">' +
            '<span class="case-foot-rule">' + esc(c.rule || '') + '</span>' +
            '<span class="case-open-link">拆解构图 →</span>' +
          '</div>' +
        '</div>' +
      '</button>'
    );
  }

  function getCurrentFilteredCases() {
    return REG.getCases({
      subject: state.subject,
      styleId: state.styleId,
      assetType: state.assetType,
      difficulty: state.difficulty,
      query: state.query,
      prioritizePhotos: true
    });
  }

  function renderCasesContentOnly() {
    var filtered = getCurrentFilteredCases();
    var countEl = document.getElementById('casesCountLabel');
    var headingEl = document.getElementById('casesHeadingTitle');
    var gridWrap = document.getElementById('casesGridWrap');
    if (!gridWrap) return;

    var curStyle = state.styleId !== 'all' ? REG.getStyleById(state.styleId) : null;
    if (headingEl) {
      headingEl.textContent = curStyle
        ? curStyle.title + ' · 案例拆解'
        : (state.subject === 'object' ? '拍物体 · 静物案例库' : (state.subject === 'portrait' ? '拍人核心 · 全部场景案例库' : '全场景实战构图案例库'));
    }
    if (countEl) {
      var pc = filtered.filter(function (c) { return c.imageType !== 'diagram-only'; }).length;
      var dc = filtered.length - pc;
      countEl.innerHTML = '共 <strong>' + filtered.length + '</strong> 个案例（照片风格示例 ' + pc + ' · 教学示意图 ' + dc + '）· 默认优先展示照片风格示例';
    }

    gridWrap.innerHTML = filtered.length > 0
      ? '<div class="cases-grid">' + filtered.map(renderCaseCard).join('') + '</div>'
      : '<div class="empty-state"><p>没有匹配当前筛选条件的案例。</p><button type="button" class="btn btn-sm" data-clear-filters="1">清空筛选与搜索</button></div>';
  }

  function renderCheatsheetSection() {
    var list = REF.cheatsheets || [];
    if (!list.length) return '';
    var active = list[state.activeCheatsheetIdx] || list[0];
    var tabs = list.map(function (item, idx) {
      return (
        '<button type="button" class="filter-pill' + (idx === state.activeCheatsheetIdx ? ' is-active' : '') + '" data-cheat-idx="' + idx + '">' +
          esc(item.title) +
        '</button>'
      );
    }).join('');

    return (
      '<section class="container section" id="cheatsheetSection">' +
        '<div class="section-head">' +
          '<div>' +
            '<h2>新手通用速查图卡</h2>' +
            '<p>整合各并行模块沉淀的横向对比与光线速查总表（均为教学示意图 · 非实拍照片）。</p>' +
          '</div>' +
        '</div>' +
        '<div class="cheat-card">' +
          '<div class="pill-group" role="tablist" aria-label="速查图卡切换">' + tabs + '</div>' +
          '<div class="cheat-stage">' +
            renderImg(active.image, active.title + ' — ' + active.label, 'cheat-img', true) +
            '<button type="button" class="btn btn-sm zoom-btn" data-zoom-src="' + esc(active.image) + '" data-zoom-title="' + esc(active.title + '（' + active.label + '）') + '">放大查看原图</button>' +
          '</div>' +
          '<div class="cheat-meta">' +
            '<div><strong>' + esc(active.title) + '</strong><span>' + esc(active.desc) + '</span></div>' +
            '<span class="badge badge-diagram">' + esc(active.label) + '</span>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderGapSection() {
    var gaps = REF.gaps || [];
    if (!gaps.length) return '';
    var stats = REG.getStats();
    var rows = gaps.map(function (g) {
      return (
        '<tr>' +
          '<td><strong>' + esc(g.style) + '</strong><div class="td-sub">来源：' + esc(g.source) + '</div></td>' +
          '<td><span class="badge badge-active">' + esc(g.photoReady) + '</span></td>' +
          '<td>' + esc(g.missing) + '</td>' +
          '<td class="td-muted">' + esc(g.reason) + '</td>' +
        '</tr>'
      );
    }).join('');

    return (
      '<section class="container section" id="gapsSection">' +
        '<div class="section-head">' +
          '<div>' +
            '<h2>素材真实性说明与待补缺口清单</h2>' +
            '<p>当前共汇总 <strong>' + stats.totalCases + '</strong> 个教学案例：<strong>' + stats.photoCases + ' 个 AI 照片风格示例（非真实相机实拍）</strong> + <strong>' + stats.diagramCases + ' 个教学示意图案例（共缺 4 个案例槽位 / 5 张示例图）</strong>。</p>' +
          '</div>' +
        '</div>' +
        '<div class="gap-table-wrap">' +
          '<table class="gap-table">' +
            '<thead><tr><th>场景模块</th><th>照片示例状态</th><th>缺图与细微备注</th><th>原因说明</th></tr></thead>' +
            '<tbody>' + rows + '</tbody>' +
          '</table>' +
        '</div>' +
      '</section>'
    );
  }

  function renderHomeView() {
    var stats = REG.getStats();
    var visibleStyles = REG.getStyles(state.subject);

    var heroHtml =
      '<section class="hero">' +
        '<div class="container hero-grid">' +
          '<div>' +
            '<span class="eyebrow">本地离线汇总演示 · 拍人核心 + 拍物体</span>' +
            '<h1>看懂构图、机位与光线，<br />日常出门就能拍好看</h1>' +
            '<p class="hero-desc">已整合 <strong>6 大场景、' + stats.totalCases + ' 个实战教学案例</strong>（拍人 ' + stats.portraitCases + ' 课 + 拍物体 ' + stats.objectCases + ' 课），优先展示 <strong>' + stats.photoCases + ' 张 AI 照片风格示例</strong>（支持实时开关构图线 / 主体位置 / 拍摄方向），缺图案例诚实采用 <strong>' + stats.diagramCases + ' 张教学示意图</strong>。</p>' +
            '<div class="hero-actions">' +
              '<a href="#casesSection" class="btn btn-primary" data-scroll-cases="1">浏览全部案例</a>' +
              '<button type="button" class="btn" data-open-case="dining-01">看吃饭人像第 01 课 →</button>' +
              '<button type="button" class="btn" data-open-case="still-01">看静物拍物第 01 课</button>' +
            '</div>' +
          '</div>' +
          '<aside class="hero-path-card" aria-label="初学者四步看图法">' +
            '<h2>初学者 4 步实操路径</h2>' +
            '<ol class="learn-steps">' +
              '<li><span class="step-num">1</span><span>先选场景（吃饭/旅行/室内/街拍/夜景/静物）</span></li>' +
              '<li><span class="step-num">2</span><span>开关<strong>构图线</strong>与<strong>原图</strong>，记住主体放哪、留白在哪</span></li>' +
              '<li><span class="step-num">3</span><span>对照<strong>机位俯视图</strong>确认站距、焦段与光线方向</span></li>' +
              '<li><span class="step-num">4</span><span>照着<strong>分步操作</strong>拍，用<strong>常见错误→改进</strong>避坑</span></li>' +
            '</ol>' +
          '</aside>' +
        '</div>' +
      '</section>';

    var stylesSection =
      '<section class="container section">' +
        '<div class="section-head">' +
          '<div>' +
            '<h2>按场景分类浏览（6 大模块）</h2>' +
            '<p>点击任意场景卡片直达该分类；已将各并行目录内最新生成的照片风格示例全部找回并置顶。</p>' +
          '</div>' +
          (state.styleId !== 'all'
            ? '<button type="button" class="btn btn-sm" data-style-id="all">显示全部场景</button>'
            : '') +
        '</div>' +
        '<div class="styles-grid">' + visibleStyles.map(renderStyleCard).join('') + '</div>' +
      '</section>';

    var assetPills = ASSET_OPTIONS.map(function (opt) {
      return '<button type="button" class="filter-pill' + (state.assetType === opt.id ? ' is-active' : '') + '" data-asset-type="' + esc(opt.id) + '">' + esc(opt.label) + '</button>';
    }).join('');

    var diffPills = DIFFICULTY_OPTIONS.map(function (opt) {
      var label = opt === 'all' ? '全部难度' : opt;
      return '<button type="button" class="filter-pill' + (state.difficulty === opt ? ' is-active' : '') + '" data-difficulty="' + esc(opt) + '">' + esc(label) + '</button>';
    }).join('');

    var contentSection =
      '<section class="container section" id="casesSection">' +
        '<div class="section-head">' +
          '<div>' +
            '<h2 id="casesHeadingTitle">全场景实战构图案例库</h2>' +
            '<p id="casesCountLabel"></p>' +
          '</div>' +
        '</div>' +
        '<div class="filter-bar">' +
          '<div class="filter-groups">' +
            '<div class="pill-group" role="group" aria-label="按素材类型筛选">' + assetPills + '</div>' +
            '<span class="filter-divider" aria-hidden="true"></span>' +
            '<div class="pill-group" role="group" aria-label="按难度筛选">' + diffPills + '</div>' +
          '</div>' +
          '<div class="search-wrap">' +
            '<input type="search" class="search-input" id="searchInput" placeholder="搜索场景、构图法、机位或光线（如：三分法、窗光、俯拍）" value="' + esc(state.query) + '" aria-label="搜索案例" />' +
          '</div>' +
        '</div>' +
        '<div id="casesGridWrap"></div>' +
      '</section>';

    appRoot.innerHTML = heroHtml + stylesSection + contentSection + renderCheatsheetSection() + renderGapSection();
    renderCasesContentOnly();
  }

  function renderMistakeFixPairs(mistakes, improvements) {
    var count = Math.max((mistakes || []).length, (improvements || []).length);
    var rows = [];
    for (var i = 0; i < count; i++) {
      var m = (mistakes && mistakes[i]) || '—';
      var f = (improvements && improvements[i]) || '—';
      rows.push(
        '<div class="compare-pair">' +
          '<div class="compare-mistake"><span class="compare-label">✕ 常见错误 ' + (i + 1) + '</span>' + esc(m) + '</div>' +
          '<div class="compare-fix"><span class="compare-label">✓ 对应改进 ' + (i + 1) + '</span>' + esc(f) + '</div>' +
        '</div>'
      );
    }
    return rows.join('');
  }

  function renderCaseDetailView(caseItem) {
    var styleObj = REG.getStyleById(caseItem.styleId);
    var adj = REG.getAdjacentCases(caseItem.id, caseItem.styleId);
    var isObject = caseItem.subject === 'object';
    var isDiagramOnly = caseItem.imageType === 'diagram-only';
    var showOverlay = !isDiagramOnly && caseItem.hasInteractiveOverlay && state.stageMode === 'main';
    var allOff = !state.layers.guides && !state.layers.subject && !state.layers.directions;

    var mainImgPath = (state.stageMode === 'diagram' && caseItem.diagramImage) ? caseItem.diagramImage : caseItem.image;
    var overlaySvg = showOverlay ? OVL.renderPhotoOverlaySVG(caseItem, state.layers) : '';
    var diagramSvg = OVL.renderCameraDiagramSVG(caseItem.diagram);

    var quickSpecs = [
      { label: '等效焦段 / 画幅', value: (caseItem.camera && caseItem.camera.focal) || '—' },
      { label: '机位距离', value: (caseItem.camera && caseItem.camera.distance) || '—' },
      { label: '高度与角度', value: (caseItem.camera && caseItem.camera.height) || '—' },
      { label: '光线与时段', value: (caseItem.lighting && caseItem.lighting.time) || '—' }
    ];

    var toolbarHtml = '';
    if (isDiagramOnly) {
      toolbarHtml =
        '<div class="stage-toolbar">' +
          '<div class="layer-toggles">' +
            '<span class="badge badge-diagram">当前为教学示意图（非实拍照片）</span>' +
            (caseItem.diagramImage && caseItem.diagramImage !== caseItem.image
              ? '<button type="button" class="btn btn-sm' + (state.stageMode === 'main' ? ' btn-primary' : '') + '" data-stage-mode="main">综合构图示意</button>' +
                '<button type="button" class="btn btn-sm' + (state.stageMode === 'diagram' ? ' btn-primary' : '') + '" data-stage-mode="diagram">机位布光图解</button>'
              : '') +
          '</div>' +
        '</div>';
    } else {
      toolbarHtml =
        '<div class="stage-toolbar">' +
          '<div class="layer-toggles">' +
            '<button type="button" class="toggle-btn' + (state.layers.guides ? ' is-on' : '') + '" data-layer-toggle="guides"><span class="dot"></span>构图线</button>' +
            '<button type="button" class="toggle-btn' + (state.layers.subject ? ' is-on' : '') + '" data-layer-toggle="subject"><span class="dot"></span>' + (isObject ? '主体与留白' : '人物位置') + '</button>' +
            '<button type="button" class="toggle-btn' + (state.layers.directions ? ' is-on' : '') + '" data-layer-toggle="directions"><span class="dot"></span>拍摄方向与光线</button>' +
          '</div>' +
          '<button type="button" class="btn btn-sm" id="toggleRawBtn" data-toggle-all="' + (allOff ? 'on' : 'off') + '">' +
            (allOff ? '显示全部标注' : '隐藏标注看原图') +
          '</button>' +
        '</div>';
    }

    var diagramTabsHtml = caseItem.diagramImage
      ? '<div class="mini-tabs">' +
          '<button type="button" class="mini-tab' + (state.diagramTab === 'svg' ? ' is-active' : '') + '" data-diagram-tab="svg">交互俯视图</button>' +
          '<button type="button" class="mini-tab' + (state.diagramTab === 'module' ? ' is-active' : '') + '" data-diagram-tab="module">原模块解析图</button>' +
        '</div>'
      : '<span class="badge badge-diagram">示意图 · 非实拍</span>';

    var diagramBodyHtml = (state.diagramTab === 'module' && caseItem.diagramImage)
      ? '<div class="zoom-stage">' +
          renderImg(caseItem.diagramImage, caseItem.diagramImageLabel || '原模块解析图', 'module-diag-img', false) +
          '<button type="button" class="btn btn-sm zoom-btn" data-zoom-src="' + esc(caseItem.diagramImage) + '" data-zoom-title="' + esc(caseItem.title + ' · ' + (caseItem.diagramImageLabel || '原模块解析图')) + '">放大查看原图</button>' +
        '</div>'
      : diagramSvg;

    var consistencyHtml = caseItem.consistencyNotice
      ? '<div class="consistency-callout" role="note"><strong>构图实图一致性提示：</strong>' + esc(caseItem.consistencyNotice) + '</div>'
      : '';

    var html =
      '<div class="container detail-page">' +
        '<div class="detail-topbar">' +
          '<nav class="breadcrumb" aria-label="面包屑导航">' +
            '<button type="button" data-reset-home="1">全部场景</button>' +
            '<span>/</span>' +
            '<button type="button" data-jump-active="' + esc(caseItem.styleId) + '">' + esc(styleObj ? styleObj.title : caseItem.styleId) + '</button>' +
            '<span>/</span>' +
            '<span>第 ' + String(caseItem.order).padStart(2, '0') + ' 课</span>' +
          '</nav>' +
          '<div class="detail-nav-btns">' +
            '<button type="button" class="btn btn-sm" ' + (adj.prev ? 'data-open-case="' + esc(adj.prev.id) + '"' : 'disabled') + '>← 上一案例</button>' +
            '<button type="button" class="btn btn-sm" ' + (adj.next ? 'data-open-case="' + esc(adj.next.id) + '"' : 'disabled') + '>下一案例 →</button>' +
            '<button type="button" class="btn btn-sm" data-reset-home="1">返回图库</button>' +
          '</div>' +
        '</div>' +

        '<header class="detail-header">' +
          '<div class="detail-header-badges">' +
            '<span class="badge ' + (isObject ? 'badge-object' : 'badge-portrait') + '">' + esc(isObject ? '拍物体' : '拍人') + ' · ' + esc(styleObj ? styleObj.shortTitle : '') + '</span>' +
            '<span class="badge badge-dark">' + esc(caseItem.difficulty) + '</span>' +
            '<span class="badge badge-active">' + esc(caseItem.rule || '构图法则') + '</span>' +
            '<span class="badge ' + getImageBadgeMeta(caseItem).cls + '">' + esc(caseItem.imageLabel) + '</span>' +
          '</div>' +
          '<h1>' + esc(caseItem.title) + '</h1>' +
          '<p class="detail-lead">' + esc(caseItem.summary || '') + '</p>' +
        '</header>' +

        '<div class="detail-layout">' +
          '<div class="detail-visual-col">' +
            '<div class="photo-stage-card">' +
              '<div class="photo-stage' + (isDiagramOnly ? ' is-diagram-stage' : '') + '" id="photoStage">' +
                '<div class="photo-stage-inner">' +
                  renderImg(mainImgPath, caseItem.title + '（' + caseItem.imageLabel + '）', 'stage-img', false) +
                  '<div id="overlayContainer">' + overlaySvg + '</div>' +
                '</div>' +
              '</div>' +
              toolbarHtml +
              '<div class="stage-honesty">' +
                '<span><strong>来源与真实性：</strong>' + esc(caseItem.honestyNote || caseItem.imageLabel) + '</span>' +
              '</div>' +
              consistencyHtml +
            '</div>' +

            '<section class="diagram-card">' +
              '<div class="diagram-head">' +
                '<h2>机位与光线示意</h2>' +
                diagramTabsHtml +
              '</div>' +
              '<div class="diagram-svg-wrap">' + diagramBodyHtml + '</div>' +
              '<p class="diagram-caption">' + esc((caseItem.diagram && caseItem.diagram.note) || '示意图用于帮助初学者快速理解机位距离、角度与主光方向（非实拍照片）。') + '</p>' +
            '</section>' +
          '</div>' +

          '<div class="detail-info-col">' +
            '<div class="quick-specs">' +
              quickSpecs.map(function (sp) {
                return '<div class="spec-box"><div class="spec-label">' + esc(sp.label) + '</div><div class="spec-value">' + esc(sp.value) + '</div></div>';
              }).join('') +
            '</div>' +

            '<section class="guide-card">' +
              '<h3><span class="icon-tag" aria-hidden="true">' + (isObject ? '摆' : '姿') + '</span>' + (isObject ? '主体摆位与道具搭配' : '主体位置、姿势与引导') + '</h3>' +
              '<dl class="guide-kv">' +
                '<div><dt>' + (isObject ? '构图落位' : '主体位置') + '</dt><dd>' + esc(caseItem.pose.posture) + '</dd></div>' +
                '<div><dt>' + (isObject ? '道具质感' : '动作细节') + '</dt><dd>' + esc(caseItem.pose.handsLegs) + '</dd></div>' +
                '<div><dt>' + (isObject ? '光影关系' : '眼神方向') + '</dt><dd>' + esc(caseItem.pose.gaze) + '</dd></div>' +
                '<div><dt>' + (isObject ? '摆拍口诀' : '引导/要点') + '</dt><dd>' + esc(caseItem.pose.cue) + '</dd></div>' +
              '</dl>' +
            '</section>' +

            '<section class="guide-card">' +
              '<h3><span class="icon-tag" aria-hidden="true">机</span>机位距离、焦段与参数</h3>' +
              '<dl class="guide-kv">' +
                '<div><dt>拍摄距离</dt><dd>' + esc(caseItem.camera.distance) + '</dd></div>' +
                '<div><dt>焦段画幅</dt><dd>' + esc(caseItem.camera.focal) + '</dd></div>' +
                '<div><dt>高度角度</dt><dd>' + esc(caseItem.camera.height) + '；' + esc(caseItem.camera.angle) + '</dd></div>' +
                '<div><dt>参数建议</dt><dd>' + esc(caseItem.camera.settings) + '</dd></div>' +
              '</dl>' +
            '</section>' +

            '<section class="guide-card">' +
              '<h3><span class="icon-tag" aria-hidden="true">景</span>背景选择与光线控制</h3>' +
              '<dl class="guide-kv">' +
                '<div><dt>背景与减法</dt><dd>' + esc(caseItem.background.choose) + '</dd></div>' +
                '<div><dt>避坑杂物</dt><dd>' + esc(caseItem.background.avoid) + '</dd></div>' +
                '<div><dt>主体分离</dt><dd>' + esc(caseItem.background.separation) + '</dd></div>' +
                '<div><dt>光位与曝光</dt><dd>' + esc(caseItem.lighting.direction) + '；' + esc(caseItem.lighting.exposure) + '</dd></div>' +
              '</dl>' +
            '</section>' +

            '<section class="guide-card">' +
              '<h3><span class="icon-tag" aria-hidden="true">步</span>可操作实拍步骤（照着做）</h3>' +
              '<ol class="step-ol">' +
                caseItem.steps.map(function (st, idx) {
                  return '<li><span class="num">' + (idx + 1) + '</span><span>' + esc(st) + '</span></li>';
                }).join('') +
              '</ol>' +
            '</section>' +

            '<section class="guide-card">' +
              '<h3><span class="icon-tag" aria-hidden="true">改</span>常见错误 → 对应改进</h3>' +
              '<div class="compare-grid">' +
                renderMistakeFixPairs(caseItem.mistakes, caseItem.improvements) +
              '</div>' +
            '</section>' +
          '</div>' +
        '</div>' +

        '<p class="shortcut-hint">快捷操作：按键盘 <code>←</code> / <code>→</code> 切换本场景上下案例，按 <code>Esc</code> 返回场景列表。当前第 ' + (adj.index + 1) + ' / ' + adj.total + ' 课。</p>' +
      '</div>';

    appRoot.innerHTML = html;
  }

  function refreshOverlayOnly() {
    if (state.view !== 'case' || !state.activeCaseId) return;
    var caseItem = REG.getCaseById(state.activeCaseId);
    if (!caseItem || !caseItem.hasInteractiveOverlay) return;

    var container = document.getElementById('overlayContainer');
    if (container) {
      container.innerHTML = OVL.renderPhotoOverlaySVG(caseItem, state.layers);
    }

    ['guides', 'subject', 'directions'].forEach(function (key) {
      var btn = appRoot.querySelector('[data-layer-toggle="' + key + '"]');
      if (btn) btn.classList.toggle('is-on', !!state.layers[key]);
    });

    var allOff = !state.layers.guides && !state.layers.subject && !state.layers.directions;
    var rawBtn = document.getElementById('toggleRawBtn');
    if (rawBtn) {
      rawBtn.setAttribute('data-toggle-all', allOff ? 'on' : 'off');
      rawBtn.textContent = allOff ? '显示全部标注' : '隐藏标注看原图';
    }
  }

  function render() {
    renderHeader();
    if (state.view === 'case' && state.activeCaseId) {
      var c = REG.getCaseById(state.activeCaseId);
      if (c) {
        renderCaseDetailView(c);
        return;
      }
      state.view = 'home';
      state.activeCaseId = null;
    }
    renderHomeView();
  }

  function syncFromHash() {
    var hash = (global.location.hash || '').replace(/^#/, '');
    if (hash.indexOf('case/') === 0) {
      var cid = decodeURIComponent(hash.slice(5));
      var item = REG.getCaseById(cid);
      if (item) {
        state.view = 'case';
        state.activeCaseId = item.id;
        state.stageMode = 'main';
        state.diagramTab = 'svg';
        render();
        global.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
    }
    if (hash.indexOf('style/') === 0) {
      var sid = decodeURIComponent(hash.slice(6));
      var styleObj = REG.getStyleById(sid);
      if (styleObj) {
        state.view = 'home';
        state.activeCaseId = null;
        state.subject = styleObj.subject;
        state.styleId = styleObj.id;
        render();
        var sec = document.getElementById('casesSection');
        if (sec) sec.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }
    }
    state.view = 'home';
    state.activeCaseId = null;
    render();
  }

  function openCase(caseId) {
    global.location.hash = '#case/' + encodeURIComponent(caseId);
  }

  function resetHome() {
    state.subject = 'all';
    state.styleId = 'all';
    state.assetType = 'all';
    state.difficulty = 'all';
    state.query = '';
    if (global.location.hash !== '#home') {
      global.location.hash = '#home';
    } else {
      syncFromHash();
    }
  }

  document.addEventListener('click', function (ev) {
    var target = ev.target;

    var scrollBtn = target.closest('[data-scroll-cases]');
    if (scrollBtn) {
      ev.preventDefault();
      var cs = document.getElementById('casesSection');
      if (cs) cs.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    var subjBtn = target.closest('[data-subject]');
    if (subjBtn) {
      state.subject = subjBtn.getAttribute('data-subject');
      state.styleId = 'all';
      state.view = 'home';
      state.activeCaseId = null;
      if (global.location.hash && global.location.hash !== '#home') {
        global.location.hash = '#home';
      } else {
        render();
      }
      return;
    }

    var styleBtn = target.closest('[data-style-id]');
    if (styleBtn) {
      state.styleId = styleBtn.getAttribute('data-style-id');
      state.difficulty = 'all';
      state.assetType = 'all';
      state.query = '';
      render();
      var sec = document.getElementById('casesSection');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    var jumpBtn = target.closest('[data-jump-active]');
    if (jumpBtn) {
      var targetStyleId = jumpBtn.getAttribute('data-jump-active');
      var st = REG.getStyleById(targetStyleId);
      state.view = 'home';
      state.activeCaseId = null;
      state.subject = st ? st.subject : 'portrait';
      state.styleId = targetStyleId;
      global.location.hash = '#style/' + encodeURIComponent(targetStyleId);
      return;
    }

    var caseBtn = target.closest('[data-open-case]');
    if (caseBtn) {
      openCase(caseBtn.getAttribute('data-open-case'));
      return;
    }

    var assetBtn = target.closest('[data-asset-type]');
    if (assetBtn) {
      state.assetType = assetBtn.getAttribute('data-asset-type');
      render();
      return;
    }

    var diffBtn = target.closest('[data-difficulty]');
    if (diffBtn) {
      state.difficulty = diffBtn.getAttribute('data-difficulty');
      render();
      return;
    }

    if (target.closest('[data-clear-filters]')) {
      state.assetType = 'all';
      state.difficulty = 'all';
      state.styleId = 'all';
      state.query = '';
      render();
      return;
    }

    if (target.closest('[data-reset-home]')) {
      resetHome();
      return;
    }

    var cheatBtn = target.closest('[data-cheat-idx]');
    if (cheatBtn) {
      state.activeCheatsheetIdx = Number(cheatBtn.getAttribute('data-cheat-idx')) || 0;
      var oldSec = document.getElementById('cheatsheetSection');
      if (oldSec) {
        oldSec.outerHTML = renderCheatsheetSection();
      }
      return;
    }

    var stageModeBtn = target.closest('[data-stage-mode]');
    if (stageModeBtn) {
      state.stageMode = stageModeBtn.getAttribute('data-stage-mode');
      render();
      return;
    }

    var diagTabBtn = target.closest('[data-diagram-tab]');
    if (diagTabBtn) {
      state.diagramTab = diagTabBtn.getAttribute('data-diagram-tab');
      render();
      return;
    }

    var zoomBtn = target.closest('[data-zoom-src]');
    if (zoomBtn) {
      openLightbox(zoomBtn.getAttribute('data-zoom-src'), zoomBtn.getAttribute('data-zoom-title') || '放大查看');
      return;
    }

    if (target.closest('[data-close-lightbox]') || target.id === 'zoomLightbox') {
      closeLightbox();
      return;
    }

    var layerBtn = target.closest('[data-layer-toggle]');
    if (layerBtn) {
      var layerKey = layerBtn.getAttribute('data-layer-toggle');
      state.layers[layerKey] = !state.layers[layerKey];
      refreshOverlayOnly();
      return;
    }

    var allBtn = target.closest('[data-toggle-all]');
    if (allBtn) {
      var turnOn = allBtn.getAttribute('data-toggle-all') === 'on';
      state.layers.guides = turnOn;
      state.layers.subject = turnOn;
      state.layers.directions = turnOn;
      refreshOverlayOnly();
      return;
    }
  });

  // 中文输入法友好：仅局部刷新案例列表容器，不重建 #searchInput
  document.addEventListener('input', function (ev) {
    if (ev.target && ev.target.id === 'searchInput') {
      state.query = ev.target.value || '';
      renderCasesContentOnly();
    }
  });

  function openLightbox(src, title) {
    closeLightbox();
    var resolved = resolveImageSrc(src);
    var modal = document.createElement('div');
    modal.id = 'zoomLightbox';
    modal.className = 'lightbox-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML =
      '<div class="lightbox-panel">' +
        '<div class="lightbox-head">' +
          '<strong>' + esc(title) + '</strong>' +
          '<button type="button" class="btn btn-sm" data-close-lightbox="1" aria-label="关闭放大预览">关闭 ✕</button>' +
        '</div>' +
        '<div class="lightbox-body">' +
          '<img src="' + esc(resolved) + '" data-orig-src="' + esc(src) + '" alt="' + esc(title) + '"' +
          ' onerror="if(window.INLINE_IMAGES&amp;&amp;window.INLINE_IMAGES[this.dataset.origSrc]&amp;&amp;!this.dataset.fb){this.dataset.fb=\'1\';this.src=window.INLINE_IMAGES[this.dataset.origSrc];}" />' +
        '</div>' +
        '<p class="lightbox-hint">手机端可双指放大或左右滑动查看图内小字；按 Esc 或点击空白处关闭。</p>' +
      '</div>';
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    var existing = document.getElementById('zoomLightbox');
    if (existing) existing.remove();
    document.body.style.overflow = '';
  }

  var lastIsNarrow = !!(global.innerWidth && global.innerWidth <= 680);
  var resizeTimer = null;
  global.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      var nowNarrow = !!(global.innerWidth && global.innerWidth <= 680);
      if (nowNarrow !== lastIsNarrow) {
        lastIsNarrow = nowNarrow;
        refreshOverlayOnly();
      }
    }, 120);
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && document.getElementById('zoomLightbox')) {
      closeLightbox();
      return;
    }
    if (state.view !== 'case' || !state.activeCaseId) return;
    if (ev.target && (ev.target.tagName === 'INPUT' || ev.target.tagName === 'TEXTAREA')) return;

    var cur = REG.getCaseById(state.activeCaseId);
    if (!cur) return;
    var adj = REG.getAdjacentCases(cur.id, cur.styleId);

    if (ev.key === 'Escape') {
      global.location.hash = '#style/' + encodeURIComponent(cur.styleId);
    } else if (ev.key === 'ArrowLeft' && adj.prev) {
      openCase(adj.prev.id);
    } else if (ev.key === 'ArrowRight' && adj.next) {
      openCase(adj.next.id);
    }
  });

  global.addEventListener('hashchange', syncFromHash);

  var brandLink = document.getElementById('brandLink');
  if (brandLink) {
    brandLink.addEventListener('click', function (ev) {
      ev.preventDefault();
      resetHome();
    });
  }

  syncFromHash();
})(window);
