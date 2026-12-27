;(() => {
  'use strict'
  const R=globalThis.R
  const {shape,rect,disk,halo,text,serif}=R.draw
  const ink='#111025', gold='#ffcb76', red='#fc4938'
  const names=['朱雀铳','碧潮铳','夜叉铳']
  const speed=stage=>305+stage*26
  const paired=e=>e.round%3===2
  const warningTime=e=>paired(e) ? .8 : .64
  // At the barrier a dash cannot move forward. A single centre shot keeps
  // that dodge viable, while the marked outer rays still fire in pairs.
  const secondShot=(e,a)=>paired(e) && a!==e.aim
  // A suspended siege lantern guards the first lantern gate. Stay on the
  // approach side until the core is broken. Rejoining at a checkpoint skips it.
  R.startSiege=s=>{
    const gate=s.level.checkpoints[0]
    if(s.checkpoint || s.siege || s.siegeDone || s.p.x<gate.x-565 || s.p.y>500)return
    const hp=[245,320,405][s.stage]
    const e={type:'sentry',x:gate.x-45,y:311,w:82,h:90,dir:-1,hp,maxHp:hp,vx:0,vy:0,
      boss:false,hurt:0,telegraph:0,attack:0,aim:Math.PI,time:0,wait:.8,round:0,shotRate:1,
      wall:gate.x-124,name:names[s.stage]}
    s.siege=e;s.enemies.push(e)
    s.banner='破阵  ·  '+e.name;s.bannerTime=1.3
    R.emit(s,'boss',e.x,e.y)
  }
  R.updateSiege=(s,e,dt)=>{
    if(!(dt>0) || e.hp<=0 || s.p.hp<=0)return
    const mult=s.opts.assist ? .74 : 1
    e.time+=dt
    e.attack=Math.max(0,e.attack-dt*(e.shotRate/mult))
    // The camera can back out of the encounter without lifting the seal.
    // Discard any partially seen warning, including after a skipped update.
    const visible=!Number.isFinite(s.cam) || (e.x>=s.cam+64 && e.x<=s.cam+R.W-64)
    const skipped=s.time-e.lastTime>1.5*dt
    e.lastTime=s.time
    if(e.telegraph>0 && (!visible || skipped)){
      e.telegraph=0
      e.wait=.3
    }
    const old=e.y
    if(e.telegraph>0) {
      e.telegraph=Math.max(0,e.telegraph-dt)
      if(!e.telegraph){
        e.shotRate=mult
        const fast=speed(s.stage), slow=245
        const fire=(angle,vel,r)=>{
          R.shoot(s,{team:'e',x:e.x,y:e.y-42,vx:Math.cos(angle)*vel*mult,vy:Math.sin(angle)*vel*mult,
            r,dmg:1,life:3.5/mult,color:red,kind:'fan'})
        }
        for(const a of e.angles){
          fire(a,fast,7)
          if(secondShot(e,a))fire(a,slow,6)
        }
        R.emit(s,'enemyFire',e.x,e.y-42,{boss:true,kind:'fan'})
        e.wait=Math.max(1.08-.08*s.stage,(e.range+24)/(paired(e)?slow:fast)+.36)
        e.round++;e.attack=.25
      }
    } else {
      const y=320+Math.sin(e.time*2)*70
      e.y+=R.clamp(y-e.y,-145*dt,145*dt)
      e.wait=Math.max(0,e.wait-dt*Math.min(1,e.shotRate/mult))
      if(!e.wait && visible && s.p.y<=500){
        const dx=s.p.x-e.x, dy=s.p.y-32-(e.y-42)
        e.aim=Math.atan2(dy,dx)
        e.range=Math.hypot(dx,dy)
        const spread=e.round%3===1 ? .23 : paired(e) && Math.abs(dx)<180 ? .52 : .32
        const count=(s.stage===2 || e.round%3===1)?2:1
        e.angles=Array.from({length:count*2+1},(_,i)=>e.aim+(i-count)*spread)
          .filter(angle=>Math.cos(angle)*e.dir>=0)
        e.telegraph=warningTime(e)
      }
    }
    e.vy=(e.y-old)/dt
  }
  R.finishSiege=s=>{
    if(!s.siege || s.siege.hp>0)return
    const e=s.siege
    s.siege=null;s.siegeDone=true
    s.shots=s.shots.filter(q=>q.team!=='e')
    s.score+=650;s.p.energy=Math.min(100,s.p.energy+35)
    s.notice='封锁解除   ·   向右前进';s.noticeTime=1.5
    R.emit(s,'breach',e.x,e.y-44)
  }
  R.drawSiege=(c,s,e,t)=>{
    const {x,y,wall,hp,maxHp}=e, warning=e.telegraph>0
    const col=[red,'#40efd5','#c795ff'][s.stage]
    const goldLight=warning?'#fff2d0':gold
    c.save()
    c.globalAlpha=.7
    rect(c,wall-3,142,6,298,'#ec3529')
    rect(c,wall-1,142,2,298,'#ffb68a')
    for(let i=0;i<8;i++) {
      const v=439-(i*37+t*55)%295
      shape(c,red,wall-7,v,wall,v-9,wall+7,v,wall,v+9)
    }
    c.globalAlpha=1
    c.translate(x,Math.round(y-42))
    if(warning){
      // Double chevrons signal two speeds on the same ray. A dark keyline
      // keeps both the route and the cue legible against bright scenery.
      const urgent=e.telegraph<=.22
      const light=s.opts.contrast || urgent?'#fff7cf':'#ffb391'
      c.save();c.setLineDash([9,6])
      for(const a of e.angles){
        c.save();c.rotate(a)
        c.beginPath();c.moveTo(0,0);c.lineTo(speed(s.stage)*3.5,0)
        c.strokeStyle=ink;c.lineWidth=5;c.stroke()
        c.strokeStyle=light;c.lineWidth=s.opts.contrast?3:2;c.stroke()
        for(let j=0;j<(secondShot(e,a)?2:1);j++){
          const u=87+j*15
          shape(c,ink,u-6,-8,u+7,0,u-6,8)
          shape(c,light,u-4,-5,u+4,0,u-4,5)
        }
        c.restore()
      }
      c.restore()
    }
    for (const d of [-1,1]) {
      c.save();c.scale(d,1)
      for(let i=30;i<-y+660;i+=13){
        rect(c,22,-i,8,10,'#3b2730')
        rect(c,24,-i+1,4,7,'#916048');rect(c,25,-i-6,2,9,ink)
      }
      shape(c,ink,22,-23,62,-52,57,-20,45,2,24,14)
      shape(c,'#53434a',28,-17,58,-44,52,-22,40,-1,29,8)
      shape(c,gold,29,-20,58,-44,45,-24,41,-17,29,-9)
      rect(c,32,15,6,44,ink);rect(c,33,25,4,28,col);rect(c,31,22,8,6,gold)
      c.restore()
    }
    rect(c,-12,23,24,25,ink);rect(c,-8,45,16,10,gold)
    disk(c,0,0,46,ink);disk(c,0,0,42,'#ac744a');disk(c,0,0,39,'#382037')
    c.save();c.rotate(t*.75)
    for(let i=0;i<8;i++){
      rect(c,-8,-44,16,13,ink);rect(c,-6,-43,12,9,'#9c663e')
      rect(c,-3,-42,6,3,gold);c.rotate(Math.PI/4)
    }
    c.restore()
    disk(c,0,0,33,ink);disk(c,0,0,29,e.hurt && !s.opts.reduce?'#fff6cf':col)
    disk(c,0,0,25,'#291939')
    halo(c,0,0,warning?62:37,col+'c4')
    shape(c,goldLight,-21,0,0,-16,21,0,0,16)
    disk(c,0,0,13,ink);disk(c,Math.cos(e.aim)*5,Math.sin(e.aim)*5,7,warning?red:col)
    rect(c,-2,-4,4,6,'#fff4be')
    rect(c,-61,-87,122,25,ink)
    text(c,warning && paired(e)?e.name+' · 双发':e.name,0,-76,15,goldLight,'center',serif)
    rect(c,-58,-67,116,4,'#442433');rect(c,-58,-67,116*hp/maxHp,4,col)
    if(warning){
      const width=58*(1-e.telegraph/warningTime(e))
      rect(c,-60,-62,120,7,ink)
      rect(c,-width,-60,width*2,3,goldLight)
    }
    c.restore()
  }
})()
