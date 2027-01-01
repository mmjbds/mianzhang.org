const still=matchMedia('(prefers-reduced-motion: reduce)');
if(matchMedia('(hover:hover)').matches){
 for(const el of document.querySelectorAll('.leaf,.preprints article,.entry,.opening .loom')){
  el.addEventListener('pointermove',event=>{
   if(still.matches)return;
   const box=el.getBoundingClientRect();
   el.style.setProperty('--px',event.clientX-box.left+'px');
   el.style.setProperty('--py',event.clientY-box.top+'px');
  });
 }
}
if(document.querySelector('.reading-note,.outline')){
 const meter=document.createElement('div');meter.className='folio-meter';meter.ariaHidden='true';document.body.append(meter);
 function measure(){meter.style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'}
 addEventListener('scroll',measure,{passive:true});measure()
}

;(()=>{
const menu=document.querySelector('.folio-head details')
if(menu){
 document.addEventListener('click',e=>{
  if(menu.open&&(!menu.contains(e.target)||e.target.closest('a')))menu.open=false
 })
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.open&&!document.querySelector('dialog[open]')){
   menu.open=false;menu.querySelector('summary').focus()
  }
 })
}
document.querySelectorAll('.folio-head nav a').forEach(a=>{
 if(a.origin===location.origin&&a.pathname===location.pathname&&!a.hash)a.setAttribute('aria-current','page')
})
const field=document.querySelector('.lookup input')
if(!field)return
const reset=document.createElement('button')
reset.type='button';reset.className='lookup-help'
const zh=document.documentElement.lang.startsWith('zh')
function update(){
 reset.hidden=!field.value
 const empty=!document.querySelector('#catalog .leaf:not([hidden])')
 reset.textContent=empty?(zh?'未找到条目，清除筛选':'No matches. Clear search'):(zh?'清除筛选':'Clear search')
}
reset.onclick=()=>{field.value='';field.dispatchEvent(new Event('input',{bubbles:true}));field.focus()}
field.closest('.lookup').after(reset)
for(const event of ['input','keyup'])field.closest('.lookup').addEventListener(event,update)
for(const event of ['pageshow','hashchange','click'])window.addEventListener(event,()=>requestAnimationFrame(update))
update()
})()

