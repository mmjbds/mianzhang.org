(()=>{
const zh=document.documentElement.lang.startsWith('zh')
const pick=(a,b)=>zh?a:b
const menu=document.querySelector('.folio-head')
if(menu)menu.querySelectorAll('a').forEach(a=>{
 if(a.origin===location.origin&&a.pathname===location.pathname&&!a.hash)a.setAttribute('aria-current','page')
})
const sources=document.querySelectorAll('#catalog .deposit,.section-head:has(h2[id]):has(p:not(.kicker))')
if(!sources.length||!window.HTMLDialogElement)return
const dialog=document.createElement('dialog')
dialog.className='study-view'
dialog.setAttribute('aria-labelledby','study-title')
document.body.append(dialog)
let previous
dialog.onclose=()=>previous?.focus({preventScroll:true})
dialog.onclick=e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}
for(const item of sources){
 const title=item.querySelector('h2,h3'),para=item.querySelector('p:not(.kicker)')
 const links=[...item.querySelectorAll('a[href]')]
 if(!title||!para||!links.length||item.querySelector('form,button'))continue
 const b=document.createElement('button')
 b.type='button';b.className='study-open';b.textContent=pick('专注阅读','Focus view')
 b.setAttribute('aria-haspopup','dialog')
 item.append(b)
 b.onclick=()=>{
  previous=b;dialog.replaceChildren()
  const close=document.createElement('button')
  close.textContent=pick('← 返回原位','← Return to text');close.onclick=()=>dialog.close()
  dialog.append(close)
  const add=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;dialog.append(el);return el}
  const labels=item.querySelectorAll('small')
  if(labels.length)add('small',labels[0].textContent)
  add('h2',title.firstChild.nodeType===3&&title.firstChild.textContent.trim()?title.firstChild.textContent:title.textContent).id='study-title'
  add('p',para.textContent)
  if(labels.length>1)add('small',labels[1].textContent)
  const list=add('div','');list.className='study-links'
  for(const link of links){
   const a=document.createElement('a')
   a.href=link.href;a.textContent=link.textContent
   a.onclick=()=>dialog.close()
   list.append(a)
  }
  dialog.showModal()
 }
}
})()
;(()=>{
const m=document.querySelector('main')
if(!m||m.querySelector('.opening'))return
document.body.classList.add('bound')
const hero=m.querySelector(':scope>.hero,:scope>.edition:first-child>.folio.sub,:scope>.kdd-hero,:scope>header')
if(!hero)return
hero.classList.add('frontispiece')
const solo=hero.matches('.folio.sub')||hero.querySelector(':scope>.hero-copy:only-child')
const toc=hero.querySelector(':scope>.outline,:scope>.hero-copy>.outline,:scope>.jump')
if(solo&&toc){
 const links=[...toc.querySelectorAll('a')]
 if(links.length>=2 && links.length<=8 && links.every(a=>a.hash&&document.getElementById(a.hash.slice(1)))){
 const wide=matchMedia('(min-width:1100px)')
 const details=toc.tagName==='DETAILS'
 const update=()=>{
   hero.classList.toggle('spread',wide.matches)
   if(details)toc.open=wide.matches
 }
 update();wide.addEventListener('change',update)
 toc.classList.add('astrolabe')
 links.forEach((a,i)=>{
  a.style.setProperty('--inset',Math.round(30*Math.pow(2*i/(links.length-1)-1,2))+'px')
  a.style.setProperty('--order',i)
  const mark=document.createElement('span')
  mark.setAttribute('aria-hidden','true');mark.className='folio-no'
  mark.textContent=String(i+1).padStart(2,'0')
  a.prepend(mark)
 })
 const mark=()=>links.forEach(a=>a.hash===location.hash?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
 mark();addEventListener('hashchange',mark)
 }
}
})()
;(()=>{
const index=document.querySelector('.bound .astrolabe')
if(!index||index.id)return
index.id='reading-index'
const zh=document.documentElement.lang.startsWith('zh')
for(const link of index.querySelectorAll('a')){
 const heading=document.getElementById(link.hash.slice(1))
 if(!heading?.matches('h2[id^="part-"]')||!['block','flow-root'].includes(getComputedStyle(heading.parentElement).display))continue
 const nav=document.createElement('a')
 nav.className='leaf-return'
 nav.href='#reading-index'
 nav.title=zh?'返回本页目录':'Return to contents'
 nav.setAttribute('aria-label',zh?'返回本页目录':'Return to contents')
 nav.textContent=link.querySelector('.folio-no').textContent+'  ↑'
 nav.addEventListener('click',()=>{
   if(index.tagName==='DETAILS')index.open=true
   requestAnimationFrame(()=>link.focus({preventScroll:true}))
 })
 heading.before(nav)
}
})()

;(()=>{
 const index=document.querySelector('.bound .astrolabe')
 if(!index||!window.ResizeObserver)return
 const ns='http://www.w3.org/2000/svg'
 const svg=document.createElementNS(ns,'svg')
 svg.classList.add('binding')
 svg.setAttribute('aria-hidden','true')
 const line=document.createElementNS(ns,'path')
 const ray=document.createElementNS(ns,'path')
 svg.append(line,ray)
 index.append(svg)
 const anchors=[...index.querySelectorAll('a')]
 let chosen
 const paint=a=>{
   chosen=a
   const height=Number(a?.dataset.station||0)
   ray.style.strokeDasharray=height+' 5000'
   ray.style.opacity=height?'1':'0'
 }
 const fit=()=>{
  if(!index.closest('.spread')||index.matches('details:not([open])'))return
  const base=svg.getBoundingClientRect()
  const points=anchors.map(a=>{const r=a.getBoundingClientRect();const t=getComputedStyle(a).transform;return [r.left-base.left-22.5,r.top-base.top+26.5-(t==="none"?0:new DOMMatrix(t).m42)]})
  let path=''
  points.forEach(([x,y],i)=>{
   if(i===0)path='M '+(x+24)+' '+(y-41)+' Q '+(x+4)+' '+(y-21)+' '+x+' '+y
   else{
    const [px,py]=points[i-1],cy=(py+y)/2
    path+=' C '+px+' '+cy+' '+x+' '+cy+' '+x+' '+y
   }
   line.setAttribute('d',path)
   anchors[i].dataset.station=line.getTotalLength()
  })
  const [x,y]=points.at(-1)
  line.setAttribute('d',path+' Q '+(x+4)+' '+(y+19)+' '+(x+19)+' '+(y+33))
  ray.setAttribute('d',path)
  paint(chosen||index.querySelector('[aria-current]'))
 }
 const resize=new ResizeObserver(fit)
 index.addEventListener("animationend",fit);resize.observe(index)
 anchors.forEach(a=>{
  resize.observe(a)
  for(const event of ['focus','pointerenter'])a.addEventListener(event,()=>paint(a))
 })
 for(const event of ['pointerleave','focusout'])index.addEventListener(event,()=>paint(index.querySelector('a:focus-visible,a[aria-current]')))
 addEventListener('hashchange',()=>paint(index.querySelector('[aria-current]')))
 fit()
})()

