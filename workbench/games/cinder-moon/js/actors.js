(() => {
  'use strict';
  const R = globalThis.R;

  // Indexed pixel art. All joints use local coordinates, looking right, feet at y=0.
  // Five shades per material, from the reflected shadow to the sunlit edge.
  const I = 1, N = 2, B = 7, G = 12, F = 17, J = 22, S = 27, V = 32, P = 37;
  const colors = [
    '', '#090d1d',
    '#10192f', '#1b2948', '#314265', '#51698d', '#829abc', // indigo cloth
    '#27364e', '#536d88', '#8fa9ba', '#c6dcde', '#fff6df', // silver
    '#51283a', '#945036', '#d18940', '#ffc66b', '#fff2ba', // brass
    '#501632', '#90223c', '#dc3036', '#ff593a', '#ffa460', // vermilion
    '#09283d', '#0d505c', '#10898d', '#38cebf', '#a3fff0', // jade
    '#572439', '#ac5144', '#e1845c', '#ffb979', '#ffdfa7', // skin
    '#281941', '#49306e', '#7951a2', '#c28de2', '#fce2ff', // plum
    '#22182f', '#452137', '#72354a', '#a9505c', '#e17d6a'  // lacquer
  ];
  const white = B + 4, light = G + 4;
  const round = Math.round;
  const tau = 2 * Math.PI;

  // A small reusable surface avoids fractional seams in enlarged portraits. Keep
  // one empty guard row around each pass for edge detection.
  const W = 224, H = 176, X = 112, Y = 144;
  const pixels = new Uint8Array(W * H);
  const edged = new Uint8Array(W * H);
  let ox = X, oy = Y, left, right, top, bottom;
  function at(x, y, draw) {
    ox += round(x); oy += round(y);
    draw();
    ox -= round(x); oy -= round(y);
  }
  function box(c, x, y, w = 1, h = 1) {
    x = round(x) + ox; y = round(y) + oy;
    // Ink, two possible rim passes and a guard row for neighbouring pixels.
    const r = Math.min(W - 4, x + round(w));
    const b = Math.min(H - 4, y + round(h));
    x = Math.max(4, x); y = Math.max(4, y);
    if (r <= x || b <= y) return;
    left = Math.min(x, left); right = Math.max(r, right);
    top = Math.min(y, top); bottom = Math.max(b, bottom);
    for (; y < b; ++y) pixels.fill(c, y * W + x, y * W + r);
  }
  function line(c, x, y, u, v, size = 1) {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(u - x), Math.abs(v - y))));
    const k = Math.floor(size / 2);
    for (let i = 0; i <= n; i++) {
      box(c, x + (u - x) * i / n - k, y + (v - y) * i / n - k, size, size);
    }
  }
  function oval(c, x, y, rx, ry = rx) {
    for (let i = -ry; i <= ry; i++) {
      const w = round(rx * Math.sqrt(1 - i * i / ((ry + 0.35) ** 2)));
      box(c, x - w, y + i, 2 * w + 1);
    }
  }
  const crossings = [];
  function poly(c, ...p) {
    let low = Infinity, high = -Infinity;
    for (let i = 0; i < p.length; i += 2) {
      p[i] = round(p[i]); p[i + 1] = round(p[i + 1]);
      low = Math.min(low, p[i + 1]); high = Math.max(high, p[i + 1]);
    }
    for (let y = low; y < high; y++) {
      crossings.length = 0;
      for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
        if ((p[i + 1] > y) !== (p[j + 1] > y)) {
          crossings.push(round(p[i] + (y - p[i + 1]) *
            (p[j] - p[i]) / (p[j + 1] - p[i + 1])));
        }
      }
      crossings.sort((a, b) => a - b);
      for (let i = 1; i < crossings.length; i += 2) {
        box(c, crossings[i - 1], y, crossings[i] - crossings[i - 1] + 1);
      }
    }
    for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
      line(c, p[j], p[j + 1], p[i], p[i + 1]);
    }
  }
  function jewel(x, y, r, c) {
    poly(I, x - r, y, x, y - r, x + r, y, x, y + r);
    poly(c + 2, x - r + 1, y, x, y - r + 1, x + r - 1, y, x, y + r - 1);
    line(c + 4, x, y - r + 1, x + r - 1, y);
    box(c + 3, x, y);
  }
  // Weapon coordinates are distance along the shaft and offset across it.
  function weaponAt(x, y, angle, length = 1) {
    const dx = Math.cos(angle), dy = Math.sin(angle);
    const pt = (u, v) => {
      if (u > 6) u = 6 + (u - 6) * length;
      return [x + dx * u - dy * v, y + dy * u + dx * v];
    };
    return {
      pt,
      l: (c, u, v, a, b, w) => line(c, ...pt(u, v), ...pt(a, b), w),
      p: (c, ...uv) => {
        const points = [];
        for (let i = 0; i < uv.length; i += 2) points.push(...pt(uv[i], uv[i + 1]));
        poly(c, ...points);
      }
    };
  }

  // Bake on demand, never at script load. A single pixel upload avoids hundreds
  // of tiny canvas operations on each new pose. No DOM element is required.
  const frames = new Map();
  let canBake = true;
  function bitmap(surface, palette, w, h) {
    try {
      const canvas = new OffscreenCanvas(w, h);
      const pen = canvas.getContext('2d');
      const image = pen.createImageData(w, h), data = image.data;
      const rgb = palette.map(c => parseInt(c.slice(1), 16));
      for (let j = 0, k = 0; j < h; ++j) {
        const start = (j + top) * W + left;
        for (let i = start; i < start + w; ++i, k += 4) {
          if (!surface[i]) continue;
          const n = rgb[surface[i]];
          data[k] = n >>> 16;
          data[k + 1] = n >>> 8 & 255;
          data[k + 2] = n & 255;
          data[k + 3] = 255;
        }
      }
      pen.putImageData(image, 0, 0);
      return canvas;
    } catch {
      // Some hosts expose the constructor but lack the 2D context.
      canBake = false;
      return null;
    }
  }
  function finish(pose, bake) {
    function outline(src, dst, color) {
      --left; --top; ++right; ++bottom;
      for (let y = top; y < bottom; y++) {
        for (let i = y * W + left, end = y * W + right; i < end; ++i) {
          dst[i] = src[i] || (src[i - 1] || src[i + 1] || src[i - W] || src[i + W] ? color : 0);
        }
      }
    }
    outline(pixels, edged, I);
    let surface = edged;
    // Keep one ink pixel between the face and the rim. The rim has its
    // own palette entry so damage tint never washes out the silhouette.
    if (pose.field || pose.contrast || pose.inv) {
      outline(edged, pixels, colors.length);
      surface = pixels;
      if (pose.field && pose.contrast) {
        outline(pixels, edged, colors.length);
        surface = edged;
      }
    }
    const palette = colors.map((c, i) => {
      if (pose.hit && i > I) {
        const tone = (i - 2) % 5;
        if (pose.reduce) return tone <= 1 ? c : '#ffe1bd';
        return ['#742036', '#ff7153', '#ffc58d', '#fff4d7', '#ffffff'][tone];
      }
      return c;
    });
    palette.push(!pose.hero ? colors[F+4] : pose.inv ? '#67fff0' :
      pose.contrast ? '#ffffff' : pose.hit ? '#ffd497' : '#b6dfdf');
    const x = left - X, y = top - Y, w = right - left, h = bottom - top;
    if (bake) {
      const result = bitmap(surface, palette, w, h);
      if (result) return {x, y, w, h, bitmap: result};
    }
    // A compact set of single-colour runs for hosts without OffscreenCanvas.
    const frame = {x, y, w, h, palette, runs: []};
    for (let j = 0; j < h; ++j) {
      const start = (j + top) * W + left;
      for (let i = 0; i < w;) {
        const index = surface[start + i], a = i++;
        while (i < w && surface[start + i] === index) ++i;
        if (index) (frame.runs[index] ||= []).push(a, j, i - a);
      }
    }
    return frame;
  }
  function paint(ctx, frame, dx, dy, zs, zt) {
    const {x, y, w, h, runs, palette} = frame;
    const x0 = round(x * zs), y0 = round(y * zt);
    const width = round((x + w) * zs) - x0, height = round((y + h) * zt) - y0;
    if (frame.bitmap) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(frame.bitmap, x0 + dx, y0 + dy, width, height);
      return;
    }
    runs.forEach((row, i) => {
      ctx.fillStyle = palette[i];
      for (let j = 0; j < row.length; j += 3) {
        const px = x + row[j], py = y + row[j+1];
        const u = round(px * zs), v = round(py * zt);
        const rw = round((px + row[j+2]) * zs) - u, rh = round((py+1) * zt) - v;
        if (rw && rh) ctx.fillRect(u + dx, v + dy, rw, rh);
      }
    });
  }

  function streamer(x, y, length, width, lift, wave, c) {
    let prevY = y;
    for (let i = 0; i <= length; ++i) {
      const u = i / length;
      const cy = round(y + lift * u + Math.sin(u * 6 + wave) * (2.5 + 2 * u) * u);
      const size = Math.max(1, round(width * (1 - u ** 4)));
      box(I, x - i, Math.min(cy, prevY) - 1, 1, size + 2 + Math.abs(cy - prevY));
      box(c + (u < 0.18 || u > 0.56 && u < 0.78 ? 1 : 2), x - i, cy, 1, size);
      box(c + 3, x - i, cy);
      if (i % 14 < 4) box(c + 4, x - i, cy);
      prevY = cy;
    }
  }

  // Segmented limbs. The far side uses darker fabric, the near side catches light.
  function leg(x, y, k, l, u, v, near, trim, heavy = false) {
    const a = heavy ? 15 : 9, b = heavy ? 11 : 6, shade = near ? 1 : 0;
    line(I, x, y, k, l, a + 2);
    line(N + shade, x, y, k, l, a);
    line(N + 1 + shade, x + 2, y - 2, k + 2, l - 1, a - 4);
    line(N + 2 + shade, k - 1, l - 3, k + 3, l - 4);
    const ankle = v - (heavy ? 7 : 4);
    line(I, k, l + 1, u, ankle, b + 2);
    line(N + shade, k, l + 1, u, ankle, b);
    if (heavy) {
      box(trim, k - 6, l - 5, 13, 9);
      box(trim + 1 + shade, k - 5, l - 5, 11, 6);
      box(G + 2, k - 5, l - 5, 11);
      jewel(k + 2, l - 2, 3, G);
      line(G + 1, k + 4, l + 3, u + 4, v - 5, 2);
    } else {
      for (let i = 0; i < 3; i++) {
        const q = 0.14 + 0.22 * i;
        const tx = round(k + (u - k) * q), ty = round(l + 1 + (v - l - 5) * q);
        line(i === 0 ? trim + 2 : B + shade, tx - 2, ty, tx + 2, ty - 1, 2);
        line(i === 0 ? trim + 3 : B + 1 + shade, tx, ty - 1, tx + 2, ty - 1);
      }
    }
    const f = heavy ? 6 : 3;
    box(I, u - f - 1, v - 5, 2 * f + 3, 5);
    box(I, u - f, v - 3, 2 * f + 6, 3);
    box(N + shade, u - f, v - 4, 2 * f, 3);
    box(N + 1 + shade, u + 1, v - 3, f + 3, 2);
    box(near ? G + 2 : G + 1, u - f, v - 1, 2 * f + 4);
    box(near ? B + 3 : B + 1, u + f, v - 3, 2);
  }
  function sleeve(x, y, k, l, u, v, c, near, heavy = false) {
    const a = heavy ? 14 : 8, b = heavy ? 10 : 6, shade = near ? 1 : 0;
    line(I, x, y, k, l, a + 2);
    line(c + shade, x, y, k, l, a);
    line(c + shade + 1, x, y - 2, k, l - 2, a - 4);
    line(c + shade + 2, x, y - a / 2, k, l - a / 2);
    line(I, k, l, u, v, b + 2);
    line(N + shade, k, l, u, v, b);
    for (let i = 0; i < 3; i++) {
      const q = 0.13 + i * 0.24;
      const tx = round(k + (u - k) * q), ty = round(l + (v - l) * q);
      const vertical = Math.abs(v - l) > Math.abs(u - k);
      const hue = heavy || i === 2 ? G : B;
      if (vertical) {
        line(hue + shade + 1, tx - b / 2, ty, tx + b / 2 - 1, ty - 1, 2);
        box(hue + 2 + shade, tx + 1, ty - 2, 2);
      } else {
        line(hue + shade + 1, tx, ty - b / 2, tx + 1, ty + b / 2 - 1, 2);
        box(hue + 2 + shade, tx, ty - b / 2, 1, 2);
      }
    }
  }
  function hand(x, y, near, large = false) {
    const r = large ? 5 : 3;
    oval(I, x, y, r + 1, r);
    box(near ? N + 2 : N + 1, x - r + 1, y - r + 1, 2 * r - 1, 2 * r - 1);
    box(near ? B + 2 : B + 1, x - r + 1, y - r + 1, r, 2);
    box(near ? G + 3 : G + 2, x + 1, y - 1, r - 1, 2);
    box(I, x + 1, y + 1, r - 1);
  }

  function kunai(x, y, a, c = B) {
    const d = weaponAt(x, y, a);
    d.l(I, -6, 0, 6, 0, 4);
    d.l(G + 2, -6, 0, 6, 0, 2);
    oval(I, ...d.pt(-7, 0), 3);
    oval(B + 2, ...d.pt(-7, 0), 2); oval(I, ...d.pt(-7, 0), 1);
    d.p(I, 3, 0, 7, -4, 21, 0, 7, 4);
    d.p(c + 1, 5, 0, 7, -3, 19, 0, 7, 3);
    d.p(c + 3, 7, -3, 19, 0, 8, 0);
    d.l(c + 4, 7, 3, 18, 0);
    d.l(F + 3, 6, 0, 10, 0);
  }
  function sword(x, y, a, hot, length = 1) {
    const d = weaponAt(x, y, a, length), edge = hot ? G : B;
    d.l(I, -12, 0, 11, 0, 5); d.l(P + 2, -11, 0, 8, 0, 3);
    for (let i = -10; i < 8; i += 4) d.l(G + 2, i, -1, i + 1, 1);
    jewel(...d.pt(-12, 0), 3, G);
    d.p(I, 6, -4, 15, -6, 17, -4, 51, -4, 46, 3, 39, 7, 12, 7, 6, 4);
    d.p(edge + 1, 8, -3, 14, -5, 16, -3, 49, -3, 44, 3, 38, 6, 12, 6, 8, 3);
    d.p(edge + 2, 11, 3, 23, 1, 40, 2, 48, -3, 43, 3, 37, 5, 13, 5);
    d.p(edge + 4, 10, 4, 36, 4, 47, -1, 39, 5, 13, 6);
    d.l(edge + 3, 18, -3, 44, -3);
    d.l(N + 1, 12, -1, 35, -1, 2);
    d.l(G + 3, 12, 0, 26, 0);
    d.p(G + 2, 8, -3, 15, -4, 12, 0, 14, 4, 9, 3);
    d.l(I, 6, -7, 6, 7, 4);
    d.l(G + 2, 6, -7, 6, 7, 2);
    d.l(G + 4, 7, -7, 7, 5);
    jewel(...d.pt(7, 0), 4, F);
  }
  function bow(x, y, a, pull, trim, nocked, hot) {
    const d = weaponAt(x, y, a), n = -8 - pull;
    const bend = round(pull * 0.27);
    for (const s of [-1, 1]) {
      const end = -6-bend, span = s*(24-round(bend/2));
      d.l(hot ? trim + 4 : B + 2, end, span, n, 0);
      d.p(I, -2, 0, -4, s * 10, -9-bend/2, s * 17, end-2, span, end+2, span+s*3,
        end+1, s * 19, 1, s * 12, 2, s * 5, 1, 0);
      d.p(trim + 2, -1, 1, -3, s * 10, -8-bend/2, s * 17, end-1, span-s,
        end, s * 18, 0, s * 11, 1, s * 5);
      d.l(trim + 4, 1, s * 6, -1, s * 12);
      d.l(G + 3, -2, s * 12, -6-bend/2, s * 17, 2);
      d.l(G + 4, end-1, span-2*s, end+1, span+s);
      d.p(G + 2, -2, s * 4, 4, s * 10, 0, s * 8);
      if (hot && trim===J) {
        // Twin lightning inlays appear on the limbs at full draw.
        d.p(J+2,0,s*8,7,s*18,1,s*15,4,s*23,-4,s*13);
        d.l(J+4,0,s*8,6,s*17,2);
        d.l(white,6,s*17,1,s*15);
        d.l(J+4,1,s*15,4,s*23);
      }
    }
    d.l(G + 2, 0, -5, 0, 5, 3);
    if (nocked) {
      const tip = n + 38;
      d.l(I, n, 0, tip, 0, 2);
      d.l(hot ? white : G + 3, n, 0, tip, 0);
      d.p(trim + 3, n - 1, -2, n + 5, 0, n, 2);
      d.p(I, tip - 3, -3, tip + 5, 0, tip - 3, 3);
      d.p(hot ? light : trim + 4, tip - 2, -2, tip + 3, 0, tip - 2, 2);
    }
    return d.pt(n, 0);
  }

  function face(id, blink, cast) {
    const hair = [N, J, B][id], eye = [F, J, G][id];
    // Chin, ear, cheek and the two planes of a three-quarter face.
    oval(I, 1, 11, 12, 11);
    poly(S + 1, -7, 9, 10, 6, 12, 13, 11, 18, 7, 22, 1, 21, -5, 18);
    poly(S + 3, 0, 9, 10, 9, 11, 15, 10, 18, 7, 21, 2, 19, -1, 15);
    poly(S + 4, 6, 12, 10, 11, 10, 15, 8, 19, 4, 17);
    box(S + 1, 8, 16); box(S + 1, 6, 18, 2);
    oval(S + 2, -5, 15, 2, 3); box(S + 1, -6, 14, 2, 2);
    box(G + 3, -6, 17, 2);
    if (!blink) {
      box(I, 1, 12, 5, 4); box(I, 9, 12, 3, 4);
      box(white, 1, 13, 2, 2); box(white, 9, 13, 1, 2);
      box(eye + (cast ? 4 : 1), 3, 13, 2, 2); box(eye + 2, 10, 13, 1, 2);
      box(white, 3, 13); box(eye + 3, 4, 14); box(S + 3, 1, 15, 2);
      if (!cast) { box(I,4,13); box(I,10,13); }
      line(I, 0, 11, 5, 12); line(I, 9, 12, 11, 11);
    } else {
      line(I, 0, 13, 5, 14); line(I, 9, 14, 11, 13);
    }
    if (id === 2) {
      poly(N, -3, 15, 3, 17, 9, 16, 12, 17, 9, 21, 4, 22, -3, 19);
      line(B + 1, 2, 17, 9, 16); box(G + 2, 8, 18, 2);
      line(F + 2, 6, 9, 4, 16);
    } else if (id === 0) {
      line(F + 2, 0, 16, 2, 17);
    } else {
      box(F + 2, 6, 18, 2); box(S + 2, 0, 16, 2);
    }
    // Back-lit tufts, split bangs and a different silhouette for each hero.
    if (id === 0) {
      poly(N, -7, 20, -13, 21, -11, 15, -16, 15, -12, 10, -16, 7,
        -10, 6, -14, 0, -6, 2, -7, -3, 1, 0, 6, -3, 6, 1, 14, -1,
        11, 4, 15, 6, 10, 9, 4, 7, 0, 14, -1, 10, -5, 14);
      poly(N + 2, -14, 1, -5, 4, -6, -2, 3, 3, 12, 0, 8, 5, -3, 6, -10, 5);
      poly(N + 1, -13, 8, 1, 5, -4, 10, -10, 13, -8, 10);
      line(N + 4, -6, -2, -2, 0); line(N + 3, 8, 2, 12, 0);
      line(N + 3, -14, 1, -7, 4); box(N + 3, -3, 4, 4);
      poly(F + 2, -12, 7, -4, 7, 5, 5, 12, 6, 9, 9, 0, 9, -10, 11);
      line(F + 3, -8, 8, 4, 6);
      poly(N, 2, 3, 8, 5, 4, 11, 4, 7, -1, 12);
      line(N + 2, 2, 6, 0, 10);
      poly(N + 1, 8, 4, 13, 5, 10, 11);
      line(F + 4, -13, 5, -6, 9);
      line(G + 3, -14, 13, -6, 9);
      jewel(-6, 9, 3, G);
      line(N + 3, -11, 17, -8, 14);
    } else if (id === 1) {
      poly(J, -12, 19, -11, 6, -8, 1, 0, -2, 9, 0, 14, 6, 13, 12,
        8, 7, 6, 11, 5, 7, -2, 13, -4, 20, -8, 13, -8, 22);
      poly(J + 1, -11, 11, -10, 5, -5, 1, 2, -1, 10, 1, 13, 7,
        6, 4, 4, 8, -4, 12, -3, 23, -7, 16, -7, 8);
      poly(J + 2, -10, 5, -5, 1, 4, 0, 10, 2, 5, 2, 2, 6, -5, 7, -4, 5);
      line(J + 3, -9, 4, -5, 1); box(J + 4, 0, 1, 3);
      line(J + 3, 5, 3, 1, 7); line(J + 3, -5, 9, -4, 15);
      line(J + 2, 8, 3, 12, 9); box(J + 4, 10, 4);
      line(G + 3, -14, 3, -4, 10, 2); line(light, -13, 2, -10, 4);
      jewel(-8, 7, 4, G); box(J + 4, -8, 6, 2, 2);
      line(G + 3, -8, 10, -8, 17); jewel(-8, 17, 2, F);
    } else {
      poly(hair + 1, -11, 20, -12, 13, -16, 15, -13, 8, -17, 6, -10, 5,
        -15, -1, -6, 1, -7, -4, 0, 0, 9, -3, 7, 1, 14, 2, 11, 5,
        15, 8, 10, 11, 8, 7, 4, 11, -1, 9, -4, 18, -7, 13);
      poly(B + 3, -12, 10, -15, 6, -6, 7, -13, 0, -2, 3, -6, -3,
        2, 2, 8, -2, 5, 4, 13, 2, 9, 6, 14, 8, 6, 7, 0, 12, 1, 7, -5, 14, -5, 10);
      poly(white, -10, 2, 0, 4, -5, -2, 3, 3, 7, 0, 6, 4, 11, 3,
        6, 6, 1, 5, -3, 9, -2, 6);
      line(B + 2, -11, 12, -7, 9); line(white, -14, 6, -9, 7);
      box(G + 3, -9, 16, 3); box(light, -8, 17);
    }
  }

  function jacket(c, id, drift) {
    // Split haori hem, crossed lapels, obi and brass clasp.
    poly(I, -10,-1, 7,-2, 10,8, 7,16, 13,25, 3,22, -1,20, -10,26, -17+drift,24, -10,15);
    poly(c, -7,12, 5,12, 11,23, 5,21, -1,17, -10,24, -15+drift,23);
    poly(c+2, -7,14, -2,16, -10,23, -15+drift,23);
    line(G+2, -14+drift,23,-10,23); line(c+3,-9,23,-3,17);
    line(c+2, 6,17,10,22);
    poly(N+1, -10,0, 6,-2, 9,8, 6,16, -8,16, -10,7);
    poly(N+2, -7,2, 7,1, 8,7, 1,13, -4,8);
    poly(id===1 ? B+3 : c+1, -5,0, 6,1, 4,7, 1,8);
    line(c+2,-7,1,3,10,3); line(c+4,-6,0,3,8);
    line(c+2,7,1,-2,13,3); line(c+4,7,1,-1,12);
    box(I,-9,12,17,6); box(G+1,-9,13,17,4);
    box(G+3,-9,13,17); box(G+2,-9,16,17);
    box(N,-6,13,3,5); box(B+2,-6,13,3);
    jewel(3,15,3,c);
    if(id===0) {
      poly(F,-10,-3,9,-4,11,0,6,4,-2,4,-12,1);
      poly(F+2,-11,-3, -4,-4, 8,-2,11,-3,8,2,1,3,-11,0);
      line(F+3,-10,-3,4,0,2); line(F+4,5,0,10,-2); box(F+3,-7,1,5);
    } else if(id===1) {
      poly(J+2,-9,-2,1,2,8,-2,5,3,1,5,-7,1);
      line(J+4,-7,0,1,3); jewel(1,3,3,G);
    } else {
      poly(G,-15,-2,-8,-5,9,-4,13,2,6,5,3,3,-5,7,-9,4,-16,6);
      poly(G+2,-15,2,-11,-3,-6,-4,3,-1,10,-3,12,1,6,3,2,1,-4,5,-9,2);
      line(G+3,-11,-2,-1,2,2); line(light,-8,-3,2,0);
      jewel(4,1,3,G);
    }
  }

  function stance(p) {
    const s = Math.sin(p.wave), q = Math.cos(p.wave);
    if (p.dash) return { hip:-17, sx:10, sy:-28, far:[12,-12,8,0], near:[-12,-10,-23,-4] };
    if (p.air) {
      const rising = p.air < 0, tucked = p.air === -2;
      return {
        hip:tucked ? -27 : -24, sx:rising ? 3 : 0, sy:tucked ? -43 : -40,
        far:rising ? [10,-24,9,-11] : [10,-13,11,0],
        near:tucked ? [-5,-19,-14,-15] : rising ? [-5,-12,-12,-3] : [-3,-15,-10,-9]
      };
    }
    if (p.run) {
      function step(a,b) {
        const lift = Math.max(0, b);
        return [round(8*a + 6*lift), -12 - round(6*lift), round(14*a - 5*lift),
          -round(11*lift + 2*Math.abs(a)**6)];
      }
      const rise = round(2 * Math.abs(s));
      return {hip:-21-rise, sx:5, sy:-35-rise, far:step(-s,-q), near:step(s,q)};
    }
    const sink = p.hit || p.wind ? 3 : p.attack || p.cast ? 2 : 0;
    return {hip:-23+sink, sx:p.hit ? -4 : p.wind ? -3 : p.attack ? 3 : 0,
      sy:-39+sink+round(s), far:[10,-12,10,0], near:[-7,-12,-12,0]};
  }

  function hero(p) {
    const {id, wave, attack, cast, charge, aim, dash, run} = p;
    const c = [F,J,G][id], pose = stance(p);
    const {hip,sx,sy,near,far} = pose;
    const fast = dash || run || cast;
    const tx = sx + (dash ? 6 : run ? 3 : 0), ty = sy - (dash ? 19 : 23);
    const flutter = round(Math.sin(wave)*3);
    if (id === 0) {
      streamer(sx-6,sy-1,fast?46:33,5,fast?-5:9,wave,F);
      streamer(sx-6,sy-2,fast?39:26,3,fast?4:15,wave+1,F);
    } else if (id === 1) {
      at(tx-8,ty+4,()=>{
        const d = fast ? -5 : 12;
        poly(I,1,5,-9,1,-15,4,-23,d,-32,d+flutter,-24,d+7+flutter,-31,d+11,
          -19,d+10,-11,d+4,-9,10,0,8);
        poly(J+1,1,4,-9,2,-17,7,-22,d+1,-30,d+1+flutter,-21,d+7+flutter,-27,d+10,
          -17,d+7,-11,d+3,-7,8,-1,7);
        poly(J+2,0,4,-9,2,-20,d,-28,d+2+flutter,-19,d+3,-8,6);
        line(J+3,-13,4,-20,d); line(J+2,-18,d+5,-24,d+8);
        line(J+4,-3,3,-8,2); jewel(-4,4,4,G);
        streamer(-5,5,24,2,d+6,wave+2,J);
      });
      const quiver = weaponAt(sx-9,sy+6,-2.03);
      for(let i=-1;i<=1;i++){
        quiver.l(G+2,0,0,18+i*2,i*4);
        quiver.l(J+4,14+i*2,i*3,18+i*2,i*4,2);
      }
      quiver.l(I,-10,0,9,0,8); quiver.l(G+1,-9,0,8,0,6);
      quiver.l(G+3,8,-3,8,3,2);
    } else {
      at(sx,sy,()=>{
        const d = fast ? -12 : 0;
        poly(I,-6,-3,-16,2,-25,d+14,-34,d+17,-27,d+20,-32,d+27,-21,d+24,-17,d+28,-8,21,0,7);
        poly(G+1,-7,-2,-15,2,-24,d+15,-31,d+17,-24,d+20,-29,d+25,-19,d+21,-17,d+26,-9,20,-2,7);
        poly(G+2,-6,0,-14,2,-24,d+15,-30,d+17,-20,d+16,-11,8,-17,d+21,-8,13);
        line(G+3,-14,2,-24,d+15); line(light,-25,d+15,-31,d+17);
        line(G+3,-25,d+23,-20,d+19);
        jewel(-18,d+14,3,B);
      });
    }
    leg(3,hip,...far,false,c);
    leg(-4,hip,...near,true,c);

    let elbow, fist, held, string, length = 1, behind = false;
    const aiming = attack || cast || charge;
    const dir = aiming ? aim : 0;
    if (id === 1) {
      const a = aiming ? dir : dash ? -0.88 : 0.14;
      const x = sx + 23*Math.cos(a);
      let y = sy + (aiming ? 3 : dash ? 1 : 5) + (aiming ? 21*Math.sin(a) : 0);
      if (!p.air) {
        const tip = charge ? (35 - round(charge*17))*Math.sin(a) : 0;
        const accent = (cast||charge>0.7) ? 7*Math.sin(a)+23*Math.cos(a) : 0;
        y = Math.min(y, -2-Math.max(6,accent,tip,27*Math.cos(a)-4*Math.sin(a)));
      }
      sleeve(sx+5,sy+2,(sx+x)/2+2,(sy+y)/2+4,x,y,J,false);
      string = bow(x,y,a,round(charge*17),J,charge>0,cast || charge>0.7);
      hand(x,y,false);
      elbow=[sx-12,sy+(aiming?6:10)];
      fist=charge ? string : attack || cast ? [sx-2-8*attack,sy+1] : [sx-7,sy+15];
    } else {
      const extend = (id===0 && aiming) || (id===2 && cast);
      const reach = extend ? 18+6*(cast||attack) : dash ? -9 : 14;
      const x = sx + reach*Math.cos(dir);
      const y = Math.min(p.air ? 12 : -8, sy + (extend ? 4+reach*Math.sin(dir) : dash ? 14 : 9));
      sleeve(sx+5,sy+2,(sx+x)/2+3,(sy+y)/2+(extend?2:7),x,y,c,false);
      if (id === 0 && !extend && !dash) kunai(x,y,-0.46);
      hand(x,y,false);
      if (extend && id===0) {
        const d=weaponAt(x,y,dir);
        d.l(G+3,2,-2,6,-2,2);
        if (cast) d.l(F+3,2,1,6,3,2);
      }
      const stride = run ? 8*Math.sin(wave) : 0;
      elbow=[sx-13-stride*.5,sy+9];
      fist=[sx-9-stride,sy+15];
      if (dash) { elbow=[sx-16,sy+6]; fist=[sx-27,sy+9]; }
      if (id===0 && aiming) {
        elbow=[sx-14,sy+7]; fist=[sx-18-5*(cast||attack),sy+4+8*(1-attack)];
      }
      if (id===2) {
        if (cast) {
          // A horizontal rotation seen from slightly above. Foreshorten the
          // blade end-on, and tuck it behind the character on the return.
          const angle = tau*(1-cast), u = Math.cos(angle), v = .27*Math.sin(angle);
          fist = [sx+15*u,sy+7+14*v];
          elbow = [sx-8+4*u,sy+12+10*v];
          held = Math.atan2(v,u);
          length = Math.hypot(u,v);
          behind = v < 0;
          if (behind) sword(...fist,held,true,length);
        } else if (attack) {
          const a = Math.min(p.air ? 1.2 : dash ? 0.28 : 0.44, dir+0.6-1.39*attack);
          fist = [sx+4+9*Math.cos(a),sy+7+6*Math.sin(a)];
          elbow=[sx-7,sy+13];
          held = a;
        } else {
          fist = [sx-10-(dash?12:0),sy+11]; held = dash ? -2.98 : -2.38+0.045*flutter;
          sword(...fist,held,false);
        }
      }
    }
    at(sx,sy,()=>jacket(c,id,fast?-7:round(flutter/2)));
    at(tx,ty,()=>face(id,p.blink,cast));
    sleeve(sx-7,sy+3,...elbow,...fist,id===2?G:N,true);
    if(id===0) {
      if (cast) {
        kunai(...fist,3.65,F);
        kunai(...fist,2.42,F);
      }
      kunai(...fist, dash || aiming ? 3 : 2.79,cast?G:B);
    }
    if(id===2 && aiming && !behind) sword(...fist,held,cast,length);
    hand(...fist,true);
    at(sx-9,sy+3,()=>{
      poly(I,-6,-2,-2,-4,4,-3,5,2,2,6,-6,4);
      poly(c+1,-5,-1,-2,-3,3,-2,4,1,1,5,-5,3);
      line(c+3,-5,-1,-1,-3); line(c+4,0,-3,3,-2);
      line(G+3,-5,3,1,5); jewel(0,1,3,id===2?B:G);
    });
  }

  function plate(x,y,half,c,trim,rows) {
    at(x,y,()=>{
      for(let i=rows-1;i>=0;--i){
        const w=half+i, t=i*4;
        poly(I,-w,t-1,0,t-3,w,t-1,w,t+4,0,t+6,-w,t+4);
        poly(c+1,-w+1,t,0,t-2,w-1,t,w-1,t+3,0,t+5,-w+1,t+3);
        poly(c+2,0,t-2,w-1,t,w-1,t+3,0,t+5);
        line(c+3,-w+1,t,0,t-2); line(c+4,0,t-2,w-1,t);
        if(i===rows-1){
          line(trim+2,-w+1,t+3,0,t+5); line(trim+3,0,t+5,w-1,t+3);
        }
        for(let j=-1;j<=1;j+=2)box(trim+3,j*(w-3),t+1,2,2);
      }
    });
  }
  function lance(x,y,a,hot,big) {
    const d=weaponAt(x,y,a), n=big?37:25, m=big?26:17, c=hot?F:B;
    d.l(I,-n-9,0,n,0,5); d.l(G+1,-n-8,0,n,0,3);
    d.l(G+3,-n-8,-1,n,-1);
    d.l(B+2,-n-9,0,-n-4,0,4);
    d.l(F+2,n-7,0,n,0,4);
    d.p(I,n-2,0,n+6,-5,n+m,-1,n+8,5,n,4);
    d.p(c+1,n,0,n+6,-4,n+m-2,-1,n+7,4,n+1,3);
    d.p(c+3,n+1,0,n+6,-4,n+m-2,-1);
    d.l(c+4,n+7,4,n+m-2,-1);
    d.p(c+2,n-2,0,n+4,-7,n-1,-6,n+5,-10,n+7,-5,n,2);
    d.l(G+3,n-1,-3,n-1,3,2);
  }
  function soldier(p) {
    const archer=p.type==='archer', c=archer?G:P;
    const {attack,wind,wave}=p, q=stance(p);
    const x=q.sx, y=q.sy, ready=wind||attack;
    streamer(x-6,y,26,4,p.run?-5:9,wave,F);
    leg(3,q.hip,...q.far,false,F);
    leg(-4,q.hip,...q.near,true,F);
    let grip;
    if(archer){
      const a=ready?p.aim:0.14;
      const tx=x+23*Math.cos(a);
      const ty=Math.min(y+(ready?4:6)+(ready?22*Math.sin(a):0),
        -2-Math.max((wind?35-round(wind*17):0)*Math.sin(a),27*Math.cos(a)-4*Math.sin(a)));
      sleeve(x+4,y+3,(x+tx)/2+2,(ty+y)/2+4,tx,ty,N,false);
      grip=bow(tx,ty,a,wind?round(wind*17):0,F,!!wind,!!wind);
      hand(tx,ty,false);
    }else{
      sleeve(x+4,y+2,x+11,y+9,x+12,y+12,P,false);
    }
    at(x,y,()=>{
      jacket(c,3,p.run?-5:0);
      plate(2,3,6,P,G,2);
      box(F+1,-10,-2,19,5);line(F+3,-9,-2,8,0);
      oval(I,0,-10,11,11);
      poly(N+1,-10,-14,-4,-19,7,-17,10,-14,11,-8,7,-3,-5,-2,-10,-6);
      if(archer){
        poly(I,-19,-12,-3,-23,2,-23,19,-13,18,-10,5,-8,-17,-9);
        poly(G+1,-17,-12,-3,-22,2,-22,17,-13,16,-11,5,-9,-16,-10);
        poly(G+2,-8,-13,0,-21,10,-14,17,-13,9,-12);
        for(let i=-2;i<=2;i++)line(G+3,0,-21,i*7,-12);
        box(G+3,-16,-12,33); box(light,3,-12,12);
        box(F+2,-4,-22,7,2);
        line(G+2,-13,-10,-13,1); box(F+3,-14,0,3,4);
        line(I,-5,-8,11,-9,3); box(F+3,1,-9,5,2); box(F+3,9,-9,3,2);
        line(B+1,0,-5,8,-6);line(B+1,1,-3,7,-4);
      }else{
        // Pointed porcelain hound mask with a red cheek stripe.
        poly(I,-6,-19,-1,-15,7,-15,13,-20,12,-8,9,-2,4,0,-4,-5);
        poly(B+2,-5,-17,0,-14,8,-14,12,-18,11,-8,9,-3,4,-1,-3,-6);
        poly(white,1,-13,8,-14,11,-16,11,-9,8,-3,5,-3,3,-8);
        poly(F+2,-4,-16,0,-13,-3,-12);line(F+2,-2,-7,2,-5,2);
        line(I,-2,-12,4,-10,3); line(I,8,-10,11,-12,3);
        box(F+3,1,-11,3,2);box(F+3,9,-11,2,2); box(I,6,-6,2,2);
        box(F+2,6,-14,1,4);line(B+1,-8,-15,-5,-19);
        streamer(-7,-14,15,3,-4,wave,F);
      }
      if(wind){box(light,2,archer?-9:-11,3);box(light,9,archer?-9:-11,2);}
    });
    if(archer){
      const f=wind?grip:attack?[x-6,y+2]:[x-8,y+15];
      sleeve(x-7,y+3,x-13,y+9,...f,N,true);
      hand(...f,true);
    }else{
      const a=attack?0:wind?-0.06:-0.27;
      const u=attack?15:wind?-11: -3, v=attack?-29:y+14;
      sleeve(x-7,y+3,x-14,y+10,u,v,N,true);
      lance(u,v,a,ready,false);
      hand(u,v,true);hand(u+14,v+14*Math.sin(a),false);
    }
    plate(x-9,y+2,6,c,G,2);
  }

  function kite(p){
    const {wave,wind,attack}=p;
    const wing=wind?6:attack?-10:round(6*Math.cos(wave));
    for(const s of [1,-1]){
      const c=s<0?G:P;
      for(let i=0;i<4;i++){
        const u=s*(33-i*4), v=-28+wing+i*6;
        poly(I,s*4,-28+i*3,s*18,-33+wing/2+i*4,u,v-6,u-s*4,v+3,s*7,-18+i*3);
        poly(c+1,s*5,-28+i*3,s*18,-32+wing/2+i*4,u-s,v-4,u-s*5,v+2,s*7,-19+i*3);
        line(c+3,s*18,-32+wing/2+i*4,u-s,v-4,2);
        line(c+2,s*7,-21+i*3,u-s*6,v+1);
      }
      jewel(s*16,-22+wing/2,5,F);
    }
    for(const s of [-1,1]){
      const x=s*7+round(Math.cos(wave)*4);
      line(I,s*3,-16,x,-5,5);line(F+2,s*3,-16,x,-5,3);
      poly(G+3,x-2,-7,x+2,-6,x-1,-1);
    }
    oval(I,0,-23,13,13);oval(P+1,0,-23,11,11);
    plate(0,-19,6,P,G,2);
    poly(G+2,-12,-23,-15,-39,-7,-33,1,-39,10,-32,16,-37,13,-20,7,-15);
    poly(light,-12,-34,-9,-30,1,-36,11,-29,14,-33,11,-23,4,-18,-6,-25);
    poly(I,-11,-29,1,-26,13,-29,9,-22,0,-21,-7,-23);
    line(F+3,-8,-27,0,-25,2);line(F+3,6,-25,10,-27,2);
    poly(G+1,0,-23,6,-25,15,-20,8,-20,5,-14);
    poly(G+3,1,-23,6,-25,14,-20,6,-21,5,-17);
    jewel(2,-32,5,wind?G:F);
    if(wind||attack)jewel(-2,-16,4,G);
  }

  function club(x,y,a,hot){
    const d=weaponAt(x,y,a);
    d.l(I,-11,0,43,0,7);d.l(G+1,-11,0,43,0,5);d.l(G+3,-10,-2,43,-2);
    d.p(I,11,-6,39,-9,44,-6,44,6,39,9,11,6);
    d.p(P+1,12,-5,39,-8,43,-5,43,5,39,8,12,5);
    d.p(P+2,13,-5,39,-8,43,-5,43,-1,13,0);
    for(const i of [15,24,33,40]){
      d.l(G+2,i,-6,i,6,2);
      for(const s of [-1,1])d.p(hot?F+4:B+2,i-3,s*6,i,s*11,i+2,s*6);
      jewel(...d.pt(i,0),3,hot?F:G);
    }
    d.l(light,12,-4,39,-7);
  }
  function brute(p){
    const {wind,attack,wave}=p, w=p.run?round(9*Math.sin(wave)):0;
    const y=-49+round(Math.sin(wave))+(attack?6:0);
    leg(7,-29,14,-15,14+w,Math.min(0,w),false,P,true);
    leg(-8,-29,-12,-14,-16-w,Math.min(0,-w),true,P,true);
    sleeve(13,y+3,21,y+11,20,y+23,P,false,true); hand(20,y+23,false,true);
    at(0,y,()=>{
      oval(I,0,13,22,20);oval(P,0,13,20,18);
      plate(1,6,14,P,G,4);plate(1,26,11,N,G,2);
      box(I,-18,19,37,8);box(G+2,-17,20,35,5);box(light,-15,20,32);
      jewel(3,22,6,F);
      oval(I,1,-8,15,15);oval(B,1,-8,14,14);
      poly(B+1,-15,-9,-10,-20,3,-23,12,-19,16,-10);
      poly(B+2,1,-22,11,-18,14,-11,7,-11);
      box(G+2,-14,-13,31,3);box(light,-9,-13,24);
      box(I,-8,-10,25,7);box(F+2,-3,-9,19,3);box(wind?white:F+4,6,-9,9,2);
      poly(B+2,-6,-6,6,-4,16,-6,13,2,3,5,-4,2);
      for(let i=0;i<4;i++)line(B,i*4-2,-3,i*3,1,2);
      jewel(4,-16,5,G);
      plate(17,1,9,P,G,3);
    });
    const x=attack?15:wind?-16:-13, v=attack?-33:wind?-45:-26;
    sleeve(-14,y+3,-24,y+17,x,v,P,true,true);
    club(x,v,attack?0.55:wind?-1.96:-2.12,wind||attack);
    hand(x,v,true,true);
    plate(-17,y+2,10,P,G,3);
  }

  function horn(x,y,s,c) {
    at(x,y,()=>{
      poly(I,0,4,s*10,0,s*16,-10,s*17,-21,s*11,-12,s*5,-8,0,-9);
      poly(c+1,0,2,s*9,-1,s*15,-11,s*16,-18,s*11,-11,s*5,-7,0,-8);
      poly(c+3,0,-2,s*9,-3,s*15,-13,s*11,-10,s*5,-7,0,-8);
      line(c+4,s*6,-6,s*11,-10);line(c+4,s*11,-10,s*16,-18);
      line(c,0,-6,s*3,1,2);
    });
  }
  function warMask(c,fury) {
    // Iron gatekeeper: split ox crest, iron grille, upturned ivory fangs.
    oval(I,0,-11,21,21);oval(c,0,-11,19,19);
    poly(B,-20,-9,-17,-24,-7,-30,6,-31,17,-25,20,-13);
    poly(B+1,-12,-17,-8,-27,3,-30,10,-27,13,-17);
    for(const s of [-1,1]){
      line(G+2,s*5,-29,s*10,-17,2);
      plate(s*17,-10,6,c,G,4);
      horn(s*12,-21,s,fury?F:G);
    }
    poly(I,-16,-11,16,-12,15,-1,8,8,-5,7,-14,0);
    poly(B+1,-14,-9,4,-3,16,-9,12,1,6,7,-5,5);
    poly(B+2,-14,-9,-2,-5,2,0,-6,-1,-4,4,-9,2);
    poly(B+3,4,-8,7,-4,7,0,0,-1);
    box(I,-5,0,15,5);
    for(let i=0;i<4;i++)line(B+2,i*3-3,1,i*3-2,4);
    for(const s of [-1,1]){
      const x=s*9+2;
      poly(white,x-3,0,x+s*4,-6,x+2,2);
      line(F+2,3+s*3,-9,3+s*11,-12,4);
      line(fury?white:F+4,3+s*3,-9,3+s*10,-11,2);
    }
    poly(c+2,-21,-17,0,-22,21,-17,16,-13,2,-15,-16,-13);
    line(G+3,-19,-16,0,-21,2);line(light,0,-21,19,-16,2);
    jewel(2,-21,8,G);jewel(2,-21,4,F);
  }

  function puppetMask(c) {
    // Carved ivory and cinnabar on the moving dolls and the master's face.
    poly(I,-15,-17,-11,-24,1,-26,12,-23,16,-12,11,0,5,5,-4,4,-12,-4);
    poly(B+2,-14,-17,-10,-23,1,-25,11,-22,15,-12,10,-1,5,4,-4,3,-11,-4);
    poly(white,-8,-20,8,-23,14,-13,9,0,3,3,-4,-1,-7,-7);
    line(c+2,-12,-18,-3,-8,2);line(c+2,13,-17,10,-10,2);
    line(I,-8,-12,2,-9,3);line(I,8,-9,13,-12,3);
    box(F+3,-3,-11,4,2);box(F+3,9,-11,3,2);
    box(F+2,2,-1,6,2);box(I,4,-4,2);line(B+2,4,-8,4,-5);
    jewel(4,-17,4,c);
  }
  function doll(x,y,s,fury) {
    at(x,y,()=>{
      const c=fury?F:J;
      for(const k of [-1,1]){
        line(G+1,k*3,-1,k*7,6,3);
        oval(I,k*7,7,3);oval(G+2,k*7,7,2);
        line(G+3,k*7,9,k*8,12,2);
      }
      oval(I,0,0,8,8);oval(c,0,0,7);
      poly(B+3,-6,-3,0,-6,6,-4,5,3,0,7,-5,3);
      poly(I,-6,-3,0,0,6,-3,4,2,-4,2);
      box(F+2,-4,0,3,2);box(F+2,2,0,3,2);
      line(G+3,-6,-4,0,-7);line(G+3,0,-7,6,-4);
      jewel(0,-5,3,c);
      line(c+2,0,7,-s*3,15,3);
    });
  }
  function puppetMaster(p,x,y){
    const {wave,wind,attack,move,fury}=p;
    const sway=round(Math.sin(wave)*4), active=wind||attack;
    const stride = p.run ? round(7*Math.sin(wave)) : 0;
    leg(7,-26,10,-13,11+stride,Math.min(0,stride),false,J);
    leg(-7,-26,-10,-13,-12-stride,Math.min(0,-stride),true,J);
    at(x,y,()=>{
      // Pleated robe, coiling sleeves and four suspension cords.
      poly(I,-15,-5,17,-5,22,18,31,51,13,60,-15,59,-37,54,-25,35,-22,11);
      poly(J,-14,-4,15,-4,21,18,29,50,13,58,-15,57,-34,53,-23,35,-20,11);
      for(let i=-2;i<=2;i++){
        const a=i*9;
        poly(i===0?B+2:J+1,a*.6,20,a+6,51,a,56,a-6,51);
        line(i===0?white:J+2,a*.6,21,a-5,51);
        jewel(a,47,4,i===0?J:G);
      }
      line(G+3,-33,52,-16,56,2);line(G+3,15,56,27,51,2);
      poly(N+1,-17,0,14,-4,7,26,-10,25);
      line(B+2,-10,-1,5,20,5);line(white,-10,-1,5,19);
      line(J+2,11,0,-2,23,6);line(J+4,13,0,0,23);
      box(I,-15,19,31,10);box(G+1,-14,20,29,8);box(G+3,-14,20,29,2);
      jewel(0,24,7,J);
      for(const s of [-1,1]){
        const z=s*(active?35:30);
        const lift=active?(move==='wave'?7:move==='rain'?-15:-8):s*sway;
        const h=lift+(attack?-4:0);
        poly(I,s*10,1,z,h-4,z+s*3,h+12,z-s*3,39,s*13,28);
        poly(J+1,s*12,2,z,h-2,z+s*2,h+11,z-s*4,37,s*14,26);
        poly(J+2,s*12,3,z,h-1,z-s*6,h+9,s*14,16);
        line(J+3,s*16,6,z,h,2);line(G+2,z,h,z-s*4,35,2);
        plate(s*18,0,7,J,G,2);
        hand(z,h,true,true);
        line(G+2,z-8,h+2,z+8,h,3);line(light,z-7,h+1,z+8,h-1);
        const u=z+s*(5+round(Math.sin(wave)*2)), v=h+24+s*sway;
        for(const k of [-1,1])line(J+4,z+k*7,h+2,u+k*6,v);
        doll(u,v,s,fury);
      }
      poly(J,-18,5,-23,-14,-10,-30,2,-35,16,-25,22,-10,16,10,5,15);
      poly(J+1,-18,-3,-20,-14,-8,-29,2,-33,15,-23,19,-10,11,6);
      puppetMask(fury?F:J);
      poly(I,-32,-16,-6,-37,4,-38,30,-19,26,-15,4,-19,-29,-12);
      poly(J+1,-30,-17,-6,-36,4,-37,28,-19,25,-17,4,-20,-28,-14);
      for(let i=-3;i<=3;i++)line(J+2,0,-35,i*8,-19);
      line(G+3,-29,-15,3,-21,2);line(light,3,-21,26,-18,2);
      jewel(2,-30,7,G);jewel(2,-30,4,J);
      for(let i=0;i<3;i++){
        line(G+2,-26+i*3,-14,-26+i*3,-4+i*2);
        box(J+4,-26+i*3,-4+i*2,1,3);
      }
    });
  }
  function moonHelm(fury) {
    const c=fury?F:V;
    oval(I,0,-12,20);oval(V,0,-12,19);
    poly(V+1,-19,-15,-12,-27,-3,-31,12,-25,19,-14,14,-9,-16,-9);
    poly(V+2,-7,-28,-2,-30,8,-26,12,-17,3,-20);
    for(const s of [-1,1]){
      horn(s*10,-18,s,G);
      plate(s*16,-8,6,V,G,3);
    }
    poly(I,-13,-13,16,-14,14,1,6,9,-6,4);
    poly(G+2,-12,-8,-4,-4,3,-7,9,-5,15,-10,12,0,5,7,-5,3);
    poly(G+3,1,-3,7,-6,9,-1,5,4);
    line(I,-5,-2,5,2,2);line(I,6,2,11,-3,2);
    for(const s of [-1,1]){
      line(c+3,3+s*3,-9,3+s*9,-12,3);
      line(light,3+s*3,-9,3+s*8,-11);
    }
    poly(G+1,-19,-16,-5,-20,0,-27,6,-20,20,-16,9,-15,2,-11,-7,-16);
    line(light,-18,-16,0,-21,2);line(G+3,0,-21,19,-16,2);
    jewel(1,-20,7,c);
    // Crescent crowning the helmet.
    poly(G+2,-16,-37,-9,-28,0,-25,9,-28,15,-37,13,-25,6,-20,-6,-20,-14,-25);
    line(light,-15,-35,-8,-25,2);line(light,8,-25,14,-35,2);
    line(G+3,-8,-25,7,-25,2);
  }

  function boss(p){
    const {id,wave,wind,attack,fury,move}=p;
    const c=[F,J,V][id];
    const step=p.run ? round(Math.sin(wave)*10):0;
    const x=wind?-4:attack?5:0, y=-65+round(1.5*Math.sin(wave))+(attack?(id===1?1:4):0);
    if(id===1){ puppetMaster(p,x,y); return; }
    const plume=fury?F:c;
    if(id===2){
      // Gilded feather vanes fan out as the second phase begins.
      for(const s of [-1,1])for(let i=0;i<5;i++){
        const u=s*((fury?60:51)-i*4), v=y-30+i*14+round(3*Math.sin(wave));
        poly(I,0,y+6,s*25,v+8,u,v-7,u-4*s,v+11,0,y+27);
        poly(plume+1,0,y+6,s*26,v+9,u-s,v-5,u-s*5,v+10,0,y+25);
        line(G+2,s*22,v+12,u-s,v-5,3);line(light,s*33,v+5,u-s,v-5);
        line(plume+2,s*23,v+18,u-s*5,v+9,2);
      }
    }else{
      streamer(x-12,y,49,7,attack?-11:14,wave,F);
      streamer(x-13,y,45,4,attack?7:26,wave+1,F);
    }
    leg(8,-33,18,-16,19+step,Math.min(0,step),false,c,true);
    leg(-9,-33,-14,-16,-19-step,Math.min(0,-step),true,c,true);
    at(x,y,()=>{
      sleeve(14,4,27,13,30,attack?13:26,c,false,true);
      hand(30,attack?13:26,false,true);
      poly(I,-23,-4,20,-4,25,12,20,29,30,47,7,48,0,43,-23,50,-30,42,-19,22);
      poly(c,-22,-3,20,-2,23,13,19,28,28,46,8,47,0,40,-22,48,-28,41,-17,23);
      plate(-15,31,9,c,G,4);plate(16,31,9,c,G,4);
      plate(1,3,16,c,G,5);
      box(I,-22,22,44,11);box(G+1,-20,24,41,7);
      box(G+3,-20,24,40,2);box(G+2,-20,30,40);
      for(let i=-2;i<=2;i++)jewel(i*8,27,3,G);
      poly(I,-8,29,10,29,9,46,0,55,-9,45);
      poly(N+1,-7,30,9,30,8,45,0,53,-8,44);
      line(G+3,-7,44,0,51);line(light,0,51,7,44);
      jewel(1,40,6,G);
      jewel(0,26,8,fury?F:G);
      plate(21,1,10,c,G,4);
      if(id===0)warMask(c,fury);else moonHelm(fury);
      for(let i=-2;i<=2;i++)jewel(i*6,10-Math.abs(i)*2,4,i===0?plume:G);
    });
    const low=move==='wave'||move==='gate', rush=move==='rush';
    const u=attack?(rush?21:13):wind?-12:id===2?16:-8;
    const v=attack?(low?-35:rush?-38:-49):wind?-47:-37;
    sleeve(x-18,y+7,x+(u>0?-12:-28),y+23,u,v,c,true,true);
    if(id===0){
      const angle=attack?(low?0.39:rush?0:Math.min(0.75,p.aim)):wind?(rush?-0.05:-0.87):-0.34;
      lance(u,v,angle,attack||wind||fury,true);
    }else{
      const angle=attack?(low?0.52:rush?0:move==='rain'?-1.1:-0.5):
        wind?(rush?0.1:move==='rain'?-1.6:-2.07):-0.62;
      sword(u,v,angle,attack||wind||fury);
    }
    hand(u,v,true,true);
    plate(x-22,y+2,10,c,G,4);
    jewel(x-22,y+9,6,fury?F:G);
  }

  // The alert sits above the world's health strip. It stays readable on hit
  // frames and when motion is reduced. Side glyphs describe the committed move.
  function warning(ctx, p, x, y, dir) {
    ctx.save();
    ctx.translate(x, y);
    if(dir<0)ctx.scale(-1,1);
    const urgent = p.wind >= 0.75;
    function bar(c, x, y, w, ht) {
      ctx.fillStyle = colors[c];
      ctx.fillRect(x, y, w, ht);
    }
    for (let i = -14; i <= 14; i++) {
      const w = 14 - Math.abs(i);
      bar(I,-w,i,w*2+1,1);
      if(w>=2)bar(urgent||p.contrast?white:G+3,2-w,i,w*2-3,1);
      if(w>=4)bar(urgent?F+2:F+1,4-w,i,w*2-7,1);
    }
    bar(I,-3,-7,7,11);bar(I,-3,3,7,5);
    bar(white,-2,-7,5,9);bar(white,-2,4,5,4);
    for (const s of [-1,1]) {
      const x = s*20;
      bar(I,x-6,-6,13,16);
      const c = urgent || p.contrast ? light : F+3;
      // The fuses fill inwards. No blinking or dependence on hue.
      const fill = Math.ceil(p.wind*11);
      bar(G,x-5,6,11,2);
      bar(c,s<0?x-5:x+6-fill,6,fill,2);
      switch (p.move) {
        case 'wave': case 'gate': case 'slam':
          bar(c,x-4,2,9,2);
          if (p.move === 'gate') bar(c,x-4,-4,9,2);
          else bar(c,x-1,-3,3,4);
          break;
        case 'rain':
          for(let i=-1;i<=1;i++)bar(c,x+3*i,-3,1,5);
          bar(c,x-1,2,3,1);bar(c,x,3,1,1);
          break;
        case 'ring':
          for(let i=0;i<8;i++)bar(c,x+round(3*Math.cos(i*tau/8)),-1+round(3*Math.sin(i*tau/8)),2,2);
          break;
        case 'fan': case 'quills':
          for(let i=-1;i<=1;i++)bar(c,x+2,i*3-1,2,2);
          bar(c,x-3,-1,3,2);
          break;
        default:
          for(let i=-3;i<=3;i++)bar(c,x-Math.abs(i)+1,i,3,1);
          if(p.move==='thrust'||p.move==='rush'){
            for(let i=-3;i<=3;i++)bar(c,x-Math.abs(i)-3,i,2,1);
          }
      }
    }
    ctx.restore();
  }

  const scaleBase = {
    hero:[32,64],guard:[32,64],archer:[32,64],kite:[38,42],brute:[50,76],boss:[74,108]
  };
  const cue = {guard:'thrust',archer:'arrow',kite:'quills',brute:'slam',boss:'fan'};
  const windSeconds = {
    thrust:.43, arrow:.52, quills:.51, slam:.76, fan:.58, rush:.69,
    wave:.65, rain:.62, ring:.68, gate:.72
  };
  function sample(a,t,opts,dir) {
    const player = typeof a.hero === 'number';
    const type = player ? 'hero' : a.boss ? 'boss' : a.type || 'guard';
    const index = player ? a.hero : type === 'boss' ? a.stage ?? opts.stage : 0;
    const id = index===2 ? 2 : index===1 ? 1 : 0;
    const reduce = !!opts.reduce, hit = a.hurt > 0;
    const dash = player && a.dash > 0;
    const air = player && a.grounded === false ? (a.vy < 0 ? (a.jumps===2 ? -2 : -1) : 1) : 0;
    const run = !dash && !air && Math.abs(a.vx)>14;
    const move = !player && (a.attack>0 || a.telegraph>0) ? a.ai?.move || cue[type] : '';
    const duration = (windSeconds[move]||.6) * (a.ai?.power ? .88 : 1);
    const wind = !player && a.telegraph>0 ? Math.max(1,Math.ceil(8*(1-a.telegraph/duration)))/8 : 0;
    const fraction = (v,d,n) => v>0 ? Math.min(n, Math.ceil(n*v/d))/n : 0;
    const attack = player ? fraction(a.attack,[7/60,.15,.25][id],id===2?9:4) : Number(a.attack>0);
    const cast = player ? fraction(a.cast,[.32,.36,.46][id],id===2?12:5) : 0;
    const charge = player && id===1 ? fraction(a.charge,1,12) : 0;
    const theta = (attack||cast||charge||wind) && Number.isFinite(a.aim) ? a.aim : 0;
    const aim = round(20 * Math.atan2(Math.sin(theta),Math.abs(Math.cos(theta))))/20;
    const ticks = reduce ? (run ? 2 : 0) : Math.floor(t*(run ? (player?30:16) : type==='kite'?19:9));
    const wave = tau * (ticks%12)/12 * (run && a.vx*dir<0 ? -1 : 1);
    const blink = player && !reduce && !run && !dash && !cast && !attack && Math.floor(t*9)%38===32;
    return {
      type,id,hero:player,move,wind,attack,cast,charge,aim,wave,blink,
      dash,air,run,hit,reduce,contrast:!!opts.contrast,
      inv:player && a.inv>0 && !hit,
      fury:type==='boss' && (a.phase===2 || (a.maxHp>0 && a.hp<=a.maxHp/2))
    };
  }

  // R.world optionally collects warnings to paint above the other sprites.
  // Four-argument calls (including the roster) still render independently.
  R.actor = function actor(ctx,a,t=0,opts={},scene) {
    const dir = a.dir<0 ? -1 : 1;
    const p = sample(a,t,opts,dir);
    p.field = !!scene?.alerts && p.hero;
    const base = scaleBase[p.type] || scaleBase.guard;
    const w = a.w>0 ? a.w : base[0], h = a.h>0 ? a.h : base[1];
    const bake = canBake && typeof OffscreenCanvas==='function' && typeof ctx.drawImage==='function';
    const key = (bake ? 'b' : 'r') + Object.values(p).join('|');
    let frame = frames.get(key);
    if (!frame) {
      pixels.fill(0); edged.fill(0);
      left=W; top=H; right=bottom=0;
      if (p.hero) hero(p);
      else if (p.type==='boss') boss(p);
      else if (p.type==='brute') brute(p);
      else if (p.type==='kite') kite(p);
      else soldier(p);
      frame = finish(p,bake);
      if (frames.size>=96) frames.delete(frames.keys().next().value);
      frames.set(key,frame);
    }
    ctx.save();
    try {
      ctx.translate(round(a.x),round(a.y));
      if(dir<0)ctx.scale(-1,1);
      paint(ctx,frame,p.hit && !p.reduce ? -2 : 0,0,w/base[0],h/base[1]);
    } finally {
      ctx.restore();
    }
    if(p.wind){
      const x=round(a.x), y=round(a.y)-round(h)-(p.type==='boss'?24:34);
      if(scene?.alerts)scene.alerts.push({x,y,draw:(u,v)=>warning(ctx,p,u,v,dir)});
      else warning(ctx,p,x,y,dir);
    }
  };
})();
