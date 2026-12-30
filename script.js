window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('hide'),650));
setTimeout(()=>document.getElementById('loader').classList.add('hide'),2600);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('.card,.plan,.review,.steps>div,.why-img,.bigcta').forEach(el=>{el.classList.add('reveal');io.observe(el)});
