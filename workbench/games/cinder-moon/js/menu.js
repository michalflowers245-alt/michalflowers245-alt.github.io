;(() => {
  'use strict'
  const R=globalThis.R,{text,rect,shape,disk,halo,serif}=R.draw
  const paper='#fff2d6',gold='#ffcf83',jade='#74f3da',ink='#081323',mist='#d4e2f2'
  const sans='"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif'
  function star(c,x,y,r,angle,col) {
    c.save();c.translate(x,y);c.rotate(angle)
    for(let k=0;k<4;k++){
      shape(c,col,0,-r,r*.32,-r*.29,r*.35,r*.12,-r*.35,0)
      c.rotate(Math.PI/2)
    }
    disk(c,0,0,r*.17,ink);c.restore()
  }
  function strip(c,x,y,w,h,col){
    c.save();c.translate(x,y);c.scale(w/250,h/44)
    shape(c,col,-3,7,22,3,14,1,219,1,200,4,251,2,240,7,248,10,237,19,245,18,230,30,251,27,223,39,231,41,119,40,32,44,49,40,0,41,10,35,1,36,11,22,3,24,7,13)
    rect(c,29,-2,161,1,col);rect(c,66,42,130,1,col)
    rect(c,231,36,12,1,col);rect(c,1,13,22,1,col);c.restore()
  }
  // 炽月。每三项是一笔的 x、y、笔宽，口与撇点分笔，保留“只”的留白。
  const strokes=[
    // 火
    [0,38,2, 11,47,10, 12,58,8, 8,69,1],
    [51,24,3, 57,31,10, 43,48,6, 31,57,1],
    [21,7,2, 34,14,15, 31,47,14, 24,80,12, 13,105,9, -9,129,1],
    [28,72,3, 45,84,12, 45,99,2],
    // 只
    [56,30,3, 67,35,13, 68,73,11, 66,78,1],
    [63,35,6, 111,20,12, 124,24,15, 111,64,12, 108,69,1],
    [66,70,9, 95,61,13, 116,61,7],
    [78,77,3, 82,86,12, 65,104,9, 38,119,1],
    [96,79,2, 112,87,9, 132,104,15, 137,119,1],
    // 月
    [164,25,3, 180,31,15, 176,65,16, 164,98,11, 149,119,6, 128,133,1],
    [178,31,6, 225,16,14, 244,16,17, 238,47,18, 231,94,18, 225,118,15, 217,125,10, 191,101,1],
    [178,58,6, 205,50,12, 216,55,2],
    [173,85,5, 202,75,13, 214,79,2]
  ]
  function logo(c) {
    c.save();c.translate(79,68);c.transform(1.05,-.055,-.055,1,5,9)
    const wash=c.createLinearGradient(0,0,10,134)
    wash.addColorStop(0,'#fffcef');wash.addColorStop(.5,'#ffefca');wash.addColorStop(1,'#efb367')
    for(const v of strokes){
      for(let j=0;j<v.length-3;j+=3){
        const [x,y,r,u,z,w]=v.slice(j,j+6),angle=Math.atan2(z-y,u-x),a=Math.sin(angle)/2,b=Math.cos(angle)/2
        const l=Math.hypot(u-x,z-y)
        for(let k=0;k<4;k++){
          const q=k===0?0:k===1?-.62:k===2?.67:.86
          const sr=(k===0?r:1.15),sw=(k===0?w:.5)
          const dx=x+q*r*2*a,dy=y-q*r*2*b,ex=u+q*w*2*a,ey=z-q*w*2*b
          c.globalAlpha=k===0?1:[0,.82,.65,.38][k]
          shape(c,wash,dx-a*sr,dy+b*sr,dx+a*sr,dy-b*sr,ex+a*sw,ey-b*sw,ex-a*sw,ey+b*sw)
          if(k===0) {
            disk(c,x,y,r*.5,wash);disk(c,u,z,w*.5,wash)
          } else if(l>25) {
            rect(c,dx+q*4,dy+q*6,1.2,2,wash)
          }
        }
      }
    }
    c.globalAlpha=1
    c.rotate(.105)
    rect(c,264,49,25,30,'#d93420');rect(c,266,51,21,26,'#6f1a1a');rect(c,267,52,19,24,'#d93420')
    text(c,'忍',276,64,17,paper,'center',serif)
    c.restore()
    text(c,'C I N D E R    M O O N',207,226,15,gold,'center','Georgia,serif',600)
    rect(c,79,225,30,1,gold);rect(c,305,225,30,1,gold)
    star(c,109,226,4,.6,gold);star(c,305,226,4,.6,gold)
  }
  function backdrop(c,img,t,title,contrast) {
    rect(c,0,0,960,540,ink)
    if(img?.width) c.drawImage(img,0,0,960,540)
    if(!title)rect(c,0,0,960,540,contrast?'#020914f5':'#020c1bdc')
    else {
      const g=c.createLinearGradient(0,0,456,0)
      g.addColorStop(0,'#030c19a6');g.addColorStop(.68,contrast?'#030c19d6':'#030c1959')
      g.addColorStop(1,'#030c1900');rect(c,0,0,456,540,g)
    }
    if(contrast)return
    for(let j=0;j<52;j++){
      const x=(j*211+t*(11+j%13))%1030-30,y=553-((t*(10+j%9)+j*67)%574)
      const r=1.2+(j%3)*.5
      c.globalAlpha=.55+.32*Math.sin(t*1.8+j)
      if(j%6===0)halo(c,x,y,10,'#ff6f4380')
      shape(c,j%2?'#ff7452':'#ffd792',x-r,y+r,x+r,y-r*2,x+r*.7,y+r)
    }
    c.globalAlpha=1
  }
  function key(c,label,x,y,w,accent=gold){
    rect(c,x,y-12,w,26,accent)
    rect(c,x+1,y-11,w-2,22,ink)
    text(c,label,x+w/2,y,16,accent,'center',sans,700,w-6)
  }
  function button(c,b,on,t,contrast) {
    const {x,y,w,h,label}=b
    const a=x+w/2,v=y+h/2
    if(on){
      strip(c,x,y+1,w,h-2,contrast?'#ffe483':'#992222')
      if(!contrast)strip(c,x+5,y+5,w-12,h-10,'#bf341dda')
      star(c,x+31,v,12,t*.58,contrast?ink:paper)
      shape(c,contrast?ink:gold,x+w-38,v-5,x+w-28,v,x+w-38,v+5)
    }else{
      shape(c,contrast?'#020713':'#071426db',x,y+h-3,x+10,y+2,x+w,y+2,x+w-10,y+h-3)
      rect(c,x+12,y+h-3,w-24,1,contrast?'#ffe483':'#bc985978')
    }
    text(c,label,a,v+1,22,on&&contrast?ink:on||contrast?'#fff':paper,'center',serif,800,w-84)
  }
  function heading(c,sub,title,y=72) {
    text(c,sub,480,y-36,13,gold,'center','Georgia,serif')
    text(c,title,480,y,33,paper,'center',serif,900)
    for(const d of [-1,1]){
      rect(c,480+d*110,y,d*96,1,'#b7844c')
      star(c,480+d*104,y,6,.28,gold)
    }
  }
  function checkpoint(n){
    return ['本幕起点','第一座灯门','第二座灯门'][n] || '本幕起点'
  }
  function home(c,m,touch) {
    logo(c)
    rect(c,567,27,192,32,'#071427eb')
    rect(c,567,27,3,32,jade)
    text(c,'二轮 RC1  ·  独立存档',663,43,16,jade,'center',sans,700,178)
    const {best,resume}=m.save
    if(best>0)text(c,'最高分   '+String(best).padStart(7,'0'),207,resume?35:463,16,gold,'center',sans,700,258)
    if(resume){
      const stage=R.levels[resume.stage].name,hero=R.heroes[resume.hero].name
      text(c,hero+'  ·  '+stage+'  ·  '+checkpoint(resume.checkpoint),207,473,16,jade,'center',sans,600,296)
    }
    if(touch)text(c,'轻触菜单选项即可确认',207,509,17,mist,'center',sans,600)
    else{
      key(c,'↑  ↓',82,507,52);text(c,'选择',146,507,16,paper,'left',sans)
      key(c,'Enter',205,507,64);text(c,'确认',281,507,16,paper,'left',sans)
    }
    if(m.volatile){
      rect(c,740,491,195,34,ink)
      text(c,'进度仅在本次会话有效',837,508,16,paper,'center',sans)
    }
  }
  function stages(c,m) {
    heading(c,'S T A G E    S E L E C T','选择起点',80)
    const stage=m.buttons[m.selected]?.id.startsWith('stage') && R.levels[m.selected]
    text(c,stage ? stage.subtitle : '返回上一页',480,122,18,mist,'center',serif)
    for(let i=m.save.unlocked+1;i<3;i++){
      const y=184+70*i
      rect(c,312,y-20,336,40,'#081320cd')
      text(c,'通过上一幕后解锁  ·  '+R.levels[i].name,480,y,16,mist,'center',sans,500)
    }
    text(c,'选关从零分开始'+(m.save.resume?'，确认忍者后将替换续关记录。':'。'),480,389,17,gold,'center',sans,600)
  }
  // 角色说明由角色模块提供。优先在靠近中间的逗号处分行。
  function styleLines(style){
    const line=style.replace(/。$/,'')
    const cuts=Array.from(line.matchAll(/[，。；]/g),m=>m.index)
    const cut=cuts.sort((a,b)=>Math.abs(a-line.length/2)-Math.abs(b-line.length/2))[0]
    if(cut!=null)return [line.slice(0,cut),line.slice(cut+1)]
    if(line.length<=13)return [line]
    const mid=Math.ceil(line.length/2)
    return [line.slice(0,mid),line.slice(mid)]
  }
  function roster(c,m,t,touch){
    heading(c,'C H O O S E    Y O U R    S H I N O B I','选择忍者',62)
    const {contrast}=m.save.opts
    for(let i=0;i<3;i++){
      const b=m.buttons[i], h=R.heroes[i],a=b.x+b.w/2,on=i===m.selected
      const color=contrast?gold:['#ff9675',jade,gold][i]
      c.save();c.translate(a,b.y)
      shape(c,on?gold:contrast?mist:'#526278',-121,10,-111,0,121,0,121,308,111,318,-121,318)
      const edge=on?3:1
      shape(c,on?'#102136':'#081524',-121+edge,11,-110,edge,121-edge,edge,121-edge,307,110,318-edge,-121+edge,318-edge)
      if(!contrast){
        const g=c.createLinearGradient(0,0,0,245)
        g.addColorStop(0,h.color+(on?'42':'1a'));g.addColorStop(1,h.color+'00')
        rect(c,-115,4,231,240,g)
      }
      const role=['连射','贯穿','近战'][i]
      rect(c,-109,13,49,25,on?gold:'#20374e')
      text(c,role,-85,26,16,on?ink:paper,'center',sans)
      text(c,'生命 '+h.hp,108,26,16,paper,'right',sans)
      c.save()
      disk(c,0,94,63,color+'22')
      c.strokeStyle=color+'88';c.lineWidth=1;c.beginPath();c.arc(0,94,68,.4,5.65);c.stroke()
      c.translate(0,161);c.scale(1.94,1.94)
      c.imageSmoothingEnabled=false
      R.actor(c,{x:0,y:0,w:32,h:64,hp:h.hp,maxHp:h.hp,hero:i,dir:1,aim:0,grounded:true,vx:0,vy:0,attack:0,cast:0,hurt:0,inv:0,dash:0},on?t:0,m.save.opts)
      c.restore()
      if(on){
        strip(c,-92,170,184,38,contrast?'#ffe483':'#95221c')
        star(c,-58,189,9,t*.75,contrast?ink:gold)
        star(c,58,189,9,t*.75,contrast?ink:gold)
      }
      text(c,h.name,0,189,27,on&&contrast?ink:paper,'center',serif,900)
      text(c,h.weapon+'  ·  '+h.skill,0,229,17,color,'center',sans,700,216)
      rect(c,-87,247,174,1,'#63738a')
      const lines=styleLines(h.style)
      lines.forEach((line,j)=>text(c,line,0,lines.length===1?280:268+j*24,16,contrast?'#fff':mist,'center',sans,500,220))
      c.restore()
    }
    const note=m.save.resume?'确认忍者后将替换续关记录':'向右推进，击破悬空机关，穿过灯门记录进度'
    text(c,R.levels[m.fromStage].name+'    /    '+note,480,459,17,m.save.resume?gold:mist,'center',sans,600,834)
    if(touch)text(c,'轻触忍者卡片，立即出发',480,503,19,gold,'center',sans)
    else{
      key(c,'←  →',320,502,60);text(c,'切换忍者',393,502,17,paper,'left',sans)
      key(c,'Enter',492,502,68);text(c,m.selected===3?'返回':'立即出发',574,502,17,paper,'left',sans)
    }
  }
  // 指南图例与关卡中的形状相呼应，颜色之外也能辨认。
  function sign(c,x,y,id) {
    c.save();c.translate(x,y)
    if(id===0){
      disk(c,0,0,17,gold);disk(c,0,0,15,'#781d26');disk(c,0,0,11,ink)
      shape(c,paper,-12,0,0,-7,12,0,0,7);disk(c,0,0,5,ink);disk(c,0,0,3,'#ff5b3b')
    }else if(id===1){
      shape(c,gold,-19,-14,0,-12,19,-14,15,-8,-15,-8)
      rect(c,-15,-5,30,3,gold)
      for(const d of [-1,1]){
        rect(c,11*d-2,-9,4,25,'#ff7857')
        rect(c,5*d-2,-2,4,8,jade)
      }
    }else if(id===2){
      shape(c,gold,-16,-15,-4,-8,4,-8,16,-15,11,2,6,12,0,16,-6,12,-11,2)
      shape(c,'#701b28',-12,-9,0,-4,12,-9,4,10,0,13,-4,10)
      for(const d of [-1,1])shape(c,paper,d*8,-3,d*2,0,d*3,3,d*7,1)
    }else if(id===3){
      disk(c,0,0,11,gold);disk(c,0,0,9,'#f5a42a')
      rect(c,-4,-4,8,8,'#733823');rect(c,-3,-3,6,6,ink)
    }else{
      shape(c,id===4?'#ff7857':jade,0,-15,13,0,0,15,-13,0)
      shape(c,ink,0,-12,10,0,0,12,-10,0)
      if(id===4){rect(c,-2,-7,4,14,paper);rect(c,-7,-2,14,4,paper)}
      else shape(c,jade,4,-10,-6,1,-1,1,-4,10,6,-2,1,-2)
    }
    c.restore()
  }
  const controls=[
    ['A D  /  ← →','←   →','左右移动，向右推进'],
    ['W S  /  ↑ ↓','↑   ↓','上下瞄准'],
    ['空格  /  K','跳','起跳，空中再按可二段跳'],
    ['↓  +  跳跃','↓  +  跳','向下穿过高台'],
    ['Esc  /  P','右上角 Ⅱ','暂停或继续'],
    ['J','攻','按住连续攻击，自动微调瞄准'],
    ['L  /  Shift','冲','向前冲刺，短暂无敌'],
    ['I','奥义','能量满且冷却结束时施放'],
    ['M','游戏设置','切换静音'],
    ['游戏设置','游戏设置','可开启辅助模式、自动开火']
  ]
  function guide(c,touch,contrast) {
    heading(c,'F I E L D    M A N U A L','操作指南',59)
    for(const [i,[keyboard,pad,explanation]] of controls.entries()){
      const x=i<5?51:489,y=112+i%5*43
      rect(c,x,y-19,420,38,contrast?'#01070d':'#0d2036fa')
      key(c,touch?pad:keyboard,x+8,y,120)
      const action=touch&&i===4?'暂停，点「继续战斗」恢复':explanation
      text(c,action,x+144,y,17,contrast?'#fff':paper,'left',sans,600,267)
    }
    rect(c,52,323,856,1,'#937248')
    const tasks=['击破机关解除封锁','穿过灯门保存进度','击败头目过关']
    const items=['铜钱加分','十字恢复生命','闪电补充能量']
    for(let i=0;i<3;i++){
      const x=120+i*288
      sign(c,x,357,i)
      text(c,tasks[i],x+31,358,18,paper,'left',sans,700,202)
      if(i<2)shape(c,gold,x+207,352,x+219,358,x+207,364)
      sign(c,x,407,i+3)
      text(c,items[i],x+31,408,17,i===2?jade:gold,'left',sans,600)
    }
  }
  function objective(s){
    if(s.bossActive)return '击败头目，留意蓄势预警'
    if(s.siege)return '击破悬空机关，解除前方封锁'
    if(s.siegeDone && !s.checkpoint)return '封锁解除，向右穿过第一座灯门'
    if(!s.checkpoint)return '向右推进，击破悬空机关'
    if(s.checkpoint<s.level.checkpoints.length)return '穿过第二座灯门，记录进度'
    return '向右进入决战场地，击败头目'
  }
  function pause(c,m,touch){
    const s=m.game,exit=m.buttons[m.selected]?.id==='home'
    heading(c,'P A U S E','暂 停',86)
    text(c,s.level.name+'    /    '+R.heroes[s.hero].name+'    /    生命 '+s.p.hp+' / '+s.p.maxHp,480,132,18,paper,'center',sans)
    text(c,objective(s),480,177,18,gold,'center',sans)
    rect(c,309,429,342,1,'#906e47')
    text(c,'续关位置  ·  '+checkpoint(s.checkpoint)+'     /     积分 '+s.saveScore,480,454,17,jade,'center',sans,600,443)
    const hint=exit?'返回标题后将从上述位置和积分继续':touch?'轻触「继续战斗」返回战场':'Esc  /  P  继续战斗'
    text(c,m.volatile?'进度仅在本次会话有效':hint,480,488,16,exit||m.volatile?gold:mist,'center',sans,600)
  }
  function result(c,m,touch){
    const {game:s,save}=m,win=m.page==='clear',end=win&&s.stage===2
    heading(c,end?'C I N D E R    M O O N':win?'S T A G E   C L E A R':'T R Y   A G A I N',end?'三关尽破':win?'破 关':'力 竭',108)
    const line=win?end?'天守的战火熄灭了，山城的第一盏灯正迎着晨光亮起。':s.level.name+'   ·   '+s.level.subtitle:
      '从'+checkpoint(s.checkpoint)+'重试，积分恢复为 '+s.saveScore
    text(c,line,480,163,18,paper,'center',serif,700,476)
    for(const [i,n] of [s.kills,s.score,save.best].entries()){
      const x=329+i*151
      text(c,['本幕击破','总分','最高分'][i],x,209,16,mist,'center',sans,600)
      text(c,String(n),x,240,22,gold,'center',sans,800,143)
      if(i!==2)rect(c,x+75,203,1,43,'#83684a')
    }
    const next=win?(end?'已解锁全部章节，可自由选择起点':'下一幕  ·  '+R.levels[s.stage+1].name):
      (touch?'按「冲」':'按 L')+' 可短暂避伤，设置中可开启辅助模式'
    text(c,next,480,439,17,mist,'center',sans,600,469)
    if(m.volatile)text(c,'进度仅在本次会话有效',480,475,16,gold,'center',sans)
  }
  function overlay(c,m,contrast) {
    const {page,save}=m
    if((page==='dead'||page==='clear') && !save.opts.reduce) {
      const f=Math.min(1,m.resultAge/.52)
      const col=page==='clear'?'#ffbc42':'#c72e39'
      c.save();c.globalAlpha=1-f
      halo(c,480,270,240+440*f,col+'70')
      c.restore()
    }
    const card=['pause','dead','clear'].includes(page)
    rect(c,0,0,960,540,contrast?'#01060eef':card?'#020b19b8':'#020b19ed')
    // 遮住暂停时可能留在战场左上的引导，其余区域保留场景轮廓。
    const shade=c.createLinearGradient(0,0,0,230)
    shade.addColorStop(0,'#030b18e6');shade.addColorStop(.66,'#030b18d9');shade.addColorStop(1,'#030b1800')
    rect(c,0,0,960,230,shade)
    // 居中面板隔离仍在背后的关卡标题。
    if(card){
      for(let i=0;i<2;i++){
        const w=264-i,y=26+i
        shape(c,i?ink:contrast?gold:'#ad854f',480-w+16,y,480+w,y,480+w,540-y-16,480+w-16,540-y,480-w,540-y,480-w,y+16)
      }
    }
  }
  R.menu=(c,m,images,t)=>{
    const {page,save,game}=m,{contrast,reduce}=save.opts
    c.save()
    try{
      if(page==='dojo'){R.dojoDraw(c,m,images,reduce?0:t);return}
    if(page==='playing'){
      R.world(c,game,images)
      if(m.practice)R.practiceLabel(c,game)
      return
    }
      const touch=c.canvas?.ownerDocument?.documentElement?.dataset?.touch==='true'
      if(reduce)t=0
      const inGame=game && !['home','heroes','stages'].includes(page)
      if(inGame){R.world(c,game,images);overlay(c,m,contrast)}
      else backdrop(c,images.title,t,page==='home',contrast)
      if(page==='home')home(c,m,touch)
      else if(page==='heroes')roster(c,m,t,touch)
      else if(page==='stages')stages(c,m)
      else if(page==='guide')guide(c,touch,contrast)
      else if(page==='options')heading(c,'O P T I O N S','游戏设置')
      else if(m.practice&&['pause','dead','clear'].includes(page))R.practiceSummary(c,m)
      else if(page==='pause')pause(c,m,touch)
      else result(c,m,touch)
      if(page==='clear'||page==='dead'){
        text(c,'方向键选择 · 空格或 Enter 确认 · 可点选 · J 不确认',480,m.practice?455:408,17,gold,'center',sans,600,460)
      }
      m.buttons.forEach((b,i)=>{
        if(page==='home'&&b.id==='dojo'){R.dojoLink(c,b,i===m.selected);return}
        if(b.id.startsWith('hero'))return
        if(b.id==='back' && page==='heroes'){
          if(i===m.selected)strip(c,b.x,b.y+6,b.w,40,contrast?gold:'#96291b')
          text(c,'←  返回',b.x+b.w/2,b.y+b.h/2,17,i===m.selected&&contrast?ink:paper,'center',sans)
          return
        }
        button(c,b,i===m.selected,t,contrast)
      })
    }finally{ c.restore() }
  }
})()
