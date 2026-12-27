/**
 * 暖炉厨房 · SVG 教学标注叠加层与火候时间轴渲染器
 * - renderDishOverlaySVG：仅对含 overlay 数据的菜谱渲染 3 图层标注
 * - renderTimelineSVG：根据菜谱 timeline 节点生成「火候-时间轴 + 安全标准底栏」
 */
(function (global) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function num(val, fallback) {
    var n = Number(val);
    return Number.isFinite(n) ? n : fallback;
  }

  function estimatePillWidth(text, fontSize) {
    var s = String(text || '');
    var units = 0;
    for (var i = 0; i < s.length; i++) {
      units += s.charCodeAt(i) > 255 ? 1.02 : 0.6;
    }
    return Math.max(54, Math.round(units * fontSize + 20));
  }

  function renderPill(x, y, text, bg, fg, fontSize, anchor) {
    var fs = num(fontSize, 20);
    var w = estimatePillWidth(text, fs);
    var h = Math.round(fs + 14);
    var rx = x;
    if (anchor === 'middle') rx = x - w / 2;
    else if (anchor === 'end') rx = x - w;

    var safeX = Math.max(10, Math.min(990 - w, rx));
    var safeY = Math.max(10, Math.min(656 - h, y - h / 2));

    return (
      '<g>' +
        '<rect x="' + safeX.toFixed(1) + '" y="' + safeY.toFixed(1) + '" width="' + w + '" height="' + h + '" rx="' + Math.round(h / 2) + '" fill="' + esc(bg) + '" fill-opacity="0.93" stroke="rgba(255,255,255,0.82)" stroke-width="1.4" />' +
        '<text class="overlay-label-text" x="' + (safeX + w / 2).toFixed(1) + '" y="' + (safeY + h / 2 + fs * 0.34).toFixed(1) + '" text-anchor="middle" font-size="' + fs + '" fill="' + esc(fg || '#FFFFFF') + '">' + esc(text) + '</text>' +
      '</g>'
    );
  }

  function hasOverlay(recipe) {
    if (!recipe || !recipe.overlay) return false;
    var ov = recipe.overlay;
    return (
      (Array.isArray(ov.heatZones) && ov.heatZones.length > 0) ||
      (Array.isArray(ov.nutritionZones) && ov.nutritionZones.length > 0) ||
      (Array.isArray(ov.donenessCues) && ov.donenessCues.length > 0)
    );
  }

  function renderDishOverlaySVG(recipe, options) {
    if (!hasOverlay(recipe)) return '';
    var opts = Object.assign(
      { heatZones: true, nutritionZones: true, donenessCues: true, compact: false },
      options || {}
    );
    var ov = recipe.overlay;
    var W = 1000;
    var H = 667;
    function px(p) { return (num(p, 0) / 100) * W; }
    function py(p) { return (num(p, 0) / 100) * H; }

    var parts = [];
    parts.push(
      '<svg class="photo-overlay-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
    );

    if (opts.heatZones && Array.isArray(ov.heatZones)) {
      parts.push('<g data-layer="heatZones">');
      ov.heatZones.forEach(function (z) {
        var cx = px(z.x);
        var cy = py(z.y);
        var r = num(z.r, 8) * (W / 100);
        parts.push(
          '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#C95B34" fill-opacity="0.14" stroke="#C95B34" stroke-width="2.6" stroke-dasharray="8 5" />' +
          '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="6" fill="#C95B34" stroke="#FFFFFF" stroke-width="2" />'
        );
        if (!opts.compact && z.label) {
          var lx = num(z.lx, z.x);
          var ly = num(z.ly, z.y - 11);
          parts.push(
            '<line x1="' + cx.toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + px(lx).toFixed(1) + '" y2="' + py(ly).toFixed(1) + '" stroke="#C95B34" stroke-width="2" stroke-opacity="0.85" />' +
            renderPill(px(lx), py(ly), z.label, '#B84B25', '#FFFFFF', 18, z.anchor || 'middle')
          );
        }
      });
      parts.push('</g>');
    }

    if (opts.nutritionZones && Array.isArray(ov.nutritionZones)) {
      parts.push('<g data-layer="nutritionZones">');
      ov.nutritionZones.forEach(function (b) {
        var x = px(b.x);
        var y = py(b.y);
        var w = px(b.w);
        var h = py(b.h);
        parts.push(
          '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="14" fill="#2F5D50" fill-opacity="0.10" stroke="#2F5D50" stroke-width="2.4" stroke-dasharray="7 5" />'
        );
        if (!opts.compact && b.label) {
          parts.push(renderPill(x + w / 2, y - 4, b.label, '#2F5D50', '#FFFFFF', 17, 'middle'));
        }
      });
      parts.push('</g>');
    }

    if (opts.donenessCues && Array.isArray(ov.donenessCues)) {
      parts.push('<g data-layer="donenessCues">');
      ov.donenessCues.forEach(function (d) {
        var cx = px(d.x);
        var cy = py(d.y);
        parts.push(
          '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="18" fill="#C48A2B" fill-opacity="0.22" stroke="#FFFFFF" stroke-width="2" />' +
          '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="7" fill="#C48A2B" stroke="#FFFFFF" stroke-width="2.4" />'
        );
        if (!opts.compact && d.label) {
          var lx = num(d.lx, d.x);
          var ly = num(d.ly, d.y + 12);
          parts.push(
            '<line x1="' + cx.toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + px(lx).toFixed(1) + '" y2="' + py(ly).toFixed(1) + '" stroke="#94661B" stroke-width="2" stroke-opacity="0.9" />' +
            renderPill(px(lx), py(ly), d.label, '#94661B', '#FFFFFF', 17, d.anchor || 'middle')
          );
        }
      });
      parts.push('</g>');
    }

    parts.push('</svg>');
    return parts.join('');
  }

  function heatColor(level) {
    var l = String(level || '').toLowerCase();
    if (l.indexOf('high') !== -1 || l.indexOf('大火') !== -1 || l.indexOf('中高') !== -1 || l.indexOf('高温') !== -1) {
      return '#C95B34';
    }
    if (l.indexOf('mid') !== -1 || l.indexOf('中火') !== -1 || l.indexOf('中小') !== -1 || l.indexOf('小火') !== -1 || l.indexOf('温') !== -1) {
      return '#C48A2B';
    }
    if (l.indexOf('rest') !== -1 || l.indexOf('静置') !== -1 || l.indexOf('离火') !== -1 || l.indexOf('冷藏') !== -1) {
      return '#2F5D50';
    }
    return '#4A6E7A';
  }

  function clipText(str, maxChars) {
    var s = String(str || '');
    return s.length > maxChars ? s.slice(0, maxChars - 1) + '…' : s;
  }

  function renderTimelineSVG(recipe) {
    var items = (recipe && Array.isArray(recipe.timeline)) ? recipe.timeline : [];
    if (items.length === 0) return '';

    var W = 920;
    var H = 232;
    var totalMin = 0;
    items.forEach(function (it) {
      totalMin += Math.max(1, num(it.minutes, 1));
    });

    var padL = 36;
    var padR = 36;
    var barW = W - padL - padR;
    var barY = 76;
    var barH = 38;

    var curX = padL;
    var bars = [];
    var labels = [];

    items.forEach(function (it, idx) {
      var mins = Math.max(1, num(it.minutes, 1));
      var segW = (mins / totalMin) * barW;
      var color = heatColor(it.heatLevel);
      var rx = idx === 0 ? 10 : 0;
      var centerX = Math.max(padL + 36, Math.min(W - padR - 36, curX + segW / 2));
      var labelY = idx % 2 === 0 ? 52 : 140;
      var connectorY1 = idx % 2 === 0 ? barY : barY + barH;
      var connectorY2 = idx % 2 === 0 ? 60 : 124;

      bars.push(
        '<rect x="' + curX.toFixed(1) + '" y="' + barY + '" width="' + Math.max(segW - 2, 8).toFixed(1) + '" height="' + barH + '" rx="' + (rx ? 8 : 4) + '" fill="' + color + '" fill-opacity="0.9" stroke="#FFFFFF" stroke-width="2" />'
      );

      if (segW >= 54) {
        bars.push(
          '<text x="' + (curX + segW / 2).toFixed(1) + '" y="' + (barY + 24) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#FFFFFF">' + esc(it.minutes) + ' 分钟</text>'
        );
      }

      labels.push(
        '<line x1="' + (curX + segW / 2).toFixed(1) + '" y1="' + connectorY1 + '" x2="' + centerX.toFixed(1) + '" y2="' + connectorY2 + '" stroke="' + color + '" stroke-width="1.5" />' +
        '<text x="' + centerX.toFixed(1) + '" y="' + labelY + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1D1B18">' + esc(clipText(it.phase, 9)) + '</text>' +
        '<text x="' + centerX.toFixed(1) + '" y="' + (labelY + (idx % 2 === 0 ? -15 : 15)) + '" text-anchor="middle" font-size="10.5" fill="' + color + '" font-weight="600">' + esc(clipText(it.heat, 8)) + '</text>'
      );

      curX += segW;
    });

    var safeBannerText = clipText(recipe.safeTemp ? ('安全标准：' + recipe.safeTemp) : '充分加热至熟透适口', 46);
    var ruler =
      '<g>' +
        '<rect x="' + padL + '" y="182" width="' + barW + '" height="34" rx="10" fill="#FDECEB" stroke="#E8B4AF" stroke-width="1.2" />' +
        '<circle cx="' + (padL + 18) + '" cy="199" r="5" fill="#B42318" />' +
        '<text x="' + (padL + 30) + '" y="203" font-size="12" font-weight="700" fill="#9A1F16">' + esc(safeBannerText) + '</text>' +
        '<text x="' + (W - padR - 12) + '" y="203" text-anchor="end" font-size="11" fill="#726B61">流程示意图 · 非实拍（约 ' + Math.round(totalMin) + ' 分钟）</text>' +
      '</g>';

    return (
      '<svg class="timeline-svg" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(recipe.title) + ' 火候与时间轴示意图（非实拍）">' +
        '<rect width="' + W + '" height="' + H + '" rx="12" fill="#FAF7F2" />' +
        '<text x="' + padL + '" y="22" font-size="12" font-weight="700" fill="#49443D">火候节奏与主动操作时间轴</text>' +
        '<g transform="translate(' + (W - padR - 296) + ', 10)">' +
          '<rect x="0" y="2" width="10" height="10" rx="2" fill="#C95B34" /><text x="14" y="11" font-size="10.5" fill="#49443D">中高/高温</text>' +
          '<rect x="78" y="2" width="10" height="10" rx="2" fill="#C48A2B" /><text x="92" y="11" font-size="10.5" fill="#49443D">中小火/温</text>' +
          '<rect x="156" y="2" width="10" height="10" rx="2" fill="#2F5D50" /><text x="170" y="11" font-size="10.5" fill="#49443D">静置/冷藏</text>' +
          '<rect x="234" y="2" width="10" height="10" rx="2" fill="#4A6E7A" /><text x="248" y="11" font-size="10.5" fill="#49443D">备菜准备</text>' +
        '</g>' +
        bars.join('') +
        labels.join('') +
        ruler +
      '</svg>'
    );
  }

  global.WesternKitchenDiagrams = {
    hasOverlay: hasOverlay,
    renderDishOverlaySVG: renderDishOverlaySVG,
    renderTimelineSVG: renderTimelineSVG
  };
})(window);
