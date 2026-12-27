(() => {
  'use strict';
  const R = globalThis.R;
  const options = [
    ['assist', '辅助模式', '减伤，放慢敌方节奏',
      'M12 2 21 6v5c0 5-4 9-9 11-5-2-9-6-9-11V6ZM8 12l3 3 5-6'],
    ['auto', '自动开火', '自动普攻，手动奥义',
      'M2 12h18m-6-6 6 6-6 6M4 7h4M4 17h4'],
    ['reduce', '减弱动态', '减少震屏和闪光',
      'M2 6h20M6 12h12M10 18h4'],
    ['contrast', '高对比度', '增强画面对比',
      'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20v20M15 6v12m3-9v6'],
    ['mute', '静音', '关闭所有游戏音效',
      'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6']
  ];

  const css = `
    .cm-access, .cm-access * { box-sizing:border-box }
    .cm-access {
      width:100%; max-width:500px; max-height:315px; margin:0 auto;
      position:relative; overflow:auto; overscroll-behavior:contain; touch-action:pan-y;
      scroll-padding:8px; scrollbar-color:#58ead1 #0b1725;
      display:grid; grid-template-columns:repeat(var(--cols,1),minmax(0,1fr)); gap:8px; padding:8px;
      background:#0b1725; border:1px solid #8a744e; border-radius:8px;
      font:normal 16px/1.22 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;
      color-scheme:dark; text-align:left; letter-spacing:normal;
      --size:clamp(16px,calc(16px * var(--ui,1)),37px);
      --focus:clamp(2px,calc(2px * var(--ui,1)),5px)
    }
    .cm-access .cm-choice {
      display:flex; align-items:center; gap:10px; min-height:var(--row,52px); margin:0;
      padding:4px 10px; background:#13283b; border:1px solid #557387; border-radius:5px;
      cursor:pointer; color:#ffd585; font-size:var(--size)
    }
    .cm-access .cm-choice:last-child { grid-column:1 / -1 }
    .cm-access svg { width:1.45em; height:1.45em; flex:none; color:#58ead1 }
    .cm-access .cm-copy { flex:1; min-width:0; overflow-wrap:anywhere }
    .cm-access .cm-name { display:block; font-weight:700 }
    .cm-access .cm-detail { display:block; font-size:.82em; color:#dae6ef }
    .cm-access input[type=checkbox] {
      appearance:auto; flex:none; width:1.32em; height:1.32em; margin:0; font:inherit;
      cursor:pointer; accent-color:#58ead1; outline:1px solid #b5d8dc; outline-offset:1px
    }
    .cm-access .cm-choice[data-checked=true] { background:#123537; border-color:#58ead1 }
    .cm-access[data-contrast=true] .cm-choice,
    .cm-access[data-contrast=true] .cm-detail { background:#000; color:#fff; border-color:#fff }
    .cm-access .cm-choice:hover { border-color:#ffd585 }
    .cm-access .cm-choice:focus-within { outline:var(--focus) solid #ffd585; outline-offset:-1px }
    .cm-access input:focus-visible { outline:var(--focus) solid #fff; outline-offset:2px }
    @media (max-width:640px), (max-height:360px) {
      .cm-access svg { display:none }
    }
    @media (forced-colors:active) {
      .cm-access .cm-choice:focus-within, .cm-access input:focus-visible { outline-color:Highlight }
    }`;

  let active = null;

  // Short labels on the touch controls double as complete spoken actions.
  // Annotate the game's existing controls only. main.js owns all key bindings.
  function describeControls(doc, container) {
    if (doc.getElementById?.('settings') !== container) return;
    const keys = {
      left: ['向左移动', 'A ArrowLeft'], right: ['向右移动', 'D ArrowRight'],
      up: ['向上瞄准', 'W ArrowUp'], down: ['向下瞄准，配合跳跃穿过平台', 'S ArrowDown'],
      jump: ['跳跃，空中再按可二段跳', 'K Space'], fire: ['攻击，按住连续攻击', 'J'],
      dash: ['冲刺，短暂无敌', 'L Shift'], skill: ['奥义，满能量且冷却结束时发动', 'I']
    };
    doc.getElementById('pause')?.setAttribute('aria-keyshortcuts', 'Escape P');
    const pad = doc.querySelector?.('#play .pad');
    if (!pad) return;
    pad.setAttribute('role', 'group');
    pad.setAttribute('aria-label', '触屏战斗操作');
    for (const button of pad.querySelectorAll('button')) {
      const entry = keys[button.dataset.key];
      if (!Array.isArray(entry)) continue;
      button.setAttribute('aria-label', entry[0]);
      button.setAttribute('aria-keyshortcuts', entry[1]);
    }
  }

  function reflect({ inputs, panel }) {
    for (const [key] of options) {
      inputs[key].parentNode.setAttribute('data-checked', String(inputs[key].checked));
    }
    panel.setAttribute('data-contrast', String(inputs.contrast.checked));
    panel.setAttribute('data-reduce', String(inputs.reduce.checked));
  }

  function sync(opts) {
    if (!active) return;
    for (const [key] of options) active.inputs[key].checked = opts?.[key] === true;
    reflect(active);
  }

  // The menu restores focus with preventScroll. Reveal the focused row inside
  // the panel only, in untransformed layout coordinates, even after reopening.
  function reveal(panel, row) {
    if (!panel.clientHeight || panel.scrollHeight <= panel.clientHeight) return;
    const top = row.offsetTop - 8;
    const end = row.offsetTop + row.offsetHeight + 8 - panel.clientHeight;
    if (top < panel.scrollTop || top < end) panel.scrollTop = Math.max(0, top);
    else if (end > panel.scrollTop) panel.scrollTop = end;
  }

  function init(container, opts, onChange) {
    if (active) {
      if (container && active.panel.parentNode === container && active.live.parentNode) {
        active.onChange = onChange;
        sync(opts);
        return;
      }
      if (active.timer !== null) globalThis.clearTimeout?.(active.timer);
      for (const node of [active.panel, active.live]) node.parentNode?.removeChild(node);
      active = null;
    }
    const doc = container?.ownerDocument || globalThis.document;
    if (!doc?.createElement || !container?.appendChild) return;

    function add(parent, tag, className, text) {
      const el = doc.createElement(tag);
      el.className = className;
      if (text) el.textContent = text;
      parent.appendChild(el);
      return el;
    }
    describeControls(doc, container);
    const panel = add(container, 'div', 'cm-access');
    panel.setAttribute('lang', 'zh-CN');
    panel.setAttribute('role', 'group');
    panel.setAttribute('aria-label', '游戏辅助与声音设置。Tab 切换选项，空格开关，Esc 返回。');
    add(panel, 'style', 'cm-access-style', css);
    const inputs = {};
    function changed() {
      if (active?.panel !== panel) return;
      const next = {};
      for (const [key] of options) next[key] = inputs[key].checked;
      reflect(active);
      if (typeof active.onChange === 'function') active.onChange(next);
    }
    for (const [key, title, detail, path] of options) {
      const label = add(panel, 'label', 'cm-choice');
      if (doc.createElementNS) {
        const ns = 'http://www.w3.org/2000/svg';
        const icon = doc.createElementNS(ns, 'svg');
        icon.setAttribute('viewBox', '0 0 24 24');
        icon.setAttribute('aria-hidden', 'true');
        icon.setAttribute('focusable', 'false');
        const line = doc.createElementNS(ns, 'path');
        line.setAttribute('fill', 'none');
        line.setAttribute('stroke', 'currentColor');
        line.setAttribute('stroke-width', '2');
        line.setAttribute('stroke-linejoin', 'round');
        line.setAttribute('d', path);
        icon.appendChild(line);
        label.appendChild(icon);
      }
      const id = 'cm-access-' + key;
      const copy = add(label, 'span', 'cm-copy');
      add(copy, 'span', 'cm-name', title).id = id + '-name';
      add(copy, 'span', 'cm-detail', detail).id = id + '-detail';
      const input = inputs[key] = add(label, 'input', 'cm-toggle');
      input.type = 'checkbox';
      input.name = key;
      input.setAttribute('aria-labelledby', id + '-name');
      input.setAttribute('aria-describedby', id + '-detail');
      if (key === 'mute') input.setAttribute('aria-keyshortcuts', 'M');
      input.addEventListener('focus', () => reveal(panel, label));
      input.addEventListener('change', changed);
    }

    // Keep game announcements reachable when the settings menu is hidden.
    const live = add(doc.body || container, 'div', 'cm-access-status');
    live.setAttribute('lang', 'zh-CN');
    live.setAttribute('role', 'status');
    live.setAttribute('aria-live', 'polite');
    live.setAttribute('aria-atomic', 'true');
    live.setAttribute('aria-relevant', 'additions text');
    live.setAttribute('style', 'position:fixed;top:0;left:0;width:1px;height:1px;padding:0;margin:-1px;' +
      'overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0;pointer-events:none');
    // A newly mounted live region needs a moment before its first update.
    const timed = typeof setTimeout === 'function';
    active = { panel, inputs, live, onChange, timed, timer:null, latest:'',
      lastRequest:0, lastSpoken:-Infinity, readyAt:timed ? Date.now() + 50 : 0 };
    sync(opts);
  }

  function speak(view) {
    if (active !== view) return;
    if (view.timed && view.live.textContent === view.latest) {
      // A → B → A within one throttle window should not read A twice.
      if (Date.now() - view.lastSpoken < 1500) {
        view.timer = null;
        return;
      }
      // Give assistive technology a separate update for a repeated cue after a pause.
      view.live.textContent = '';
      view.timer = setTimeout(() => speak(view), 50);
      return;
    }
    view.live.textContent = view.latest;
    view.lastSpoken = Date.now();
    view.readyAt = view.lastSpoken + 1000;
    view.timer = null;
  }

  function announce(text) {
    const view = active;
    if (!view || typeof text !== 'string') return;
    const message = text.trim();
    const now = Date.now();
    if (!message || (!view.timed && now < view.readyAt)) return;
    const repeat = view.latest === message && now - view.lastRequest < 1500;
    view.lastRequest = now;
    view.latest = message;
    // A burst keeps its latest cue without pushing the next delivery further out.
    if (repeat || view.timer !== null) return;
    const delay = Math.min(1000, view.readyAt - now);
    if (delay > 0) view.timer = setTimeout(() => speak(view), delay);
    else speak(view);
  }

  R.access = { init, announce, sync };
})();
