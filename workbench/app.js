export const STORAGE_KEY = 'zx.workbench.portal.privateEndpoints.v1';

export const ALLOWED_CATALOGS = new Map([
  ['default', './catalog.json'],
  ['synthetic', './catalog.synthetic.json']
]);

export const TIER_META = {
  'static-live': { label: '在线静态网页', css: 'tier-static-live', isLiveTier: true },
  'static-candidate': { label: '静态候选（未上线）', css: 'tier-static-candidate', isLiveTier: false },
  'private-remote': { label: '需私有 HTTPS 通道', css: 'tier-private-remote', isLiveTier: false },
  'local-sensitive': { label: '仅本机/严格私有', css: 'tier-local-sensitive', isLiveTier: false },
  'license-hold': { label: '授权核验中（暂缓）', css: 'tier-license-hold', isLiveTier: false }
};

const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '0.0.0.0', '::1', '[::1]']);

export function validateCrossDeviceUrl(raw) {
  const text = String(raw ?? '').trim();
  if (!text) return { ok: true, empty: true, normalized: null, reason: null };

  let parsed;
  try {
    parsed = new URL(text);
  } catch {
    return { ok: false, empty: false, normalized: null, reason: 'URL 格式无效，请输入完整 https:// 地址。' };
  }

  if (parsed.protocol !== 'https:') {
    return { ok: false, empty: false, normalized: null, reason: '跨设备入口仅允许 https:// 协议。' };
  }

  const host = parsed.hostname.toLowerCase();
  if (!host || LOOPBACK_HOSTS.has(host) || host.endsWith('.localhost')) {
    return { ok: false, empty: false, normalized: null, reason: '不能将本机回环地址作为跨设备链接。' };
  }
  if (/^127\./.test(host) || host === '0.0.0.0') {
    return { ok: false, empty: false, normalized: null, reason: '不能将 127.x / 0.0.0.0 作为跨设备链接。' };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, empty: false, normalized: null, reason: '不要在入口 URL 中包含账号或密码。' };
  }

  return { ok: true, empty: false, normalized: parsed.href, reason: null };
}

export function resolveEntryViewModel(entry, privateEndpoints = {}) {
  const tier = TIER_META[entry.runtimeTier] || TIER_META['private-remote'];
  const liveCheck = entry.liveUrl ? validateCrossDeviceUrl(entry.liveUrl) : null;
  const publicLiveUrl = liveCheck?.ok && !liveCheck.empty ? liveCheck.normalized : null;

  const customRaw = entry.supportsPrivateEndpoint ? privateEndpoints?.[entry.id] : null;
  const customCheck = customRaw ? validateCrossDeviceUrl(customRaw) : null;
  const privateLiveUrl = customCheck?.ok && !customCheck.empty ? customCheck.normalized : null;

  const repoCheck = entry.repoUrl ? validateCrossDeviceUrl(entry.repoUrl) : null;
  const sourceRepoUrl = repoCheck?.ok && !repoCheck.empty ? repoCheck.normalized : null;

  const activeWebUrl = publicLiveUrl || privateLiveUrl || null;
  const webLinkKind = publicLiveUrl ? 'public-live' : privateLiveUrl ? 'private-configured' : 'none';

  return {
    id: entry.id,
    number: entry.number,
    name: entry.name,
    subtitle: entry.subtitle,
    group: entry.group,
    description: entry.description,
    runtimeTier: entry.runtimeTier,
    tierLabel: tier.label,
    tierCss: tier.css,
    activeWebUrl,
    webLinkKind,
    sourceRepoUrl,
    supportsPrivateEndpoint: Boolean(entry.supportsPrivateEndpoint),
    backendDeps: entry.backendDeps || '未说明',
    mobileNotes: entry.mobileNotes || '待设备验证',
    privacyBoundary: entry.privacyBoundary || '待核验',
    plannedStaticPath: entry.plannedStaticPath || null
  };
}

