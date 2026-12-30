const area=document.querySelector('.lookup'),field=area.querySelector('input'),items=[...document.querySelectorAll('#catalog .leaf')];
area.hidden=false;
function filterEntries(){
 const query=field.value.trim().toLowerCase();
 for(const el of items)el.hidden=!el.textContent.toLowerCase().includes(query);
 area.querySelector('output').textContent=items.filter(e=>!e.hidden).length+' / '+items.length;
}
field.addEventListener('input',filterEntries);
field.addEventListener('keydown',e=>{if(e.key==='Escape'){field.value='';filterEntries()}});
filterEntries();
