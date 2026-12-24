projects.forEach(([name,type,desc],i)=>{
 $('main').insertAdjacentHTML('beforeend',`<section id="${i?'work'+i:'work'}"><article><div><small>0${i+1} / 03 &nbsp; — &nbsp; ${type}</small><h2>${name}</h2><p>${desc}</p><button>Explore ${projects[i][4].length} screens ↗</button></div><button class="art">${pic(i,1)}${pic(i)}${pic(i,2)}</button></article></section>`)
 $('main').lastChild.querySelectorAll('button').forEach(b=>b.onclick=()=>explore(i))
})
$('footer').insertAdjacentHTML('beforeend',email)
if(motion){
 const scenes=[...document.querySelectorAll('section')]
 let pending=false
 function frame(){
 pending=false
 const t=Math.min(scrollY/innerHeight,1)
 $('h1').style.transform='translateX('+(-t*24)+'vw)'
 $('.hero img').style.clipPath='ellipse('+(50-t*25)+'% 50% at center)'
 scenes.forEach(s=>{
 const r=s.getBoundingClientRect()
 if(r.bottom<0||r.top>innerHeight)return
 const p=clamp(-r.top/(r.height-innerHeight),-.7,1)
 s.style.setProperty('--p',p)
 })
 }
 onscroll=onresize=()=>{if(!pending)requestAnimationFrame(frame);pending=true}
 onpointermove=e=>document.body.style.setProperty('--x',(e.clientX/innerWidth-.5)*3+'vw')
 frame()
}
