globalThis.R={W:960,H:540,clamp:(v,l,h)=>Math.max(l,Math.min(v,h)),emit:(s,type,x,y,data={})=>s.events.push({type,x,y,...data})}
;(() => {
  'use strict'
  const R = globalThis.R
  const { clamp, emit } = R
  const defaults = {assist:false, reduce:false, contrast:false, mute:false, auto:false}
  const timers = ['attack','cast','inv','hurt','dash','dashCD','fireCD','skillCD','grace','drop']
  const buffers = ['jumpBuffer','dashBuffer','skillBuffer','fireBuffer']
  const axis = u => Number(!!u.right)-Number(!!u.left)
  const pitch = u => Number(!!u.down)-Number(!!u.up)
  // Exact multiples of a tick must not linger for an extra frame.
  const decay = (value,dt) => value<=dt+1e-9?0:value-dt
  const fallSpeed = (p,dt) => Math.min(980,p.vy+1550*dt)
  const onSpan = (p,b) => p.x>=b.x-10 && p.x<=b.x+b.w+10
  R.create = (stage=0, hero=0, opts={}, checkpoint=0, score=0) => {
    const level = R.levels[stage], stats = R.heroes[hero]
    if (!level || !stats) throw RangeError('Invalid stage or hero')
    checkpoint = clamp(Math.trunc(checkpoint)||0, 0, level.checkpoints.length)
    const start = level.checkpoints[checkpoint-1] || level.spawn
    const p = { hero,x:start.x,y:start.y,vx:0,vy:0,w:32,h:64,dir:1,grounded:true,jumps:0,
      hp:stats.hp,maxHp:stats.hp,energy:100,aim:0,canCut:false,jumpReleased:false,jumpDown:false,
      fireHeld:false,firePitch:0,skillPitch:0,stopDir:0,dashDir:0 }
    for (const k of [...timers,...buffers]) p[k]=0
    p.inv=.9
    return {mode:'playing',time:0,stage,hero,level,p,opts:{...defaults,...opts},checkpoint,
      enemies:level.enemies.filter(e=>!checkpoint || e.x>start.x-80).map(e=>R.enemy(e,stage)),
      items:level.items.filter(i=>!checkpoint || i.x>start.x).map(i=>({...i})),
      shots:[],events:[],fx:[],cam:clamp(start.x-290,0,level.arena),score,saveScore:score,
      kills:0,combo:0,comboTime:0,shake:0,freeze:0,hitPauseCD:0,bossActive:false,respawn:{...start},
      banner:level.name,bannerTime:1.85,notice:'',noticeTime:0,hitFlash:0}
  }
  // Sample before hitstop. Keep a single pending press per action, never a
  // held movement direction. A held attack may repeat only while still held.
  function queue(p,u) {
    if (u.jump) {
      p.jumpBuffer=.135
      p.jumpDown=!!u.down
      p.jumpReleased=false
    }
    if (u.jumpHeld===false) p.jumpReleased=true
    if (u.dash) {p.dashBuffer=.1; p.dashDir=axis(u)}
    if (u.skill) {p.skillBuffer=.17; p.skillPitch=pitch(u)}
    if (u.fire && !p.fireHeld) p.fireBuffer=.085
    if (u.fire || ((u.up || u.down) && (p.fireBuffer>0 || p.charge>0))) p.firePitch=pitch(u)
    p.fireHeld=!!u.fire
  }
  // The host can discard pending actions on focus loss without touching
  // movement, invulnerability, active attacks or their cooldowns.
  R.clearBuffers=s=>{
    const p=s.p
    for (const k of buffers) p[k]=0
    p.fireHeld=p.jumpDown=false
    p.stopDir=p.dashDir=p.firePitch=p.skillPitch=p.charge=0
  }
  function jump(s,double) {
    const {p,level}=s
    const drop=p.jumpDown && p.grounded &&
      level.platforms.some(b=>b.kind!=='ground' && b.y===p.y && onSpan(p,b))
    p.grace=p.jumpBuffer=0
    p.grounded=false
    p.jumps=double?2:1
    p.canCut=!drop
    if (drop) {
      p.y+=4; p.drop=.11; p.vy=120
    } else {
      p.vy=-560
      emit(s,'jump',p.x,p.y,{double})
    }
  }
  function steer(p,dir,dt) {
    const speed=R.heroes[p.hero].speed
    // Dash speed lasts only for the dash. Retain run momentum at its exit.
    p.vx=clamp(p.vx,-speed,speed)
    let accel=p.grounded?3300:2450
    if (!p.hurt) {
      if (!dir) accel=p.grounded?6200:3900
      else if (dir*p.vx<0) accel=p.grounded?8100:6000
    }
    p.vx+=clamp(dir*speed-p.vx,-accel*dt,accel*dt)
  }
  function landing(s,nextY) {
    const {p,level}=s
    let floor=null
    for (const b of level.platforms) {
      if ((p.drop>0 && b.kind!=='ground') || !onSpan(p,b) || p.y>b.y+.01 || nextY<b.y) continue
      if (!floor || b.y<floor.y) floor=b
    }
    return floor
  }
  function move(s,u,dt) {
    const {p,level}=s
    const dir=axis(u)
    if (!p.dash) p.dir=dir || p.stopDir || p.dir
    p.stopDir=0
    if (p.dashBuffer>0 && p.dashCD<=0) {
      p.dir=dir || p.dashDir || p.dir
      p.dash=.155; p.inv=Math.max(p.inv,.215); p.dashCD=.76; p.dashBuffer=0
      emit(s,'dash',p.x,p.y-28,{dir:p.dir,color:R.heroes[p.hero].color})
    }
    if (p.grounded) p.grace=.09
    if (p.jumpBuffer>0 && !p.dash && p.grace>0) jump(s,false)
    if (p.dash>0) {p.vx=p.dir*715; p.vy=0}
    else steer(p,dir,dt)
    const x=p.x+p.vx*dt
    p.x=clamp(x,s.bossActive?level.arena+18:18,s.siege?s.siege.wall-15:level.width-18)
    if (x!==p.x) p.vx=0

    // Resolve an actual foot contact before spending an air jump. A press
    // on the landing frame leaves the second jump available for the new arc.
    const vy=p.dash>0?0:fallSpeed(p,dt)
    const floor=vy>=0 && landing(s,p.y+vy*dt)
    if (floor) {
      p.y=floor.y; p.vy=0; p.grounded=true; p.jumps=0; p.canCut=false
      if (p.x>floor.x+40 && p.x<floor.x+floor.w-40) s.respawn={x:p.x,y:p.y}
      if (p.jumpBuffer>0 && !p.dash) jump(s,false)
    } else {
      if (p.jumpBuffer>0 && !p.dash && p.jumps<2) jump(s,true)
      // A single early release trims the ascent. The minimum jump still
      // clears 88 px at 60 Hz. Absent jumpHeld keeps the legacy trajectory.
      if (p.canCut && p.jumpReleased && p.vy<0) {
        p.vy*=.967
        p.canCut=false
      }
      p.vy=p.dash>0?0:fallSpeed(p,dt)
      if (p.vy>=0) p.canCut=false
      p.y+=p.vy*dt; p.grounded=false
    }
    if (p.y>640) {
      const spot=s.respawn
      s.cam=clamp(spot.x-314,0,level.arena)
      R.clearBuffers(s)
      Object.assign(p,{...spot,vx:0,vy:0,jumps:0,dash:0,inv:0,grounded:true,drop:0,grace:0,canCut:false})
      R.damage(s,1,p.x)
      p.inv=1.35
    }
  }
  function attack(s,u,dt) {
    const {p,opts}=s
    const ready=!p.fireCD && !p.cast
    const fire=!!(u.fire || opts.auto || (ready && p.fireBuffer>0))
    const input={...u,fire,skill:p.skillBuffer>0}
    // A tap may have ended before the weapon can fire. Remember its lane
    // through a buffered shot or bow release, but always prefer live aim.
    const cast=input.skill && !p.skillCD && p.energy>=100
    const queued=ready && !opts.auto && (p.fireBuffer>0 || p.charge>0)
    const lane=cast?p.skillPitch:queued?p.firePitch:0
    if (lane && !u.up && !u.down) {
      input.up=lane<0
      input.down=lane>0
    }
    R.weapon(s,input,dt)
    if (ready || opts.auto) p.fireBuffer=0
    if (p.cast>0 || p.energy<100) p.skillBuffer=0
  }
  function collect(s) {
    const {p,level}=s
    for (const item of s.items) {
      if (item.got || Math.abs(p.x-item.x)>32 || Math.abs(p.y-p.h*.52-item.y)>49) continue
      item.got=true
      const beforeHp=p.hp,beforeEnergy=p.energy
      if(item.type==='heal') p.hp=Math.min(p.maxHp,p.hp+2)
      if(item.type==='energy') p.energy=Math.min(100,p.energy+40)
      s.score+=item.type==='coin'?250:50
      emit(s,'pickup',item.x,item.y,{item:item.type,hp:p.hp-beforeHp,energy:p.energy-beforeEnergy})
    }
    const cp=level.checkpoints[s.checkpoint]
    if(cp && p.x>=cp.x) {
      s.checkpoint++; s.saveScore=s.score
      p.hp=Math.min(p.maxHp,p.hp+2)
      p.energy=Math.min(100,p.energy+25)
      s.notice='灯火已燃  ·  进度已记录';s.noticeTime=1.65
      emit(s,'checkpoint',cp.x,cp.y-50)
    }
  }
  function camera(s,dt) {
    const {p,level}=s
    if (!s.bossActive && p.x>level.arena+100 && p.y<500) {
      s.bossActive=true
      s.shots=s.shots.filter(b=>b.team==='p')
      s.enemies=s.enemies.filter(e=>e.boss)
      s.respawn={x:level.arena+96,y:level.platforms.find(b=>b.x<=level.arena+96 && b.x+b.w>=level.arena+96 && b.kind==='ground')?.y || level.spawn.y}
      s.banner=['铁面门将','雾隐傀师','炽月将军'][s.stage]
      s.bannerTime=1.25
      p.inv=Math.max(p.inv,.95)
      emit(s,'boss',p.x,p.y)
    }
    const target=s.bossActive?level.arena:clamp(p.x-314,0,level.arena)
    s.cam+=(target-s.cam)*Math.min(1,dt*(s.bossActive?6:9))
    if(Math.abs(target-s.cam)<.2) s.cam=target
  }
  R.step=(s,u={},dt=1/60)=>{
    s.events.length=0
    if(s.mode!=='playing' || !(dt>0) || !Number.isFinite(dt)) return
    const p=s.p
    queue(p,u)
    s.shake=Math.max(0,s.shake-46*dt)
    s.hitFlash=Math.max(0,s.hitFlash-dt)
    if(s.freeze>0) {
      // A quick turn can still aim a shot, but cannot start walking after release.
      if (axis(u)) p.stopDir=axis(u)
      s.freeze=decay(s.freeze,dt)
      return
    }
    s.time+=dt
    for(const k of timers) p[k]=decay(p[k],dt)
    for(const k of ['comboTime','bannerTime','noticeTime','hitPauseCD']) s[k]=decay(s[k],dt)
    if(!s.comboTime) s.combo=0
    move(s,u,dt)
    if(p.hp>0)R.startSiege(s)
    camera(s,dt)
    if(p.hp>0) {
      collect(s)
      attack(s,u,dt)
      // A press is eligible immediately and for its whole window thereafter.
      // Even simultaneous dash+jump gets one chance as the dash unlocks.
      for (const k of buffers) {
        if (p[k]<=0) continue
        const remaining=decay(p[k],dt)
        p[k]=k==='jumpBuffer' && p.dash>0?Math.max(dt,remaining):remaining
      }
      for(const e of s.enemies) {
        e.hurt=Math.max(0,(e.hurt||0)-dt)
        if(e.hp<=0 || e.x<s.cam-220 || e.x>s.cam+1060 || (e.boss && !s.bossActive)) continue
        const elapsed=dt*(s.opts.assist ? .74 : 1)
        if(e===s.siege)R.updateSiege(s,e,elapsed)
        else if(!s.siege || e.x<s.siege.x) R.think(s,e,elapsed)
      }
      R.combat(s,dt)
      R.finishSiege(s)
    }
    s.enemies=s.enemies.filter(e=>e.hp>0)
    if(s.events.some(v=>v.type==='hurt')) s.hitFlash=.25
    if(p.hp<=0) {
      s.mode='dead'
      emit(s,'dead',p.x,p.y)
    } else if (s.bossActive && !s.enemies.some(e=>e.boss)) {
      s.score+=1500+100*p.hp
      s.mode='clear';s.shots.length=0
      emit(s,'clear',p.x,p.y)
    }
  }
})()
