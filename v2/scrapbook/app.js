projects.forEach(([name,type,desc],i)=>{
 $('main').insertAdjacentHTML('beforeend',`<button class="snap s${i}">${pic(i)}${name} ↗</button>`)
 $('#notes').insertAdjacentHTML('beforeend',`<section><div>0${i+1} / ${type}<h2>${name}</h2><p>${desc}</p><button>See all screens ↗</button></div><button class="print">${pic(i,1)}${pic(i)}</button></section>`)
 $('#notes').lastChild.querySelectorAll('button').forEach(b=>b.onclick=()=>explore(i))
})
$('footer').innerHTML='Write to me ✎ '+email
let layer=8,n=0
document.querySelectorAll('.paper,.star,.snap').forEach(el=>{
 let x=0,y=0,a,b,skip=false
 drag(el,(dx,dy,start)=>{
 if(start){a=x;b=y;el.style.zIndex=++layer}
 x=clamp(a+dx,-el.offsetLeft,innerWidth-el.offsetLeft-el.offsetWidth)
 y=clamp(b+dy,-el.offsetTop,$('main').clientHeight-el.offsetTop-el.offsetHeight)
 el.style.translate=x+'px '+y+'px'
 },m=>{skip=m;setTimeout(()=>skip=false,0)})
 el.onclick=()=>{if(!skip)el.matches('.star')?el.textContent=['✿','☻','♥','✸'][++n%4]:el.matches('.snap')&&explore(+el.className.at(-1))}
})
document.querySelectorAll('section').forEach(s=>new IntersectionObserver(es=>s.classList.toggle('seen',es[0].isIntersecting)).observe(s))