export function filterEntries(entries, { group = '全部', query = '' } = {}) {
  const q = String(query || '').trim().toLowerCase();
  return entries.filter((item) => {
    if (group && group !== '全部' && item.group !== group) return false;
    if (!q) return true;
    const haystack = [
      item.number,
      item.name,
      item.subtitle,
      item.group,
      item.description,
      item.backendDeps,
      item.mobileNotes,
      item.privacyBoundary,
      item.plannedStaticPath
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function summarizeCatalog(entries, privateEndpoints = {}) {
  const models = entries.map((e) => resolveEntryViewModel(e, privateEndpoints));
  return {
    total: models.length,
    live: models.filter((m) => Boolean(m.activeWebUrl)).length,
    privateOrLocal: models.filter((m) => m.runtimeTier === 'private-remote' || m.runtimeTier === 'local-sensitive').length,
    repos: models.filter((m) => Boolean(m.sourceRepoUrl)).length,
    holdOrCandidate: models.filter((m) => m.runtimeTier === 'license-hold' || m.runtimeTier === 'static-candidate').length
  };
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[ch]);
}

function loadPrivateEndpoints() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function savePrivateEndpoints(map) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

function pickCatalogSource() {
  const params = new URLSearchParams(window.location.search);
  const mode = params.get('catalog') === 'synthetic' ? 'synthetic' : 'default';
  return { mode, url: ALLOWED_CATALOGS.get(mode) };
}

function renderCard(vm) {
  let primaryControl = '';
  if (vm.webLinkKind === 'public-live') {
    primaryControl = `<a class="btn-link primary-btn is-live" href="${escapeHtml(vm.activeWebUrl)}" target="_blank" rel="noopener noreferrer">打开在线网页 ↗</a>`;
  } else if (vm.webLinkKind === 'private-configured') {
    primaryControl = `<a class="btn-link primary-btn" href="${escapeHtml(vm.activeWebUrl)}" target="_blank" rel="noopener noreferrer">打开私有 HTTPS 入口 ↗</a>`;
  } else if (vm.supportsPrivateEndpoint) {
    primaryControl = `<button class="primary-btn" type="button" data-open-settings="${escapeHtml(vm.id)}">配置私有 HTTPS 入口</button>`;
  } else if (vm.runtimeTier === 'static-candidate') {
    primaryControl = `<span class="status-pill-muted">静态候选 · 尚未发布上线</span>`;
  } else {
    primaryControl = `<span class="status-pill-muted">授权核验中 · 暂不可打开</span>`;
  }

  const repoControl = vm.sourceRepoUrl
    ? `<a class="btn-link secondary-link" href="${escapeHtml(vm.sourceRepoUrl)}" target="_blank" rel="noopener noreferrer">查看源码仓库（非网页）</a>`
    : '';

  const customTag = vm.webLinkKind === 'private-configured'
    ? `<div class="custom-endpoint-tag">已绑定本浏览器私有入口：${escapeHtml(vm.activeWebUrl)}</div>`
    : '';

  const cardClasses = ['entry-card'];
  if (vm.webLinkKind === 'public-live') cardClasses.push('is-live');
  if (vm.runtimeTier === 'local-sensitive') cardClasses.push('is-sensitive');

  return `
    <article class="${cardClasses.join(' ')}" id="entry-${escapeHtml(vm.id)}">
      <div class="card-head">
        <div class="card-title-group">
          <span class="entry-num">${escapeHtml(vm.number)}</span>
          <div>
            <h3>${escapeHtml(vm.name)}</h3>
            <div class="card-subtitle">${escapeHtml(vm.subtitle)}</div>
          </div>
        </div>
        <span class="tier-badge ${escapeHtml(vm.tierCss)}">${escapeHtml(vm.tierLabel)}</span>
      </div>
      <p class="card-desc">${escapeHtml(vm.description)}</p>
      ${customTag}
      <div class="meta-grid">
        <div class="meta-row"><strong>运行依赖：</strong>${escapeHtml(vm.backendDeps)}</div>
        <div class="meta-row"><strong>移动端说明：</strong>${escapeHtml(vm.mobileNotes)}</div>
        <div class="meta-row"><strong>隐私与许可：</strong>${escapeHtml(vm.privacyBoundary)}</div>
        ${vm.plannedStaticPath ? `<div class="meta-row"><strong>候选去向：</strong>${escapeHtml(vm.plannedStaticPath)}</div>` : ''}
      </div>
      <div class="card-actions">
        ${primaryControl}
        ${repoControl}
      </div>
    </article>
  `;
}

async function initPortal() {
  const { mode, url } = pickCatalogSource();
  const state = {
    catalog: null,
    entries: [],
    group: '全部',
    query: '',
    privateEndpoints: loadPrivateEndpoints()
  };

  const els = {
    datasetBadge: document.getElementById('dataset-badge'),
    statTotal: document.getElementById('stat-total'),
    statLive: document.getElementById('stat-live'),
    statPrivate: document.getElementById('stat-private'),
    statRepos: document.getElementById('stat-repos'),
    statHold: document.getElementById('stat-hold'),
    filterBar: document.getElementById('filter-bar'),
    searchInput: document.getElementById('search-input'),
    cards: document.getElementById('cards-container'),
    emptyState: document.getElementById('empty-state'),
    resetBtn: document.getElementById('reset-filters-btn'),
    errorBanner: document.getElementById('error-banner'),
    meta: document.getElementById('catalog-meta'),
    settingsDrawer: document.getElementById('private-settings'),
    openSettingsBtn: document.getElementById('open-settings-btn'),
    closeSettingsBtn: document.getElementById('close-settings-btn'),
    settingsForm: document.getElementById('settings-form'),
    settingsFields: document.getElementById('settings-fields'),
    settingsFeedback: document.getElementById('settings-feedback'),
    clearSettingsBtn: document.getElementById('clear-settings-btn')
  };

  if (mode === 'synthetic') {
    els.datasetBadge.hidden = false;
  }

  function renderSettingsFields() {
    const configurable = state.entries.filter((e) => e.supportsPrivateEndpoint);
    els.settingsFields.innerHTML = configurable.map((e) => {
      const value = state.privateEndpoints[e.id] || '';
      const warning = e.runtimeTier === 'local-sensitive' ? '（含敏感数据，务必确认私有鉴权）' : '';
      return `
        <div class="field-row">
          <label for="endpoint-${escapeHtml(e.id)}">${escapeHtml(e.number)} · ${escapeHtml(e.name)}</label>
          <input
            id="endpoint-${escapeHtml(e.id)}"
            data-entry-id="${escapeHtml(e.id)}"
            type="url"
            inputmode="url"
            placeholder="https://your-device.example.ts.net/${escapeHtml(e.id)}/"
            value="${escapeHtml(value)}"
            autocomplete="off"
          >
          <small>${escapeHtml(e.group)}${escapeHtml(warning)}</small>
        </div>
      `;
    }).join('');
  }

  function toggleSettings(show, focusId = null) {
    els.settingsDrawer.hidden = !show;
    els.openSettingsBtn.setAttribute('aria-expanded', String(show));
    if (show) {
      renderSettingsFields();
      els.settingsDrawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      if (focusId) {
        const input = document.getElementById(`endpoint-${focusId}`);
        if (input) setTimeout(() => input.focus(), 120);
      }
    }
  }

  function renderFilters() {
    const groups = ['全部', ...new Set(state.entries.map((e) => e.group))];
    els.filterBar.innerHTML = groups.map((g) => `
      <button type="button" class="filter-chip${state.group === g ? ' is-active' : ''}" data-group="${escapeHtml(g)}">
        ${escapeHtml(g)}
      </button>
    `).join('');
  }

  function renderSummary() {
    const stats = summarizeCatalog(state.entries, state.privateEndpoints);
    els.statTotal.textContent = String(stats.total);
    els.statLive.textContent = String(stats.live);
    els.statPrivate.textContent = String(stats.privateOrLocal);
    els.statRepos.textContent = String(stats.repos);
    els.statHold.textContent = String(stats.holdOrCandidate);
  }

  function renderList() {
    const filtered = filterEntries(state.entries, { group: state.group, query: state.query });
    const models = filtered.map((e) => resolveEntryViewModel(e, state.privateEndpoints));
    els.cards.innerHTML = models.map(renderCard).join('');
    els.emptyState.hidden = models.length > 0;
  }

  els.openSettingsBtn.addEventListener('click', () => {
    toggleSettings(els.settingsDrawer.hidden);
  });
  els.closeSettingsBtn.addEventListener('click', () => toggleSettings(false));

  els.settingsForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const inputs = Array.from(els.settingsFields.querySelectorAll('input[data-entry-id]'));
    const next = {};
    const errors = [];
    for (const input of inputs) {
      input.classList.remove('is-invalid');
      const id = input.getAttribute('data-entry-id');
      const res = validateCrossDeviceUrl(input.value);
      if (!res.ok) {
        input.classList.add('is-invalid');
        errors.push(`${id}: ${res.reason}`);
      } else if (!res.empty) {
        next[id] = res.normalized;
      }
    }
    if (errors.length) {
      els.settingsFeedback.className = 'settings-feedback is-error';
      els.settingsFeedback.textContent = errors.join('；');
      return;
    }
    state.privateEndpoints = next;
    savePrivateEndpoints(next);
    els.settingsFeedback.className = 'settings-feedback is-ok';
    els.settingsFeedback.textContent = `已保存 ${Object.keys(next).length} 个私有 HTTPS 入口到当前浏览器。`;
    renderSummary();
    renderList();
  });

  els.clearSettingsBtn.addEventListener('click', () => {
    state.privateEndpoints = {};
    try { window.localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    renderSettingsFields();
    els.settingsFeedback.className = 'settings-feedback is-ok';
    els.settingsFeedback.textContent = '已清空本浏览器保存的自定义入口。';
    renderSummary();
    renderList();
  });

  els.filterBar.addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-group]');
    if (!btn) return;
    state.group = btn.getAttribute('data-group');
    renderFilters();
    renderList();
  });

  els.searchInput.addEventListener('input', () => {
    state.query = els.searchInput.value;
    renderList();
  });

  els.resetBtn.addEventListener('click', () => {
    state.group = '全部';
    state.query = '';
    els.searchInput.value = '';
    renderFilters();
    renderList();
  });

  els.cards.addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-open-settings]');
    if (!btn) return;
    toggleSettings(true, btn.getAttribute('data-open-settings'));
  });

  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(`清单请求失败（HTTP ${res.status}）`);
    const data = await res.json();
    if (!Array.isArray(data?.entries)) throw new Error('清单格式错误：缺少 entries 数组。');
    state.catalog = data;
    state.entries = data.entries;
    els.meta.textContent = `数据版本：${data.updatedAt || '未知'} · 来源：${data.catalogKind || mode}`;
    renderSummary();
    renderFilters();
    renderList();
  } catch (err) {
    els.errorBanner.hidden = false;
    els.errorBanner.textContent = `未能加载入口清单：${err.message}`;
    els.meta.textContent = '清单加载失败';
  }
}

if (typeof document !== 'undefined') {
  initPortal();
}
