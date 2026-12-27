const $=id=>document.getElementById(id),items=window.lessons
let index=0
const jump=i=>{location.hash='case/'+items[(i+items.length)%items.length].id}
function list(id,values){
 $(id).replaceChildren(...values.map(value=>{const li=document.createElement('li');li.textContent=typeof value==='string'?value:Object.values(value).join(' · ');return li}))
}
function show(){
 index=Math.max(0,items.findIndex(c=>location.hash==='#case/'+c.id))
 const c=items[index]
 $('tabs').replaceChildren(...[...new Set(items.map(c=>c.group))].map(g=>{
  const b=document.createElement('button');b.textContent=g;b.setAttribute('aria-pressed',g===c.group);b.onclick=()=>jump(items.findIndex(x=>x.group===g));return b
 }))
 $('pick').replaceChildren(...items.filter(x=>x.group===c.group).map(x=>new Option(x.title,items.indexOf(x),false,x===c)))
 $('heading').textContent=c.rule||c.title;$('intro').textContent=c.subtitle
 $('camera').innerHTML=CompositionOverlays.renderCameraDiagramSVG(c.diagram)
 $('overlay').innerHTML=CompositionOverlays.renderPhotoOverlaySVG(c);$('box').hidden=!$('overlay').innerHTML
 $('note').textContent=c.diagram.note||c.diagram.distanceLabel||'';$('pos').textContent=c.subjectPosition
 list('steps',c.steps||[]);list('adjust',c.improvements||c.mistakes||[])
 $('page').textContent=(index+1)+' / '+items.length
 window.scrollTo(0,0)
}
$('pick').onchange=e=>jump(Number(e.target.value));$('next').onclick=()=>jump(index+1);$('prev').onclick=()=>jump(index-1)
window.onhashchange=show;show()
