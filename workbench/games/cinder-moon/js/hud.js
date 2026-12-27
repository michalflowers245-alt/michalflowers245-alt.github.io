;(() => {
  'use strict'
  const R = globalThis.R

  // 文件协议下存储可能不可用。写失败后以本页的新记录为准，直到下一次写成功。
  const saveKey = 'cinder-moon.rc1.20261226.5cumxBgK'
  let snapshot = null
  let pending = false
  // Never write a different tab's progress back from a stale copy.
  let expected, locked = false
  const record = v => v !== null && typeof v === 'object' && !Array.isArray(v)
  const count = v => Number.isSafeInteger(v) && v >= 0
  const index = v => count(v) && v <= 2
  function clean(data) {
    const {best, unlocked, hero, opts, resume:r} = record(data) ? data : {}
    const o = record(opts) ? opts : {}
    let resume = null
    if (record(r)) {
      const {stage, hero, checkpoint, score} = r
      if (index(stage) && index(hero) && index(checkpoint) && count(score)) {
        resume = {stage, hero, checkpoint, score}
      }
    }
    return {
      best:count(best) ? best : 0,
      unlocked:index(unlocked) ? unlocked : 0,
      hero:index(hero) ? hero : 0,
      opts:{assist:o.assist === true, reduce:o.reduce === true, contrast:o.contrast === true,
        mute:o.mute === true, auto:o.auto === true},
      resume
    }
  }
  R.load = () => {
    if (!pending) {
      try {
        const raw = globalThis.localStorage.getItem(saveKey)
        expected = raw
        try {
          const parsed = raw == null ? null : JSON.parse(raw)
          if (raw != null && !record(parsed)) locked = true
          snapshot = clean(parsed)
        } catch {
          locked = true
          snapshot = clean(null)
        }
      } catch (e) {
        // 无读取权限或内容损坏时保留上次有效快照。
      }
    }
    return clean(snapshot)
  }
  R.save = data => {
    try {
      if (!record(data)) return false
      snapshot = clean(data)
      pending = true
      if (locked) return false
      const storage = globalThis.localStorage
      const current = storage.getItem(saveKey)
      if ((expected === undefined && current != null) || (expected !== undefined && current !== expected)) {
        locked = true
        return false
      }
      const next = JSON.stringify(snapshot)
      if (current !== next) storage.setItem(saveKey, next)
      expected = next
      pending = false
      return true
    } catch (e) {
      return false
    }
  }

  const palette = {
    paper:'#fff2cf', gold:'#ffd585', jade:'#58ead1', red:'#f65438',
    ink:'#0b1725', panel:'rgba(8,21,35,.95)', edge:'#ab8051', faint:'#476072',
    label:'#d8dfd9', empty:'#344759', shade:'#050f1c', zero:'#607582'
  }
  const contrast = {
    ...palette, paper:'#fff', label:'#fff', gold:'#ffe875', jade:'#6affef',
    red:'#ff674d', panel:'#030910', edge:'#fff2cf', faint:'#92aabb',
    empty:'#273747', shade:'#000', zero:'#94a6b3'
  }
  const faces = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",sans-serif'
  const mono = 'Menlo,Consolas,monospace'
  const heroNames = ['赤羽','苍岚','白砾']
  const stages = ['第一幕','第二幕','第三幕']
  const bosses = ['铁面门将','雾隐傀师','炽月将军']
  const threats = {fan:'扇射', rush:'突进', wave:'地波', rain:'落雨', ring:'环射', gate:'封锁'}
  const fraction = v => Number.isFinite(v) ? Math.min(1,Math.max(0,v)) : 0
  const seconds = t => (Math.ceil(t*10)/10).toFixed(1)+'秒'

  // 三枚独立的像素家纹。数字表示每行的位图，左起为最高位。
  const crests = [
    {base:'#75242a', sun:'#eb442e', rows:[ // 羽
      0x0007,0x001f,0x007e,0x00fc,0x01f8,0x03ee,0x03dc,0x07b8,
      0x0770,0x06e0,0x05c0,0x0380,0x0c00,0x1800,0x3000
    ]},
    {base:'#0e475b', sun:'#147f93', rows:[ // 雷矢
      0x003e,0x007c,0x00f8,0x01f0,0x03e0,0x07c0,0x0ffc,0x1ff8,
      0x01f0,0x03e0,0x03c0,0x0780,0x0700,0x0c00,0x1000
    ]},
    {base:'#694429', sun:'#b67939', rows:[ // 弦月
      0x00f0,0x03c0,0x0780,0x0f00,0x1e00,0x1e00,0x3e00,0x3e00,
      0x3f00,0x1f80,0x1fc1,0x0ffe,0x07fc,0x03f8,0x00e0
    ]}
  ]
  function rect(ctx,x,y,w,h,color) {
    if (w<=0 || h<=0) return
    ctx.fillStyle=color
    ctx.fillRect(x,y,w,h)
  }
  function label(ctx,text,x,y,size,color,align='left',width=120,font=faces) {
    ctx.fillStyle=color
    ctx.font='bold '+size+'px '+font
    ctx.textAlign=align
    ctx.fillText(String(text),x,y,width)
  }
  // 阶梯切角用互不重叠的色块，半透明底也不会出现接缝。
  function tile(ctx,x,y,w,h,color) {
    rect(ctx,x+4,y,w-8,2,color)
    rect(ctx,x+2,y+2,w-4,2,color)
    rect(ctx,x,y+4,w,h-8,color)
    rect(ctx,x+2,y+h-4,w-4,2,color)
    rect(ctx,x+4,y+h-2,w-8,2,color)
  }
  function panel(ctx,c,x,y,w,h) {
    tile(ctx,x,y+3,w,h,'rgba(0,5,14,.45)')
    tile(ctx,x,y,w,h,c.edge)
    tile(ctx,x+1,y+1,w-2,h-2,c.ink)
    tile(ctx,x+2,y+2,w-4,h-4,c.panel)
    rect(ctx,x+6,y,w-12,1,c.gold)
    rect(ctx,x+4,y+3,w-8,1,c.faint)
    rect(ctx,x+5,y+h-2,26,2,c.gold)
    rect(ctx,x+w-31,y+h-2,26,2,c.gold)
  }
  function diamond(ctx,x,y,r,color) {
    for (let i=0;i<r;i++) {
      rect(ctx,x-i,y-r+1+i,2*i+1,1,color)
      if (i<r-1) rect(ctx,x-i,y+r-1-i,2*i+1,1,color)
    }
  }
  function disk(ctx,x,y,r,color) {
    for (let i=0;i<r;i+=2) {
      const w=2*Math.round(Math.sqrt(r*r-(i+1)**2)/2)
      rect(ctx,x-w,y-i-2,2*w,2*i+4,color)
    }
  }
  function crest(ctx,c,id) {
    const mark=crests[id]
    tile(ctx,24,21,52,66,mark.base)
    rect(ctx,27,24,46,1,c.edge)
    rect(ctx,27,83,46,1,c.edge)
    disk(ctx,50,54,20,mark.sun)
    // 一次绘制连续笔画，避免逐像素调用画布。
    mark.rows.forEach((bits,i)=>{
      let x=0
      while (x<15) {
        if (!(bits & (0x4000>>x))) {x++;continue}
        const start=x
        while (x<15 && (bits & (0x4000>>x))) x++
        rect(ctx,35+2*start,39+i*2,2*(x-start),2,c.paper)
      }
    })
    diamond(ctx,50,29,3,c.gold)
    diamond(ctx,50,78,3,c.gold)
  }
  function gauge(ctx,c,x,y,w,amount,parts,color,light) {
    // 仅剩一点生命时也留一像素，接近满能量时同样保留缺口。
    const q=fraction(amount)
    const pixels=q===0 || q===1 ? w*q : Math.max(1,Math.min(w-1,Math.round(w*q)))
    rect(ctx,x-1,y-1,w+2,14,c.shade)
    rect(ctx,x,y,w,12,c.empty)
    rect(ctx,x,y,pixels,12,color)
    rect(ctx,x,y,pixels,2,light)
    rect(ctx,x,y+10,pixels,2,'rgba(0,0,0,.24)')
    for (let i=1;i<parts;i++) {
      rect(ctx,x+Math.round(w*i/parts)-1,y,2,12,c.shade)
    }
  }
  function player(ctx,c,s,touch) {
    const p=s.p
    const id=index(s.hero) ? s.hero : index(p.hero) ? p.hero : 0
    const max=Math.max(1,Math.ceil(p.maxHp)||1)
    const hp=Math.min(max,Math.max(0,p.hp||0))
    const low=hp>0 && hp<=max/3
    const energy=Number.isFinite(p.energy) ? Math.min(100,Math.max(0,p.energy)) : 0
    const dashReady=!(p.dashCD>0)
    const ready=energy===100 && !(p.skillCD>0)
    panel(ctx,c,16,14,300,80)
    crest(ctx,c,id)
    label(ctx,R.heroes?.[id]?.name || heroNames[id],84,32,18,c.paper,'left',50)
    if(low){
      tile(ctx,130,21,42,21,c.gold)
      label(ctx,'危急',151,32,15,c.ink,'center')
    }else{
      rect(ctx,131,31,38,1,c.faint)
      diamond(ctx,150,31,5,c.gold)
    }
    label(ctx,touch?'冲刺':'L  冲刺',241,32,16,c.label,'right',62)
    const dashColor=dashReady || p.dash>0 ? c.jade : c.label
    label(ctx,p.dash>0 ? '疾行' : dashReady ? '就绪' : seconds(p.dashCD),
      305,32,16,dashColor,'right',54)
    label(ctx,'生命',84,55,16,low?c.gold:c.label)
    gauge(ctx,c,123,49,122,hp/max,max<=12 ? max : 1,c.red,'#ffab7e')
    label(ctx,hp+'/'+max,305,55,16,low?c.gold:c.paper,'right',54,mono)
    label(ctx,'奥义',84,77,16,ready ? c.jade : c.label)
    gauge(ctx,c,123,71,122,energy/100,4,c.jade,'#ccfff6')
    // 能量回满后仍可能在冷却。仅可施放时反色，并给出对应按键。
    if(ready) {
      tile(ctx,251,66,56,21,c.jade)
      if(!touch)label(ctx,'I',261,77,16,c.ink,'center',13,mono)
      label(ctx,'就绪',touch?279:286,77,16,c.ink,'center',38)
    }else{
      const status=energy===100 ? seconds(p.skillCD) : Math.floor(energy)+'%'
      label(ctx,status,305,77,16,c.paper,'right',54)
    }
  }
  function journey(ctx,c,s) {
    const level=s.level || {}
    const stage=index(s.stage) ? s.stage : 0
    const boss=s.bossActive && s.enemies?.find(e=>e.boss && e.hp>0)
    const siege=s.siege?.hp>0 && s.siege
    panel(ctx,c,338,14,284,boss ? 80 : 60)
    tile(ctx,350,23,58,22,c.gold)
    label(ctx,stages[stage],379,35,15,c.ink,'center')
    if(siege) {
      // 机关战保留 60px 高度，避开世界层的破阵横幅。
      const life=fraction(siege.hp/siege.maxHp)
      const warning=siege.telegraph>0
      label(ctx,warning?'!  避开弹道':'击破'+(siege.name||'悬空机关'),480,35,17,
        warning?c.gold:c.paper,'center',129)
      label(ctx,Math.max(1,Math.ceil(life*100-1e-9))+'%',609,35,16,c.paper,'right',56,mono)
      gauge(ctx,c,352,50,256,life,1,c.red,'#ffab7e')
      return
    }
    label(ctx,level.name || '炽月',480,35,17,c.paper,'center',132)
    if (boss) {
      const life=fraction(boss.hp/boss.maxHp)
      const warning=boss.telegraph>0
      label(ctx,boss.phase===2?'决战 Ⅱ':'决战',609,35,16,c.gold,'right',56)
      const name=boss.name || (s.banner!==level.name && s.banner) || bosses[stage]
      label(ctx,'头目 · '+name,352,58,16,c.paper,'left',133)
      if (warning) {
        tile(ctx,488,47,61,21,c.gold)
        label(ctx,'! '+(threats[boss.ai?.move] || '蓄势'),518,58,16,c.ink,'center',55)
      }
      label(ctx,Math.max(1,Math.ceil(life*100-1e-9))+'%',609,58,16,c.paper,'right',56,mono)
      gauge(ctx,c,352,71,256,life,2,c.red,'#ffab7e')
      return
    }
    const start=level.spawn?.x || 0
    // 与进入头目场地的判定线对齐，战斗中不随走位倒退。
    const end=Number.isFinite(level.arena) ? level.arena+100 : level.width
    const progress=x=>fraction((x-start)/(end-start))
    const q=s.bossActive || s.mode==='clear' ? 1 : progress(s.p.x)
    const state=s.mode==='clear' ? '通过' : Math.floor(q*100)+'%'
    label(ctx,state,609,35,16,c.gold,'right',56)
    const track=x=>358+Math.round(x*226)
    rect(ctx,358,56,226,4,c.faint)
    rect(ctx,358,56,track(q)-358,4,c.gold)
    for (const [i,cp] of (level.checkpoints || []).entries()) {
      const x=track(progress(cp.x))
      const lit=s.checkpoint>i
      diamond(ctx,x,58,9,c.ink)
      diamond(ctx,x,58,7,lit?c.jade:c.gold)
      if(!lit)diamond(ctx,x,58,5,c.ink)
    }
    // 终点鸟居，当前位置使用三角标，避免与已点亮的灯门混淆。
    rect(ctx,589,50,20,2,c.gold)
    rect(ctx,591,54,16,2,c.gold)
    rect(ctx,593,52,3,13,c.gold)
    rect(ctx,602,52,3,13,c.gold)
    const x=track(q)
    for(let i=0;i<7;i++){
      rect(ctx,x-7+i,47+i,15-2*i,1,c.ink)
      rect(ctx,x-6+i,47+i,13-2*i,1,c.paper)
    }
    rect(ctx,x-1,56,3,8,c.paper)
  }
  function points(ctx,c,s) {
    const score=String(count(s.score) ? s.score : 0)
    panel(ctx,c,644,14,300,60)
    // 方孔铜钱，分层刻出外缘和内廓。
    disk(ctx,678,45,20,'#844521')
    disk(ctx,678,43,20,c.gold)
    disk(ctx,678,43,18,'#995124')
    disk(ctx,678,43,16,'#cb8036')
    rect(ctx,670,35,16,16,c.gold)
    rect(ctx,673,38,10,10,c.ink)
    diamond(ctx,678,31,3,c.paper)
    diamond(ctx,678,54,3,c.gold)
    diamond(ctx,666,43,3,c.gold)
    diamond(ctx,689,43,3,c.paper)
    rect(ctx,710,25,1,38,c.faint)
    label(ctx,'积分',724,34,16,c.gold)
    label(ctx,score,928,34,22,c.paper,'right',158,mono)
    if(score.length<7 && ctx.measureText){
      const w=ctx.measureText(score).width
      if(w<158)label(ctx,'0'.repeat(7-score.length),928-w,34,22,c.zero,'right',158-w,mono)
    }
    rect(ctx,724,46,204,1,c.faint)
    label(ctx,'击破',724,59,16,c.label)
    label(ctx,count(s.kills) ? s.kills : 0,766,59,16,c.paper,'left',46,mono)
    if (s.combo>1 && s.comboTime>0) {
      label(ctx,'连击',828,59,16,c.gold)
      label(ctx,'×'+s.combo,928,59,17,c.gold,'right',63,mono)
      // combat.js 命中后续上 1.8 秒的连击窗口。
      rect(ctx,828,68,100,3,c.empty)
      rect(ctx,828,68,Math.ceil(100*fraction(s.comboTime/1.8)),3,c.gold)
    } else {
      rect(ctx,831,58,76,1,c.faint)
      diamond(ctx,916,58,5,c.gold)
      diamond(ctx,926,58,3,c.gold)
    }
  }
  // 用场景进度决定提示，无需新增存档标记。高跳时将这块留给角色。
  function introduction(ctx,c,s,touch) {
    if(s.mode!=='playing' || s.stage!==0 || s.checkpoint || s.siege || s.siegeDone ||
        s.bossActive || s.time>=12 || s.p.y-s.p.h<188)return
    const distance=s.p.x-(s.level?.spawn?.x||0)
    if(distance>1040)return
    const start=distance<500
    const y=123
    tile(ctx,16,104,300,start?70:38,c.panel)
    rect(ctx,16,110,3,start?58:26,c.gold)
    function hint(key,action,x,cy,w) {
      tile(ctx,x,cy-12,w,24,c.gold)
      label(ctx,key,x+w/2,cy,16,c.ink,'center',w-4)
      label(ctx,action,x+w+9,cy,16,c.paper,'left',305-x-w-9)
    }
    if(start){
      hint(touch?'→':'D','向右走',31,y,29)
      if(s.opts?.auto)label(ctx,'已自动攻击',163,y,16,c.jade)
      else hint(touch?'攻':'J',s.hero===1?'按住蓄力':'按住连攻',163,y,29)
      hint(touch?'跳':'空格','起跳，空中再按可二段跳',31,y+31,47)
    }else{
      hint(touch?'冲':'L','冲刺可短暂避伤',31,y,29)
    }
  }
  R.hud = (ctx,s) => {
    if (!ctx || !s?.p || (s.mode && s.mode!=='playing' && s.mode!=='dead' && s.mode!=='clear')) return
    const c=s.opts?.contrast ? contrast : palette
    ctx.save()
    try {
      ctx.globalAlpha=1
      ctx.textBaseline='middle'
      const touch=ctx.canvas?.ownerDocument?.documentElement?.dataset?.touch==='true'
      player(ctx,c,s,touch)
      journey(ctx,c,s)
      points(ctx,c,s)
      introduction(ctx,c,s,touch)
    } finally {
      ctx.restore()
    }
  }
})()
