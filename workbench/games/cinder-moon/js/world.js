;(() => {
  'use strict'
  const R=globalThis.R, TAU=Math.PI*2, ink='#071122', paper='#fff3d7'
  function rect(c,x,y,w,h,col){
    c.fillStyle=col; c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))
  }
  function shape(c,color,...v){
    c.fillStyle=color;c.beginPath();c.moveTo(v[0],v[1])
    for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1])
    c.closePath();c.fill()
  }
  function disk(c,x,y,r,col){
    c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill()
  }
  function halo(c,x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
    rect(c,x-r,y-r,2*r,2*r,g)
  }
  function text(c,str,x,y,size,color,align='center',face='"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif',weight=700,max=940) {
    c.textAlign=align;c.textBaseline='middle';c.fillStyle=color
    c.font=weight+' '+size+'px '+face
    c.fillText(str,x,y,max)
  }
  const serif='"Songti SC","STSong","Noto Serif CJK SC",serif'
  R.draw={rect,shape,disk,halo,text,serif}
  function lamp(c,x,y,lit=true,teal=false) {
    c.save();c.translate(x,y)
    const core=teal?'#b9fff7':'#ffe19c', outer=teal?'#279a91':'#d94425'
    if(lit)halo(c,0,1,38,teal?'#59fff765':'#ff82235f')
    rect(c,-1,-19,2,14,ink);rect(c,-6,-13,12,26,ink)
    rect(c,-9,-9,18,18,ink);rect(c,-8,-8,16,16,lit?outer:'#474859')
    rect(c,-6,-10,12,20,lit?outer:'#525a65');rect(c,-4,-9,8,18,lit?core:'#868686')
    for(let i=-6;i<10;i+=4)rect(c,-8,i,16,1,'#501b3377')
    rect(c,-2,13,4,7,lit?outer:'#687379');rect(c,-4,20,8,1,core)
    c.restore()
  }
  function gate(c,x,y,on,t,stage) {
    c.save();c.translate(x,y)
    const col=['#ab3f32','#2c6260','#732a3c'][stage]
    for(const d of [-1,1]) {
      rect(c,d*66-9,-174,18,180,ink);rect(c,d*66-7,-166,12,145,col)
      rect(c,d*66-7,-166,3,145,'#ee8d5666');rect(c,d*66-11,-40,22,5,ink)
      rect(c,d*66-12,-26,24,26,'#202234');rect(c,d*66-12,-26,24,3,'#8e6850')
    }
    rect(c,-91,-152,182,10,ink);rect(c,-89,-151,178,5,col)
    shape(c,ink,-108,-186,-67,-178,67,-178,108,-186,98,-166,-98,-166)
    rect(c,-93,-170,186,6,col);rect(c,-92,-171,184,2,'#c1895a')
    rect(c,-14,-174,28,40,'#bc8756');rect(c,-12,-172,24,36,ink)
    text(c,'灯',0,-152,17,on?'#82ffe1':'#ffe4a9','center',serif)
    for(let j=-54;j<=54;j+=3)rect(c,j,-122-j*j/200,4,2,'#967251')
    for(let j=-40;j<=40;j+=20) {
      const a=-121-j*j/200
      rect(c,j,a,5,7,'#ffead0');rect(c,j-2,a+6,5,6,'#cead96');rect(c,j,a+11,4,5,'#ffead0')
    }
    for(const d of [-1,1])lamp(c,d*44,-123+Math.round(Math.sin(t*2)*2),true,on)
    if(on)halo(c,0,-60,76,'#43ffb426')
    c.restore()
  }
  function pennant(c,x,y,t,stage){
    c.save();c.translate(x,y)
    rect(c,0,-145,5,150,ink);rect(c,0,-141,1,136,'#bf7452')
    shape(c,'#c99b60',2,-161,6,-147,2,-142,-2,-147)
    rect(c,-6,-138,48,4,ink)
    const f=['#9d3429','#206564','#84263f'][stage]
    for(let j=0;j<86;j+=2){
      const off=8+Math.round(Math.sin(j/20+t*2)*j/22)
      rect(c,off,j-134,30,2,f)
      rect(c,off+2,j-134,1,2,'#df9b61');rect(c,off+27,j-134,1,2,'#df9b61')
      if(j>60 && j%6)rect(c,off+14,j-134,1,2,'#462535')
    }
    shape(c,'#f8c77f',23,-118,33,-106,23,-94,13,-106);shape(c,f,23,-113,28,-106,23,-99,18,-106)
    c.restore()
  }
  function ground(c,b,cam,stage) {
    const x=b.x,y=b.y,w=b.w,teal=stage===1
    const a=Math.max(x,cam-120), end=Math.min(x+w,cam+1080)
    // Rail posts and the underside of the suspended causeway.
    c.save();c.beginPath();c.rect(x,y-65,w,190);c.clip()
    rect(c,x,y-29,w,4,'#131426');rect(c,x,y-51,w,8,'#0c1728')
    rect(c,x,y-52,w,2,teal?'#5d8e83':'#a85843');rect(c,x,y-49,w,3,teal?'#355252':'#592b2e')
    rect(c,x,y,w,120,'#070e1a')
    for(let i=x+20+Math.floor((a-x)/92)*92;i<end;i+=92) {
      rect(c,i-5,y-61,10,67,'#0a1020');rect(c,i-4,y-58,2,56,teal?'#3c5b60':'#663436')
      rect(c,i-7,y-59,14,4,'#0c1324');rect(c,i-5,y-63,10,4,'#d28957')
      rect(c,i-3,y-65,6,2,'#ffd793')
      rect(c,i-12,y+14,24,105,'#1c2539');rect(c,i-10,y+22,4,80,'#283549')
      rect(c,i+7,y+10,3,86,'#101528')
      shape(c,'#1e2a40',i+8,y+56,i+8,y+75,i+60,y+22,i+43,y+22)
      shape(c,'#253249',i+12,y+54,i+12,y+58,i+49,y+21,i+45,y+21)
      rect(c,i-16,y+38,32,11,'#202434');rect(c,i-16,y+38,32,2,'#4d4852')
      rect(c,i-3,y+41,5,5,'#917055');rect(c,i-2,y+42,2,2,'#ffd486')
    }
    rect(c,x,y+13,w,18,teal?'#344757':'#492e34')
    rect(c,x,y+17,w,2,teal?'#162335':'#271d2a')
    rect(c,x,y+28,w,4,'#151323')
    for(let i=x+Math.floor((a-x)/47)*47;i<end;i+=47) {
      rect(c,i,y,46,12,teal?'#699894':'#c1815a')
      rect(c,i,y,46,3,teal?'#c0f5d4':'#ffe3a0');rect(c,i,y+9,45,4,teal?'#324953':'#734037')
      rect(c,i+5,y+5,27,2,'#27122255');rect(c,i+12,y+6,25,1,'#ffffee44')
      rect(c,i+40,y+6,3,3,'#302236')
      rect(c,i+8,y+21,33,2,'#ffbb8d26')
    }
    for(const v of [x,x+w-13]) {
      rect(c,v,y+2,13,106,'#242236');rect(c,v,y+2,13,4,'#ffca77')
      for(let j=0;j<3;j++) rect(c,v+4,y+11+17*j,4,4,'#aa7952')
    }
    c.restore()
  }
  function ledge(c,b,cam,stage){
    const {x,y,w,h,kind}=b
    const roof=kind==='roof',stone=kind==='stone'
    c.save();c.translate(x,y)
    if(roof) {
      for (const d of [0,w-18]) {
        shape(c,ink,d+1,2,d+18,2,d===0?-7:w+8,-12,d===0?-6:w+6,-3)
      }
    }
    rect(c,0,2,w,h,ink);rect(c,10,h,w-20,5,roof?'#733439':'#352332')
    rect(c,0,0,w,3,stage===1?'#b3ffe6':'#ffdc8c')
    for(let j=0;j<w;j+=24){
      let width=Math.min(w-j,23)
      rect(c,j,3,width,h-5,stone?'#52647a':roof?'#2c415c':'#874934')
      rect(c,j+1,3,width-2,3,stone?'#8795a0':roof?'#6a91a4':'#dc8651')
      rect(c,j+2,h-5,Math.max(0,width-5),2,stone?'#303d4e':roof?'#0d1c35':'#5f3533')
      if(roof && width>6) {
        rect(c,j+1,3,6,h-4,'#19253e');rect(c,j+1,3,2,h-4,'#7398ab')
        rect(c,j+1,h-6,5,4,'#b5ac88')
      }
    }
    for(let j=14;j<w-10;j+=90){
      rect(c,j,0,7,h+5,'#1c2130');rect(c,j+1,0,4,4,'#ffdd88');rect(c,j+2,7,3,3,'#a26942')
      shape(c,ink,j-7,h+4,j+13,h+4,j,h+14)
    }
    if(roof || w>=285) lamp(c,w-30,h+20)
    c.restore()
  }
  // Bright, continuous footing. The striped corner only appears at a gap,
  // never at the join between ground tiles or at the level boundary.
  function footing(c,b,s){
    const {x,y,w,kind}=b, high=s.opts.contrast, floor=kind==='ground'
    if(high){
      rect(c,x,y-2,w,8,ink)
      rect(c,x,y,w,4,'#ffffff')
    } else if(!floor){
      rect(c,x,y-2,w,2,ink)
      rect(c,x,y,w,1,paper)
    }
    if(!floor){
      for(const edge of [x,x+w-8]){
        rect(c,edge,y+3,8,7,ink)
        rect(c,edge+1,y+3,6,4,high?paper:'#ffe399')
      }
      return
    }
    for(const side of [-1,1]){
      const edge=side<0?x:x+w
      if(edge<=0 || edge>=s.level.width || edge<s.cam-30 || edge>s.cam+990)continue
      if(s.level.platforms.some(q=>q!==b && q.kind==='ground' && q.y===y &&
        (side<0?q.x+q.w===edge:q.x===edge)))continue
      c.save();c.translate(edge,y);c.scale(-side,1)
      rect(c,0,-3,18,46,ink)
      rect(c,1,-2,16,5,high?'#ffffff':'#ffce6b')
      rect(c,1,4,3,39,high?paper:'#ff8b4d')
      for(let j=0;j<3;j++) {
        const v=6+j*11
        shape(c,high?'#fff884':'#ffb663',6,v,15,v+5,15,v+10,6,v+5)
      }
      c.restore()
    }
  }
  function item(c,b,t,opts) {
    const x=b.x,y=b.y+(opts.reduce?0:Math.round(3*Math.sin(t*3.3+b.x*.05)))
    c.save();c.translate(x,y)
    if(b.type==='coin') {
      if(!opts.reduce && !opts.contrast)c.scale(.7+.3*Math.abs(Math.cos(t*2+b.x*.008)),1)
      if(opts.contrast){
        rect(c,-10,-9,20,18,ink);rect(c,-8,-11,16,22,ink)
      } else halo(c,0,0,20,'#ffac334d')
      rect(c,-8,-7,16,14,'#713326');rect(c,-6,-9,12,18,'#713326')
      rect(c,-7,-6,14,12,'#ffb427');rect(c,-5,-8,10,16,'#ffb427')
      rect(c,-5,-8,9,3,'#fff79e');rect(c,-7,-5,3,7,'#fff9c5')
      rect(c,-3,-3,6,6,'#9d4a21');rect(c,-2,-2,5,5,'#281924')
      rect(c,-2,4,6,2,'#ffe866')
    } else {
      const heal=b.type==='heal',col=heal?'#fe6645':'#4befdd'
      if(opts.contrast)shape(c,paper,0,-21,19,0,0,21,-19,0)
      else halo(c,0,0,33,col+'66')
      shape(c,ink,0,-18,16,0,0,18,-16,0);shape(c,col,0,-15,13,0,0,15,-13,0)
      shape(c,ink,0,-12,11,0,0,12,-11,0)
      if(heal){rect(c,-2,-7,4,14,paper);rect(c,-7,-2,14,4,paper)}
      else shape(c,col,4,-10,-6,1,-1,1,-4,10,6,-2,1,-2)
    }
    c.restore()
  }
  function background(c,s,t,image) {
    rect(c,0,0,960,540,['#693340','#376366','#211931'][s.stage])
    // Hold the distant scenery still when extra camera motion is disabled.
    const cam=s.opts.reduce?0:s.cam
    if(image?.width) {
      const w=Math.max(960,540*image.width/image.height)
      c.drawImage(image,-Math.round((w-960)*cam/s.level.arena),0,w,540)
    }
    const offset=(cam*.55)%515
    for(let i=-1;i<3;i++) {
      const x=i*515-offset
      if(s.stage===1) {
        for(let k=0;k<4;k++){
          const a=x+k*13-15
          for(let h=0;h<9;h++){
            const j=Math.round(a+(k-2)*h*2)
            rect(c,j,538-h*48,8,46,'#0a2e37bb')
            rect(c,j,539-h*48,2,43,'#44867877')
            rect(c,j-1,537-h*48,10,3,'#092a33af')
            if(h%2)shape(c,'#103840be',j,542-h*48,j+25,522-h*48,j+40,520-h*48)
          }
        }
      } else {
        const y=377+Math.round(12*Math.cos(i*2-Math.floor(cam*.55/515)*-2))
        rect(c,x-38,y+4,132,130,'#0c192a')
        shape(c,'#102035',x-52,y-10,x-15,y-14,x+26,y-42,x+85,y-14,x+114,y-10,x+107,y+6,x-46,y+6)
        for(let j=0;j<8;j++) rect(c,x-24+j*14,y+19,8,13,(j+1)%3?'#cb724260':'#152a3d')
      }
    }
    const shade=c.createLinearGradient(0,146,0,540)
    shade.addColorStop(0,'#060e2000');shade.addColorStop(.49,'#060e2038')
    shade.addColorStop(1,'#040c1af2')
    rect(c,0,146,960,394,shade)
    if(s.opts.contrast)rect(c,0,0,960,540,'#010518a0')
    if(s.opts.reduce || s.opts.contrast)return
    for(let i=0;i<32;i++){
      const x=((i*367+t*19-s.cam*(i%2?.25:.45))%1020+1020)%1020-30
      const y=(i*117+t*21+Math.cos(t*.7+i)*17)%515
      rect(c,x,y,2+i%4,2,s.stage===1?'#aaffa599':'#ff974da8')
    }
  }
  // Short cues for direction and height only. Their length is not a
  // prediction of travel distance, knockback, or the end of a charge.
  function pathHint(c,x,y,angle,length,strong,high){
    c.save();c.translate(Math.round(x),Math.round(y));c.rotate(angle)
    const fill=high?'#ffffff':'#ffbf83', edge=high?'#fff481':'#ff493b'
    if(strong)shape(c,'#f5353933',4,-11,length+17,-4,length+17,4,4,11)
    for(let d=12;d<length-8;d+=19){
      rect(c,d,-2,12,5,ink);rect(c,d+1,-1,10,high?3:2,fill)
    }
    for(let i=0;i<(strong?2:1);i++){
      const u=length+13*i
      shape(c,ink,u-7,-10,u+7,0,u-7,10,u-13,10,u-6,0,u-13,-10)
      shape(c,i?fill:edge,u-7,-7,u+4,0,u-7,7,u-10,7,u-4,0,u-10,-7)
    }
    c.restore()
  }
  function threat(c,e,high) {
    const a=e.ai, d=e.dir<0?-1:1, horizontal=d<0?Math.PI:0
    const x=Number.isFinite(a.x)?a.x:e.x+d*e.w*.4
    const y=Number.isFinite(a.y)?a.y:e.y-e.h*.56
    const aim=Number.isFinite(e.aim)?e.aim:horizontal
    switch(a.move){
      case 'rush': case 'thrust':
        pathHint(c,x,e.y-(e.boss?38:29),horizontal,e.boss?200:86,true,high)
        break
      case 'gate': case 'wave': case 'slam':
        pathHint(c,x,e.y-13,horizontal,148,true,high)
        if(a.move==='gate')pathHint(c,x,e.y-188,horizontal,148,true,high)
        if(a.power && a.move!=='slam')pathHint(c,x,e.y-13,horizontal+Math.PI,148,true,high)
        break
      case 'arrow': case 'quills': case 'fan':
        pathHint(c,x,y,aim,122,false,high)
        if(a.move==='quills')pathHint(c,x,y,aim-d*.23,96,false,high)
        if(a.move==='fan')for(const side of [-1,1]){
          pathHint(c,x,y,aim+side*(a.power ? .52 : .26),96,false,high)
        }
        break
      case 'ring':
        // A corona, intentionally schematic rather than a set of safe gaps.
        for(let i=0;i<8;i++){
          const angle=i*TAU/8
          pathHint(c,x+57*Math.cos(angle),y+57*Math.sin(angle),angle,30,false,high)
        }
    }
  }
  function rainMark(c,x,y,high){
    c.save();c.translate(Math.round(x),Math.round(y))
    const bright=high?'#ffffff':'#fff4c4',warn=high?'#fff481':'#ff4c39'
    rect(c,-24,-70,48,70,'#ff39372f')
    for(const side of [-1,1]){
      for(let j=0;j<4;j++){
        rect(c,side*23-2,-12-15*j,5,9,ink)
        rect(c,side*23-1,-11-15*j,3,7,warn)
      }
    }
    for(const dy of [-94,-83]){
      shape(c,ink,-12,dy-2,0,dy+3,12,dy-2,12,dy+5,0,dy+13,-12,dy+5)
      shape(c,dy===-94?warn:bright,-10,dy+1,0,dy+5,10,dy+1,10,dy+4,0,dy+10,-10,dy+4)
    }
    rect(c,-26,-7,52,9,ink)
    rect(c,-24,-5,48,5,warn);rect(c,-10,-5,20,2,bright)
    c.restore()
  }
  function hazards(c,s,enemies){
    const high=s.opts.contrast
    for(const e of enemies){
      if(e.type==='sentry'||!(e.telegraph>0)||!e.ai)continue
      if(e.ai.move!=='rain'){threat(c,e,high);continue}
      if(!Number.isFinite(e.ai.targetX))continue
      const n=e.ai.power?2:1
      for(let i=-n;i<=n;i++){
        const x=e.ai.targetX+i*112
        if(x>=s.level.arena&&x<=s.level.width)rainMark(c,x,e.y,high)
      }
    }
    // After release compute the descending crossing at torso height from
    // the actual trajectory. Assist changes both speed and gravity.
    for(const q of s.shots){
      if(q.team!=='e'||q.kind!=='rain'||!(q.gravity>0))continue
      const floor=enemies.find(e=>e.boss)?.y??s.level.spawn.y
      const v2=q.vy*q.vy+2*q.gravity*(floor-32-q.y)
      if(v2<0)continue
      const dt=(Math.sqrt(v2)-q.vy)/q.gravity
      if(dt>=0 && dt<=q.life+.001)rainMark(c,q.x+q.vx*dt,floor,high)
    }
  }
  function bolt(c,q,opts) {
    const {x,y,r,kind,color}=q
    c.save();c.translate(x,y);c.rotate(Math.atan2(q.vy,q.vx))
    if(q.team==='e'){
      // Always a round, dark-rimmed eye, even for the enemy's "arrow",
      // "wave" and "ring". The player's shots use open arcs or sharp tips.
      const high=opts.contrast, h=Math.max(r,5), tail=h+(opts.reduce?6:15)
      const hot=high?'#ff6488':'#ff4134',rim=high?'#ffffff':'#fff7cf'
      shape(c,ink,-tail-3,0,-3,-h-2,2,0,-3,h+2)
      shape(c,hot,-tail,0,-3,-h,2,0,-3,h)
      disk(c,0,0,h+(high?5:4),ink)
      disk(c,0,0,h+2,rim)
      disk(c,0,0,h,high?ink:'#971635')
      disk(c,0,0,h-1,hot)
      disk(c,h*.22,0,Math.max(2,h*.4),ink)
    } else if(['ring','slash','wave'].includes(kind)) {
      const a=kind==='ring'?Math.PI:1.34
      for(const [col,w] of [[color+'70',11],[color,5],[paper,2]]) {
        c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(0,0,r,-a,a);c.stroke()
      }
      if(kind!=='ring')shape(c,color+'aa',-2,-r,r,0,-2,r,r*.55,0)
    } else {
      const n=kind==='thunder'?138:kind==='arrow'?58:kind==='feather'?46:34
      if(opts.contrast)shape(c,ink,-n,0,0,-r-2,r+12,0,0,r+2)
      shape(c,color+'7c',-n,0,0,-r,5,0,0,r)
      if(kind==='feather'){
        for(const side of [-1,1]){
          shape(c,color,-36,side*r,-14,side*r*.8,0,0,-16,0)
          shape(c,'#ffdc8c',-23,side*r,-9,side*r*.7,-1,0)
        }
      }
      if(kind==='arrow'){
        for(const side of [-1,1])shape(c,color,-46,side*6,-31,side*5,-22,0,-34,0)
      }
      shape(c,color,-n*.7,0,0,-r*.5,r+8,0,0,r*.5)
      shape(c,paper,-9,-r*.5,r+9,0,-9,r*.5,-5,0)
      if(kind==='kunai') {rect(c,-16,-1,10,3,'#080e20');rect(c,-18,-3,4,6,paper)}
      if(kind==='thunder'){
        shape(c,paper,-136,-10,-64,0,-80,-8,10,0,-77,7,-57,11)
        shape(c,color,-123,20,-95,6,-88,11,-29,2,-87,16,-96,10)
      }
    }
    c.restore()
  }
  // World labels reserve half-widths and half-heights in logical pixels.
  // Pick a slot once when a number appears, so it doesn't jump between
  // columns when the camera pans or older numbers expire.
  function slot(s,blocks,x,y,w,h,drift=0){
    const left=Math.ceil(s.cam)+w+8, right=Math.floor(s.cam)+952-w
    let best, cost=Infinity
    for(const col of [0,1,-1,2,-2]){
      const u=R.clamp(Math.round(x)+col*(2*w+6),left,right)
      for(const row of [0,-1,-2,1,2]){
        const v=R.clamp(Math.round(y)+row*(2*h+4),105+h+drift,505-h)
        let n=0
        for(const b of blocks){
          if(Math.abs(u-b.x)<w+b.w+3 && Math.abs(v-b.y)<h+b.h+3)n++
        }
        if(!n)return {x:u,y:v,w,h}
        if(n<cost){cost=n;best={x:u,y:v,w,h}}
      }
    }
    return best
  }
  function obstacles(s,forText=false){
    const p=s.p
    const lift=forText && p.vy<0 ? Math.min(85,-p.vy*.2) : 0
    const boxes=[{x:p.x,y:p.y-(p.h+lift)/2,w:p.w/2+9,h:(p.h+lift)/2+8}]
    if(s.bannerTime>0||s.noticeTime>0)boxes.push({x:s.cam+480,y:s.bossActive?131:113,w:forText?260:142,h:forText?44:25})
    // The suspended unit can rise through a number during its lifetime.
    if(s.siege)boxes.push({x:s.siege.x,y:s.siege.y-118,w:64,h:forText?90:16})
    return boxes
  }
  // Resolve only an unambiguous contact inside a surviving target. Multiple
  // feathers can land on different simulation ticks. Never sum across foes.
  const labelTarget=new WeakMap()
  function label(s,e){
    const hurt=e.type==='hurt', pickup=e.type==='pickup'
    let a=hurt?s.p:null
    if(e.type==='hit'){
      for(const enemy of s.enemies){
        if(Math.abs(e.x-enemy.x)>enemy.w/2 || e.y<enemy.y-enemy.h || e.y>enemy.y)continue
        if(a){a=null;break}
        a=enemy
      }
      if(a){
        const prev=s.fx.find(f=>f.kind==='text' && f.d-f.life<.085 &&
          f.move===e.kind && labelTarget.get(f)===a)
        if(prev){
          prev.total+=e.dmg;prev.value='-'+prev.total;prev.multi=true
          return
        }
      }
    }
    const value=pickup?({heal:e.hp?'体力 +'+e.hp:'+50',coin:'+250',
      energy:e.energy?'能量 +'+e.energy:'+50'})[e.item]:'-'+e.dmg
    if(!value || e.x<s.cam-48 || e.x>s.cam+1008)return
    const color=hurt?'#ff9879':pickup?(e.item==='energy'?'#68ffe7':'#ffda88'):paper
    const blocks=obstacles(s,true)
    for(const f of s.fx)if(f.kind==='text')blocks.push(f)
    for(const v of s.enemies){
      if(Math.abs(v.x-e.x)>330)continue
      const pad=v.telegraph>0?52:v.boss?5:14
      blocks.push({x:v.x,y:v.y-(v.h+pad)/2,w:Math.max(v.w/2,27),h:(v.h+pad)/2})
    }
    let x=a?.x??e.x
    let y=a?a.y-a.h-(a.telegraph>0?68:31):e.y-43
    if(a?.type==='sentry'){
      x+=a.x+134<s.cam+960?104:-104
      y=a.y-a.h*.75
    }else if(hurt){
      x-=54*(e.dir || 1)
    }else if(pickup && Math.abs(s.p.vx)>40){
      // Leave score popups behind a runner, clear of their next jump.
      x=s.p.x-Math.sign(s.p.vx)*34
    }
    const d=hurt ? .65 : pickup ? .59 : .48, vy=s.opts.reduce?0:-30
    const pos=slot(s,blocks,x,y,pickup&&value.length>4?47:26,12,Math.ceil(-vy*d))
    const f={...pos,kind:'text',value,color,hurt,vx:0,vy,gravity:0,life:d,d}
    if(e.type==='hit' && a){
      f.total=e.dmg;f.move=e.kind;labelTarget.set(f,a)
    }
    s.fx.push(f)
  }
  R.particles=(s,dt)=>{
    const reduce=s.opts.reduce
    for(const f of s.fx){
      f.life-=dt
      if(reduce)continue
      f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=f.gravity*dt
    }
    s.fx=s.fx.filter(f=>f.life>0 && (!reduce||f.kind==='text'))
    function add(e,kind,color,vx,vy,d,gravity=0){
      s.fx.push({x:e.x,y:e.y,vx,vy,d,life:d,kind,color,gravity})
    }
    for(const e of s.events) {
      if(e.type==='hit'||e.type==='hurt'||e.type==='pickup')label(s,e)
      if(reduce)continue
      const col=e.color||'#ffdb82'
      const count=({jump:5,dash:8,hit:5,hurt:10,skill:12,fire:2,kill:21,pickup:5,checkpoint:18,breach:22})[e.type]||0
      if(['kill','jump','hurt','checkpoint','breach'].includes(e.type))add(e,'burst',col,0,0,.23)
      // Keep room for text even in a point-blank fan or an entire ring.
      for(let j=0;j<count && s.fx.length<190;j++){
        const k=Math.random()*TAU,speed=35+Math.random()*180
        add(e,'spark',j%3?col:paper,Math.cos(k)*speed-(e.type==='dash'?165*e.dir:0),Math.sin(k)*speed-46,.1+.28*Math.random(),415)
      }
    }
    if(s.fx.length>250)s.fx.splice(0,s.fx.length-250)
  }
  function effects(c,s){
    if(s.opts.reduce)return
    c.save()
    for(const f of s.fx) {
      if(f.kind==='text')continue
      const a=f.life/f.d;c.globalAlpha=Math.min(.85,a*2)
      if(f.kind==='burst'){
        c.beginPath();c.ellipse(f.x,f.y,6+35*(1-a),5+22*(1-a),0,0,TAU)
        c.strokeStyle=f.color;c.lineWidth=4*a;c.stroke()
      } else shape(c,f.color,f.x-f.vx*.044,f.y-f.vy*.044,f.x+2,f.y+2,f.x+3,f.y-2,f.x-1,f.y-1)
    }
    c.restore()
  }
  function labels(c,s){
    c.save()
    c.textBaseline='middle';c.textAlign='center';c.lineJoin='round'
    for(const f of s.fx){
      if(f.kind!=='text')continue
      const high=s.opts.contrast, size=high||f.hurt||f.multi?19:16
      c.globalAlpha=high||s.opts.reduce?1:Math.min(1,f.life*8)
      c.font='bold '+size+'px "PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif'
      c.strokeStyle=ink;c.lineWidth=high?6:4;c.fillStyle=high?'#ffffff':f.multi?'#ffe785':f.color
      const x=Math.round(f.x),y=Math.round(f.y),width=(f.w||48)*2-4
      if(f.hurt){
        rect(c,x-26,y-12,52,24,ink);rect(c,x-24,y-11,48,22,'#8c1330')
        rect(c,x-25,y-11,3,22,paper);rect(c,x+22,y-11,3,22,paper)
        c.fillStyle='#ffffff'
      }else c.strokeText(f.value,x,y,width)
      c.fillText(f.value,x,y,width)
    }
    c.restore()
  }
  function skillArt(c,p,t,opts){
    const col=R.heroes[p.hero].color
    c.save();c.translate(Math.round(p.x),Math.round(p.y-p.h*.55));c.scale(p.dir<0?-1:1,1)
    if(!opts.reduce && !opts.contrast)halo(c,0,0,72,col+'67')
    if(p.hero===0){
      // Vermilion feathers open behind the throwing hand.
      for(let j=-2;j<=2;j++){
        c.save();c.rotate(j*.47)
        const length=64-6*Math.abs(j)
        shape(c,ink,-14,0,-41,-9,-length-3,-3,-42,7)
        shape(c,col,-14,0,-41,-7,-length,-3,-42,5)
        shape(c,paper,-19,0,-41,-4,-length,-3,-42,-1)
        c.restore()
      }
    }else if(p.hero===1){
      for(const side of [-1,1]){
        c.save();c.scale(1,side)
        shape(c,ink,-55,-25,-15,-48,-19,-36,45,-24,2,-25,-28,-19,-24,-30)
        shape(c,col,-53,-25,-18,-45,-22,-35,43,-24,1,-28,-26,-21,-21,-33)
        shape(c,paper,-53,-25,-20,-41,-23,-35)
        shape(c,paper,-23,-32,-25,-25,4,-29)
        c.restore()
      }
    }else{
      if(!opts.reduce)c.rotate(t*5)
      for(let i=0;i<4;i++){
        c.rotate(TAU/4)
        for(const [color,w] of [[ink,9],[col,6],[paper,2]]){
          c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.arc(0,0,43,.12,1.36);c.stroke()
        }
        shape(c,paper,36,6,43,-7,50,6,43,3)
      }
    }
    c.restore()
  }
  function playerMark(c,p,high){
    const x=Math.round(p.x),y=Math.round(p.y),col=high?'#ffffff':'#7bffed'
    // Little split soles stay attached to the actual fighter, never a dash echo.
    for(const side of [-1,1]){
      const u=x+side*18
      rect(c,u-7,y-1,14,6,ink);rect(c,u-5,y,10,3,col)
      if(p.inv>0){
        rect(c,u+side*7-3,y-8,6,13,ink)
        rect(c,u+side*7-1,y-6,2,9,col)
      }
    }
    if(p.charge>0){
      rect(c,x-25,y+5,50,9,ink);rect(c,x-23,y+7,46,5,'#30475e')
      rect(c,x-23,y+7,46*Math.min(1,p.charge),5,col)
      for(const u of [-12,0,12])rect(c,x+u,y+7,1,5,ink)
    }
  }
  function figure(c,s,a,t,scene){
    if(a.type==='sentry'){R.drawSiege(c,s,a,t);return}
    const player=Number.isInteger(a.hero)
    if(a.grounded) {
      c.fillStyle='#0303199e';c.beginPath();c.ellipse(a.x,a.y+1,a.w*.92,5,0,0,TAU);c.fill()
    }
    if(a.telegraph>0 && !s.opts.reduce && !s.opts.contrast) halo(c,a.x,a.y-a.h*.6,55,'#ff3f3260')
    if(player && a.dash>0 && !s.opts.reduce && !s.opts.contrast){
      c.save()
      for(let i=1;i<=2;i++) {
        c.globalAlpha=.36-i*.1; c.translate(-a.dir*21,0);R.actor(c,a,t,s.opts,scene)
      }
      c.restore()
    }
    if(player && a.cast>0)skillArt(c,a,t,s.opts)
    R.actor(c,a,t,s.opts,scene)
    if(!player && !a.boss && a.hp<a.maxHp) {
      rect(c,a.x-19,a.y-a.h-15,38,7,ink)
      rect(c,a.x-17,a.y-a.h-13,Math.max(1,34*a.hp/a.maxHp),3,s.opts.contrast?'#fff481':'#ff8556')
    }
    if(player)playerMark(c,a,s.opts.contrast)
  }
  function alerts(c,s,scene){
    if(!scene.alerts.length)return
    const blocks=obstacles(s)
    // A previous number may still be rising when an enemy begins a tell.
    for(const f of s.fx)if(f.kind==='text')blocks.push(f)
    for(const e of s.enemies){
      if(e.x<s.cam-60||e.x>s.cam+1020)continue
      blocks.push({x:e.x,y:e.y-e.h/2,w:e.w/2,h:e.h/2})
    }
    for(const a of scene.alerts){
      if(a.x<s.cam-12 || a.x>s.cam+972)continue
      const box=slot(s,blocks,a.x,a.y,27,15)
      blocks.push(box)
      a.draw(box.x,box.y)
    }
  }
  R.world=(c,s,images)=>{
    const t=s.opts.reduce?0:s.time
    c.save();c.imageSmoothingEnabled=false
    background(c,s,t,images[s.level.theme])
    const jitter=s.opts.reduce?0:s.shake
    c.save()
    c.translate(-Math.round(s.cam)+Math.round(jitter*Math.sin(t*187)),Math.round(jitter*Math.cos(t*113)))
    c.save()
    if(s.opts.contrast)c.globalAlpha=.67
    for(const [i,v] of s.level.checkpoints.entries())if(Math.abs(v.x-s.cam-480)<620)gate(c,v.x,v.y,i<s.checkpoint,t,s.stage)
    c.restore()
    for(const b of s.level.platforms) {
      if(b.x>s.cam+990 || b.x+b.w<s.cam-30) continue
      if(b.kind==='ground'){
        c.save()
        c.globalAlpha=s.opts.contrast ? .44 : .82
        for(let i=b.x+36;i<b.x+b.w-12;i+=742) {
          if(i<s.cam-60 || i>s.cam+985 || s.level.checkpoints.some(q=>Math.abs(q.x-i)<120)) continue
          pennant(c,i,b.y,t,s.stage)
        }
        c.restore()
        ground(c,b,s.cam,s.stage)
      } else ledge(c,b,s.cam,s.stage)
      footing(c,b,s)
    }
    for(const b of s.items) if(!b.got && b.x>s.cam-30 && b.x<s.cam+990) item(c,b,t,s.opts)
    const enemies=s.enemies.filter(e=>e.x>s.cam-100 && e.x<s.cam+1060)
    const scene={alerts:[]}
    hazards(c,s,enemies)
    for(const e of enemies)figure(c,s,e,t,scene)
    effects(c,s)
    for(const q of s.shots)if(q.team!=='e')bolt(c,q,s.opts)
    labels(c,s)
    figure(c,s,s.p,t,scene)
    alerts(c,s,scene)
    // A hostile projectile must remain visible through friendly blades,
    // sparks and floating numbers, regardless of spawn order.
    for(const q of s.shots)if(q.team==='e')bolt(c,q,s.opts)
    c.restore()
    if(s.hitFlash>0 && !s.opts.reduce && !s.opts.contrast) {
      const grad=c.createRadialGradient(480,270,186,480,270,535)
      grad.addColorStop(0,'#ff171000');grad.addColorStop(1,'#ff3016a0')
      c.save();c.globalAlpha=s.hitFlash*4;rect(c,0,0,960,540,grad);c.restore()
    }
    R.hud(c,s)
    if(s.bannerTime>0 || s.noticeTime>0) {
      c.globalAlpha=Math.min(1,(s.bannerTime||s.noticeTime)*4)
      const y=s.bossActive?131:113
      shape(c,'#081123da',352,y-20,619,y-20,606,y+20,339,y+20)
      rect(c,380,y-20,200,1,'#bc9455')
      text(c,s.bannerTime?s.banner:s.notice,480,y+1,s.bannerTime?23:17,paper,'center',serif)
    }
    c.restore()
  }
})()
