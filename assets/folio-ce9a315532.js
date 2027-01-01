(()=>{
const zh=document.documentElement.lang.startsWith('zh'), t=(a,b)=>zh?a:b
const plate=document.querySelector('.loom'), tracks=[...plate.querySelectorAll('.track')]
const rail=document.createElement('div')
rail.className='lens'
const states=['all','hit','miss'], names=[t('全部','All'),t('再次低分','Low again'),t('未再低分','Not low again')]
const data=tracks.map(x=>[x.querySelectorAll('rect').length,x.querySelectorAll('rect.hit').length,x.querySelectorAll('rect.miss').length])
tracks.forEach((x,j)=>{
 const [total,,other]=data[j]
 const num=document.createElement('strong'), count=document.createElement('span')
 num.className=count.className='other'
 num.textContent=(100*other/total).toFixed(1)+'%'
 count.textContent=other+' / '+total
 x.querySelector('.units').append(num,count)
})
const buttons=states.map((key,i)=>{
 const b=document.createElement('button')
 b.textContent=names[i];rail.append(b)
 b.onclick=()=>select(i)
 return b
})
const live=document.createElement('span')
live.className='lens-result';live.setAttribute('role','status')
rail.append(live)
function select(i){
 plate.dataset.view=states[i]
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 live.textContent=[t('上轮低分且有下一轮','Eligible transitions'),t('下一轮低于 2 分','Next score < 2'),t('下一轮至少 2 分','Next score ≥ 2')][i]
 live.setAttribute('aria-label',names[i]+' '+tracks.map((x,j)=>x.querySelector('.units span').textContent+' '+data[j][i]+' / '+data[j][0]).join(', '))
}
select(0);plate.querySelector('.key').before(rail)
const pins=[...document.querySelectorAll('.pin input')]
const controls=[...document.querySelectorAll('.comparison tbody th')].map((h,i)=>{
 const b=document.createElement('button')
 b.textContent=h.textContent
 b.onclick=()=>{pins[i].click();sync()}
 h.replaceChildren(b);pins[i].addEventListener('change',sync)
 return b
})
function sync(){controls.forEach((b,i)=>b.setAttribute('aria-pressed',String(pins[i].checked)))}
sync()
if(!window.HTMLDialogElement)return
const dialog=document.createElement('dialog'), img=new Image(),caption=document.createElement('p'), close=document.createElement('button'),next=document.createElement('button')
dialog.className='proofroom'
dialog.setAttribute('aria-label',t('济州现场','Jeju photographs'))
close.textContent=t('关闭','Close');next.textContent=t('切换照片','Switch photo')
close.onclick=()=>dialog.close()
dialog.append(img,caption,next,close);document.body.append(dialog)
const figs=[...document.querySelectorAll('#field figure')]
let current
function show(f){
 const a=f.querySelector('a')
 if(!a)return
 current=f
 img.alt=f.querySelector('img').alt;img.src=a.href
 caption.textContent=f.querySelector('figcaption').textContent
 if(!dialog.open)dialog.showModal()
}
next.onclick=()=>show(figs.find(x=>x!==current))
dialog.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key))next.click()}
figs.forEach(f=>f.addEventListener('click',e=>{
 if(e.target.closest('a')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();show(f)}
}))
})()
