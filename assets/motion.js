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
