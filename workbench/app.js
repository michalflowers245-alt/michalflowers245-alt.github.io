const PUBLIC_RELEASE = typeof window !== 'undefined' ? window.WORKBENCH_PUBLIC_RELEASE : null;

export const personalProject = {
  id: 'personal-intro', kind: 'external', name: '张熙个人简介', subtitle: '个人项目', group: '个人项目', number: '11',
  url: 'https://michalflowers245-alt.github.io/?v=312a24e',
  description: '个人介绍与作品展示。', mark: '个人', meta: 'michalflowers245-alt.github.io'
};

export const games = [
  { id: 'cinder-moon', kind: 'game', name: '炽月', group: '个人项目', number: '12',
    subtitle: '本地游戏 忍者 烬月 练习场', description: '横版动作 · 二轮试玩版 RC1' },
  { id: 'do-not-answer', kind: 'game', name: '请勿代答', group: '个人项目', number: '13',
    subtitle: '本地游戏 文字冒险 电话', description: '恐怖解谜 · 首版与夜潮版' }
];

export const STATUS_LABELS = {
  online: '运行中',
  offline: '未启动',
  starting: '启动中',
  checking: '检查中',
  unknown: '状态未知',
  error: '检查失败',
  conflict: '端口冲突'
};

const KNOWN_STATES = new Set(Object.keys(STATUS_LABELS));

const EMBLEMS_BY_ID = {
  physics: "<svg viewBox=\"0 0 48 48\" width=\"30\" height=\"30\" fill=\"currentColor\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\"><g transform=\"rotate(0 24 24)\"><ellipse cx=\"24\" cy=\"24\" rx=\"21\" ry=\"8\"/></g><g transform=\"rotate(120 24 24)\"><ellipse cx=\"24\" cy=\"24\" rx=\"21\" ry=\"8\"/></g><g transform=\"rotate(240 24 24)\"><ellipse cx=\"24\" cy=\"24\" rx=\"21\" ry=\"8\"/></g></g><circle cx=\"24\" cy=\"24\" r=\"4.5\"/></svg>",
  ielts: "<svg viewBox=\"0 0 48 48\" width=\"30\" height=\"30\" fill=\"currentColor\"><path d=\"M4 7q13 0 18 7v29Q16 36 4 36zM44 7Q31 7 26 14v29q6-7 18-7z\"/><path d=\"M15 3l9 6 9-6v6l-9 6-9-6z\" opacity=\".55\"/></svg>",
  'self-media': "<svg viewBox=\"0 0 48 48\" width=\"30\" height=\"30\" fill=\"currentColor\"><path d=\"M4 9Q4 5 8 7L34 22Q38 24 34 26L8 41Q4 43 4 39z\"/><path d=\"M20 6l22 13q6 5 0 10L20 42l13-14q4-4 0-8z\" opacity=\".5\"/></svg>",
  'copy-studio': "<svg viewBox=\"0 0 48 48\" width=\"30\" height=\"30\" fill=\"currentColor\"><path d=\"M21 2Q24 21 42 23 24 25 21 46 19 25 1 23 19 21 21 2Z\"/><path d=\"M39 0q0 9 9 10-9 0-9 10-1-9-10-10Q38 9 39 0M37 31q0 7 7 7-7 1-7 8-1-7-8-8 7 0 8-7\"/></svg>",
  'aesthetics-workbench': "<svg viewBox=\"0 0 48 48\" width=\"30\" height=\"30\" fill=\"currentColor\"><g transform=\"rotate(0 24 24)\"><ellipse cx=\"24\" cy=\"13\" rx=\"7.2\" ry=\"11.5\" opacity=\".83\"/></g><g transform=\"rotate(60 24 24)\"><ellipse cx=\"24\" cy=\"13\" rx=\"7.2\" ry=\"11.5\" opacity=\".83\"/></g><g transform=\"rotate(120 24 24)\"><ellipse cx=\"24\" cy=\"13\" rx=\"7.2\" ry=\"11.5\" opacity=\".83\"/></g><g transform=\"rotate(180 24 24)\"><ellipse cx=\"24\" cy=\"13\" rx=\"7.2\" ry=\"11.5\" opacity=\".83\"/></g><g transform=\"rotate(240 24 24)\"><ellipse cx=\"24\" cy=\"13\" rx=\"7.2\" ry=\"11.5\" opacity=\".83\"/></g><g transform=\"rotate(300 24 24)\"><ellipse cx=\"24\" cy=\"13\" rx=\"7.2\" ry=\"11.5\" opacity=\".83\"/></g><circle cx=\"24\" cy=\"24\" r=\"4\" fill=\"white\"/></svg>",
  'company-brain': "<svg viewBox=\"0 0 48 48\" width=\"30\" height=\"30\" fill=\"currentColor\"><path d=\"M24 2L45 14 24 26 3 14zM3 18l19 11v17L3 35zM45 18 26 29v17l19-11z\"/><path d=\"M25 6l12 7-11 6z\" opacity=\".4\" fill=\"white\"/></svg>",
  stocks: "<svg viewBox=\"0 0 48 48\" width=\"30\" height=\"30\" fill=\"currentColor\"><path d=\"M3 32l10-10v19H3zM19 23l10-10v28H19zM35 14 45 4v37H35z\"/></svg>",
  'ai-ppt-workbench': "<svg viewBox=\"0 0 48 48\" width=\"30\" height=\"30\" fill=\"currentColor\"><rect x=\"5\" y=\"8\" width=\"38\" height=\"26\" rx=\"3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\"/><path d=\"M16 40h16M24 34v6\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"15\" width=\"11\" height=\"12\" rx=\"1\" opacity=\".85\"/><path d=\"M27 17h9M27 22h9M27 27h6\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></svg>",
  'photography-composition': "<svg aria-hidden=\"true\" viewBox=\"0 0 48 48\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 16V9a3 3 0 0 1 3-3h7M32 6h7a3 3 0 0 1 3 3v7M42 32v7a3 3 0 0 1-3 3h-7M16 42H9a3 3 0 0 1-3-3v-7\"/><circle cx=\"24\" cy=\"24\" r=\"9\"/><circle cx=\"24\" cy=\"24\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>",
  'healthy-western-cooking': "<svg aria-hidden=\"true\" viewBox=\"0 0 48 48\" width=\"30\" height=\"30\" fill=\"currentColor\"><circle cx=\"24\" cy=\"11\" r=\"3.2\"/><path d=\"M8 31a16 16 0 0 1 32 0H8Z\" opacity=\".9\"/><rect x=\"4\" y=\"34\" width=\"40\" height=\"4\" rx=\"2\"/></svg>",
  'personal-intro': "<svg viewBox=\"0 0 48 48\" width=\"30\" height=\"30\" fill=\"currentColor\"><path d=\"M5 6h38L19 35h24v7H4l24-29H5z\"/></svg>",
  'cinder-moon': '<svg aria-hidden="true" viewBox="0 0 48 48" width="30" height="30" fill="currentColor"><path d="M20 4a20 20 0 1 0 24 25A18 18 0 0 1 20 4Z"/><path d="m34 3 2.6 8.4L45 14l-8.4 2.6L34 25l-2.6-8.4L23 14l8.4-2.6Z"/></svg>',
  'do-not-answer': '<svg aria-hidden="true" viewBox="0 0 48 48" width="30" height="30" fill="currentColor"><circle cx="24" cy="6.5" r="3.5" fill="#e44924"/><path d="M2 24Q4 13 24 13t22 11v5q0 2-3 2l-9-2q-2 0-2-3v-4q-8-3-16 0v4q0 3-2 3l-9 2q-3 0-3-2Z"/><path d="M10 37q7-3 14 0t14 0M15 43q4-2 9 0t9 0" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>'
};

