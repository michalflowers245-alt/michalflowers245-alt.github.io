;(() => {
  'use strict'
  const R=globalThis.R
  // The session owns progression. A checkpoint snapshots its score only once.
  R.session=()=>{
    const save=R.load()
    const m={page:'home',save,game:null,selected:0,buttons:[],volatile:false,returnTo:'home',revision:0,fromStage:0}
    m.preset={hero:save.hero,stage:0,checkpoint:0}
    let originalOptions=null
    const warning=new WeakSet()
    const persist=()=>{if(!m.practice)m.volatile=!R.save(save)}
    const exitPractice=()=>{
      if(!m.practice)return
      m.practice=false
      save.opts=originalOptions
      R.access.sync(save.opts);R.audio.mute(save.opts.mute)
      originalOptions=null
    }
    const snapshot=()=>{
      const s=m.game
      if(m.practice)return
      save.resume={stage:s.stage,hero:s.hero,checkpoint:s.checkpoint,score:s.saveScore}
      save.best=Math.max(save.best,s.score)
      persist()
      if (m.volatile) {s.notice='进度仅在本次会话有效';s.noticeTime=2.4}
    }
    function page(next){
      const old=m.page
      m.resultAge=old==='playing'?0:1
      m.page=next; m.selected=0; m.revision++
      const buttons=m.buttons=[]
      const rows=(items,x,y,w,step=50)=>items.forEach(([id,label],i)=>buttons.push({id,label,x,y:y+step*i,w,h:45}))
      switch(next) {
        case 'home': {
          exitPractice();m.game=null
          const a=[['new','开始游戏'],['guide','操作指南'],['options','游戏设置']]
          if(save.resume)a.unshift(['resume','继续旅程'])
          rows(a,81,save.resume?257:274,253,save.resume?49:55)
          buttons.push({id:'dojo',label:'练习场',aria:'练习场，按 T 快速进入，进度不写入',x:778,y:18,w:161,h:50})
          break
        }
        case 'dojo':
          m.game=null
          if(!m.practice){originalOptions={...save.opts};m.practice=true}
          buttons.push(...R.dojoButtons(m.preset))
          m.selected=m.preset.hero
          break
        case 'stages':
          rows(R.levels.slice(0,save.unlocked+1).map((v,i)=>['stage'+i,['壹','贰','叁'][i]+'  '+v.name]),311,161,338,70)
          buttons.push({id:'back',label:'返回',x:355,y:427,w:250,h:45})
          break
        case 'heroes':
          m.selected=save.hero
          R.heroes.forEach((h,i)=>buttons.push({id:'hero'+i,label:h.name+'，'+h.weapon+'，'+h.skill+'。'+h.style,x:91+268*i,y:109,w:242,h:318}))
          buttons.push({id:'back',label:'返回',x:14,y:12,w:96,h:52})
          break
        case 'pause':
          if(m.practice) {
            rows([['play','继续练习'],['repeat','重新练习'],['options','游戏设置'],['dojo','切换练习'],['home','返回标题']],348,207,264)
            break
          }
          rows([['play','继续战斗'],['guide','操作指南'],['options','游戏设置'],['home','返回标题']],348,218,264);break
        case 'guide':
        case 'options':
          m.returnTo=old;rows([['back','返回']],355,450,250);break
        case 'dead':
          if(m.practice){
            rows([['repeat','再练一次'],['dojo','切换练习'],['home','返回标题']],347,272,266,55)
            break
          }
          rows([['resume','重新挑战'],['home','返回标题']],347,281,266,55);break
        case 'clear':
          if(m.practice){
            rows([['repeat','再练一次'],['dojo','切换练习'],['home','返回标题']],347,272,266,55)
            break
          }
          rows([m.game.stage===2?['new','再战一轮']:['resume','下一幕'],['home','返回标题']],347,281,266,55);break
      }
      R.audio.suspend(next==='pause')
    }
    function start({stage,hero,checkpoint,score}){
      m.game=R.create(stage,hero,save.opts,checkpoint,score)
      if(m.practice) {
        m.game.practice=true
        m.game.banner='练习  ·  '+m.game.level.name
        if(checkpoint===2){
          const s=m.game
          s.p.x=s.level.arena+106
          s.cam=s.level.arena
          s.respawn={x:s.p.x,y:s.p.y}
        }
      } else save.hero=hero
      page('playing');snapshot()
      R.access.announce(R.heroes[hero].name+'，'+m.game.level.name+'。向右前进，按 J 攻击，空格跳跃。')
    }
    m.choose=(index=m.selected)=>{
      const b=m.buttons[index]
      if(!b)return
      if(b.id==='repeat'||b.id==='train'){
        if(b.id==='train')m.preset.checkpoint=b.index
        start({...m.preset,score:0})
      } else if(b.id==='fighter'||b.id==='chapter'){
        const fighter=b.id==='fighter'
        m.preset[fighter?'hero':'stage']=b.index
        page('dojo')
        m.selected=fighter?3+m.preset.stage:6+m.preset.checkpoint
        R.access.announce(R.heroes[m.preset.hero].name+'，'+R.levels[m.preset.stage].name)
      } else if(b.id==='dojo')page('dojo')
      else if (b.id.startsWith('stage')){m.fromStage=index;page('heroes')}
      else if (b.id.startsWith('hero'))start({stage:m.fromStage,hero:index,checkpoint:0,score:0})
      else switch(b.id){
        case 'resume': if(save.resume) start(save.resume);break
        case 'new':m.fromStage=0;page(save.unlocked>0?'stages':'heroes');break
        case 'back':m.back();break
        case 'play':page('playing');break
        default:page(b.id)
      }
      R.audio.play('menu')
    }
    m.back=()=>{
      if(m.page==='playing'){snapshot();page('pause')}
      else if(m.page==='pause')page('playing')
      else if(m.page==='guide'||m.page==='options')page(m.returnTo)
      else if(m.practice && (m.page==='dead' || m.page==='clear'))page('dojo')
      else if(m.page==='heroes' && save.unlocked>0)page('stages')
      else if(m.page==='stages' && m.game?.mode==='clear')page('clear')
      else if(m.page!=='home')page('home')
    }
    m.settings=opts=>{
      save.opts={...opts}
      if(m.game)m.game.opts={...opts}
      R.access.sync(opts);R.audio.mute(opts.mute);persist()
    }
    m.settle=dt=>{
      if((m.page!=='clear' && m.page!=='dead') || m.resultAge>=1)return
      const s=m.game
      m.resultAge=Math.min(1,m.resultAge+dt)
      s.events.length=0
      s.shake=Math.max(0,s.shake-60*dt)
      s.hitFlash=Math.max(0,s.hitFlash-dt)
      R.particles(s,dt*.72)
    }
    m.tick=input=>{
      if(m.page!=='playing')return
      const s=m.game
      R.step(s,input)
      R.particles(s,1/60)
      // Trigger exactly one warning on entry into a visible wind-up.
      for(const foe of s.enemies){
        if(!(foe.telegraph>0)) {warning.delete(foe);continue}
        if(warning.has(foe) || foe.x<s.cam || foe.x>s.cam+R.W)continue
        warning.add(foe)
        const kind=foe.ai?.move || (foe===s.siege?'fan':foe.type)
        if(!s.events.some(v=>v.type==='warn'&&v.kind===kind))
          R.audio.play('warn',{kind,boss:foe.boss || foe===s.siege,dir:Math.sign(s.p.x-foe.x)||foe.dir,x:foe.x,y:foe.y})
      }
      for(const e of s.events){
        R.audio.play(e.type,e)
        if(e.type==='breach')R.access.announce(s.notice)
        if(e.type==='checkpoint'){
          if(m.practice)s.notice='练习场  ·  灯门已点亮，进度不写入'
          snapshot();R.access.announce(s.notice)
        }
        if(e.type==='boss')R.access.announce(s.bossActive?'决战，'+s.banner:'前方封锁，击破悬空机关')
        if(e.type==='hurt')R.access.announce('剩余生命 '+s.p.hp)
        if(e.type==='skill')R.access.announce(R.heroes[s.hero].skill)
      }
      if(s.mode==='playing')return
      if(m.practice){
        page(s.mode)
        R.access.announce(s.mode==='dead'?'本次练习结束，可重新挑战。':'练习成功，未写入战役进度。')
        return
      }
      save.best=Math.max(save.best,s.score)
      if(s.mode==='clear'){
        save.unlocked=Math.max(save.unlocked,Math.min(2,s.stage+1))
        save.resume=s.stage===2?null:{stage:s.stage+1,hero:s.hero,checkpoint:0,score:s.score}
      }
      persist();page(s.mode)
      R.access.announce((s.mode==='dead'?'力竭，可重新挑战。':s.stage===2?'三幕全部通关。':'已过关。')+'总分 '+s.score)
    }
    R.audio.mute(save.opts.mute)
    page('home')
    return m
  }
})()
