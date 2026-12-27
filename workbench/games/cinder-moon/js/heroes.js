(() => {
  'use strict';
  const R = globalThis.R;
  const RED = '#f65438', JADE = '#58ead1', GOLD = '#ffd585';
  const TICK = 1 / 60, EPS = 1e-8, DRAW = 27 * TICK, STEADY_DRAW = 24 * TICK;
  const KUNAI_SPEED = 820, RUN_SPEED = 1020, REAR_SPEED = 760;
  const BLADE_RADIUS = 43, BLADE_OFFSET = 33;

  R.heroes = [
    {name: '赤羽', weapon: '连射苦无', skill: '火羽扇阵',
      style: '跑动时苦无加速并回击追兵，近身让多枚火羽命中。', color: RED, hp: 7, speed: 270},
    {name: '苍岚', weapon: '蓄力贯穿箭', skill: '雷矢',
      style: '站稳蓄力更快，松手速射，长按瞄准一排敌人。', color: JADE, hp: 6, speed: 255},
    {name: '白砾', weapon: '巨刃剑气', skill: '环斩',
      style: '冲刺挥刀斩得更远，贴身多一击，护身更久。', color: GOLD, hp: 9, speed: 245}
  ];

  function targetable(s, e) {
    return e.hp > 0 && e.active !== false && e.awake !== false && (!e.boss || s.bossActive);
  }

  // A drawn bow can sight through a second torso. Only accept small turns
  // that keep the original target inside the inner 80% of its silhouette.
  // Use forward-local x so leftward shots work across the +/- PI boundary.
  function pierceAim(primary, targets) {
    let angle = primary.angle, most = 1, leastTurn = 0;
    for (const t of targets) {
      const turn = 1 - Math.cos(t.angle - primary.angle);
      if (turn > 1 - Math.cos(0.22)) continue;
      const dx = Math.abs(Math.cos(t.angle)), dy = Math.sin(t.angle);
      const crosses = a => a.x * dx + a.y * dy > 0 && Math.abs(a.x * dy - a.y * dx) <=
        0.8 * (a.hw * Math.abs(dy) + a.hh * dx);
      if (!crosses(primary)) continue;
      let count = 0;
      for (const other of targets) if (crosses(other)) count++;
      if (count > most || (count === most && turn < leastTurn)) {
        most = count;
        leastTurn = turn;
        angle = t.angle;
      }
    }
    return angle;
  }

  // Keep the player's facing. Up/down selects a firing lane and falls back
  // to a diagonal when there is no target above/below the muzzle.
  function aim(s, y, dir, vertical, speed, mode) {
    const x = s.p.x, left = s.cam || 0, right = left + R.W;
    const targets = mode === 'line' ? [] : null, rear = mode === 'rear';
    let primary, best = Infinity, angle = rear ? null : Math.atan2(vertical, dir);
    for (const e of s.enemies) {
      if (!targetable(s, e)) continue;
      const hw = (e.w || 32) / 2, h = e.h || 64;
      const dx = (e.x - x) * dir;
      if (dx < 0 || e.x + hw < left || e.x - hw > right || e.y < 0 || e.y - h > R.H) continue;

      let dy = e.y - h / 2 - y;
      // A level shot through several torsos is better than tilting into
      // the centre of the first one. Lead moving fliers only a short way.
      if (Math.abs(dy) < h * 0.2) dy = 0;
      if (vertical && dy * vertical <= 0) continue;
      const distance = Math.hypot(dx, dy);
      if (rear && (dx < hw + 6 || distance > 240)) continue;
      const priority = distance + (vertical ? Math.abs(dx - Math.abs(dy)) * 0.4 : Math.abs(dy) * 0.35);
      if (!targets && priority >= best) continue;
      const lead = Math.min(0.32, distance / speed);
      const tx = Math.max(1, dx + dir * (e.vx || 0) * lead);
      const rise = R.clamp((e.vy || 0) * lead, -h * 0.32, h * 0.32);
      const ty = dy + rise;
      const theta = Math.atan2(vertical && ty * vertical <= 0 ? dy : ty, dir * tx);
      if (targets) targets.push({x: tx, y: e.y - h / 2 - y + rise, hw, hh: h / 2, angle: theta});
      if (priority < best) {
        best = priority;
        angle = theta;
        if (targets) primary = targets[targets.length - 1];
      }
    }
    return targets && targets.length > 1 ? pierceAim(primary, targets) : angle;
  }

  // All hits, including the short-lived blade and the circular cut, go
  // through the same collision, scoring and per-target pierce rules.
  function shot(s, y, kind, color, speed, r, dmg, life, pierce, offset = 14, angle = s.p.aim) {
    const dx = Math.cos(angle), dy = Math.sin(angle);
    R.shoot(s, {
      team: 'p', kind, color, x: s.p.x + offset * dx, y: y + offset * dy,
      vx: speed * dx, vy: speed * dy, r, dmg, life, pierce
    });
  }

  function skill(s, hero, y) {
    const p = s.p, color = R.heroes[hero].color;
    p.energy = 0;
    p.skillCD = 6;
    p.charge = p.attack = 0;
    p.cast = [0.32, 0.36, 0.46][hero];
    p.fireCD = Math.max(p.fireCD || 0, p.cast);
    p.inv = Math.max(p.inv || 0, p.cast + 0.12);
    let kind;
    if (hero === 0) {
      kind = 'feather';
      // A heavier centre feather keeps the fan useful at long range.
      for (let i = -4; i <= 4; i++) {
        const centre = i === 0;
        shot(s, y, kind, centre ? GOLD : RED, 880 - 35 * Math.abs(i),
          centre ? 11 : 7, centre ? 56 : 16, 1.25, 3, 14, p.aim + i * 0.125);
      }
    } else if (hero === 1) {
      kind = 'thunder';
      shot(s, y, kind, JADE, 1440, 18, 144, 0.8, 16);
    } else {
      kind = 'ring';
      shot(s, y, kind, GOLD, 0, 112, 100, 0.16, 16, 0);
      // Start outside the fighter so a point-blank target cannot soak
      // up every outward wave at once.
      for (let i = 0; i < 8; i++) {
        shot(s, y, 'wave', GOLD, 520, 20, 22, 0.48, 3, 92, p.aim + i * Math.PI / 4);
      }
    }
    R.emit(s, 'skill', p.x, y, {hero, kind, color, aim: p.aim, dir: p.dir});
  }

  // Only the blade's initial circle grants the longer guard. A distant
  // wave, a target reached later in the sweep or an idle swing cannot.
  function closeGuard(s, y) {
    const p = s.p;
    const x = p.x + BLADE_OFFSET * Math.cos(p.aim);
    y += BLADE_OFFSET * Math.sin(p.aim);
    return s.enemies.some(e => {
      if (!targetable(s, e) || (e.x - p.x) * p.dir < 0) return false;
      const dx = Math.max(0, Math.abs(e.x - x) - (e.w || 32) / 2);
      const dy = Math.max(0, e.y - (e.h || 64) - y, y - e.y);
      return dx * dx + dy * dy <= BLADE_RADIUS * BLADE_RADIUS;
    });
  }

  function fire(s, hero, y, speed, running) {
    const drawPower = hero === 1 ? s.p.charge : undefined;
    const p = s.p, color = R.heroes[hero].color;
    let kind;
    if (hero === 0) {
      kind = 'kunai';
      p.fireCD = 9 * TICK;
      p.attack = 7 * TICK;
      // Trade flight time for velocity, preserving the original reach.
      shot(s, y, kind, RED, speed, 5, 10, KUNAI_SPEED * 1.16 / speed, 0);
      if (running) {
        const rear = aim(s, y, -p.dir, 0, REAR_SPEED, 'rear');
        if (rear !== null) shot(s, y, kind, RED, REAR_SPEED, 4, 5, 0.32, 0, 14, rear);
      }
    } else if (hero === 1) {
      kind = 'arrow';
      const power = p.charge;
      p.charge = 0;
      p.fireCD = 10 * TICK;
      p.attack = 9 * TICK;
      shot(s, y, kind, JADE, speed, 5 + 3 * power,
        Math.round(10 + 32 * power), 1.24, 1 + Math.floor(3 * power + EPS));
    } else {
      kind = 'slash';
      p.fireCD = 27 * TICK;
      p.attack = 15 * TICK;
      // Carry forward motion into the short swing so a dash won't leave
      // the blade behind the player. The long wave keeps its own speed.
      const bladeSpeed = Math.max(180, (p.vx || 0) * Math.cos(p.aim));
      shot(s, y, kind, GOLD, bladeSpeed, BLADE_RADIUS, 10, 0.1, 8, BLADE_OFFSET);
      shot(s, y, 'wave', GOLD, speed, 14, 25, 1.25, 1);
      p.inv = Math.max(p.inv || 0, (closeGuard(s, y) ? 9 : 5) * TICK - EPS);
    }
    R.emit(s, 'fire', p.x + 14 * Math.cos(p.aim), y + 14 * Math.sin(p.aim),
      {hero, kind, color, aim: p.aim, dir: p.dir, power:drawPower});
  }

  // The host owns all countdowns. Only the bow's draw fraction lives here.
  R.weapon = function weapon(s, input = {}, dt = TICK) {
    const p = s.p;
    if (dt <= 0 || p.hp <= 0 || (s.mode && s.mode !== 'playing') || p.cast > EPS) return;
    const hero = p.hero ?? s.hero ?? 0;
    if (hero !== 1 || !p.charge) p.charge = 0;
    const cast = input.skill && p.energy >= 100 && !(p.skillCD > EPS);
    const held = input.fire || s.opts?.auto;
    const dir = p.dir < 0 ? -1 : 1;
    const vertical = (input.down ? 1 : 0) - (input.up ? 1 : 0);
    if (!cast && !held && !p.charge) {
      if (!(p.attack > EPS)) p.aim = Math.atan2(vertical, dir);
      return;
    }
    if (!cast && p.fireCD > EPS) return;
    const y = p.y - (p.h || 64) * 0.55;
    const running = hero === 0 && !cast && !(p.hurt > EPS) && p.vx * dir >= 0.6 * R.heroes[0].speed;
    if (hero === 1 && held && !cast) {
      const steady = p.grounded && Math.abs(p.vx || 0) < 1 && !(p.dash > EPS);
      p.charge = Math.min(1, p.charge + dt / (steady ? STEADY_DRAW : DRAW));
      if (p.charge >= 1 - EPS) p.charge = 1;
    }
    const speed = hero === 0 ? (running ? RUN_SPEED : KUNAI_SPEED) :
      hero === 1 ? (cast ? 1440 : 780 + 280 * p.charge) : 640;
    const line = hero === 1 && (cast || p.charge >= 2 / 3 - EPS);
    p.aim = aim(s, y, dir, vertical, speed, line ? 'line' : undefined);
    if (cast) skill(s, hero, y);
    else if (hero !== 1 || !held || p.charge === 1) fire(s, hero, y, speed, running);
  };
})();
