const $=id=>document.getElementById(id)
const personal='https://michalflowers245-alt.github.io/'
const entries=[
 ['张老师物理','教学与学习','备课、真题分层和课堂反馈','物'],
 ['雅思学习','教学与学习','听说读写、录音与复测','英'],
 ['自媒体四员工','内容与创作','选题研究、共创文案和复盘','创'],
 ['闪聚星球','内容与创作','内容雷达、图文与短视频','闪'],
 ['一一专属工作台','内容与创作','顾问学习、文案与服务','一'],
 ['公司大盘大脑','经营与投资','经营数据、部门日报和资料','企'],
 ['港美股','经营与投资','市场行情、策略与机会池','市'],
 ['有章 · AI PPT','内容与创作','模板、演示文稿和导出','演'],
 ['摄影构图教学','教学与学习','6 大场景 · 38 个构图案例','摄','./photography-composition/'],
 ['健康西餐教程','教学与学习','6 类家常菜 · 两人份食谱','餐','./western-cooking/'],
 ['张熙个人简介','个人项目','工作经历和代表作品','人',personal],
 ['炽月','个人项目','横屏动作试玩 · 建议横屏','月'],
 ['请勿代答','个人项目','文字解谜 · 首版与夜潮版','铃']
].map(([name,group,subtitle,icon,href],i)=>({name,group,subtitle,icon,href,n:i+1}))
const isPrivate=!!window.__deviceSync
const key='board:favorites',hostKey='board:private-host-v1'
let fav=[],filter='全部',links=new Map(),online=new Map(),remember='',busy=false
try{remember=localStorage.getItem(hostKey)||'';fav=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(fav))fav=[]}catch{}
function checked(raw){
 try{
  const u=new URL(raw)
  if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash||u.pathname!=='/'||u.port!=='8440'||!(/^[a-z0-9-]+\.[a-z0-9-]+\.ts\.net$/).test(u.hostname))return ''
  return u.href
 }catch{return ''}
}
const connect=()=>{$('setup').hidden=false;$('endpoint').value=checked(remember);$('endpoint').focus();$('setup').scrollIntoView({block:'center'})}
$('private').onclick=()=>{if(checked(remember))location.assign(checked(remember));else connect()}
$('setup').querySelector('form').onsubmit=e=>{
 e.preventDefault()
 const url=checked($('endpoint').value)
 if(!url){$('note').textContent='请粘贴 Mac 生成的完整专用网址，末尾端口为 8440。';return}
 try{localStorage.setItem(hostKey,url)}catch{}
 location.assign(url)
}
$('dismiss').onclick=()=>$('setup').hidden=true
$('clear').onclick=()=>{localStorage.removeItem(hostKey);remember='';$('endpoint').value='';$('note').textContent='已忘记这台设备的地址。';render()}
function node(tag,text,klass){const el=document.createElement(tag);el.textContent=text;if(klass)el.className=klass;return el}
function render(){
 $('nav').replaceChildren();$('grid').replaceChildren()
 for(const label of ['全部','常用',...new Set(entries.map(x=>x.group))]){
  const b=node('button',label);b.setAttribute('aria-pressed',String(label===filter));b.onclick=()=>{filter=label;render()};$('nav').append(b)
 }
 if(!isPrivate){
  $('private').textContent=checked(remember)?'进入专用工作台 ↗':'连接我的设备 ↗'
  $('status').hidden=!checked(remember);$('status').onclick=connect;$('status').textContent='更换设备'
 }
 const shown=entries.filter(x=>filter==='全部'||(filter==='常用'?fav.includes(x.n):x.group===filter))
 $('empty').hidden=!!shown.length
 for(const item of shown){
  const {n,name,subtitle,icon,href}=item
  const link=links.get(n)||href
  const card=node('article','', 'c'+((n-1)%4))
  const aside=node('div','','row')
  const star=node('button',fav.includes(n)?'★':'☆','star');star.setAttribute('aria-label',(fav.includes(n)?'取消常用 ':'设为常用 ')+name)
  star.onclick=()=>{fav=fav.includes(n)?fav.filter(x=>x!==n):[...fav,n];localStorage.setItem(key,JSON.stringify(fav));render()}
  aside.append(node('span',icon,'icon'),node('small',String(n).padStart(2,'0')),star)
  const off=online.get(n)===false
  const action=node('a','','action');action.href=link||checked(remember)||'#setup'
  const detail=node('div','','sub');detail.append(node('span',subtitle))
  let tag=href?'公开网页':'需本人连接'
  if([9,10].includes(n)&&!isPrivate)tag='公开图解版'
  if(isPrivate&&n!==11)tag=off?(n<=9?'点击启动':'暂不可用'):online.has(n)?'已连接':'正在检查'
  const line=node('div','','row lower');line.append(node('span',tag,link&&!off?'ok':'pending'),node('span',off?'↻':'↗','arrow'))
  action.append(node('h2',name),detail,line)
  if(!link&&!checked(remember))action.onclick=e=>{e.preventDefault();connect()}
  if(!isPrivate&&!href&&checked(remember)){const url=new URL(checked(remember));url.port=8440+n;action.href=url.href}
  if(isPrivate&&off&&n<=9)action.onclick=async e=>{
   e.preventDefault();if(busy)return;busy=true;line.firstChild.textContent='正在启动…'
   try{
    const res=await fetch('/__wb/start',{method:'POST',headers:{'x-wb-sync':'1','content-type':'application/json'},body:JSON.stringify({n})})
    if(!(await res.json()).ok)throw Error()
    location.assign(link)
   }catch{line.firstChild.textContent='启动失败，请检查 Mac'}finally{busy=false}
  }
  card.append(aside,action);$('grid').append(card)
 }
}
async function status(){
 $('status').disabled=true
 try{
  const response=await fetch('/__wb/status',{cache:'no-store'})
  const rows=await response.json()
  online=new Map(rows.map(({n,online})=>[n,online]));render()
  $('hint').textContent='刚刚检查 · '+rows.filter(x=>x.online).length+' / 12 已连接'
 }catch{$('hint').textContent='无法连接 Mac，请检查网络'}
 finally{$('status').disabled=false}
}
if(isPrivate){
 const data=await (await fetch('/__wb/links',{cache:'no-store'})).json()
 links=new Map(data.entries.map(({n,url})=>[n,url]))
 $('lead').textContent='各设备共用 Mac 上保存的数据。切换设备前请先保存，另一端重新打开即可查看。'
 $('connection').textContent=data.local?'本机 · 专用入口':'本人设备 · 专用连接'
 $('private').hidden=true;$('status').hidden=false;$('status').onclick=status
 if(data.local){
  const tip=node('p',data.privateUrl?'手机专用网址　':'手机接入待开启 · 请在 Mac 上运行「连接我的设备」','tip')
  if(data.privateUrl){const a=node('a',data.privateUrl);a.href=data.privateUrl;tip.append(a)}
  $('lead').after(tip)
 }
 render();void status()
}else{
 $('lead').textContent='直接阅读公开图解和个人作品。使用个人数据、完整教程和游戏存档时，请进入专用工作台。'
 $('hint').textContent='公开入口 · 常用仅存本浏览器';render()
}
