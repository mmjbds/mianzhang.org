const plates=document.querySelectorAll('#field noscript');
function reveal(el){el.outerHTML=el.textContent}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){observer.unobserve(e.target);reveal(e.target.querySelector('noscript'))}
 }),{rootMargin:'520px'});
 plates.forEach(el=>observer.observe(el.parentElement));
 window.addEventListener('beforeprint',()=>{observer.disconnect();plates.forEach(el=>{if(el.isConnected)reveal(el)})})
}else plates.forEach(reveal);