const DESCRIPTIONS_BY_ID = {
  physics: '课堂录音、家长反馈与真题分层',
  ielts: '听说读写、题库与复测',
  'self-media': '选题、文案、剪辑与发布复盘',
  'copy-studio': '内容雷达、图文共创与改写',
  'aesthetics-workbench': '日常创作、客户服务与专业学习',
  'company-brain': '部门日报、资料与目标推演',
  stocks: '行情监控、机会池与策略回放',
  'ai-ppt-workbench': '美学选型、模板扩充与可编辑PPT导出',
  'photography-composition': '拍人32+拍物6构图教学；34张AI非实拍示例、4案缺图示意',
  'healthy-western-cooking': '入口就绪待同步；西餐源站修补中，暂未复制副本',
  'personal-intro': '个人经历与项目作品集'
};

const ICONS = {
  open: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18 18 6M6 6h12v12"/></svg>',
  start: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5v14l11-7z"/></svg>',
  recheck: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10a8 8 0 1 0-1.5 7M20 4v6h-6"/></svg>',
  busy: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8" stroke-dasharray="14 8"/></svg>'
};

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

export function normalizeStatus(entry) {
  if (!entry || typeof entry !== 'object') {
    return { state: 'checking', reason: null, detail: null, code: null, pulse: null };
  }
  const state = KNOWN_STATES.has(entry.state) ? entry.state : 'unknown';
  return {
    ...entry,
    state,
    reason: entry.reason || null,
    detail: entry.detail || entry.note || null,
    code: entry.code ?? null,
    pulse: entry.pulse || null
  };
}

