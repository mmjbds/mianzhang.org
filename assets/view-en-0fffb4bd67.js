(()=>{
const old=document.querySelector('.opening')
if(!old||!Element.prototype.attachShadow)return
const host=document.createElement('div')
host.id='optical'
const root=host.attachShadow({mode:'open'})
const sheet=document.createElement('link')
sheet.rel='stylesheet'
sheet.href='/assets/optic-ui-d732638f23.css'
const topEl=document.createElement('div'),body=document.createElement('div')
topEl.className='o-root'
topEl.lang=document.documentElement.lang.slice(0,2)
body.className='o-body'
body.innerHTML="<div class=\"scene\">\n<div class=\"sky\"></div><div class=\"weather\" aria-hidden=\"true\"><div class=\"field\"><div class=\"silk amber\"></div><div class=\"silk jade\"></div><div class=\"aura\"></div></div></div><div class=\"mist\"></div><div class=\"dust\" aria-hidden=\"true\"></div><div class=\"fall\"></div>\n<header><strong>Cognitive Immunity</strong><nav><button id=\"back\" hidden>← Back</button><button data-go=\"0\">Plate</button><button data-go=\"2\">Table</button><button id=\"motion\">Pause</button></nav></header>\n<main>\n<section id=\"intro\"><h1>Mian Zhang</h1>\n<h2 class=\"question\">When should an agent act, and when should it stop?</h2>\n<p class=\"lead\">I study when lessons from past failures transfer to new tasks and how agents can test those lessons as conditions change.</p>\n<div class=\"finding\"><h3>The round after a low score</h3><p>Across five rounds, the rate of another score below 2 after a low score was <span style=\"color:var(--gold);white-space:nowrap\">11.43 percentage points</span> lower with Cognitive Immunity than without memory.</p><small>Pooled counts · Matched trajectories are analysed separately</small></div>\n<div class=\"actions\"><button class=\"cta\" data-go=\"1\">Counts<span>→</span></button><button data-go=\"2\">Table 2</button><a class=\"pdf\">PDF ↗</a></div>\n</section>\n<div id=\"heading\" hidden><h2 tabindex=\"-1\"></h2><div id=\"tabs\"><button data-index=\"0\">No Memory　76.4%</button><button data-index=\"1\">Cognitive Immunity　65.0%</button></div></div>\n<div id=\"machine\">\n<div class=\"tag\">TABLE 02　 /　 Repeat rate</div><div id=\"optic\"></div>\n<svg id=\"ticks\" viewBox=\"0 0 600 600\" aria-hidden=\"true\"><g id=\"outer\" class=\"band\"></g><g id=\"inner\" class=\"band\"></g><g class=\"leadlines\" style=\"display:none\" fill=\"none\" stroke-width=\".85\"><path d=\"M428 115 L499 65 H551\" stroke=\"#e4b382\"/><path d=\"M441 391 L520 490 H551\" stroke=\"#a6d6c4\"/></g></svg>\n<div class=\"film\"></div><div class=\"edge\"></div>\n<div id=\"center\"></div>\n<div class=\"guide\">Select a ring or strategy to inspect its counts.</div>\n<button class=\"pick\" data-index=\"0\">No Memory<b>76.4%</b><i>107 / 140</i></button><button class=\"pick\" data-index=\"1\">Cognitive Immunity<b>65.0%</b><i>78 / 120</i></button></div>\n<section id=\"breakdown\" hidden>\n<div class=\"count\"><p>Score below 2 with a following round</p><div><b id=\"total\"></b> observations</div></div>\n<div class=\"count\"><p>Next score also below 2</p><div><b id=\"hits\"></b> repeats</div></div>\n<div id=\"dots\" aria-hidden=\"true\"></div><small id=\"legend\"></small>\n<div class=\"actions\"><button class=\"cta\" data-go=\"2\">Check Table 2<span>→</span></button><a class=\"pdf\">PDF · p. 2 ↗</a><button data-go=\"0\">Overview</button></div></section>\n<section id=\"math\" hidden><div id=\"equations\"></div><small>Calculate both rates from the counts before subtracting.</small></section>\n<section id=\"paper\" hidden class=\"glass\"><div class=\"bar\">Table 2 · Five rounds<a class=\"pdf\">PDF · p. 2 ↗</a></div>\n<table><thead><tr><th>Strategy</th><th>Normalized gain</th><th>Repeat rate</th></tr></thead><tbody>\n<tr><td>No Memory</td><td>0.067</td><td>76.4%</td></tr><tr><td>Self-Refine</td><td>0.100</td><td>80.3%</td></tr><tr><td>Reflexion</td><td>0.217</td><td>70.2%</td></tr><tr><td>Cognitive Immunity</td><td>0.158</td><td>65.0%</td></tr></tbody></table>\n<strong>The pooled rates differ by 11.43 percentage points.</strong>\n<p>Across 60 trajectories per strategy matched by task and seed, the mean paired difference (Cognitive Immunity minus No Memory) was −0.106, with a 95% bootstrap interval of [−0.211, −0.003].</p>\n<p>Two low scores alone cannot establish that the same mistake recurred.</p><div class=\"actions\"><button data-go=\"1\" class=\"cta\">← Counts</button><button data-go=\"0\">Overview</button></div></section>\n<svg id=\"wires\" aria-hidden=\"true\"></svg>\n</main>\n<footer><span>Mian Zhang　/　Cognitive Immunity　·　KDD 2026 Workshop</span><div id=\"tools\"><button id=\"classic\">Side by side</button><a href=\"#portfolio\">Findings</a><a href=\"#extended\">Further studies</a><button id=\"print\">Print plate</button></div><span id=\"page\"></span></footer></div>\n"
topEl.append(body)
const toggle=document.createElement('button')
toggle.className='back-optic'
toggle.textContent=topEl.lang==='zh'?'← 返回光学图版':'← Return to the plate'
toggle.hidden=true
let visible=true,savedY=0
sheet.onload=()=>{
 sheet.onload=null
 if(getComputedStyle(host).display!=='none'){host.remove();return}
 host.classList.add('active')
 try{
 

const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)], ns="http://www.w3.org/2000/svg"
const machine=$('#machine'),wires=$('#wires'),mq=matchMedia('(prefers-reduced-motion:reduce)'),mobile=matchMedia('(max-width:900px)')
let step=0,idx=1,prior=0,still=mq.matches,last=null,homeY=0
const groups=[['No Memory',140,107,'#f4be81'],['Cognitive Immunity',120,78,'#ade3ce']]
const rate=d=>(100*d[2]/d[1]).toFixed(1)+'%'
all('.pdf').forEach(a=>{a.href='/papers/kdd-2026/mian-zhang-kdd-2026-cognitive-immunity.pdf#page=2';a.target='_blank';a.rel='noopener'})
function svg(parent,name,attrs){
 const el=document.createElementNS(ns,name)
 for(let k in attrs)el.setAttribute(k,attrs[k])
 parent.append(el);return el
}
all('.band').forEach((el,j)=>{
 const [name,m,h,c]=groups[j],r=j?168:225
 svg(el,'circle',{cx:300,cy:300,r,fill:'none',stroke:'transparent','stroke-width':j?50:54})
 for(let i=0;i<m;i++){
  svg(el,'path',{d:'M300 '+(300-r-11)+'v22',transform:'rotate('+((i+.5)*360/m)+' 300 300)',stroke:i<h?c:'#73654f','stroke-width':j?5:6.5,opacity:i<h?1:.48})
 }
 el.onclick=()=>change(1,j)
})
for(let i=0;i<37;i++){
 const el=document.createElement('i'),v=Math.random()*1.8+.7
 el.style.cssText='left:'+(30+Math.random()*70)+'%;top:'+(14+Math.random()*72)+'%;width:'+v+'px;height:'+v+'px;--dur:'+(6+Math.random()*11)+'s;--lag:-'+Math.random()*13+'s'
 $('.dust').append(el)
}
const animate=(el,frames,time,delay=0)=>{if(!still&&el.animate)el.animate(frames,{duration:time,delay,fill:'backwards',easing:'cubic-bezier(.2,.72,.2,1)'})}

const polar=(r,a)=>[300+Math.sin(a)*r,300-Math.cos(a)*r]
const orbits=svg(machine,'svg',{viewBox:'0 0 600 600',class:'orbits','aria-hidden':true})
const rotor=svg(orbits,'g',{class:'arc'})
for(let k=0;k<3;k++){
 const r=246+k*15
 svg(orbits,'circle',{cx:300,cy:300,r,fill:'none',stroke:['#efb87255','#c5d2bd44','#ede2bb35'][k],'stroke-width':.6,'stroke-dasharray':k===1?'1 5':'none'})
 for(let j=0;j<4;j++){
  const a=k*.45+j*1.57,b=a+.27+k*.068,c=k===1?'#a7dac7':'#f3ce90'
  svg(rotor,'path',{d:'M'+polar(r,a)+' A'+r+' '+r+' 0 0 1 '+polar(r,b),stroke:c,fill:'none',opacity:.55,'stroke-width':k===2?.65:1.2})
  const [cx,cy]=polar(r,b)
  svg(rotor,'circle',{cx,cy,r:k===1?1.9:1.1,fill:c,style:'filter:drop-shadow(0 0 4px '+c+')'})
 }
}
const bg=svg($('.scene'),'svg',{id:'ambient',viewBox:'0 0 1440 900',preserveAspectRatio:'none','aria-hidden':true})
let seed=351
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function flow(path,color,speed,lag,width=1.6){
 const trace=svg(path.parentNode,'path',{d:path.getAttribute('d'),pathLength:100,class:'trace',stroke:color,'stroke-width':width,fill:'none',style:'color:'+color+';--speed:'+speed+'s;--offset:'+lag+'s'})
 return trace
}
for(let i=0;i<2;i++){
 const c=i?'#b5f4de':'#f6c38a'
 const d=i?'M310 132 C638 49 641 679 1040 405 S1338 188 1530 277':'M176 890 C546 865 560 758 780 460 S1144 593 1624 534'
 const path=svg(bg,'path',{d,stroke:c,'stroke-opacity':.15,fill:'none','stroke-width':.75})
 const length=path.getTotalLength()
 for(let j=0;j<630;j++){
  const k=rand(),pt=path.getPointAtLength(length*k)
  if(pt.x<572&&pt.y<775)continue
  const a=(rand()-.5)*155,b=(rand()-.5)*122
  const node=svg(bg,'circle',{cx:pt.x+a,cy:pt.y+b,r:.3+rand()**5*1.65,fill:c,opacity:.12+rand()*.48})
  if(j%38===0){node.style.animation='drift '+(8+rand()*9)+'s '+(-rand()*12)+'s ease-in-out infinite'}
 }
}
function over(){
 const r=$('main').getBoundingClientRect(),m=machine.getBoundingClientRect()
 const x=m.left-r.left,y=m.top-r.top,w=m.width
 all('.pick').forEach((e,j)=>{
  const b=e.getBoundingClientRect(),c=groups[j][3]
  const u=mobile.matches?b.left+b.width/2-r.left:b.left-r.left-5,v=mobile.matches?b.top-r.top-3:b.top-r.top+25
  const a=x+w*(mobile.matches?(j?.68:.25):(j?.745:.782)),h=y+w*(mobile.matches?(j?.714:.78):(j?.64:.25))
  const wire=svg(wires,'path',{d:'M'+a+' '+h+' Q'+(a+(u-a)*.64)+' '+v+' '+u+' '+v,fill:'none',stroke:c,'stroke-width':1,opacity:.72})
  flow(wire,c,3.9,-1.7*j,2.4)
  for(const [cx,cy] of [[a,h],[u,v]]){
   svg(wires,'circle',{cx,cy,r:5,stroke:c,fill:'#101617','stroke-width':.65})
   svg(wires,'circle',{cx,cy,r:2.2,fill:c,style:'filter:drop-shadow(0 0 4px '+c+')'})
  }
 })
}
function fan(run){
 if(step!==1||mobile.matches)return
 const R=$('main').getBoundingClientRect(),a=$('#hits').getBoundingClientRect()
 const x=a.left-R.left-12,y=a.top-R.top+a.height/2
 const c=groups[idx][3]
 all('#dots i:nth-child(20n+1)').forEach((e,i)=>{
  if(!e.classList.contains("solid"))return
  const v=e.offsetTop+e.offsetHeight/2+$('#breakdown').getBoundingClientRect().top-R.top
  const u=e.offsetLeft+$('#breakdown').getBoundingClientRect().left-R.left-5
  const path=svg(wires,'path',{d:'M'+x+' '+y+' C'+(x-58)+' '+(y+10)+' '+(x-38)+' '+v+' '+u+' '+v,stroke:c,opacity:.48,fill:'none','stroke-width':.8})
  const len=path.getTotalLength()
  if(run){path.style.strokeDasharray=len+' '+len;animate(path,[{strokeDashoffset:len},{strokeDashoffset:0}],328,790+i*38)}
  flow(path,c,4.4,run?1.3+i*.16:i*.16,1.7)
 })
}

function route(run){
 wires.replaceChildren()
 if(step===2&&mobile.matches)return
 const root=$('main').getBoundingClientRect()
 wires.setAttribute('width',root.width);wires.setAttribute('height',root.height)
 if(!step){over();return}
 const start=(step===1?machine:$('#equations b')).getBoundingClientRect()
 const small=mobile.matches
 const x=start.left-root.left+start.width*(small?.5:step===1?.82:1.03),y=start.top-root.top+start.height*(small?.96:.5)
 const ends=step===1?all('.count b'):[$('.selected td')]
 ends.forEach((el,j)=>{
  const r=el.getBoundingClientRect(),u=r.left-root.left+(small?r.width/2:-12),v=r.top-root.top+(small?-9:r.height/2)
  const bend=small?'C'+x+' '+(y+25)+' '+u+' '+(v-20):'C'+(x+(u-x)*.52)+' '+y+' '+(x+(u-x)*.57)+' '+v
  const path=svg(wires,'path',{d:'M'+x+' '+y+' '+bend+' '+u+' '+v,stroke:groups[idx][3],opacity:.76,fill:'none','stroke-width':1})
  flow(path,groups[idx][3],3.45,(run?.62:0)+j*.42,2.5);const len=path.getTotalLength(),delay=step===1?495:100
  const end=svg(wires,'circle',{cx:u,cy:v,r:2.5,fill:'#fff6d9',style:'filter:drop-shadow(0 0 5px #b5ffe2)'})
  if(run){
   path.style.strokeDasharray=len+' '+len
   animate(path,[{strokeDashoffset:len},{strokeDashoffset:0}],335,delay+j*80)
   animate(end,[{opacity:0},{opacity:1}],170,delay+240+j*80)
   const spark=svg(wires,'circle',{r:2.1,fill:'#fff',opacity:0,style:'filter:drop-shadow(0 0 5px #ffdfb7)'})
   animate(spark,Array.from({length:36},(_,i)=>{const pt=path.getPointAtLength(len*i/35);return {transform:'translate('+pt.x+'px,'+pt.y+'px)',opacity:i===35?0:1}}),335,delay+j*80)
  }
 })
}
function change(to,id=idx,initial=false){
 if(!initial&&to===step&&id===idx)return
 if(step===1&&to===2)savedY=scrollY;const from=step,old=machine.getBoundingClientRect();old.x+=scrollX;old.y+=scrollY
 if(!initial&&!step){homeY=scrollY;last=root.activeElement}
 root.getAnimations().filter(a=>a instanceof Animation&&a.constructor.name==='Animation').forEach(a=>a.cancel())
 if(step!==2&&to===2)prior=step
 step=to;idx=id
 const d=groups[idx]
 body.dataset.step=step;body.dataset.s=idx
 $('#intro').hidden=step!==0;$('#heading').hidden=!step;machine.hidden=step===2
 $('#back').hidden=!step;$('#breakdown').hidden=step!==1
 $('#math').hidden=$('#paper').hidden=step!==2
 $('#heading h2').textContent=step===1?'After a low score':'How are repeat rates calculated?'
 if(step)machine.dataset.focus=idx;else delete machine.dataset.focus
 all('.band').forEach((b,j)=>b.classList.toggle('on',idx===j))
 all('#tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===idx))
 all('nav [data-go]').forEach(b=>+b.dataset.go===step?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))
 $('#center').innerHTML=step?d[0]+'<b>'+rate(d)+'</b>'+d[2]+' / '+d[1]:'Pooled gap<b>11.43</b>percentage points'
 $('#page').textContent='0'+(step+1)+'　/　03'
 $('#total').textContent=d[1];$('#hits').textContent=d[2]
 $('#dots').innerHTML='<i class="solid"></i>'.repeat(d[2])+'<i></i>'.repeat(d[1]-d[2])
 $('#legend').textContent='Filled: '+d[2]+' · Open: '+(d[1]-d[2])+'. Grouped by outcome, not time.'
 $('#equations').innerHTML=[idx,1-idx].map((j,i)=>{const g=groups[j];return '<div class="'+(i?'other':'')+'"><p>'+g[0]+'</p><b>'+g[2]+' ÷ '+g[1]+(j?' = ':' ≈ ')+rate(g)+'</b></div>'}).join('')
 all('tbody tr').forEach((tr,i)=>tr.classList.toggle('selected',i===idx*3))
 if(initial)return
 if(from!==step){
  scrollTo(0,step===1&&from===2&&prior===1?(savedY||0):step?0:homeY)
  if(step)$('#heading h2').focus({preventScroll:true})
  else (last&&last.matches('button')?last:all('.pick')[idx]).focus({preventScroll:true})
 }
 route(true);fan(true)
 if(!step&&from){animate(wires,[{opacity:0},{opacity:1}],250,530)}
 if(step!==2&&from!==2&&from!==step){
  const r=machine.getBoundingClientRect(),dx=old.x-scrollX+old.width/2-r.x-r.width/2,dy=old.y-scrollY+old.height/2-r.y-r.height/2
  const end=step?'translate(-5%,12%)':'translateX(-5%)',t=mobile.matches?'':end
  const k=old.width/r.width
  animate(machine,[{transform:t+' translate('+dx+'px,'+dy+'px) scale('+k+')'},{transform:t+' translate('+dx*.84+'px,'+dy*.84+'px) scale('+k*1.105+')',offset:.42},{transform:t||'none'}],700)
 }
 const reveal=(el,delay)=>animate(el,[{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],290,delay)
 if(step===1){
  if(from===2)reveal(machine,0)
  all('.count').forEach((el,i)=>reveal(el,715+i*65))
  all('#dots i').forEach((el,i)=>animate(el,[{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1)'}],205,805+Math.floor(i/20)*22))
  reveal($('#legend'),830);reveal($('#breakdown .actions'),790)
 }else if(step===2){reveal($('#math'),10);reveal($('#paper'),325)}
 else{reveal($('.question'),85);if(from===2)reveal(machine,0)}

}
all('[data-index]').forEach(b=>b.onclick=()=>change(step||1,+b.dataset.index))
all('[data-go]').forEach(b=>b.onclick=()=>change(+b.dataset.go))
function back(){change(step===2?prior:0)}
$('#back').onclick=back
addEventListener('keydown',e=>{if(e.key==='Escape'&&step&&host.classList.contains('active')&&!document.querySelector('dialog[open],.folio-head details[open]')&&host.getBoundingClientRect().bottom>0)back()})
function motion(v){topEl.classList.remove('frozen');
 still=v;topEl.classList.toggle('allowed',!v);topEl.classList.toggle('still',v);$('#motion').textContent=v?'Play':'Pause'
 if(v){root.getAnimations().forEach(a=>a.cancel());body.style.cssText=''}route(false);fan(false)
}
$('#motion').onclick=()=>{
 if(topEl.classList.contains('still')){motion(false);return}
 still=!still
 topEl.classList.toggle('frozen',still)
 $('#motion').textContent=still?'Resume':'Pause'
 if(still)root.getAnimations().filter(a=>a.constructor.name==='Animation').forEach(a=>a.finish())
}
mq.onchange=e=>motion(e.matches)
addEventListener('resize',()=>{if(visible){route(false);fan(false)}})
addEventListener('pointermove',e=>{
 if(still||!visible||e.pointerType!=='mouse')return
 const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
 body.style.setProperty('--dx',x*19+'px');body.style.setProperty('--dy',y*15+'px');body.style.setProperty('--turn',x*3+'deg')
})
change(0,1,true);motion(still);route(false);fan(false)

 $('#print').onclick=()=>window.print()
 function showClassic(){
  host.classList.remove('active');toggle.hidden=false
  toggle.focus({preventScroll:true});toggle.scrollIntoView({block:'start'})
 }
 $('#classic').onclick=showClassic
 toggle.onclick=()=>{
  toggle.hidden=true;host.classList.add('active')
  scrollTo(0,0);route(false);fan(false)
  $('#classic').focus({preventScroll:true})
 }
 old.querySelector('#overview').prepend(toggle)
 function hashes(){
  if(['#overview','#instrument'].includes(location.hash)){showClassic();document.querySelector(location.hash).scrollIntoView()}
  if(['#repeat-counts','#repeat-table'].includes(location.hash)){
   host.classList.add('active');toggle.hidden=true
   change(location.hash==='#repeat-counts'?1:2,1)
   scrollTo(0,0)
  }
  if(location.hash&&document.querySelector(':target')&&!['#instrument','#overview'].includes(location.hash))document.querySelector(':target').scrollIntoView()
 }
 addEventListener('hashchange',hashes)
 if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;if(visible){route(false);fan(false)}
   topEl.classList.toggle('offstage',!visible)
  }).observe(host)
 }
 hashes()
 const initial=location.hash
 if(initial&&document.querySelector(':target')){
  const align=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(location.hash===initial)document.querySelector(':target')?.scrollIntoView()
  }))
  if(document.readyState==='complete')align()
  else addEventListener('load',align,{once:true})
 }
 }catch(e){host.remove();console.error(e)}
}
sheet.onerror=()=>host.remove()
old.before(host)
root.append(sheet,topEl)
})()

