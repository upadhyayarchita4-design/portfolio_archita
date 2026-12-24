const projects=[
 ['Allbirds','E-commerce redesign','From the homepage to the women’s collection, follow the shift from lifestyle photography to product grids and colour choices.','allbirds',['Homepage','NEW ARRIVALS','SHOP ALL',"WOMEN\'S"]],
 ['Flight Booking','Travel website','Compare flights, pick a fare and follow the trip summary through passenger details and payment.','flight-booking',['Flights','Results','Selection','Passenger Details','Payments']],
 ['Yappy','Community chat app','Create a server, invite friends and switch between conversations. Explore the account screens at the end of the gallery.','yappy',['Landing page','Server','Server (1)','Server (2)','invite friend','invite link','invite (1)','invite (2)','invite (3)','Dashboard','Chat','Chat (1)','LOADING PAGE','Sign Up','Login','Verify','FORGOT PASSWORD']]
]
const $=s=>document.querySelector(s), portrait='../../assets/portrait.webp', email='<a href="mailto:storymtch@gmail.com">storymtch@gmail.com ↗</a>'
const src=(i,j=0)=>'../../assets/'+projects[i][3]+'/'+encodeURIComponent(projects[i][4][j])+'.png'
const pic=(i,j=0)=>`<img draggable="false" src="${src(i,j)}" alt="${projects[i][0]} · ${projects[i][4][j]}">`
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
function gallery(el,i,j=0){
 const [name,type,desc,,screens]=projects[i]
 el.innerHTML=`<div class="tools"><button aria-label="Previous screen">←</button><select aria-label="Choose screen">${screens.map((s,k)=>`<option>${k+1} / ${screens.length} · ${s}</option>`).join('')}</select><button aria-label="Next screen">→</button></div><div class="read" tabindex="0"><h2>${name} · ${type}</h2><p>${desc}</p><a target="_blank" aria-label="Open full resolution image in new tab"></a></div>`
 const sel=el.querySelector('select'), link=el.querySelector('a')
 function show(k){j=(k+screens.length)%screens.length;sel.selectedIndex=j;link.href=src(i,j);link.innerHTML=pic(i,j);link.parentNode.scrollTop=0}
 sel.onchange=()=>show(sel.selectedIndex)
 el.querySelectorAll('button').forEach((b,n)=>b.onclick=()=>show(j+(n?1:-1)))
 show(j)
}
function explore(i,j=0){
 const d=document.createElement('dialog')
 d.innerHTML='<button class="exit" aria-label="Close gallery">×</button><div class="viewer"></div>'
 document.body.append(d); gallery(d.lastChild,i,j)
 d.firstChild.onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal()
}
function drag(handle,move,finish=()=>{}){
 handle.onpointerdown=e=>{
 if(e.button||e.target.closest('button')&&e.target.closest('button')!==handle)return
 const x=e.clientX,y=e.clientY
 let moved=false
 handle.setPointerCapture(e.pointerId)
 handle.onpointermove=a=>{
 const dx=a.clientX-x,dy=a.clientY-y
 if(!moved&&Math.hypot(dx,dy)<4)return
 move(dx,dy,!moved);moved=true
 }
 handle.onlostpointercapture=()=>{handle.onpointermove=null;finish(moved)}
 }
}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
