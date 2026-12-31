(() => {
 const area=document.querySelector('.lookup'), field=area.querySelector('input');
 const list=[...document.querySelectorAll('#catalog .leaf')];
 const clean=s=>s.toLowerCase().normalize('NFKC').replace(/[,，]/g,'').trim();
 const text=list.map(e=>clean(e.textContent+' '+[...e.querySelectorAll('a')].map(a=>a.getAttribute('href')).join(' ')));
 function filter(){
   const terms=clean(field.value).split(/\s+/);
   let n=0;
   list.forEach((e,i)=>{e.hidden=!terms.every(word=>text[i].includes(word));if(!e.hidden)n++});
   area.querySelector('output').textContent=n+' / '+list.length;
 }
 function reveal(){
   const target=document.getElementById(location.hash.slice(1));
   if(target && list.includes(target)){
     if(target.hidden){field.value='';filter()}
     target.scrollIntoView({block:'start'});
   }
 }
 area.hidden=false;
 field.addEventListener('input',filter);
 field.addEventListener('keydown',e=>{if(e.key==='Escape'){field.value='';filter()}});
 document.querySelector('.jump').addEventListener('click',e=>{const a=e.target.closest('a');if(a && a.hash===location.hash)reveal()});
 addEventListener('hashchange',reveal);
 addEventListener('pageshow',()=>{filter();reveal()});
 filter();reveal();
})();