export function timeText(date) {
  return new Intl.DateTimeFormat('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date(date));
}

export function resolveActionModel(item, statusEntry, { isLoadingStart = false, refreshError = null } = {}) {
  if (item.kind === 'game') {
    return { mode: 'game', tag: 'button', disabled: isLoadingStart,
      label: `${isLoadingStart ? '正在打开' : '打开'}游戏《${item.name}》`, icon: isLoadingStart ? 'busy' : 'start' };
  }
  if (item.kind === 'external') {
    return {
      mode: 'open',
      tag: 'a',
      href: item.url,
      disabled: false,
      label: `打开${item.name}`,
      icon: 'open'
    };
  }
  const current = normalizeStatus(statusEntry).state;
  if (current === 'online') {
    return {
      mode: 'open',
      tag: 'a',
      href: item.url,
      disabled: false,
      label: `打开${item.name}`,
      icon: 'open'
    };
  }
  if (isLoadingStart || current === 'starting') {
    return {
      mode: 'starting',
      tag: 'button',
      disabled: true,
      label: `正在启动${item.name}`,
      icon: 'busy'
    };
  }
  if (current === 'checking') {
    return {
      mode: 'checking',
      tag: 'button',
      disabled: true,
      label: `正在检查${item.name}状态`,
      icon: 'busy'
    };
  }
  if (current === 'unknown' || current === 'error' || current === 'conflict') {
    return {
      mode: 'recheck',
      tag: 'button',
      disabled: false,
      label: `重新检查${item.name}状态`,
      icon: 'recheck',
      allowDirectOpen: current !== 'conflict'
    };
  }
  // Only confirmed offline items may trigger start; if the last refresh failed, require recheck first.
  if (refreshError) {
    return {
      mode: 'recheck',
      tag: 'button',
      disabled: false,
      label: `刷新后确认${item.name}状态`,
      icon: 'recheck',
      allowDirectOpen: true
    };
  }
  return {
    mode: 'start',
    tag: 'button',
    disabled: false,
    label: `启动并打开${item.name}`,
    icon: 'start'
  };
}

export function badgeMarkup(item, statusEntry) {
  if (item.staticType === 'live') return '<span class="status-badge online">公开网页</span>';
  if (item.staticType === 'source') return '<span class="status-badge project">源码仓库</span>';
  if (item.staticType === 'private') return '<span class="status-badge offline">需私有服务</span>';
  if (item.staticType === 'game') return '<span class="status-badge game">在线游戏</span>';
  if (item.kind === 'game') return '<span class="status-badge game">本地游戏</span>';
  if (item.kind === 'external') return '<span class="status-badge project">个人项目</span>';
  const normalized = normalizeStatus(statusEntry);
  const current = normalized.state;
  const label = STATUS_LABELS[current] || '状态未知';
  const titleAttr = normalized.detail ? ` title="${escapeHtml(normalized.detail)}"` : '';
  return `<span class="status-badge ${escapeHtml(current)}" data-status="${escapeHtml(item.id)}"${titleAttr}>${label}</span>`;
}

export function actionMarkup(item, statusEntry, options = {}) {
  if (item.staticType === 'private') {
    return '<button class="card-button" type="button" disabled aria-label="此工作台需要本人私有服务" title="此工作台需要本人私有服务">' + ICONS.start + '</button>';
  }
  const model = resolveActionModel(item, statusEntry, options);
  const aria = escapeHtml(model.label);
  const icon = ICONS[model.icon] || ICONS.open;
  if (model.tag === 'a') {
    const rel = item.kind === 'external' ? 'noopener noreferrer' : 'noopener';
    return `<a class="card-button" href="${escapeHtml(model.href)}" target="_blank" rel="${rel}" aria-label="${aria}" title="${aria}">${icon}</a>`;
  }
  const attr = model.mode === 'game'
    ? `data-game="${escapeHtml(item.id)}"`
    : model.mode === 'start'
    ? `data-start="${escapeHtml(item.id)}"`
    : model.mode === 'recheck'
      ? `data-recheck="${escapeHtml(item.id)}"`
      : `data-action="${escapeHtml(model.mode)}"`;
  const disabled = model.disabled ? ' disabled' : '';
  return `<button class="card-button" type="button" ${attr} aria-label="${aria}" title="${aria}"${disabled}>${icon}</button>`;
}

export function summarizeStatuses(workbenches, statusesMap, { statusPhase = 'ready', hasLoadedStatus = false } = {}) {
  if (!hasLoadedStatus && statusPhase === 'loading') {
    return {
      online: 0,
      offline: 0,
      starting: 0,
      checking: workbenches.length,
      unknown: 0,
      error: 0,
      conflict: 0,
      dotClass: 'checking',
      text: '状态检查中…',
      html: '<span id="online-count">—</span> 状态检查中…'
    };
  }
  if (!hasLoadedStatus && statusPhase === 'error') {
    return {
      online: 0,
      offline: 0,
      starting: 0,
      checking: 0,
      unknown: 0,
      error: workbenches.length,
      conflict: 0,
      dotClass: 'error',
      text: '状态检查失败',
      html: '<span id="online-count">—</span> 状态检查失败'
    };
  }

  const counts = { online: 0, offline: 0, starting: 0, checking: 0, unknown: 0, error: 0, conflict: 0 };
  for (const item of workbenches) {
    const st = normalizeStatus(statusesMap.get(item.id)).state;
    counts[st] = (counts[st] || 0) + 1;
  }

  const parts = [`${counts.online} 个运行中`];
  if (counts.checking > 0) parts.push(`${counts.checking} 个检查中`);
  if (counts.starting > 0) parts.push(`${counts.starting} 个启动中`);
  if (counts.unknown > 0) parts.push(`${counts.unknown} 个未知`);
  if (counts.error > 0) parts.push(`${counts.error} 个检查失败`);
  if (counts.conflict > 0) parts.push(`${counts.conflict} 个端口冲突`);
  if (counts.offline > 0) parts.push(`${counts.offline} 个未启动`);

  let dotClass = 'offline';
  if (counts.error > 0 || counts.conflict > 0) dotClass = 'error';
  else if (counts.unknown > 0) dotClass = 'unknown';
  else if (counts.checking > 0 || counts.starting > 0) dotClass = 'checking';
  else if (counts.online > 0) dotClass = 'online';

  const suffix = parts.slice(1).join(' · ');
  return {
    ...counts,
    dotClass,
    text: parts.join(' · '),
    html: `<span id="online-count">${counts.online}</span> 个运行中${suffix ? ` · ${escapeHtml(suffix)}` : ''}`
  };
}

export function renderStationCard(item, statusEntry, { opened = false, isLoadingStart = false, refreshError = null } = {}) {
  const normalized = normalizeStatus(statusEntry);
  const isOnline = !item.kind && normalized.state === 'online';
  const pulse = isOnline ? normalized.pulse : null;
  const pulseHtml = pulse
    ? `<div class="card-pulse">
        <a class="pulse-chip ${pulse.todayPublished ? 'is-ok' : 'is-warn'}" href="${escapeHtml(item.url + '?view=mastery&tab=business&sub=moments90')}" target="_blank" rel="noopener">${pulse.todayPublished ? '今日朋友圈已发' : '今日朋友圈待发'} · ${Number(pulse.momentsStreak || 0)}天</a>
        <a class="pulse-chip" href="${escapeHtml(item.url + '?view=mastery&tab=business&sub=promoMonitor')}" target="_blank" rel="noopener">宣发监控 ${Number(pulse.promoCampaigns || 0)}条 · 报名${Number(pulse.promoEnrolled || 0)}</a>
        <a class="pulse-chip" href="${escapeHtml(item.url + '?view=mastery&tab=business&sub=retentionPack')}" target="_blank" rel="noopener">留存包 ${Number(pulse.retentionCovered14d || 0)}/${Number(pulse.activeStudents || 0)}</a>
        <a class="pulse-chip" href="${escapeHtml(item.url + '?view=mastery&tab=learning&sub=near5')}" target="_blank" rel="noopener">近五年真题 ${Number(pulse.near5Done || 0)}/${Number(pulse.near5Total || 0)}</a>
        <a class="pulse-chip" href="${escapeHtml(item.url + '?view=mastery&tab=drive&sub=volume')}" target="_blank" rel="noopener">本周${Number(pulse.weekSessions || 0)}节 · 累计${Number(pulse.totalSessions || 0)}节</a>
        ${pulse.pendingReferrals > 0 ? `<a class="pulse-chip is-warn" href="${escapeHtml(item.url + '?view=mastery&tab=business&sub=referrals')}" target="_blank" rel="noopener">48h回礼 ${Number(pulse.pendingReferrals)}</a>` : ''}
        ${pulse.overdueParents > 0 ? `<a class="pulse-chip is-warn" href="${escapeHtml(item.url + '?view=mastery&tab=business&sub=parentContact')}" target="_blank" rel="noopener">超期沟通 ${Number(pulse.overdueParents)}</a>` : ''}
      </div>`
    : '';
  const shortcutsHtml = isOnline && Array.isArray(item.shortcuts) && item.shortcuts.length
    ? `<div class="card-shortcuts">${item.shortcuts.map((s) => `<a class="shortcut-link${s.primary ? ' is-primary' : ''}" href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.label)} ↗</a>`).join('')}</div>`
    : '';

  const model = resolveActionModel(item, normalized, { isLoadingStart, refreshError });
  const showDetail = !item.kind &&
    (normalized.state === 'unknown' || normalized.state === 'error' || normalized.state === 'conflict') &&
    normalized.detail;
  const directOpenHtml = item.kind !== 'external' && model.allowDirectOpen
    ? ` <a class="direct-open-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">尝试打开 ↗</a>`
    : '';
  const detailHtml = showDetail || directOpenHtml
    ? `<div class="status-detail">${showDetail ? `<span>${escapeHtml(normalized.detail)}</span>` : ''}${directOpenHtml}</div>`
    : '';

  return `<article class="station" id="item-${escapeHtml(item.id)}" data-state="${escapeHtml(item.kind || normalized.state)}"><span class="idx">${escapeHtml(item.number)}</span>${EMBLEMS_BY_ID[item.id] || ''}<div><b>${escapeHtml(item.name)}</b><div class="sub">${escapeHtml(DESCRIPTIONS_BY_ID[item.id] || item.description)}</div>${detailHtml}</div>${badgeMarkup(item, normalized)}${actionMarkup(item, normalized, { isLoadingStart, refreshError })}${pulseHtml || shortcutsHtml ? `<details data-key="${escapeHtml(item.id)}"${opened ? ' open' : ''}><summary>快捷入口</summary>${pulseHtml}${shortcutsHtml}</details>` : ''}</article>`;
}

