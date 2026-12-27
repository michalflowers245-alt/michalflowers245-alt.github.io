(() => {
  'use strict';
  const R = globalThis.R;

  // w, h, HP by stage, engagement range, movement speed
  const units = {
    guard:  [32, 60, [34, 40, 46], 158, 108],
    archer: [30, 60, [26, 30, 34], 555, 56],
    kite:   [38, 42, [20, 24, 28], 475, 86],
    brute:  [50, 78, [68, 76, 84], 295, 62],
    boss:   [74, 108, [480, 680, 900], Infinity, 96]
  };
  // Windup, active time, recovery. All three clocks are in seconds.
  const moves = {
    thrust: [0.43, 0.24, 0.92],
    arrow:  [0.52, 0.18, 1.46],
    quills: [0.51, 0.22, 1.72],
    slam:   [0.76, 0.32, 1.48],
    fan:    [0.58, 0.24, 0.90],
    rush:   [0.69, 0.46, 0.88],
    wave:   [0.65, 0.29, 0.97],
    rain:   [0.62, 0.30, 1.20],
    ring:   [0.68, 0.28, 1.06],
    gate:   [0.72, 0.26, 1.01]
  };
  const basic = {guard: 'thrust', archer: 'arrow', kite: 'quills', brute: 'slam'};
  const patterns = [
    [['fan', 'rush', 'wave'], ['rush', 'fan', 'rush', 'wave']],
    [['rain', 'fan'], ['fan', 'rain', 'wave']],
    [['ring', 'rush', 'gate', 'rain'], ['gate', 'rush', 'ring', 'rain', 'rush']]
  ];
  const bossColors = ['#f65438', '#58ead1', '#ffd585'];

  R.enemy = function enemy(spec, stage = 0) {
    const {type, x, y} = spec;
    const boss = type === 'boss';
    const [w, h, hp] = units[type];
    // A position-based offset keeps nearby archers out of sync on every retry.
    const seed = Math.abs(x * 13 + y * 7) % 97 / 97;
    return {
      type, boss, stage, phase: 1, x, y,
      w: w + (boss ? stage * 6 : 0), h: h + (boss ? stage * 9 : 0),
      hp: hp[stage], maxHp: hp[stage], vx: 0, vy: 0, dir: -1,
      grounded: type !== 'kite', hurt: 0, attack: 0, telegraph: 0, aim: Math.PI,
      ai: {
        homeX: x, homeY: y, clock: type === 'kite' ? 0 : seed * 6,
        wait: boss ? 0.66 : 0.38 + seed * 0.29,
        index: 0, move: '', speed: 0, bounds: null, shotRate: 1
      }
    };
  };

  // Bind once using the original feet, even if combat has since applied knockback.
  function bind(e, level) {
    const a = e.ai, x = a.homeX, edge = e.w / 2 + 2;
    const width = level?.width ?? Infinity;
    if (!e.grounded) return [Math.max(edge, x - 108), Math.min(width - edge, x + 108)];
    let floor, margin = -1;
    for (const p of level?.platforms || []) {
      const room = Math.min(x - p.x, p.x + p.w - x);
      if (room < 0 || room <= margin || Math.abs(a.homeY - p.y) > 2) continue;
      floor = p;
      margin = room;
    }
    if (!floor) return [x, x];
    a.homeY = floor.y;
    let left = floor.x, right = floor.x + floor.w;
    if (e.boss && Number.isFinite(level.arena)) {
      // The player centre can approach within 18px of either wall. Leave
      // another 16px beyond their half-width for a clean landing after a dodge.
      left = Math.max(left, level.arena + 48);
      right = Math.min(right, level.arena + R.W - 48);
    }
    if (right - left < edge * 2) return [(left + right) / 2, (left + right) / 2];
    return [left + edge, right - edge];
  }

  function steer(e, p) {
    const a = e.ai, dx = p.x - e.x;
    const speed = units[e.type][4] * (e.phase === 2 ? 1.28 : 1);
    let goal = a.homeX;
    if (e.boss) {
      const distance = [140, 324, 218][e.stage];
      goal = p.x - e.dir * distance;
    } else if (!e.grounded) {
      goal = p.x - e.dir * 242 + Math.sin(a.clock * 1.9) * 52;
    } else if (e.type === 'archer') {
      goal += R.clamp(p.x - e.dir * 275 - a.homeX, -65, 65);
    } else if (Math.abs(dx) < 440 && Math.abs(p.y - e.y) < 97) {
      goal = p.x - e.dir * (e.type === 'brute' ? 115 : 67);
    } else {
      goal += Math.sin(a.clock * 1.3) * 54;
    }
    return R.clamp((goal - e.x) * 3, -speed, speed);
  }

  function visible(s, e) {
    // Fit the entire alert (including both glyphs) inside the camera.
    const edge = e.type === 'sentry' ? 64 : Math.max(30, e.w / 2 + 8);
    return !Number.isFinite(s.cam) ||
      (e.x >= s.cam + edge && e.x <= s.cam + R.W - edge);
  }

  function inRange(s, e) {
    const dx = Math.abs(s.p.x - e.x), dy = Math.abs(s.p.y - e.y);
    if (dx > units[e.type][3] || s.p.y > 500 || !visible(s, e)) return false;
    if (e.type === 'guard' && dy > 55) return false;
    if (e.type === 'brute' && dy > 64) return false;
    // Stagger nearby tells. A sentry gets priority on its approach, even
    // when it is updated after the regular enemies in the same step.
    if (!e.boss) {
      if (s.siege && visible(s, s.siege) && s.siege.wait <= 0.8) return false;
      for (const other of s.enemies || []) {
        if (other === e || other.boss || other.hp <= 0 || !visible(s, other)) continue;
        if (s.siege && other.x > s.siege.x) continue;
        if (other.telegraph > 0 || other.attack > 0) return false;
      }
    }
    return true;
  }

  function prepare(e, p) {
    const a = e.ai;
    if (e.boss) {
      const sequence = patterns[e.stage][e.phase - 1];
      a.move = sequence[a.index++ % sequence.length];
    } else {
      a.move = basic[e.type];
    }
    // Commit aim and power here. Crossing behind the attacker or taking it
    // below half health cannot redirect a move that's already been signalled.
    a.power = e.phase === 2;
    a.targetX = p.x;
    a.x = e.x + e.dir * e.w * (a.move === 'ring' ? 0 : 0.4);
    a.y = a.move === 'rain' ? e.y - e.h - 8 : e.y - e.h * 0.56;
    const [windup, active] = moves[a.move];
    e.telegraph = windup * (a.power ? 0.88 : 1);
    a.speed = 0;
    a.endX = e.x;
    if (a.move === 'rush' || a.move === 'thrust') {
      // The leading edge and the body travel together, even on a short
      // platform. A wall can shorten the charge but cannot turn it around.
      const speed = e.boss ? (a.power ? 812 : 680) : 565;
      a.endX = R.clamp(e.x + e.dir * speed * active, ...a.bounds);
      a.speed = (a.endX - e.x) / active;
      a.x = e.x + e.dir * (e.w / 2 + (e.boss ? 8 : 0));
      a.y = e.y - (e.boss ? 38 : 29);
      e.aim = e.dir > 0 ? 0 : Math.PI;
    } else {
      const low = a.move === 'slam' || a.move === 'wave' || a.move === 'gate';
      const dy = low ? 0 : p.y - (p.h || 64) / 2 - a.y;
      e.aim = Math.atan2(dy, e.dir * Math.max(12, Math.abs(p.x - a.x)));
      a.range = Math.hypot(p.x - a.x, dy);
    }
  }

  function strike(s, e, rate) {
    const a = e.ai, d = e.dir, strong = a.power;
    const color = e.boss ? bossColors[e.stage] : e.type === 'kite' ? '#ffd585' : '#f65438';
    const [, active, recovery] = moves[a.move];
    e.attack = active;
    a.wait = recovery * (strong ? 0.82 : 1);
    // A distant volley may still be crossing the arena at the end of the
    // usual recovery. Allow the last shot to clear the locked target plus
    // a short counterattack window before telegraphing the next move.
    const clearAfter = flight => {
      a.wait = Math.max(a.wait, flight + 0.36 - active);
    };
    // Host slows think() in assist mode. Combat integrates shots in real
    // time, so match that rate while preserving reach and the parabolic arc.
    a.shotRate = rate;
    const fire = (vx, vy, r, life, y = a.y, gravity = 0, x = a.x) => {
      R.shoot(s, {team: 'e', kind: a.move, x, y, r, dmg: 1, color,
        vx: vx * rate, vy: vy * rate, life: life / rate, gravity: gravity * rate * rate});
    };
    const aimed = (angle, speed, radius) => {
      const vx = Math.cos(angle) * speed;
      if (a.move !== 'ring' && vx * d < 0) return;
      fire(vx, Math.sin(angle) * speed, radius, (e.boss ? 1060 : 710) / speed);
    };
    switch (a.move) {
      case 'thrust':
      case 'rush':
        fire(a.speed, 0, e.boss ? 14 : 9, active);
        if (e.boss) a.wait = Math.max(a.wait, 0.8);
        break;
      case 'arrow':
        aimed(e.aim, 292 + e.stage * 21, 5);
        break;
      case 'quills':
        aimed(e.aim, 242, 6);
        aimed(e.aim - d * 0.23, 224, 5);
        break;
      case 'slam':
        fire(d * 226, 0, 12, 1.4, e.y - 14);
        break;
      case 'fan': {
        const n = strong ? 2 : 1, speed = strong ? 337 : 280;
        for (let i = -n; i <= n; i++) aimed(e.aim + i * 0.26, speed, 7);
        clearAfter((a.range + 24) / speed);
        break;
      }
      case 'wave':
      case 'gate': {
        const speed = strong ? 370 : 308;
        fire(d * speed, 0, 11, 1020 / speed, e.y - 13);
        // The high row leaves the full trajectory of a single jump clear.
        if (a.move === 'gate') fire(d * speed, 0, 10, 1020 / speed, e.y - 188);
        // Crossing behind a locked wave is safe in both phases.
        clearAfter((Math.abs(a.targetX - a.x) + 28) / speed);
        break;
      }
      case 'rain': {
        // Launch above the head, clear of a grounded player. Cross each
        // marked lane at torso height with a steep, predictable descent.
        const t = strong ? 1.11 : 1.28, gravity = 8 * 264 / (t * t), n = strong ? 2 : 1;
        clearAfter(t * 1.03);
        const vy = (e.y - 32 - a.y) / t - gravity * t / 2;
        for (let i = -n; i <= n; i++) {
          const lane = a.targetX + i * 112;
          if (lane < s.level?.arena || lane > s.level?.width) continue;
          // Limit sideways travel during descent. A far caster must not
          // clip a grounded player who stops in the gap between two marks.
          const travel = R.clamp(lane - a.x, -396, 396);
          fire(travel / t, vy, 8, t * 1.03, a.y, gravity, lane - travel);
        }
        break;
      }
      case 'ring': {
        const count = strong ? 16 : 12, speed = strong ? 303 : 254;
        for (let i = 0; i < count; i++) aimed(e.aim + Math.PI * 2 * i / count, speed, 7);
        clearAfter((a.range + 24) / speed);
        break;
      }
    }
    R.emit(s, 'enemyFire', a.x, a.y, {kind: a.move, color, boss: e.boss});
  }

  R.think = function think(s, e, dt = 1 / 60) {
    if (!(dt > 0) || e.hp <= 0 || s.p.hp <= 0 || (e.boss && s.bossActive === false)) return;
    const a = e.ai, p = s.p, rate = s.opts?.assist ? 0.74 : 1;
    if (!a.bounds) {
      a.bounds = bind(e, s.level);
      e.x = R.clamp(e.x, ...a.bounds);
    }
    if (e.boss && e.phase === 1 && e.hp <= e.maxHp * 0.5) {
      e.phase = 2;
      // Do not repeat the move in progress at the phase boundary.
      a.index = patterns[e.stage][1][0] === a.move ? 1 : 0;
      a.wait = Math.max(a.wait, 0.42);
    }

    // The host can skip sleeping actors entirely when the camera jumps.
    // A partly elapsed cue from before that gap must never resume mid-tell.
    const skipped = s.time - a.lastTime > 1.5 * dt;
    a.lastTime = s.time;
    if (skipped && e.attack > 0) e.attack = 0;
    let step = 0;
    if (e.telegraph > 0) {
      // A dodge can break range without cancelling the committed move.
      // Leaving the screen cancels it, so no unseen shot can follow.
      if (!skipped && visible(s, e)) {
        e.telegraph = Math.max(0, e.telegraph - dt);
        if (!e.telegraph) strike(s, e, rate);
      } else {
        e.telegraph = 0;
        a.wait = 0.3;
      }
    } else if (e.attack <= 0) {
      if (p.x !== e.x) e.dir = Math.sign(p.x - e.x);
      // Turning off assist cannot accelerate shots already in flight.
      a.wait = Math.max(0, a.wait - dt * Math.min(1, a.shotRate / rate));
      if (!a.wait && inRange(s, e)) {
        prepare(e, p);
      } else {
        a.clock += dt;
        step = steer(e, p) * dt;
        // A player dash is full speed in assist. Preserve retreat speed
        // during that pass so slowing the boss cannot squeeze out the landing.
        if (e.boss && s.opts?.assist && step * e.dir < 0 && p.vx * e.dir < 0)
          step /= rate;
      }
    }
    if (e.attack > 0) {
      // Keep the blade and body together if assist changes mid-charge.
      const elapsed = dt * (a.shotRate / rate);
      step = a.speed * Math.min(elapsed, e.attack);
      e.attack = Math.max(0, e.attack - elapsed);
    }

    const x = R.clamp(e.x + step, a.bounds[0], a.bounds[1]);
    const y = e.grounded ? a.homeY : a.homeY + Math.sin(a.clock * 3.3) * 17;
    e.vx = (x - e.x) / dt;
    e.vy = (y - e.y) / dt;
    e.x = x;
    e.y = y;
  };
})();
