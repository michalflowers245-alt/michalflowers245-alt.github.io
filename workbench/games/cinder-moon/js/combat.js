;(() => {
  'use strict';
  const R = globalThis.R;
  const STEP = 1 / 60;
  // The host subtracts a full tick while the timer is positive. Avoid an
  // extra tick left by floating-point subtraction (e.g. 0.05 - 3 ticks).
  const ticks = n => n * STEP - 1e-9;
  const finite = (v, fallback = 0) => Number.isFinite(v) ? v : fallback;

  R.shoot = function shoot(s, spec = {}) {
    const hostile = spec.team === 'e';
    const q = {
      ...spec,
      team: hostile ? 'e' : 'p',
      x: finite(spec.x), y: finite(spec.y), vx: finite(spec.vx), vy: finite(spec.vy),
      r: Math.max(0, finite(spec.r, hostile ? 6 : 4)),
      dmg: Math.max(0, finite(spec.dmg, hostile ? 1 : 10)),
      life: Math.max(0, finite(spec.life, hostile ? 3 : 1.25)),
      kind: spec.kind || (hostile ? 'orb' : 'kunai'),
      color: spec.color || (hostile ? '#f65438' : '#ffd585'),
      pierce: Math.max(0, Math.floor(spec.pierce || 0)),
      gravity: finite(spec.gravity), splash: Math.max(0, finite(spec.splash)),
      // Remember the cast at launch, even if the bolt lands after cast ends.
      skill: !hostile && (s.p?.cast > 0 || !!spec.skill),
      fresh: true, hits: [], spent: false
    };
    s.shots.push(q);
    return q;
  };

  function feedback(s, shake, frames, regularHit = false) {
    if (!s.opts?.reduce) s.shake = Math.max(s.shake || 0, shake);
    // Nearby impacts keep their own sparks, sound and damage. Share one
    // pause per volley, with the heaviest impact winning on the same tick.
    // Kills and incoming damage can still break through this interval.
    if (regularHit && (s.opts?.reduce || (s.hitPauseCD > 0 && !s.freeze))) return;
    s.hitPauseCD = ticks(11);
    s.freeze = Math.max(s.freeze || 0, ticks(s.opts?.reduce ? 1 : frames));
  }

  R.damage = function damage(s, n = 1, sourceX = s.p.x) {
    const p = s.p;
    if (p.hp <= 0 || p.inv > 0 || p.dash > 0 || !(finite(n) > 0) ||
        (s.mode && s.mode !== 'playing')) return false;
    const assist = s.opts?.assist;
    const dmg = Math.min(p.hp, assist ? n * 0.5 : n);
    p.hp -= dmg;
    p.inv = ticks(assist ? 87 : 63);
    p.hurt = ticks(12);
    const dir = Math.sign(p.x - sourceX);
    // A fall is reported at the respawn x. Don't launch the player off the ledge again.
    if (dir) {
      p.vx = dir * (assist ? 110 : 190);
      // A grounded hit should not steal the next takeoff at the lip of a gap.
      if (!p.grounded) p.vy = Math.min(p.vy || 0, -125);
    }
    s.combo = s.comboTime = 0;
    feedback(s, 6, 3);
    R.emit(s, 'hurt', p.x, p.y - p.h / 2, {color: '#f65438', dmg, dir});
    return true;
  };

  function strike(s, q, e, x, y) {
    const p = s.p, dmg = Math.min(e.hp, q.dmg);
    e.hp -= dmg;
    e.hurt = Math.max(e.hurt || 0, e.boss ? 0.075 : 0.11);
    const killed = e.hp <= 0;
    s.combo = (s.comboTime > 0 ? s.combo : 0) + 1;
    s.comboTime = ticks(108);
    const bonus = killed ? (e.boss ? 1200 : e.type === 'brute' ? 200 : 100) : 0;
    const multiplier = 1 + Math.min(10, s.combo - 1) * 0.1;
    s.score += Math.round((2 * dmg + bonus) * multiplier);
    if (killed) s.kills++;

    // Normal attacks earn roughly equal energy per damage across fire rates.
    // A cast earns only kill credit and cannot refill itself, even in a crowd.
    const energy = p.energy || 0;
    const gain = q.skill ? (killed ? Math.min(10, Math.max(0, 30 - energy)) : 0)
      : R.clamp(Math.round(dmg / 6), 1, 6) + (killed ? 10 : 0);
    p.energy = R.clamp(energy + gain, 0, 100);

    const heavy = q.skill || q.dmg >= 25;
    if (killed) feedback(s, e.boss ? 9 : 4, e.boss ? 5 : 2);
    else feedback(s, heavy ? 2.5 : 1.25, heavy ? 2 : 1, true);
    const data = {color: q.color, dmg, kind: q.kind, boss: !!e.boss, dir: Math.sign(q.vx),
      heavy, skill: q.skill, killed};
    R.emit(s, 'hit', R.clamp(x, e.x - e.w / 2, e.x + e.w / 2),
      R.clamp(y, e.y - e.h, e.y), data);
    if (killed) R.emit(s, 'kill', e.x, e.y - e.h / 2, data);
  }

  // The host moves actors before combat. Keep their last sampled positions
  // for relative sweeps of shots already in flight. Ignore respawn teleports.
  const motion = new WeakMap();
  function body(a) {
    let b = motion.get(a);
    if (!b) {
      b = {a, x: a.x, y: a.y};
      motion.set(a, b);
    }
    b.dx = a.x - b.x;
    b.dy = a.y - b.y;
    if (Math.abs(b.dx) > 96 || Math.abs(b.dy) > 96) b.dx = b.dy = 0;
    b.x = a.x;
    b.y = a.y;
    return b;
  }

  // First time of impact in [0,1], in the target's frame of reference.
  // Enter the expanded box, then solve the true circular corner if needed.
  function sweep(x, y, dx, dy, r, w, h) {
    const X = w + r, Y = h + r;
    // An exact hit on the last point of a shot's life counts. A velocity
    // multiplied by the frame duration can end a few ulps short of the face.
    if (Math.min(x, x + dx) > X + 1e-9 || Math.max(x, x + dx) < -X - 1e-9 ||
        Math.min(y, y + dy) > Y + 1e-9 || Math.max(y, y + dy) < -Y - 1e-9) return Infinity;
    const tx = dx ? ((dx > 0 ? -X : X) - x) / dx : 0;
    const ty = dy ? ((dy > 0 ? -Y : Y) - y) / dy : 0;
    const t = Math.min(1, Math.max(0, tx, ty));
    const px = x + t * dx, py = y + t * dy;
    const u = px - R.clamp(px, -w, w), v = py - R.clamp(py, -h, h);
    const c = u * u + v * v - r * r;
    if (c <= 1e-8) return t;
    const dot = u * dx + v * dy;
    if (dot >= 0) return Infinity;
    const length2 = dx * dx + dy * dy;
    const disc = dot * dot - length2 * c;
    // Use the same squared-distance tolerance for exact tangencies.
    if (disc < -1e-8 * length2) return Infinity;
    const arrival = t + c / (Math.sqrt(Math.max(0, disc)) - dot);
    return arrival <= 1 + 1e-10 ? Math.min(arrival, 1) : Infinity;
  }

  function advance(q, dt, bodies, impacts) {
    const span = Math.min(dt, q.life);
    // Only subdivide a parabolic path when the chord error would exceed 1/8 px.
    const count = Math.max(1, Math.min(128, Math.ceil(span * Math.sqrt(Math.abs(q.gravity)))));
    const step = span / count;
    for (let i = 0; i < count; i++) {
      const dx = q.vx * step, dy = (q.vy + q.gravity * step / 2) * step;
      const back = q.fresh ? 0 : 1 - i * step / dt;
      const fraction = q.fresh ? 0 : step / dt;
      for (const b of bodies) {
        const a = b.a;
        if (q.hits.includes(a)) continue;
        const t = sweep(q.x - b.x + back * b.dx, q.y - b.y + back * b.dy + a.h / 2,
          dx - fraction * b.dx, dy - fraction * b.dy, q.r, a.w / 2, a.h / 2);
        if (t <= 1) impacts.push({q, target: a, time: (i + t) * step,
          x: q.x + dx * t, y: q.y + dy * t});
      }
      q.x += dx;
      q.y += dy;
      q.vy += q.gravity * step;
    }
    q.life = Math.max(0, q.life - dt);
    if (q.life < 1e-9) {
      q.life = 0;
      if (q.splash) impacts.push({q, target: null, time: span, x: q.x, y: q.y});
    }
  }

  function applyHit(s, q, a, x, y) {
    q.hits.push(a);
    if (q.team === 'p') strike(s, q, a, x, y);
    else R.damage(s, q.dmg, x === a.x ? x - Math.sign(q.vx) : x);
  }

  function resolve(s, hit, bodies, dt) {
    const {q, target, x, y, time} = hit;
    if (q.spent || (target && (target.hp <= 0 || q.hits.includes(target)))) return;
    if (target) applyHit(s, q, target, x, y);
    if (q.splash) {
      const back = q.fresh ? 0 : 1 - time / dt;
      for (const b of bodies) {
        const a = b.a;
        if (a.hp <= 0 || q.hits.includes(a)) continue;
        const dx = Math.max(0, Math.abs(x - b.x + back * b.dx) - a.w / 2);
        const dy = Math.max(0, Math.abs(y - b.y + back * b.dy + a.h / 2) - a.h / 2);
        if (dx * dx + dy * dy <= q.splash ** 2) applyHit(s, q, a, x, y);
      }
    }
    // Only a direct hit uses a pierce. Splash and lingering circles share
    // the same victim list, so no target takes two hits from one projectile.
    if (target && q.pierce > 0) q.pierce--;
    else {
      q.spent = true;
      q.x = x;
      q.y = y;
      q.life = 0;
    }
  }

  function contact(s, enemies) {
    const p = s.p;
    if (p.hp <= 0 || p.inv > 0 || p.dash > 0) return;
    for (const {a: e} of enemies) {
      // Touch the boss's torso to take contact damage. Robes still accept
      // player shots but no longer catch a clean dash through a corner rush.
      const side = e.boss ? e.w / 3 : e.w / 2;
      if (e.hp <= 0 || Math.abs(e.x - p.x) >= side + p.w / 2 ||
          p.y <= e.y - e.h || e.y <= p.y - p.h) continue;
      const heavy = (e.boss || e.type === 'brute') && e.attack > 0;
      R.damage(s, heavy ? 2 : 1, e.x);
      return;
    }
  }

  R.combat = function combat(s, dt = STEP) {
    if (!(finite(dt) > 0) || (s.mode && s.mode !== 'playing') || s.p.hp <= 0) return;
    const player = [body(s.p)], enemies = [], impacts = [];
    for (const e of s.enemies) {
      if (e.hp > 0 && e.active !== false && e.awake !== false && (!e.boss || s.bossActive))
        enemies.push(body(e));
    }
    for (const q of s.shots) {
      if (q.life > 0 && q.dmg > 0) advance(q, dt, q.team === 'p' ? enemies : player, impacts);
    }
    // A nearer enemy can be killed by another shot before this one arrives.
    // Resolve in time order, independent of enemy and projectile array order.
    impacts.sort((a, b) => a.time - b.time);
    for (const hit of impacts) {
      if (s.p.hp <= 0) break;
      resolve(s, hit, hit.q.team === 'p' ? enemies : player, dt);
    }
    contact(s, enemies);

    const width = s.level?.width ?? Infinity;
    let n = 0;
    for (const q of s.shots) {
      if (q.life <= 0 || q.dmg <= 0) continue;
      const pad = 64 + Math.max(q.r, q.splash);
      if ((q.x < -pad && q.vx <= 0) || (q.x > width + pad && q.vx >= 0) ||
          (q.y < -pad && q.vy <= 0 && q.gravity <= 0) ||
          (q.y > R.H + pad && q.vy >= 0 && q.gravity >= 0)) continue;
      q.fresh = false;
      s.shots[n++] = q;
    }
    s.shots.length = n;
  };
})();