export function createHubController({
  fetchImpl = (...args) => fetch(...args),
  statusTimeoutMs = 8000,
  catalogTimeoutMs = 4000,
  pulseTimeoutMs = 4000,
  onChange = () => {},
  onToast = () => {},
  openBlankTab = () => null
} = {}) {
  const state = {
    workbenches: [],
    statuses: new Map(),
    filter: '全部',
    query: '',
    loading: new Set(),
    statusPhase: 'loading',
    hasLoadedStatus: false,
    lastCheckedAt: null,
    refreshError: null,
    isRefreshing: false,
    refreshSeq: 0,
    pulseSeq: 0
  };

  const catalogItems = () => PUBLIC_RELEASE
    ? [
        ...state.workbenches,
        { ...personalProject, staticType: 'live', kind: 'external' },
        ...games.map((item) => ({
          ...item,
          kind: 'external',
          group: '游戏',
          staticType: 'game',
          url: PUBLIC_RELEASE.gameUrls[item.id]
        }))
      ]
    : [...state.workbenches, personalProject, ...games];
  const stateOf = (id) => normalizeStatus(state.statuses.get(id)).state;
  const visibleItems = () => {
    const needle = state.query.trim().toLocaleLowerCase();
    return catalogItems().filter((item) => {
      const groupMatch = state.filter === '全部' || item.group === state.filter ||
        (state.filter === '游戏' && item.kind === 'game');
      const textMatch = !needle || `${item.name} ${item.subtitle} ${item.description} ${item.group}`.toLocaleLowerCase().includes(needle);
      return groupMatch && textMatch;
    });
  };

  async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 8000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(new DOMException('请求超时', 'TimeoutError')), timeoutMs);
    try {
      const response = await fetchImpl(url, { ...options, signal: controller.signal });
      if (!response.ok) {
        let serverMsg = '';
        try {
          const payload = await response.json();
          serverMsg = payload?.error || payload?.message || '';
        } catch {}
        throw new Error(serverMsg || `状态服务暂不可用（HTTP ${response.status}）`);
      }
      return await response.json();
    } catch (error) {
      if (error?.name === 'TimeoutError' || error?.name === 'AbortError') {
        throw new Error('状态检查超时，请稍后重试');
      }
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }

  function applyErrorStatusToUnloaded(message) {
    for (const item of state.workbenches) {
      if (!state.statuses.has(item.id) || state.statuses.get(item.id).state === 'checking') {
        state.statuses.set(item.id, {
          id: item.id,
          state: 'error',
          reason: 'status_api_error',
          detail: message,
          code: null,
          pulse: null
        });
      }
    }
  }

  async function hydratePhysicsPulse(seq) {
    const physics = state.workbenches.find((item) => item.id === 'physics');
    if (!physics || stateOf('physics') !== 'online') return;
    if (state.statuses.get('physics')?.pulse) return;
    const pulseSeq = ++state.pulseSeq;
    try {
      const data = await fetchJsonWithTimeout('/api/pulse/physics', { cache: 'no-store' }, pulseTimeoutMs);
      if (seq !== state.refreshSeq || pulseSeq !== state.pulseSeq) return;
      if (data?.pulse && stateOf('physics') === 'online') {
        const current = state.statuses.get('physics');
        state.statuses.set('physics', { ...current, pulse: data.pulse });
        onChange(state);
      }
    } catch {
      // Pulse metrics are supplemental; never downgrade physics status on pulse failure.
    }
  }

  async function loadCatalog() {
    try {
      const data = await fetchJsonWithTimeout('/api/catalog', { cache: 'no-store' }, catalogTimeoutMs);
      if (Array.isArray(data?.workbenches) && !state.hasLoadedStatus) {
        state.workbenches = data.workbenches;
        for (const item of state.workbenches) {
          if (!state.statuses.has(item.id)) {
            state.statuses.set(item.id, { id: item.id, state: 'checking', reason: 'initial_load', detail: null, code: null, pulse: null });
          }
        }
        onChange(state);
      }
    } catch {
      // Fallback: refreshStatus() will populate workbenches or show an explicit error state.
    }
  }

  async function refreshStatus() {
    const seq = ++state.refreshSeq;
    state.isRefreshing = true;
    if (!state.hasLoadedStatus) {
      state.statusPhase = 'loading';
    }
    onChange(state);
    try {
      const data = await fetchJsonWithTimeout('/api/status', { cache: 'no-store' }, statusTimeoutMs);
      if (seq !== state.refreshSeq) return false;
      if (!Array.isArray(data?.workbenches) || !Array.isArray(data?.statuses)) {
        throw new Error('状态服务返回格式异常');
      }
      state.workbenches = data.workbenches;
      state.statuses = new Map(data.statuses.map((item) => [item.id, normalizeStatus(item)]));
      if (PUBLIC_RELEASE) {
        for (const item of [personalProject, ...games]) {
          state.statuses.set(item.id, { id: item.id, state: 'online', reason: 'published_static', detail: null, pulse: null });
        }
      }
      state.hasLoadedStatus = true;
      state.statusPhase = 'ready';
      state.refreshError = null;
      state.lastCheckedAt = data.checkedAt || new Date().toISOString();
      onChange(state);
      hydratePhysicsPulse(seq);
      return true;
    } catch (error) {
      if (seq !== state.refreshSeq) return false;
      const message = error?.message || '状态服务暂不可用';
      state.refreshError = message;
      if (!state.hasLoadedStatus) {
        state.statusPhase = 'error';
        applyErrorStatusToUnloaded(message);
      }
      onChange(state);
      onToast(message, true);
      return false;
    } finally {
      if (seq === state.refreshSeq) {
        state.isRefreshing = false;
        onChange(state);
      }
    }
  }

  async function openGame(id) {
    const game = games.find((entry) => entry.id === id);
    if (!game || state.loading.has(id)) return false;
    state.loading.add(id);
    onChange(state);
    try {
      const result = await fetchJsonWithTimeout('/api/open-game', {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id })
      });
      if (!result.ok) throw new Error('游戏打开失败，请试用桌面快捷方式。');
      onToast(`已请求用本机默认浏览器打开《${game.name}》。`);
      return true;
    } catch (error) {
      onToast(error.message, true);
      return false;
    } finally {
      state.loading.delete(id);
      onChange(state);
    }
  }

  async function startOne(id, openAfter = false) {
    const item = state.workbenches.find((entry) => entry.id === id);
    if (!item || state.loading.has(id)) return false;
    const current = stateOf(id);
    if (current !== 'offline' || state.refreshError) {
      onToast(`${item.name}：当前状态未确认为未启动，请先刷新状态。`, true);
      return false;
    }
    let tab = null;
    if (openAfter) tab = openBlankTab();
    state.loading.add(id);
    onChange(state);
    try {
      const result = await fetchJsonWithTimeout('/api/start', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ id })
      }, 38000);
      if (!result.ok) throw new Error(result.message || '启动失败');
      if (openAfter && tab) tab.location.replace(item.url);
      onToast(`${item.name}：${result.message}`);
      return true;
    } catch (error) {
      if (tab) tab.close();
      onToast(error.message, true);
      return false;
    } finally {
      state.loading.delete(id);
      await refreshStatus();
    }
  }

  async function startAll() {
    const result = await fetchJsonWithTimeout('/api/start-all', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{}'
    }, 45000);
    const failed = (result.results || []).filter((item) => !item.ok);
    const skipped = failed.filter((item) => item.skipped);
    const success = (result.results || []).length - failed.length;
    if (skipped.length) {
      onToast(`已启动或已运行 ${success} 个；${skipped.length} 个状态未确认已跳过，${failed.length - skipped.length} 个需查看日志。`, true);
    } else if (failed.length) {
      onToast(`已启动或已运行 ${success} 个，${failed.length} 个需要查看日志。`, true);
    } else {
      onToast(`已启动或已运行 ${success} 个工作台。`, false);
    }
    await refreshStatus();
    return result;
  }

  async function boot() {
    await loadCatalog();
    await refreshStatus();
  }

  return {
    state,
    catalogItems,
    visibleItems,
    stateOf,
    loadCatalog,
    refreshStatus,
    openGame,
    startOne,
    startAll,
    boot
  };
}

