/**
 * 构图线 SVG 叠加层 + 机位与光线俯视示意图渲染器
 * 升级支持：三分网格、黄金分割线、海平线/水平基准线、三角形顶点连线、
 * 横/竖画幅自适应字号与上下边界安全裁剪。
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

  function safeNum(val, fallback) {
    var n = Number(val);
    return Number.isFinite(n) ? n : fallback;
  }

  function estimatePillWidth(text, fontSize) {
    var s = String(text || '');
    var units = 0;
    for (var i = 0; i < s.length; i++) {
      units += s.charCodeAt(i) > 255 ? 1.0 : 0.58;
    }
    return Math.max(50, Math.round(units * fontSize + 20));
  }

  function renderPillLabel(x, y, text, bgColor, textColor, fontSize, anchor, W, H) {
    var fs = safeNum(fontSize, 20);
    var w = estimatePillWidth(text, fs);
    var h = Math.round(fs + 14);
    var rx = x;
    if (anchor === 'middle') rx = x - w / 2;
    else if (anchor === 'end') rx = x - w;

    var maxW = safeNum(W, 1000);
    var maxH = safeNum(H, 667);
    var safeX = Math.max(10, Math.min(maxW - w - 10, rx));
    var safeY = Math.max(10, Math.min(maxH - h - 10, y - h / 2));

    return (
      '<g>' +
        '<rect x="' + safeX.toFixed(1) + '" y="' + safeY.toFixed(1) + '" width="' + w + '" height="' + h + '" rx="' + Math.round(h / 2) + '" fill="' + esc(bgColor) + '" fill-opacity="0.9" stroke="rgba(255,255,255,0.68)" stroke-width="1.2" />' +
        '<text class="overlay-label-text" x="' + (safeX + w / 2).toFixed(1) + '" y="' + (safeY + h / 2 + fs * 0.34).toFixed(1) + '" text-anchor="middle" font-size="' + fs.toFixed(1) + '" fill="' + esc(textColor || '#FFFFFF') + '">' + esc(text) + '</text>' +
      '</g>'
    );
  }

  function renderPhotoOverlaySVG(caseItem, options) {
    var opts = Object.assign({ guides: true, subject: true, directions: true, compact: false }, options || {});
    if (!caseItem || caseItem.hasInteractiveOverlay === false) {
      return '';
    }
    var ov = caseItem.overlay || {};
    var meta = caseItem.imageMeta || {};
    var W = 1000;
    var ratio = (meta.width && meta.height) ? (meta.height / meta.width) : (2 / 3);
    var H = Math.round(W * ratio);
    var isNarrow = !!(global.innerWidth && global.innerWidth <= 680);
    var fsScale = isNarrow ? (ratio > 1.05 ? 1.52 : 1.38) : (ratio > 1.05 ? 1.24 : 1.06);
    var strokeBoost = isNarrow ? 0.6 : 0;
    function fs(base) { return Math.round(base * fsScale); }

    var uid = esc((caseItem.id || 'c') + (opts.compact ? '-sm' : '-lg'));

    function px(p) { return (safeNum(p, 0) / 100) * W; }
    function py(p) { return (safeNum(p, 0) / 100) * H; }
    function pill(x, y, text, bg, fg, size, anchor) {
      return renderPillLabel(x, y, text, bg, fg, fs(size), anchor, W, H);
    }

    var parts = [];
    parts.push(
      '<svg class="photo-overlay-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<marker id="arr-teal-' + uid + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 0 1 L 10 5 L 0 9 z" fill="#1FA5A8" stroke="#0F2A2B" stroke-width="0.6" />' +
          '</marker>' +
          '<marker id="arr-accent-' + uid + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 0 1 L 10 5 L 0 9 z" fill="#FF6B42" stroke="#2A0E07" stroke-width="0.6" />' +
          '</marker>' +
          '<marker id="arr-gold-' + uid + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 0 1 L 10 5 L 0 9 z" fill="#F2C14E" stroke="#362404" stroke-width="0.6" />' +
          '</marker>' +
        '</defs>'
    );

    // Layer 1: 构图线 (guides)
    if (opts.guides) {
      parts.push('<g data-layer="guides">');

      if (ov.showThirdsGrid) {
        var gx1 = (W / 3).toFixed(1), gx2 = ((W * 2) / 3).toFixed(1);
        var gy1 = (H / 3).toFixed(1), gy2 = ((H * 2) / 3).toFixed(1);
        parts.push(
          '<g opacity="0.88">' +
            '<line x1="' + gx1 + '" y1="0" x2="' + gx1 + '" y2="' + H + '" stroke="#000" stroke-width="3.6" stroke-opacity="0.30" />' +
            '<line x1="' + gx2 + '" y1="0" x2="' + gx2 + '" y2="' + H + '" stroke="#000" stroke-width="3.6" stroke-opacity="0.30" />' +
            '<line x1="0" y1="' + gy1 + '" x2="' + W + '" y2="' + gy1 + '" stroke="#000" stroke-width="3.6" stroke-opacity="0.30" />' +
            '<line x1="0" y1="' + gy2 + '" x2="' + W + '" y2="' + gy2 + '" stroke="#000" stroke-width="3.6" stroke-opacity="0.30" />' +
            '<line x1="' + gx1 + '" y1="0" x2="' + gx1 + '" y2="' + H + '" stroke="#FF6B42" stroke-width="2" stroke-dasharray="9 6" />' +
            '<line x1="' + gx2 + '" y1="0" x2="' + gx2 + '" y2="' + H + '" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="9 6" opacity="0.85" />' +
            '<line x1="0" y1="' + gy1 + '" x2="' + W + '" y2="' + gy1 + '" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="9 6" opacity="0.85" />' +
            '<line x1="0" y1="' + gy2 + '" x2="' + W + '" y2="' + gy2 + '" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="9 6" opacity="0.85" />' +
          '</g>'
        );
        [[gx1, gy1], [gx2, gy1], [gx1, gy2], [gx2, gy2]].forEach(function (pt) {
          parts.push('<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="5" fill="#FFFFFF" fill-opacity="0.72" stroke="#000" stroke-width="1.2" />');
        });
      }

      if (ov.showGoldenGrid) {
        var phx1 = (W * 0.382).toFixed(1), phx2 = (W * 0.618).toFixed(1);
        var phy1 = (H * 0.382).toFixed(1), phy2 = (H * 0.618).toFixed(1);
        parts.push(
          '<g opacity="0.9">' +
            '<line x1="' + phx1 + '" y1="0" x2="' + phx1 + '" y2="' + H + '" stroke="#F2C14E" stroke-width="1.8" stroke-dasharray="8 6" stroke-opacity="0.7" />' +
            '<line x1="' + phx2 + '" y1="0" x2="' + phx2 + '" y2="' + H + '" stroke="#F2C14E" stroke-width="2.4" stroke-dasharray="10 6" />' +
            '<line x1="0" y1="' + phy1 + '" x2="' + W + '" y2="' + phy1 + '" stroke="#F2C14E" stroke-width="1.8" stroke-dasharray="8 6" stroke-opacity="0.7" />' +
            '<line x1="0" y1="' + phy2 + '" x2="' + W + '" y2="' + phy2 + '" stroke="#F2C14E" stroke-width="1.8" stroke-dasharray="8 6" stroke-opacity="0.7" />' +
          '</g>'
        );
      }

      // 海平线 / 水平基准线
      if (ov.horizonY && ov.horizonY.y != null) {
        var hy = py(ov.horizonY.y);
        parts.push(
          '<line x1="0" y1="' + hy.toFixed(1) + '" x2="' + W + '" y2="' + hy.toFixed(1) + '" stroke="#000" stroke-width="5" stroke-opacity="0.34" />' +
          '<line x1="0" y1="' + hy.toFixed(1) + '" x2="' + W + '" y2="' + hy.toFixed(1) + '" stroke="#38BDF8" stroke-width="2.6" stroke-dasharray="12 7" />'
        );
        if (ov.horizonY.label && !opts.compact) {
          var hx = px(safeNum(ov.horizonY.x, 22));
          parts.push(pill(hx, hy - 22, ov.horizonY.label, 'rgba(12,74,110,0.88)', '#E0F2FE', 17, 'middle'));
        }
      }

      // 三角形构图连接线
      if (ov.triangle && Array.isArray(ov.triangle.points) && ov.triangle.points.length === 3) {
        var tpts = ov.triangle.points;
        var tColor = ov.triangle.color || '#F2C14E';
        var polyStr = tpts.map(function (pt) { return px(pt[0]).toFixed(1) + ',' + py(pt[1]).toFixed(1); }).join(' ');
        parts.push(
          '<polygon points="' + polyStr + '" fill="' + esc(tColor) + '" fill-opacity="0.10" stroke="#000" stroke-width="6" stroke-opacity="0.32" stroke-linejoin="round" />' +
          '<polygon points="' + polyStr + '" fill="none" stroke="' + esc(tColor) + '" stroke-width="3.2" stroke-linejoin="round" stroke-dasharray="10 6" />'
        );
        tpts.forEach(function (pt, idx) {
          var vx = px(pt[0]), vy = py(pt[1]);
          parts.push(
            '<circle cx="' + vx.toFixed(1) + '" cy="' + vy.toFixed(1) + '" r="9" fill="' + esc(tColor) + '" stroke="#171614" stroke-width="2" />' +
            '<text x="' + vx.toFixed(1) + '" y="' + (vy + 4.5).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#171614">' + (idx + 1) + '</text>'
          );
          if (!opts.compact && ov.triangle.labels && ov.triangle.labels[idx]) {
            parts.push(pill(vx, vy + (idx === 0 ? -28 : 30), ov.triangle.labels[idx], 'rgba(23,22,20,0.84)', tColor, 16, 'middle'));
          }
        });
      }

      // 区域高亮
      (ov.zones || []).forEach(function (z) {
        if (!Array.isArray(z.points) || z.points.length < 3) return;
        var poly = z.points.map(function (pt) { return px(pt[0]).toFixed(1) + ',' + py(pt[1]).toFixed(1); }).join(' ');
        var stroke = z.color || '#F2C14E';
        parts.push(
          '<polygon points="' + poly + '" fill="' + esc(stroke) + '" fill-opacity="' + safeNum(z.fillOpacity, 0.14) + '" stroke="' + esc(stroke) + '" stroke-width="2.4" stroke-dasharray="' + esc(z.dash || '8 6') + '" />'
        );
        if (z.label && !opts.compact && z.labelPos) {
          parts.push(pill(px(z.labelPos[0]), py(z.labelPos[1]), z.label, 'rgba(23,22,20,0.84)', '#FFE6A0', 17, 'middle'));
        }
      });

      // 框架矩形
      if (ov.frameRect) {
        var fr = ov.frameRect;
        var fx = px(fr.x), fy = py(fr.y), fw = px(fr.w), fh = py(fr.h);
        parts.push(
          '<rect x="' + fx.toFixed(1) + '" y="' + fy.toFixed(1) + '" width="' + fw.toFixed(1) + '" height="' + fh.toFixed(1) + '" fill="none" stroke="#000" stroke-width="6" stroke-opacity="0.38" rx="6" />' +
          '<rect x="' + fx.toFixed(1) + '" y="' + fy.toFixed(1) + '" width="' + fw.toFixed(1) + '" height="' + fh.toFixed(1) + '" fill="none" stroke="#FF6B42" stroke-width="3" rx="6" />'
        );
        if (fr.label && !opts.compact) {
          parts.push(pill(fx + fw / 2, Math.max(28, fy - 18), fr.label, '#D9532F', '#FFFFFF', 17, 'middle'));
        }
      }

      // 引导线 / 斜线 / 透视线
      (ov.lines || []).forEach(function (ln) {
        var x1 = px(ln.x1), y1 = py(ln.y1), x2 = px(ln.x2), y2 = py(ln.y2);
        var color = ln.color || '#FF6B42';
        var dash = ln.dashed ? ' stroke-dasharray="10 7"' : '';
        parts.push(
          '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#000" stroke-width="' + (5 + strokeBoost).toFixed(1) + '" stroke-opacity="0.34" stroke-linecap="round" />' +
          '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + esc(color) + '" stroke-width="' + ((opts.compact ? 2.6 : 3) + strokeBoost).toFixed(1) + '"' + dash + ' stroke-linecap="round" />'
        );
        if (ln.label && !opts.compact) {
          parts.push(pill((x1 + x2) / 2, (y1 + y2) / 2, ln.label, 'rgba(23,22,20,0.82)', color, 16, 'middle'));
        }
      });

      // 灭点标记
      if (ov.vanishingPoint) {
        var vx = px(ov.vanishingPoint.x), vy = py(ov.vanishingPoint.y);
        parts.push(
          '<circle cx="' + vx.toFixed(1) + '" cy="' + vy.toFixed(1) + '" r="14" fill="#FF6B42" fill-opacity="0.22" stroke="#FF6B42" stroke-width="2.4" />' +
          '<circle cx="' + vx.toFixed(1) + '" cy="' + vy.toFixed(1) + '" r="4.5" fill="#FF6B42" stroke="#FFFFFF" stroke-width="1.5" />'
        );
        if (ov.vanishingPoint.label && !opts.compact) {
          parts.push(pill(vx, vy - 30, ov.vanishingPoint.label, '#D9532F', '#FFFFFF', 17, 'middle'));
        }
      }

      parts.push('</g>');
    }

    // Layer 2: 主体位置 & 留白呼吸区 (subject)
    if (opts.subject) {
      parts.push('<g data-layer="subject">');

      if (ov.spaceBox && !opts.compact) {
        var sb = ov.spaceBox;
        var sx = px(sb.x), sy = py(sb.y), sw = px(sb.w), sh = py(sb.h);
        parts.push(
          '<rect x="' + sx.toFixed(1) + '" y="' + sy.toFixed(1) + '" width="' + sw.toFixed(1) + '" height="' + sh.toFixed(1) + '" rx="10" fill="#FFFFFF" fill-opacity="0.06" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 6" opacity="0.86" />'
        );
        if (sb.label) {
          parts.push(pill(sx + sw / 2, sy + sh / 2, sb.label, 'rgba(23,22,20,0.72)', '#F7F5F0', 17, 'middle'));
        }
      }

      if (ov.subjectBox) {
        var b = ov.subjectBox;
        var bx = px(b.x), by = py(b.y), bw = px(b.w), bh = py(b.h);
        parts.push(
          '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="12" fill="#F2C14E" fill-opacity="0.08" stroke="#000" stroke-width="5" stroke-opacity="0.30" />' +
          '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="12" fill="none" stroke="#F2C14E" stroke-width="2.8" />'
        );
        if (b.label && !opts.compact) {
          var labelY = (by + bh + 34 < H - 10) ? (by + bh + 22) : (by - 20);
          parts.push(pill(bx + bw / 2, labelY, b.label, '#B8862D', '#FFFFFF', 17, 'middle'));
        }
      }

      if (ov.focalPoint) {
        var fx0 = px(ov.focalPoint.x), fy0 = py(ov.focalPoint.y);
        parts.push(
          '<g>' +
            '<circle cx="' + fx0.toFixed(1) + '" cy="' + fy0.toFixed(1) + '" r="' + (16 + strokeBoost * 3).toFixed(1) + '" fill="none" stroke="#000" stroke-width="' + (4.5 + strokeBoost).toFixed(1) + '" stroke-opacity="0.35" />' +
            '<circle cx="' + fx0.toFixed(1) + '" cy="' + fy0.toFixed(1) + '" r="' + (16 + strokeBoost * 3).toFixed(1) + '" fill="none" stroke="#F2C14E" stroke-width="' + (2.6 + strokeBoost * 0.8).toFixed(1) + '" />' +
            '<circle cx="' + fx0.toFixed(1) + '" cy="' + fy0.toFixed(1) + '" r="4.5" fill="#F2C14E" stroke="#171614" stroke-width="1.2" />' +
            '<line x1="' + (fx0 - 24).toFixed(1) + '" y1="' + fy0.toFixed(1) + '" x2="' + (fx0 - 11).toFixed(1) + '" y2="' + fy0.toFixed(1) + '" stroke="#F2C14E" stroke-width="2.2" />' +
            '<line x1="' + (fx0 + 11).toFixed(1) + '" y1="' + fy0.toFixed(1) + '" x2="' + (fx0 + 24).toFixed(1) + '" y2="' + fy0.toFixed(1) + '" stroke="#F2C14E" stroke-width="2.2" />' +
          '</g>'
        );
        if (ov.focalPoint.label && !opts.compact) {
          parts.push(pill(fx0, fy0 - 34, ov.focalPoint.label, 'rgba(23,22,20,0.88)', '#F2C14E', 16, 'middle'));
        }
      }

      parts.push('</g>');
    }

    // Layer 3: 视线/光线/拍摄方向 (directions)
    if (opts.directions) {
      parts.push('<g data-layer="directions">');

      (ov.arrows || []).forEach(function (ar) {
        var ax1 = px(ar.x1), ay1 = py(ar.y1), ax2 = px(ar.x2), ay2 = py(ar.y2);
        var kind = ar.kind || 'teal';
        var color = kind === 'light' ? '#F2C14E' : (kind === 'accent' ? '#FF6B42' : '#1FA5A8');
        var markerId = kind === 'light' ? 'arr-gold-' + uid : (kind === 'accent' ? 'arr-accent-' + uid : 'arr-teal-' + uid);

        parts.push(
          '<line x1="' + ax1.toFixed(1) + '" y1="' + ay1.toFixed(1) + '" x2="' + ax2.toFixed(1) + '" y2="' + ay2.toFixed(1) + '" stroke="#000" stroke-width="6.5" stroke-opacity="0.34" stroke-linecap="round" />' +
          '<line x1="' + ax1.toFixed(1) + '" y1="' + ay1.toFixed(1) + '" x2="' + ax2.toFixed(1) + '" y2="' + ay2.toFixed(1) + '" stroke="' + color + '" stroke-width="3.6" stroke-linecap="round" marker-end="url(#' + markerId + ')" />'
        );
        if (ar.label && !opts.compact) {
          var lx = ar.labelPos ? px(ar.labelPos[0]) : (ax1 + ax2) / 2;
          var ly = ar.labelPos ? py(ar.labelPos[1]) : (ay1 + ay2) / 2 - 22;
          parts.push(
            pill(
              safeNum(lx, (ax1 + ax2) / 2),
              safeNum(ly, (ay1 + ay2) / 2 - 22),
              ar.label,
              kind === 'light' ? '#825b14' : (kind === 'accent' ? '#B63D1E' : '#155658'),
              '#FFFFFF',
              16,
              'middle'
            )
          );
        }
      });

      if (ov.cameraCue && ov.cameraCue.label && !opts.compact) {
        parts.push(
          pill(px(safeNum(ov.cameraCue.x, 50)), py(safeNum(ov.cameraCue.y, 92)), '拍摄提示：' + ov.cameraCue.label, 'rgba(21,86,88,0.92)', '#FFFFFF', 16, 'middle')
        );
      }

      parts.push('</g>');
    }

    parts.push('</svg>');
    return parts.join('');
  }

  function renderCameraDiagramSVG(diagram) {
    var d = diagram || {};
    var cam = d.cam || { x: 50, y: 80 };
    var sub = d.subject || { x: 50, y: 34, facingDeg: 180 };
    var light = d.light || { x: 18, y: 36, label: '侧光' };
    var badge = d.subjectBadge || '人';

    function dx(p) { return 24 + (safeNum(p, 50) / 100) * 392; }
    function dy(p) { return 30 + (safeNum(p, 50) / 100) * 168; }

    var cx = dx(cam.x), cy = dy(cam.y);
    var sx = dx(sub.x), sy = dy(sub.y);
    var lx = dx(light.x), ly = dy(light.y);

    var ang = Math.atan2(sy - cy, sx - cx);
    var fovDist = 110;
    var spread = 0.36;
    var fx1 = cx + Math.cos(ang - spread) * fovDist;
    var fy1 = cy + Math.sin(ang - spread) * fovDist;
    var fx2 = cx + Math.cos(ang + spread) * fovDist;
    var fy2 = cy + Math.sin(ang + spread) * fovDist;

    var faceRad = ((safeNum(sub.facingDeg, 90) - 90) * Math.PI) / 180;
    var subArrX = sx + Math.cos(faceRad) * 28;
    var subArrY = sy + Math.sin(faceRad) * 28;

    var fgHtml = '';
    if (d.foreground) {
      var fgx = dx(d.foreground.x), fgy = dy(d.foreground.y);
      fgHtml =
        '<rect x="' + (fgx - 32).toFixed(1) + '" y="' + (fgy - 10).toFixed(1) + '" width="64" height="20" rx="6" fill="#E3F1F1" stroke="#1D6F72" stroke-width="1.5" stroke-dasharray="4 3" />' +
        '<text x="' + fgx.toFixed(1) + '" y="' + (fgy + 4).toFixed(1) + '" text-anchor="middle" font-size="10" fill="#155658" font-weight="700">' + esc(d.foreground.label || '前景遮挡') + '</text>';
    }

    return (
      '<svg viewBox="0 0 440 256" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="机位与光线俯视示意图（非实拍）">' +
        '<defs>' +
          '<marker id="dg-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">' +
            '<path d="M 0 1 L 10 5 L 0 9 z" fill="#1D6F72" />' +
          '</marker>' +
          '<marker id="dg-arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">' +
            '<path d="M 0 1 L 10 5 L 0 9 z" fill="#B8862D" />' +
          '</marker>' +
          '<marker id="dg-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">' +
            '<path d="M 0 1 L 10 5 L 0 9 z" fill="#D9532F" />' +
          '</marker>' +
        '</defs>' +
        '<rect x="0" y="0" width="440" height="256" fill="#FCFBF8" />' +
        '<g stroke="#EAE4D8" stroke-width="1">' +
          '<line x1="24" y1="68" x2="416" y2="68" />' +
          '<line x1="24" y1="112" x2="416" y2="112" />' +
          '<line x1="24" y1="156" x2="416" y2="156" />' +
          '<line x1="122" y1="26" x2="122" y2="202" />' +
          '<line x1="220" y1="26" x2="220" y2="202" />' +
          '<line x1="318" y1="26" x2="318" y2="202" />' +
        '</g>' +
        '<rect x="24" y="16" width="392" height="24" rx="6" fill="#EEEAE1" stroke="#D2C9BA" stroke-width="1" />' +
        '<text x="220" y="32" text-anchor="middle" font-size="12" fill="#49453E" font-weight="700">背景层：' + esc(String(d.backgroundLabel || '干净背景').slice(0, 22)) + '</text>' +
        '<polygon points="' + cx.toFixed(1) + ',' + cy.toFixed(1) + ' ' + fx1.toFixed(1) + ',' + fy1.toFixed(1) + ' ' + fx2.toFixed(1) + ',' + fy2.toFixed(1) + '" fill="#1D6F72" fill-opacity="0.11" stroke="#1D6F72" stroke-opacity="0.34" stroke-width="1.2" stroke-dasharray="4 4" />' +
        '<line x1="' + lx.toFixed(1) + '" y1="' + ly.toFixed(1) + '" x2="' + ((lx + sx) / 2 + (sx - lx) * 0.25).toFixed(1) + '" y2="' + ((ly + sy) / 2 + (sy - ly) * 0.25).toFixed(1) + '" stroke="#B8862D" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#dg-arr-gold)" />' +
        '<circle cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" r="10.5" fill="#F6EEDC" stroke="#B8862D" stroke-width="2" />' +
        '<circle cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" r="4" fill="#B8862D" />' +
        '<text x="' + lx.toFixed(1) + '" y="' + (ly + 24).toFixed(1) + '" text-anchor="middle" font-size="11.5" fill="#7A5410" font-weight="700">' + esc(String(light.label || '主光').slice(0, 12)) + '</text>' +
        '<line x1="' + cx.toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + (cx + (sx - cx) * 0.78).toFixed(1) + '" y2="' + (cy + (sy - cy) * 0.78).toFixed(1) + '" stroke="#1D6F72" stroke-width="2.6" marker-end="url(#dg-arr-teal)" />' +
        '<rect x="' + (((cx + sx) / 2) - 40).toFixed(1) + '" y="' + (((cy + sy) / 2) - 12).toFixed(1) + '" width="80" height="23" rx="11.5" fill="#FFFFFF" stroke="#1D6F72" stroke-width="1.3" />' +
        '<text x="' + ((cx + sx) / 2).toFixed(1) + '" y="' + (((cy + sy) / 2) + 4).toFixed(1) + '" text-anchor="middle" font-size="11.5" fill="#155658" font-weight="700">' + esc(String(d.distanceLabel || '约3m').slice(0, 11)) + '</text>' +
        fgHtml +
        '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + subArrX.toFixed(1) + '" y2="' + subArrY.toFixed(1) + '" stroke="#D9532F" stroke-width="2.4" marker-end="url(#dg-arr-accent)" />' +
        '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="12.5" fill="#FAEAE4" stroke="#D9532F" stroke-width="2.2" />' +
        '<text x="' + sx.toFixed(1) + '" y="' + (sy + 4.5).toFixed(1) + '" text-anchor="middle" font-size="12" fill="#B63D1E" font-weight="800">' + esc(badge) + '</text>' +
        '<text x="' + sx.toFixed(1) + '" y="' + (sy - 18).toFixed(1) + '" text-anchor="middle" font-size="11.5" fill="#B63D1E" font-weight="700">' + esc(String(d.subjectNote || '主体位置').slice(0, 11)) + '</text>' +
        '<g transform="translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ')">' +
          '<rect x="-15" y="-10" width="30" height="20" rx="5" fill="#171614" />' +
          '<circle cx="0" cy="0" r="5" fill="#FFFFFF" />' +
          '<circle cx="0" cy="0" r="2.5" fill="#1D6F72" />' +
          '<text x="0" y="24" text-anchor="middle" font-size="11.5" fill="#171614" font-weight="700">机位（拍摄者）</text>' +
        '</g>' +
        '<rect x="12" y="212" width="416" height="34" rx="8" fill="#EEEAE1" />' +
        '<text x="220" y="233" text-anchor="middle" font-size="11.5" fill="#2E2B27" font-weight="700">' +
          '机位：' + esc(String(d.heightLabel || '平视').slice(0, 12)) +
          ' · ' + esc(String(d.tiltLabel || '0°').slice(0, 12)) +
          ' · ' + esc(String(d.focalLabel || '50mm').slice(0, 18)) +
        '</text>' +
      '</svg>'
    );
  }

  global.CompositionOverlays = {
    renderPhotoOverlaySVG: renderPhotoOverlaySVG,
    renderCameraDiagramSVG: renderCameraDiagramSVG
  };
})(window);
