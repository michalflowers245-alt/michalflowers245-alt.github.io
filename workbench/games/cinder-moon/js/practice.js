// Practice is reachable from the title without unlocking or replacing a campaign.
;(() => {
  'use strict'
  const R=globalThis.R,{rect,shape,disk,text,serif}=R.draw
  const gold='#ffcf84',white='#fff4d9',cool='#80f5db',ink='#081526',edge='#516373'
  const font='"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif'
  const entry=['关卡起点','第一灯门','头目决战']
  const bosses=['铁面门将','雾隐傀师','炽月将军']
  R.dojoButtons=preset=>{
    const buttons=[]
    for(let i=0;i<3;i++)buttons.push({id:'fighter',label:R.heroes[i].name+'，'+R.heroes[i].weapon,index:i,x:65+i*282,y:96,w:266,h:136})
    for(let i=0;i<3;i++)buttons.push({id:'chapter',label:R.levels[i].name,index:i,x:65+i*282,y:247,w:266,h:98})
    for(let i=0;i<3;i++)buttons.push({id:'train',label:'从'+entry[i]+'开始练习',index:i,x:65+i*282,y:380,w:266,h:70})
    buttons.push({id:'back',label:'返回标题',x:17,y:17,w:109,h:49})
    return buttons
  }
  function frame(c,x,y,w,h,on,chosen,contrast){
    const base=contrast?'#000000':ink
    rect(c,x,y,w,h,on?gold:chosen?cool:edge)
    rect(c,x+2,y+2,w-4,h-4,base)
    if(on || chosen) {
      rect(c,x+3,y+3,4,h-6,on?gold:cool)
      rect(c,x+7,y+3,w-10,h-6,on?'#ffbc521a':'#40ffdc15')
    }
    if(chosen)shape(c,cool,x+w-23,y,x+w,y,x+w,y+23)
  }
  R.dojoLink=(c,b,on)=>{
    c.save()
    const {x,y,w,h}=b
    rect(c,x,y,w,h,on?'#ffdfa0':'#0b152bf0')
    rect(c,x,y,w,2,gold);rect(c,x,y+h-2,w,2,gold)
    rect(c,x+13,y+11,29,28,on?ink:'#b93525')
    text(c,'T',x+27,y+26,18,white,'center','Georgia,serif')
    text(c,'练习场',x+97,y+26,21,on?ink:white,'center',serif,900)
    c.restore()
  }
  R.dojoDraw=(c,m,images,t)=>{
    const {buttons,selected,preset}=m
    const thumb=images[R.levels[preset.stage].theme]
    c.save()
    rect(c,0,0,960,540,ink)
    if(thumb?.width)c.drawImage(thumb,0,0,960,540)
    rect(c,0,0,960,540,'#020c1bdc')
    text(c,'练 习 场',480,34,32,white,'center',serif,900)
    text(c,'自由选人、选关与起点   ·   本场不写入战役存档',480,70,16,cool,'center',font)
    text(c,'←  返回',65,42,19,selected===9?gold:white,'center',font)
    for(let j=0;j<9;j++){
      const {x,y,w,h,index:i}=buttons[j],on=j===selected
      const chosen=j<3?i===preset.hero:j<6?i===preset.stage:false
      frame(c,x,y,w,h,on,chosen,m.save.opts.contrast)
      if(j<3){
        const hero=R.heroes[i]
        disk(c,x+69,y+69,46,hero.color+'28')
        c.save()
        c.translate(x+70,y+114);c.scale(1.38,1.38);c.imageSmoothingEnabled=false
        R.actor(c,{hero:i,x:0,y:0,w:32,h:64,hp:hero.hp,maxHp:hero.hp,dir:1,vx:0,vy:0,grounded:true},t,m.save.opts)
        c.restore()
        text(c,hero.name,x+181,y+37,27,white,'center',serif,900)
        text(c,hero.weapon,x+181,y+72,17,gold,'center',font)
        text(c,hero.skill,x+181,y+101,16,'#c9dbed','center',font)
      } else if(j<6){
        const scene=R.levels[i],img=images[scene.theme]
        if(img?.width)c.drawImage(img,img.width*.25,0,img.width*.45,img.height*.8,x+12,y+9,99,h-18)
        text(c,scene.name,x+184,y+35,21,white,'center',serif,900)
        text(c,bosses[i],x+184,y+65,15,gold,'center',font)
      } else {
        if(on)rect(c,x+3,y+3,w-6,h-6,m.save.opts.contrast?'#000':'#af2d20')
        text(c,(on?'▶  ':'')+entry[i],x+w/2,y+h/2,23,on?white:gold,'center',serif,900)
      }
    }
    text(c,R.heroes[preset.hero].name+'   /   '+R.levels[preset.stage].name+'     ·     '+R.heroes[preset.hero].style,480,483,17,white,'center',font,600,880)
    const touch=c.canvas?.ownerDocument?.documentElement?.dataset?.touch==='true'
    text(c,touch?'点选忍者和关卡，再轻触下方任一起点出发':'方向键选择    ENTER 确认    ESC 返回    /    也可直接点选',480,517,14,'#b9cfdb','center',font,500)
    c.restore()
  }
})()

;(() => {
  'use strict'
  const R=globalThis.R,{rect,text,serif}=R.draw
  const light='#fff4d9',gold='#ffcf84',teal='#80f5db',ink='#081526'
  const font='"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif'
  R.practiceLabel=(c,s)=>{
    c.save()
    rect(c,666,83,122,27,ink)
    rect(c,666,83,3,27,teal)
    text(c,'练习 · 不存档',728,97,15,teal,'center',font)
    c.restore()
  }
  R.practiceSummary=(c,m)=>{
    const s=m.game,paused=m.page==='pause',won=m.page==='clear'
    const hero=R.heroes[s.hero]
    const label=paused?'练习暂停':won?'练习完成':'再试一次'
    const entry=['关卡起点','第一灯门','头目决战'][m.preset.checkpoint]
    text(c,'P R A C T I C E',480,65,14,gold,'center','Georgia,serif')
    text(c,label,480,102,32,light,'center',serif,900)
    text(c,hero.name+'   /   '+s.level.name+'   /   '+entry,480,148,18,gold,'center',font)
    text(c,'练习不写入战役进度、最高分或设置',480,486,16,teal,'center',font)
    if(paused){
      text(c,'生命 '+s.p.hp+' / '+s.p.maxHp+'     奥义 '+Math.floor(s.p.energy)+'%',480,179,16,light,'center',font)
    } else {
      text(c,'本场击破    '+s.kills+'        本场得分    '+s.score,480,192,19,light,'center',font)
      text(c,hero.style,480,231,16,teal,'center',font,500,456)
    }
  }
})()