// A three-half-twist ribbon with a fluted, closed cross section.
// Studio lighting and the fine, parallel grooves are evaluated in surface space.
function silkRenderer(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, depth: true });
  if (!gl) return null;
  const program = gl.createProgram();
  function shader(type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program, s);
    gl.deleteShader(s);
  }
  const uniforms = `
    precision highp float;
    const float TAU = 6.28318530718;
    uniform vec2 size;
    uniform vec2 pointer;
    uniform float time;
    uniform float reveal;
    uniform bool moon;
  `;
  shader(gl.VERTEX_SHADER, `#version 300 es
    ${uniforms}
    out vec3 position, shading;
    out vec2 uv;
    mat2 rot(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
    vec3 spine(float a) {
      return vec3(2.50*cos(a), 2.27*sin(a), 1.02*sin(2.*a+.25*sin(time*.32)));
    }
    vec3 at(float a, float b, float unfurl) {
      vec3 p = spine(a);
      vec3 tangent = normalize(spine(a+.002)-spine(a-.002));
      vec3 side = normalize(cross(tangent,vec3(0.,0.,1.)));
      vec3 up = cross(side,tangent);
      float twist = 1.5*a + 0.31*sin(2.*a+time*.41) + time*.24;

      float width = 1.36+0.10*cos(a*3.-time*.48);
      vec2 section = rot(twist)*vec2(width*cos(b),.20*sin(b)+.21*sin(a*1.5+time*.24)*cos(2.*b));
      p += (section.x*side+section.y*up) * mix(unfurl,1.,smoothstep(.90,1.,reveal));
      p.yz = rot(.52+.21*sin(.26*time)+pointer.y*.34)*p.yz;
      p.xz = rot(-.48+.32*sin(.31*time)+pointer.x*.48)*p.xz;
      p.xy = rot(1.24 + sin(time*.19)*.66 + .85*(1.-reveal))*p.xy;
      return p;
    }
    void main() {
      int i = gl_VertexID / 49;
      int j = gl_VertexID % 49;
      uv = vec2(float(i)/384.,float(j)/48.);
      float a = uv.x*TAU + 2.20;
      float b = uv.y*TAU;
      float unfurl = smoothstep(-.005,.19,1.20*reveal-uv.x)*smoothstep(-.005,.12,uv.x);
      vec3 p = at(a,b,unfurl);
      position = p;
      shading = normalize(cross(at(a+.002,b,unfurl)-at(a-.002,b,unfurl), at(a,b+.002,unfurl)-at(a,b-.002,unfurl)));
      if(moon) {
        float u = uv.x*TAU*6., v = .5*b;
        shading = vec3(sin(v)*cos(u),sin(v)*sin(u),cos(v));
        p = .43*shading + vec3(.23*sin(.47*time),.16*cos(time*.56),.02);
        position = p;
      }
      float w = 1.-p.z*.042;
      vec2 screen = p.xy * min(size.x/9.1,size.y/9.1) * 2.;
      gl_Position = vec4(screen/size,-p.z*.12,w);
    }`);
  shader(gl.FRAGMENT_SHADER, `#version 300 es
    ${uniforms}
    in vec3 position, shading;
    in vec2 uv;
    out vec4 color;
    float strip(float v, float center, float width) {
      float d = (v-center)/width;
      return exp(-d*d);
    }
    void main() {
      vec3 normal = normalize(shading);
      vec3 view = normalize(vec3(0.,0.,24.)-position);
      if(dot(normal,view)<0.) normal=-normal;
      vec3 r = reflect(-view,normal);
      float soft = max(dot(normal,vec3(-.48,.8,.32)),0.);
      float rim = pow(1.-max(dot(normal,view),0.),3.);
      float light = .07*soft + .18*pow(soft,6.)
        + .48*strip(r.y-.32*r.x,.57,.22) + .38*strip(r.y-.32*r.x,.59,.045)
        + .42*strip(r.x+.45*r.z,.78,.09) + .28*strip(r.y,-.82,.19);
      float shadow = smoothstep(-2.45,1.4,position.z);
      float flow = uv.y*96.;
      float aa = fwidth(flow);
      float ridge = .5+.5*cos(flow*TAU)*(1.-smoothstep(.2,1.,aa));
      float thread = pow(ridge,3.);
      vec3 ink = vec3(.027,.026,.032);
      vec3 pearl = vec3(.96,.965,1.);
      vec3 copper = vec3(1.,.26,.075);
      vec3 c = ink + pearl*(.20+.80*shadow)*(light*(.6+.62*ridge)+(.18+.24*soft)*thread);
      c += copper*(.23*strip(r.x-.2*r.z,-.78,.21)+.15*strip(r.y,-.54,.09))*(.32+.68*ridge);
      c += rim*pearl*.48;
      if(moon) {
        float lum = dot(normal,normalize(vec3(-.51,.6,.52)));
        float lightness = .24+.71*smoothstep(-.91,.71,lum)+.12*pow(max(0.,lum),12.);
        c = vec3(lightness) + vec3(.27,.07,-.01)*(1.-smoothstep(-.54,.64,lum)) + .26*rim;
      } else if(uv.x>reveal*1.20) discard;
      color = vec4(clamp(c,0.,1.),1.);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const indices = [];
  for (let i=0; i<384; ++i) {
    for (let j=0; j<48; ++j) {
      const k=i*49+j;
      indices.push(k,k+1,k+49,k+1,k+50,k+49);
    }
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
  gl.enable(gl.DEPTH_TEST);
  const loc = name => gl.getUniformLocation(program, name);
  const moon = loc('moon');
  const size = loc('size'), time = loc('time'), pointer = loc('pointer'), reveal = loc('reveal');
  return (seconds, progress, x, y) => {
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(size,canvas.width,canvas.height);
    gl.uniform1f(time,seconds);
    gl.uniform1f(reveal,progress);
    gl.uniform2f(pointer,x,y);
    gl.uniform1i(moon,0);
    gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
    gl.uniform1i(moon,1);
    gl.drawElements(gl.TRIANGLES,indices.length/6,gl.UNSIGNED_SHORT,0);
  };
}

// Low-power alternative for browsers without WebGL 2.
function inkRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  return (time, progress, x, y) => {
    const {width, height} = canvas;
    const unit = Math.min(width,height)/9.1;
    ctx.resetTransform();
    ctx.clearRect(0,0,width,height);
    ctx.translate(width/2,height/2);
    ctx.scale(unit,unit);
    ctx.rotate(-.62 + .28*Math.sin(time*.29) + .4*x);
    ctx.fillStyle = '#fff8e6';
    ctx.beginPath();
    ctx.arc(0,0,.43,0,Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    for (let i=0; i<56; ++i) {
      const t = i/55*2-1;
      for (let j=0; j<=192; ++j) {
        const a = Math.PI*2*j/192*progress;
        const radius = 2.5 + 1.26*t*Math.cos(1.5*a+.32*time);
        const px = radius*Math.cos(a);
        const py = radius*Math.sin(a)*(.78+.14*y)+.78*Math.cos(2*a+.34*time)+.55*t*Math.sin(1.5*a+.32*time);
        if (j) ctx.lineTo(px,py);
        else ctx.moveTo(px,py);
      }
    }
    ctx.lineWidth = .023;
    ctx.strokeStyle = '#151313';
    ctx.stroke();
  };
}

function mountKineticPoster(button) {
  if (!button) return;
  let canvas = button.querySelector('canvas');
  let paint;
  try {
    paint = silkRenderer(canvas);
  } catch (error) {
    console.warn('Using ink rendering', error);
  }
  function useInk() {
    const fresh = canvas.cloneNode(false);
    canvas.replaceWith(fresh);
    canvas = fresh;
    paint = inkRenderer(canvas);
  }
  if (!paint) useInk();
  else canvas.addEventListener('webglcontextlost', () => {
    useInk();
    resize();
  }, {once:true});

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const autoplay = button.hasAttribute('data-autoplay');
  let paused = reduced.matches && !autoplay, visible = false;
  let elapsed = paused ? 2 : 0, previous = null, frame = 0;
  let targetX = 0, targetY = 0, x = 0, y = 0;

  function draw() {
    const t = Math.min(1,elapsed/1.9);
    const progress = .14 + .86*t*t*(3-2*t);
    paint(elapsed,progress,x,y);
  }
  function tick(now) {
    frame = requestAnimationFrame(tick);
    // Cap idle rendering on high-refresh displays.
    const moving = Math.abs(targetX-x) + Math.abs(targetY-y) > .01;
    if (previous !== null && now - previous < (elapsed < 2 || moving ? 15 : 30)) return;
    const dt = previous === null ? 0 : Math.min(0.08, (now - previous) / 1000);
    previous = now;
    elapsed += dt * (reduced.matches && elapsed >= 2 ? 0.65 : 1);
    const follow = 1 - Math.exp(-4.4 * dt);
    x += (targetX - x) * follow;
    y += (targetY - y) * follow;
    draw();
  }

  function syncPlayback() {
    cancelAnimationFrame(frame);
    previous = null;
    button.setAttribute('aria-label', paused ? '播放浮光动画' : '暂停浮光动画');
    button.classList.toggle('is-paused', paused);
    if (visible && !document.hidden && !paused) frame = requestAnimationFrame(tick);
  }

  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    draw();
  }
  resize();
  new ResizeObserver(resize).observe(button);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(button);
  document.addEventListener('visibilitychange', syncPlayback);
  reduced.addEventListener('change', () => {
    if (autoplay) return;
    paused = reduced.matches;
    if (paused) {
      elapsed = 2;
      x = y = 0;
      draw();
    }
    syncPlayback();
  });
  button.addEventListener('click', () => {
    paused = !paused;
    syncPlayback();
  });
  button.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || paused) return;
    const box = button.getBoundingClientRect();
    targetX = 2 * (event.clientX - box.left) / box.width - 1;
    targetY = 2 * (event.clientY - box.top) / box.height - 1;
  });
  function center() { targetX = targetY = 0; }
  button.addEventListener('pointerleave', center);

  // Keep the motion independent of asynchronous status renders.
  const directory = document.querySelector('#workbench-groups');
  if (directory) {
    const tilt = event => {
      const row = event.target.closest('.station');
      if (!row || paused || event.pointerType === 'touch') return;
      const index = Number(row.querySelector('.idx')?.textContent);
      if (!Number.isFinite(index)) return;
      targetX = .46 * Math.sin(index * 1.7);
      targetY = .36 * Math.cos(index * 1.7);
    };
    directory.addEventListener('pointerover', tilt);
    directory.addEventListener('focusin', tilt);
    directory.addEventListener('pointerleave', center);
    directory.addEventListener('focusout', center);
  }
}


function bootBrowser() {
  let toastTimer;
  function showToast(message, error = false) {
    const toast = document.querySelector('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.toggle('error', error);
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  function renderNotice(state) {
    const notice = document.querySelector('#status-notice');
    if (!notice) return;
    if (!state.hasLoadedStatus && state.statusPhase === 'loading') {
      notice.hidden = false;
      notice.className = 'status-notice is-loading';
      notice.innerHTML = '<span>正在检查本机工作台状态，检查完成前不会触发启动。</span>';
      return;
    }
    if (!state.hasLoadedStatus && state.statusPhase === 'error') {
      notice.hidden = false;
      notice.className = 'status-notice is-error';
      notice.innerHTML = `<span>状态检查失败：${escapeHtml(state.refreshError || '无法连接总入口状态接口')}</span><button type="button" class="notice-retry" data-recheck-all>重新检查</button>`;
      return;
    }
    if (state.refreshError) {
      const prev = state.lastCheckedAt ? `上次成功于 ${timeText(state.lastCheckedAt)}，` : '';
      notice.hidden = false;
      notice.className = 'status-notice is-warn';
      notice.innerHTML = `<span>最近一次刷新失败（${escapeHtml(prev)}保留当前已确认状态）：${escapeHtml(state.refreshError)}</span><button type="button" class="notice-retry" data-recheck-all>重新检查</button>`;
      return;
    }
    notice.hidden = true;
    notice.innerHTML = '';
  }

  function render(state) {
    const root = document.querySelector('#workbench-groups');
    const items = controller.visibleItems();
    const opened = new Set(Array.from(root.querySelectorAll('details[open]'), (el) => el.dataset.key));
    const focus = root.contains(document.activeElement) ? document.activeElement.closest('article')?.id : null;

    root.innerHTML = items.map((item) => renderStationCard(item, state.statuses.get(item.id), {
      opened: opened.has(item.id),
      isLoadingStart: state.loading.has(item.id),
      refreshError: state.refreshError
    })).join('');

    if (focus) document.getElementById(focus)?.querySelector('.card-button')?.focus({ preventScroll: true });
    document.querySelector('#n').textContent = String(items.length).padStart(2, '0');
    const sectionLabel = document.querySelector('#section-label');
    if (sectionLabel) sectionLabel.textContent = state.filter === '全部' ? '全部入口' : state.filter;
    document.querySelector('#total').textContent = state.workbenches.length || 10;
    document.querySelector('#empty-state').hidden = state.statusPhase === 'loading' || !!items.length;
    document.querySelector('#type').value = state.filter;
    document.querySelectorAll('.filter').forEach((el) => el.classList.toggle('active', el.dataset.filter === state.filter));

    const summary = summarizeStatuses(state.workbenches, state.statuses, {
      statusPhase: state.statusPhase,
      hasLoadedStatus: state.hasLoadedStatus
    });
    const dot = document.querySelector('#summary-dot');
    if (dot) dot.className = summary.dotClass;
    const summaryEl = document.querySelector('#status-summary');
    if (summaryEl) summaryEl.innerHTML = summary.html;

    const refreshBtn = document.querySelector('#refresh');
    refreshBtn?.classList.toggle('rotating', state.isRefreshing);

    const lastChecked = document.querySelector('#last-checked');
    if (lastChecked) {
      if (!state.hasLoadedStatus && state.statusPhase === 'loading') {
        lastChecked.textContent = '正在检查状态…';
      } else if (!state.hasLoadedStatus && state.statusPhase === 'error') {
        lastChecked.textContent = '检查失败 · 点击重试';
      } else if (state.refreshError && state.lastCheckedAt) {
        lastChecked.textContent = `刷新失败（上次 ${timeText(state.lastCheckedAt)}）`;
      } else if (state.lastCheckedAt) {
        lastChecked.textContent = `更新于 ${timeText(state.lastCheckedAt)}`;
      }
    }

    renderNotice(state);
  }

  const staticFetch = (url, options = {}) => {
    const pathname = new URL(url, location.href).pathname;
    if (!PUBLIC_RELEASE) return fetch(url, options);
    if (pathname === '/api/catalog') {
      return Promise.resolve(new Response(JSON.stringify({ workbenches: PUBLIC_RELEASE.workbenches }), { status: 200, headers: { 'content-type': 'application/json' } }));
    }
    if (pathname === '/api/status') {
      return Promise.resolve(new Response(JSON.stringify({
        workbenches: PUBLIC_RELEASE.workbenches,
        statuses: PUBLIC_RELEASE.workbenches.map((item) => ({
          id: item.id,
          state: item.staticType === 'live' ? 'online' : 'offline',
          reason: item.staticType === 'live' ? 'ok' : 'private_or_source',
          detail: item.staticType === 'private'
            ? '需要本人私有后台服务'
            : item.staticType === 'source'
              ? '当前链接打开 GitHub 源码仓库'
              : null
        })),
        checkedAt: new Date().toISOString()
      }), { status: 200, headers: { 'content-type': 'application/json' } }));
    }
    return Promise.resolve(new Response(JSON.stringify({ error: '此功能需要本人私有工作台。' }), { status: 403, headers: { 'content-type': 'application/json' } }));
  };
  if (PUBLIC_RELEASE) document.querySelector('#start-all')?.setAttribute('hidden', '');
  const controller = createHubController({
    fetchImpl: staticFetch,
    onChange: render,
    onToast: showToast,
    openBlankTab: () => window.open('about:blank', '_blank')
  });

  function selectFilter(value) {
    controller.state.filter = value;
    if (value === '游戏' || location.hash === '#games') {
      history.replaceState(null, '', location.pathname + location.search + (value === '游戏' ? '#games' : ''));
    }
    render(controller.state);
  }
  if (location.hash === '#games') controller.state.filter = '游戏';
  window.addEventListener('hashchange', () => {
    if (location.hash === '#games') selectFilter('游戏');
    else if (controller.state.filter === '游戏') selectFilter('全部');
  });
  document.querySelector('#type').onchange = (e) => selectFilter(e.target.value);
  document.querySelector('#reset').onclick = () => {
    controller.state.query = document.querySelector('#search').value = '';
    selectFilter('全部');
  };
  document.querySelector('#filters').addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    selectFilter(button.dataset.filter);
  });
  document.querySelector('#search').addEventListener('input', (event) => {
    controller.state.query = event.target.value;
    render(controller.state);
  });
  document.querySelector('#workbench-groups').addEventListener('click', (event) => {
    const gameBtn = event.target.closest('[data-game]');
    if (gameBtn) {
      controller.openGame(gameBtn.dataset.game);
      return;
    }
    const recheckBtn = event.target.closest('[data-recheck]');
    if (recheckBtn) {
      controller.refreshStatus();
      return;
    }
    const startBtn = event.target.closest('[data-start]');
    if (startBtn) controller.startOne(startBtn.dataset.start, true);
  });
  document.querySelector('#status-notice')?.addEventListener('click', (event) => {
    if (event.target.closest('[data-recheck-all]')) controller.refreshStatus();
  });
  document.querySelector('#refresh').addEventListener('click', () => controller.refreshStatus());
  document.querySelector('#check-all').addEventListener('click', () => controller.refreshStatus());
  document.querySelector('#start-all').addEventListener('click', async () => {
    const button = document.querySelector('#start-all');
    if (button.disabled) return;
    button.disabled = true;
    button.querySelector('span').textContent = '正在启动…';
    showToast('正在启动已确认未启动的本机工作台；状态未知项将被跳过。');
    try {
      await controller.startAll();
    } catch (error) {
      showToast(error.message, true);
    } finally {
      button.disabled = false;
      button.querySelector('span').textContent = '启动全部工作台';
    }
  });
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      document.querySelector('#search').focus();
    }
    if (event.key === 'Escape') document.querySelector('#search').blur();
  });

  render(controller.state);
  controller.boot();
  setInterval(() => controller.refreshStatus(), 30000);
}

if (typeof window !== 'undefined' && typeof document !== 'undefined' && document.querySelector('#workbench-groups')) {
  bootBrowser();
  mountKineticPoster(document.querySelector('.sculpture'));
}
