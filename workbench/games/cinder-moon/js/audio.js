(() => {
  'use strict';
  const R = globalThis.R;
  let ctx, master, effects, noise, waking, pending;
  let muted = false, paused = false, unlocked = false;
  const active = new Set(), fading = new Set(), last = new Map();
  const MAX_VOICES = 10, MAX_FADES = 2;
  // Minimum interval (audio seconds), overlapping cues, priority.
  // A boss windup has its own slot and clock, even in a volley of grunts.
  const policy = {
    jump: [.035, 2, 2], dash: [.07, 1, 2], fire: [.055, 2, 1],
    skill: [.18, 1, 2], enemyFire: [.075, 2, 0], hit: [.045, 2, 1],
    hurt: [.12, 1, 5], kill: [.08, 2, 1], pickup: [.06, 2, 0],
    checkpoint: [.25, 1, 3], boss: [.45, 1, 3], breach: [.28, 1, 3],
    clear: [.45, 1, 6], dead: [.45, 1, 6], menu: [.045, 2, 2],
    warn: [.105, 1, 4]
  };

  // Sound variation is independent of simulation randomness.
  let seed = 87321;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  function quietCall(target, method, ...args) {
    try { target[method](...args)?.catch?.(() => {}); } catch {}
  }

  function disconnect(voice) {
    active.delete(voice);
    fading.delete(voice);
    quietCall(voice.bus, 'disconnect');
    if (voice.pan) quietCall(voice.pan, 'disconnect');
  }

  function stop(voice) {
    disconnect(voice);
    for (const source of voice.sources) {
      quietCall(source, 'stop', 0);
      quietCall(source, 'disconnect');
    }
    voice.sources.clear();
  }

  function silence() {
    waking = pending = null;
    last.clear();
    // Stop scheduled layers too. A suspended clock cannot finish a fade.
    for (const v of active) stop(v);
    for (const v of fading) stop(v);
    if (effects) {
      quietCall(effects.gain, 'cancelScheduledValues', 0);
      quietCall(effects.gain, 'setValueAtTime', 1, 0);
    }
  }

  function open() {
    const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Context) return;
    const device = new Context();
    try {
      const out = device.createGain(), bed = device.createGain();
      out.gain.value = .42;
      bed.connect(out);
      try {
        const limiter = device.createDynamicsCompressor();
        limiter.threshold.value = -13;
        limiter.knee.value = 7;
        limiter.ratio.value = 8;
        limiter.attack.value = .002;
        limiter.release.value = .1;
        limiter.connect(device.destination);
        out.connect(limiter);
      } catch {
        // A compressor is optional. Keep extra headroom without it.
        out.gain.value = .32;
        out.connect(device.destination);
      }
      ctx = device;
      master = out;
      effects = bed;
      noise = null;
      // An OS interruption can freeze the clock without a game pause.
      // Discard old attacks before the browser resumes the device.
      quietCall(device, 'addEventListener', 'statechange', () => {
        if (ctx === device && (device.state === 'interrupted' || device.state === 'closed')) silence();
      });
    } catch {
      quietCall(device, 'close');
    }
  }

  function enable(forceResume) {
    if (!unlocked || muted || paused) return;
    try {
      if (ctx?.state === 'closed') {
        silence();
        ctx = master = effects = noise = null;
      }
      if (!ctx) {
        open();
        forceResume = false;
      }
      if (!ctx || (!forceResume && ctx.state === 'running')) return;
      // Coalesce repeated gestures but allow a new attempt if resume stalls.
      const time = Date.now();
      if (waking && time - waking.time < 250) return;
      const device = ctx, token = { time };
      waking = token;
      const request = device.resume?.();
      if (!request?.then) {
        waking = pending = null;
        return;
      }
      request.then(() => {
        if (muted || paused) {
          if (device === ctx) quietCall(device, 'suspend');
          return;
        }
        if (waking !== token) return;
        const cue = pending;
        waking = pending = null;
        if (cue) {
          const age = Date.now() - cue.time;
          if (age >= 0 && age < 150) play(cue.type, cue.data);
        }
      }, () => {
        if (waking === token) waking = pending = null;
      });
    } catch { waking = pending = null; } // A later gesture can retry.
  }

  function unlock() {
    unlocked = true;
    enable(false);
  }

  // Resume only after BOTH gates reopen. Queue resume even if an earlier
  // suspend() is asynchronous and the context still reports "running".
  function gates(mute, pause) {
    const blocked = muted || paused;
    muted = mute;
    paused = pause;
    if (blocked === (muted || paused)) return;
    if (muted || paused) {
      silence();
      if (ctx) quietCall(ctx, 'suspend');
    } else enable(true);
  }
  function mute(value) { gates(!!value, paused); }
  function suspend(value) { gates(muted, !!value); }

  function release(voice, now) {
    if (fading.size >= MAX_FADES) stop(fading.values().next().value);
    active.delete(voice);
    fading.add(voice);
    try {
      voice.bus.gain.setTargetAtTime(0, now, .0015);
      for (const source of voice.sources) source.stop(now + .008);
    } catch { stop(voice); }
  }

  function reserve(key, limit, priority, now) {
    let same, count = 0, lowest;
    for (const v of active) {
      if (v.key === key) {
        if (!same) same = v;
        count++;
      }
      if (!lowest || v.priority < lowest.priority) lowest = v;
    }
    if (count >= limit) release(same, now);
    else if (active.size >= MAX_VOICES) {
      if (lowest.priority > priority) return false;
      release(lowest, now);
    }
    return true;
  }

  // Briefly lower existing and incoming combat sounds as a group. Direct
  // cues (warnings, hurt, landmarks and results) never duck one another.
  function duck(now) {
    const gain = effects.gain;
    try {
      if (gain.cancelAndHoldAtTime) gain.cancelAndHoldAtTime(now);
      else gain.cancelScheduledValues?.(now);
      gain.setTargetAtTime(.36, now, .004);
      gain.setTargetAtTime(1, now + .13, .058);
    } catch { quietCall(gain, 'setValueAtTime', 1, now); }
  }

  function hiss() {
    if (!noise) {
      const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = random() * 2 - 1;
      noise = buffer;
    }
    return noise;
  }

  function sound(voice, type, data, now) {
    const pitch = voice.priority < 2 ? .965 + random() * .07 : 1;
    const ceiling = (ctx.sampleRate || 22050) * .46;
    // Frequency sweep in Hz, seconds, peak linear gain, delay and attack.
    function layer(source, node, from, to, duration, peak, delay = 0, attack = .002) {
      const start = now + delay, end = start + duration;
      voice.sources.add(source);
      const amp = ctx.createGain();
      node.frequency.setValueAtTime(Math.min(ceiling, from * pitch), start);
      node.frequency.exponentialRampToValueAtTime(Math.min(ceiling, to * pitch), start + duration * .58);
      amp.gain.setValueAtTime(0, start);
      amp.gain.linearRampToValueAtTime(peak, start + attack);
      amp.gain.exponentialRampToValueAtTime(peak * .004, end - .004);
      amp.gain.linearRampToValueAtTime(0, end);
      node.connect(amp);
      amp.connect(voice.pan || voice.bus);
      source.onended = () => {
        voice.sources.delete(source);
        if (!voice.sources.size) disconnect(voice);
      };
      if (source !== node) source.start(start, random() * (1 - duration));
      else source.start(start);
      source.stop(end);
    }
    function tone(from, to, duration, peak, delay, attack, wave = 'sine') {
      const osc = ctx.createOscillator();
      osc.type = wave;
      layer(osc, osc, from, to, duration, peak, delay, attack);
    }
    let skipAir = false;
    function air(...args) {
      if (skipAir) return;
      let source;
      try {
        if (!ctx.createBufferSource || !ctx.createBuffer || !ctx.createBiquadFilter) return;
        source = ctx.createBufferSource();
        source.buffer = hiss();
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.Q.value = .82;
        source.connect(filter);
        layer(source, filter, ...args);
      } catch {
        // Keep tonal feedback on implementations without buffers or filters.
        skipAir = true; // Retry on the next cue after transient allocation failures.
        if (source) {
          voice.sources.delete(source);
          quietCall(source, 'stop', 0);
          quietCall(source, 'disconnect');
        }
      }
    }
    function ring(hz, seconds, level, delay = 0) {
      tone(hz, hz * .997, seconds, level, delay);
      tone(hz * 2.73, hz * 2.71, seconds * .43, level * .38, delay);
    }
    const kind = data.kind;
    const hero = data.hero ?? (kind === 'arrow' || kind === 'thunder' ? 1 :
      kind === 'slash' || kind === 'ring' ? 2 : 0);
    switch (type) {
      case 'jump': {
        const f = data.double ? 1.45 : 1;
        tone(245 * f, 660 * f, .17, .18, 0, .006, 'triangle');
        air(540, 3300, .15, .46, 0, .022);
        break;
      }
      case 'dash':
        tone(270, 62, .17, .24, 0, .011);
        air(760, 4800, .11, .65, 0, .031);
        air(4100, 490, .24, .54, .045, .018);
        break;
      case 'fire':
        if (hero === 1) {
          // A wood knock, taut string and trailing shaft. Draw is optional.
          const draw = data.power ?? data.charge;
          const p = Number.isFinite(draw) ? Math.min(1, Math.max(0, draw)) : .7;
          tone(237, 119, .105, .16 + .07 * p);
          tone(390 + 155 * p, 232 + 60 * p, .15 + .1 * p, .205, .004, .003, 'triangle');
          tone(991 + 210 * p, 520, .109, .083, .006);
          air(4560, 820, .19 + .105 * p, .43 + .18 * p, .012, .022);
        } else if (hero === 2) {
          // The air leads the weight of the blade, then the edge rings.
          air(620, 3700, .145, .88, 0, .035);
          tone(287, 65, .264, .335, .014, .019, 'triangle');
          tone(146, 49, .245, .2, .049);
          ring(603, .32, .112, .042);
          air(3580, 540, .21, .53, .053, .012);
        } else {
          // Keep the kunai shorter than the rapid-fire interval.
          tone(2180, 1630, .029, .075);
          tone(1320, 504, .084, .119, .004, .003, 'triangle');
          air(4550, 1350, .106, .405, 0, .007);
        }
        break;
      case 'skill':
        if (hero === 1) {
          tone(550, 2260, .19, .17, 0, .073, 'triangle');
          for (const t of [.09, .131, .206]) air(5400, 960, .095, .85, t);
          tone(152, 42, .59, .44, .17);
          air(870, 260, .51, .85, .18, .035);
        } else if (hero === 2) {
          ring(519, .72, .21, .045);
          air(940, 4800, .26, .82, 0, .06);
          air(4200, 470, .39, .78, .15, .047);
          tone(245, 57, .41, .38, .19, .009, 'triangle');
        } else {
          tone(198, 52, .49, .42);
          tone(1780, 340, .24, .117, .025, .005, 'triangle');
          air(480, 2150, .56, .94, 0, .065);
          for (let i = 0; i < 3; i++) air(4150, 870, .18, .48, i * .082, .016);
        }
        break;
      case 'warn':
        // Consistent sweeps carry hazard class even on a mono speaker.
        // The boss adds a second rasp; all cues finish before a 430 ms thrust.
        if (kind === 'rush' || kind === 'thrust') {
          tone(510, 1730, .18, .24, 0, .026, 'triangle');
          air(1160, 4640, .18, .46, 0, .046);
        } else if (kind === 'rain') {
          tone(2060, 810, .163, .185, 0, .008, 'triangle');
          tone(1880, 628, .163, .139, .055, .008, 'triangle');
        } else if (kind === 'slam' || kind === 'wave' || kind === 'gate') {
          tone(351, 174, .2, .29, 0, .005, 'triangle');
          tone(725, 482, .141, .145, .038);
          if (kind === 'gate') tone(1570, 1230, .105, .104, .038);
        } else {
          tone(926, 1222, .149, .2, 0, .007, 'triangle');
          tone(1487, 1920, .105, .086, .015);
        }
        if (data.boss) {
          tone(632, 914, .134, .2, .123, .006, 'triangle');
          air(2930, 1480, .123, .39, .123);
        }
        break;
      case 'enemyFire':
        if (kind === 'rain') {
          tone(1200, 352, .32, .115);
          air(4200, 780, .37, .53, .008, .043);
        } else if (kind === 'slam' || kind === 'wave' || kind === 'gate') {
          tone(237, 74, .25, .29, 0, .003, 'triangle');
          air(1450, 390, .24, .61);
        } else if (kind === 'rush' || kind === 'thrust') {
          tone(541, 106, .14, .177, 0, .004, 'triangle');
          air(4630, 340, .195, .62, 0, .023);
        } else {
          tone(526, 193, .135, .14, 0, .004, 'triangle');
          air(2130, 820, .095, .34);
          if (data.boss) ring(386, .28, .12);
        }
        break;
      case 'hit':
        // A short dry contact, with a weapon-specific transient.
        tone(373, 92, .092, .235);
        air(3490, 1110, .064, .52);
        if (kind === 'arrow' || kind === 'thunder') tone(610, 210, .085, .149, .009, .002, 'triangle');
        else if (kind === 'slash' || kind === 'wave' || kind === 'ring') ring(1130, .112, .12);
        else tone(1810, 1230, .048, .09);
        if (data.dmg >= 25 || data.boss) tone(166, 61, .169, .21, .008);
        break;
      case 'hurt':
        // The player gets a rough double impact, well below the hit ticks.
        tone(460, 99, .208, .302, 0, .002, 'triangle');
        tone(314, 63, .341, .264, .036, .004, 'triangle');
        tone(172, 52, .388, data.dmg > 1 ? .314 : .246, .04);
        air(2240, 390, .19, .76);
        air(990, 246, .23, .56, .047);
        break;
      case 'kill':
        tone(190, 48, .304, .314, .014);
        air(1520, 310, .25, .71, .015);
        ring(987, .165, .105, .034);
        break;
      case 'pickup':
        if (data.item === 'heal') tone(510, 990, .34, .19, 0, .045);
        else if (data.item === 'energy') tone(800, 1680, .18, .13, 0, .025, 'triangle');
        else ring(1420, .21, .13);
        break;
      case 'breach':
        // Seal cracks open, followed by scattering metal and escaping air.
        tone(332, 76, .323, .33, 0, .003, 'triangle');
        air(3610, 670, .155, .85);
        ring(1193, .352, .146, .038);
        tone(2127, 1740, .187, .092, .095);
        air(640, 4630, .464, .66, .065, .077);
        break;
      case 'checkpoint':
        ring(787, .69, .22);
        ring(1574, .38, .09, .09);
        break;
      case 'boss':
        tone(171, 51, .94, .47);
        ring(206, 1.12, .25, .025);
        air(1050, 220, .68, .8, .017, .088);
        break;
      case 'clear':
        air(930, 4350, .36, .58, 0, .103);
        ring(654, 1.08, .21, .105);
        ring(1311, .88, .15, .158);
        break;
      case 'dead':
        tone(248, 46, .94, .35, 0, .023, 'triangle');
        tone(252, 50, .98, .22, .012, .027);
        air(1230, 240, .73, .7, .029, .06);
        break;
      case 'menu':
        tone(906, 759, .077, .16);
        tone(1710, 1510, .037, .071);
        break;
    }
  }

  function play(type, data = {}) {
    if (!ctx || paused || muted || typeof type !== 'string' ||
        !Object.prototype.hasOwnProperty.call(policy, type)) return;
    let voice;
    try {
      data = data || {};
      const bossWarn = type === 'warn' && data.boss;
      const key = bossWarn ? 'bossWarn' : type;
      const [gap, limit, rank] = policy[type];
      const priority = bossWarn ? 5 : rank;
      if (ctx.state && ctx.state !== 'running') {
        // During startup keep just one fresh cue. Loot cannot replace danger.
        const time = Date.now();
        if (waking && (!pending || time - pending.time >= 150 || priority >= pending.priority)) {
          pending = { type, data, time, priority };
        }
        return;
      }
      pending = null;
      const now = ctx.currentTime;
      if (!Number.isFinite(now) || now < 0 || (last.has(key) && now - last.get(key) < gap)) return;
      if (!reserve(key, limit, priority, now)) return;
      voice = { key, priority, bus: ctx.createGain(), sources: new Set() };
      voice.bus.connect(priority >= 3 ? master : effects);
      // dir is the attacker's facing, so the sound comes from the other side.
      if (type === 'warn' && (data.dir === 1 || data.dir === -1)) {
        try {
          const pan = ctx.createStereoPanner();
          pan.pan.value = -.42 * data.dir;
          pan.connect(voice.bus);
          voice.pan = pan;
        } catch {} // Centered fallback.
      }
      active.add(voice);
      sound(voice, type, data, now);
      if (priority >= 3) duck(now);
      last.set(key, now);
    } catch {
      if (voice) stop(voice);
    }
  }

  R.audio = { unlock, play, mute, suspend };
})();
