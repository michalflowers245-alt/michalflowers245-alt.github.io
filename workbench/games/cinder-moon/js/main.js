;(() => {
  'use strict'
  const R=globalThis.R
  const byId=id=>document.getElementById(id)
  const c=byId('game').getContext('2d',{alpha:false})
  const surface=byId('surface'),nav=byId('buttons'),panel=byId('settings')
  const images={}
  for(const theme of ['title','dusk','mist','night']) {
    const img=new Image()
    img.onload=()=>{images[theme]=img}
    img.src='art/'+theme+'.png'
  }
  const m=R.session()
  R.access.init(panel,m.save.opts,m.settings)
  const bindings={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',
    ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',KeyK:'jump',Space:'jump',
    KeyJ:'fire',KeyL:'dash',ShiftLeft:'dash',ShiftRight:'dash',KeyI:'skill'}
  const keys=new Map(), edges=new Set(), owners=new Map(), pulses=new Map()
  const labels={home:'炽月，主菜单',dojo:'练习场，自由选择忍者、关卡和起点，进度不写入',heroes:'选择忍者',stages:'选择起点',pause:'已暂停',playing:'战斗中',guide:'操作指南',options:'游戏设置',clear:'破关',dead:'力竭'}
  let seen=-1,acc=0,last=0
  const root=document.documentElement
  let landscape=window.innerWidth>window.innerHeight
  const coarse=window.matchMedia?.('(any-pointer: coarse)')
  function resize(){
    const width=window.innerWidth,height=window.innerHeight
    const scale=Math.min(width/960,height/540)
    if(scale<=0)return
    if(landscape!==(width>height)){
      landscape=width>height
      pause()
    }
    if(root){
      root.dataset.touch=String(!!coarse?.matches || (globalThis.navigator?.maxTouchPoints||0)>0)
      root.dataset.compact=String(scale<.82)
      root.dataset.contrast=String(m.save.opts.contrast)
      root.dataset.reduce=String(m.save.opts.reduce)
      root.style.setProperty('--game-scale',String(scale))
    }
    surface.style.transform='translate(-50%, -50%) scale('+scale+')'
  }
  resize()
  window.addEventListener('resize',resize)
  coarse?.addEventListener?.('change',resize)
  panel.addEventListener('change',resize)
  function reset(){
    keys.clear();edges.clear();owners.clear();pulses.clear()
    document.querySelectorAll('.pad .active').forEach(el=>el.classList.remove('active'))
  }
  const onResult=()=>m.page==='clear'||m.page==='dead'
  function sync(){
    if(seen===m.revision)return
    // Remember only contacts still on a combat pad when this result opens.
    const carried=onResult() && owners.size ? new Set(owners.keys()) : null
    seen=m.revision;reset();acc=0
    if(root){
      root.dataset.page=m.page
      root.dataset.contrast=String(m.save.opts.contrast)
      root.dataset.reduce=String(m.save.opts.reduce)
    }
    panel.hidden=m.page!=='options'
    byId('play').hidden=m.page!=='playing'
    nav.replaceChildren()
    byId('game').setAttribute('aria-label',labels[m.page])
    for(const [i,b] of m.buttons.entries()){
      const el=document.createElement('button')
      el.type='button'
      el.setAttribute('aria-label',b.aria || b.label)
      if(onResult())el.setAttribute('aria-describedby','resultHelp')
      if(m.page==='home'&&b.id==='dojo')el.setAttribute('aria-keyshortcuts','T')
      if(b.id==='fighter'||b.id==='chapter')el.setAttribute('aria-pressed',String(b.index===(b.id==='fighter'?m.preset.hero:m.preset.stage)))
      Object.assign(el.style,{left:b.x+'px',top:b.y+'px',width:b.w+'px',height:b.h+'px'})
      // A delayed event for a replaced button must not target the next menu's index.
      const current=()=>nav.children[i]===el
      el.addEventListener('pointermove',e=>{if(current() && e.pointerType==='mouse' && m.selected!==i){m.selected=i;el.focus({preventScroll:true})}})
      el.addEventListener('focus',()=>{if(current())m.selected=i})
      if(carried)el.addEventListener('pointerdown',e=>carried.delete(e.pointerId))
      el.addEventListener('click',e=>{
        if(!current())return
        // A fresh press may reuse an ID. Keep non-pointer activation available.
        if(carried?.has(e.pointerId) && e.detail!==0)return
        R.audio.unlock();m.choose(i);sync()
      })
      nav.appendChild(el)
    }
    if(m.page==='options')panel.querySelector('input')?.focus({preventScroll:true})
    else if(m.page==='playing')byId('game').focus({preventScroll:true})
    else nav.children[m.selected]?.focus({preventScroll:true})
  }
  const oppositeKey={left:'right',right:'left',up:'down',down:'up'}
  function press(code,action){
    pulses.delete(action)
    pulses.delete(oppositeKey[action])
    if(!keys.has(code))edges.add(action)
    keys.set(code,action)
  }
  function sample(){
    const u={jumpHeld:false}
    for(const key of keys.values()){
      if(key==='jump')u.jumpHeld=true
      else if(key!=='dash'&&key!=='skill')u[key]=true
    }
    for(const [action,ticks] of pulses){
      const opposite=oppositeKey[action]
      if(u[opposite])pulses.delete(action)
      else {
        u[action]=true
        if(ticks<=1)pulses.delete(action)
        else pulses.set(action,ticks-1)
      }
    }
    for(const key of edges) u[key]=true
    edges.clear()
    return u
  }
  function pause(){
    if(m.page==='playing'){R.clearBuffers?.(m.game);m.back();sync()}
  }
  window.addEventListener('keydown',e=>{
    if(e.metaKey||e.altKey||e.ctrlKey||e.isComposing||e.code==='Tab')return
    const code=e.code
    if(!e.repeat)R.audio.unlock()
    if(code==='Escape' || (code==='KeyP' && (m.page==='playing'||m.page==='pause'))){
      e.preventDefault()
      if(!e.repeat){if(m.page==='playing')pause();else{m.back();sync()}}
      return
    }
    if(code==='KeyT'&&m.page==='home'){
      e.preventDefault()
      if(!e.repeat){m.choose(m.buttons.findIndex(b=>b.id==='dojo'));sync()}
      return
    }
    if(code==='KeyM'){
      e.preventDefault()
      if(!e.repeat){m.settings({...m.save.opts,mute:!m.save.opts.mute});R.access.announce(m.save.opts.mute?'已静音':'声音开启');if(m.game && m.page==='playing'){m.game.notice=m.save.opts.mute?'已静音':'声音开启';m.game.noticeTime=1.2}}
      return
    }
    if(m.page==='options' && e.target.tagName==='INPUT')return
    if(m.page==='playing'){
      if(e.target.tagName==='BUTTON' && (code==='Space'||code==='Enter'))return
      const action=bindings[code]
      if(action){e.preventDefault();if(!e.repeat)press(code,action)}
      return
    }
    const prev=['ArrowUp','ArrowLeft','KeyW','KeyA'].includes(code)
    const next=['ArrowDown','ArrowRight','KeyS','KeyD'].includes(code)
    if(prev||next) {
      e.preventDefault()
      const count=m.page==='heroes' && (['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(code))?3:m.buttons.length
      if(m.page==='dojo' && m.selected<9){
        const delta=prev?-1:1, horizontal=['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(code)
        const row=Math.floor(m.selected/3),col=m.selected%3
        m.selected=horizontal?row*3+(col+3+delta)%3:((row+3+delta)%3)*3+col
      } else m.selected=(m.selected+count+(prev?-1:1))%count
      nav.children[m.selected].focus({preventScroll:true})
      R.audio.play('menu')
    } else if(['Space','Enter','NumpadEnter','KeyJ'].includes(code)){
      e.preventDefault()
      // Rapid attacks can arrive as fresh keydowns even after a keyup.
      if(code==='KeyJ' && onResult())return
      if(!e.repeat){m.choose();sync()}
    }
  })
  window.addEventListener('keyup',e=>keys.delete(e.code))
  window.addEventListener('blur',()=>{reset();pause()})
  document.addEventListener('visibilitychange',()=>{if(document.hidden){reset();pause()}})
  window.addEventListener('pagehide',pause)
  byId('pause').addEventListener('click',pause)
  // A pointer stays associated with its first button for capture, but a
  // thumb may slide between left/right without releasing a held attack.
  const pads=Array.from(document.querySelectorAll('.pad button'))
  const horizontal=k=>k==='left'||k==='right'
  function refreshPads(){
    for(const el of pads) {
      const held=Array.from(owners.keys()).some(id=>keys.get(id)===el.dataset.key)
      if(held) el.classList.add('active')
      else el.classList.remove('active')
    }
  }
  function release(e){
    const id=e.pointerId
    if(!owners.has(id))return
    const key=keys.get(id)
    if(e.type==='pointercancel')edges.delete(key)
    keys.delete(id);owners.delete(id);refreshPads()
  }
  function slide(e){
    const id=e.pointerId,owner=owners.get(id)
    if(!owner || !horizontal(owner.dataset.key) || m.page!=='playing')return
    const next=pads.find(el=>{
      if(!horizontal(el.dataset.key))return false
      const b=el.getBoundingClientRect?.()
      return b && e.clientX>=b.left && e.clientX<=b.right && e.clientY>=b.top && e.clientY<=b.bottom
    })?.dataset.key
    const old=keys.get(id)
    if(old===next)return
    edges.delete(old);keys.delete(id)
    if(next)press(id,next)
    refreshPads()
  }
  for(const el of pads){
    el.addEventListener('pointerdown',e=>{
      if(m.page!=='playing')return
      e.preventDefault();R.audio.unlock()
      try{el.setPointerCapture?.(e.pointerId)}catch{ /* window release is also tracked */ }
      owners.set(e.pointerId,el)
      press(e.pointerId,el.dataset.key);refreshPads()
    })
    for(const event of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(event,release)
    // Native keyboard and accessibility activation has no pointer-down.
    // A brief directional step is easier to control than a one-frame nudge.
    el.addEventListener('click',e=>{
      if(m.page!=='playing'||e.detail!==0||e.pointerType)return
      R.audio.unlock()
      const key=el.dataset.key
      const opposite=oppositeKey[key]
      if(opposite){
        pulses.delete(opposite)
        pulses.set(key,12)
      } else edges.add(key)
    })
    el.addEventListener('contextmenu',e=>e.preventDefault())
  }
  window.addEventListener('pointermove',slide)
  for(const event of ['pointerup','pointercancel'])window.addEventListener(event,release)
  function frame(ms){
    const dt=Math.min(.1,Math.max(0,(ms-last)/1000))
    last=ms
    if(m.page==='playing'){
      acc+=dt
      while(acc>=1/60 && m.page==='playing'){
        acc-=1/60
        m.tick(sample())
      }
      sync()
    }
    m.settle(dt)
    R.menu(c,m,images,ms*.001)
    requestAnimationFrame(frame)
  }
  sync()
  requestAnimationFrame(frame)
})()
