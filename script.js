const v=document.getElementById('view'),bs=[...document.querySelectorAll('#steps button')];
bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));v.src=document.getElementById(b.dataset.i).src});
const ls=[...document.querySelectorAll('nav div div a')];
const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)ls.forEach(a=>a.classList.toggle('on',a.hash=='#'+e.target.id))}),{rootMargin:'-40% 0px -55%'});
document.querySelectorAll('section[id]').forEach(s=>o.observe(s));
