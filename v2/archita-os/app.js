projects.unshift(projects.pop())
projects[0][1]="Featured case study"
﻿const titles=[...projects.map(p=>p[0]),'About me','Contact','Personalisation','Welcome','My Projects','Calculator','Calendar','Sticky Notes','Terminal',"Archita’s Arcade",'Recycle Bin',"Archita’s Playlist",'Résumé','Things I Love','My Little Library','Photo Wall'],wins=[]
let z=5
$('#desktop').onclick=()=>wins.forEach(w=>{
 if(w){w.hidden=true;w.task.className="off";indicate()}
})
function tick(){$("#clock small").textContent=new Date().toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"});$('time').textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'})}tick();setInterval(tick,1000)
titles.slice(0,6).forEach((t,i)=>{
 const b=document.createElement('button')
 b.textContent=t
 b.onclick=()=>{selectIcon(i);openApp(i)};$('nav').append(b)
})
function fit(w){
 if(w.classList.contains("full")||innerWidth<=700)return
 w.style.left=clamp(w.offsetLeft,0,innerWidth-w.offsetWidth)+'px'
 w.style.top=clamp(w.offsetTop,0,$('main').clientHeight-w.offsetHeight)+'px'
}
function openApp(i){
 dismissIntro()
 sounds.play(i<3?"folder":"open")
 let w=wins[i]
 if(!w){
 w=wins[i]=document.createElement('section')
 w.className=i>2?'small':''
 w.dataset.id=i;w.setAttribute('aria-label',titles[i])
 w.innerHTML=`<div class="bar"><b>${icon(i)}${titles[i]}</b><button aria-label="Minimise">−</button><button aria-label="Maximise or restore">□</button><button aria-label="Close">×</button></div><article></article>`
 $('main').append(w)
 const task=document.createElement('button')
 task.innerHTML=icon(i)+titles[i];$('#tasks').append(task);task.onclick=()=>active()===w?min.click():openApp(i)
 task.dataset.id=i;w.task=task
 const [min,max,close]=w.querySelectorAll('button')
 min.onclick=()=>{sounds.play("min");w.hidden=true;task.className='off';task.focus();indicate()}
 max.onclick=()=>{sounds.play("max");if(!w.classList.toggle('full'))fit(w)}
 close.onclick=()=>{sounds.play("close");task.remove();w.remove();wins[i]=null;w.dispose?.();(theme==='room'?$('#start'):($('nav').children[i]||$('#start'))).focus();indicate()}
 w.onpointerdown=w.onfocusin=()=>{w.style.zIndex=++z;indicate()}
 const a=w.lastChild
 if(i===0)yappy(a,w)
 else if(i<3){a.className='viewer';gallery(a,i)
 const next=(i+1)%3
 a.querySelector('.read').insertAdjacentHTML('beforeend','<button class="nextWork" data-app="'+next+'">Next project &middot; '+titles[next]+' &rarr;</button>')
 }
 else if(i===5) settings(a)
 else buildApp(i,a,w)
 let x,y
 drag(w.firstChild,(dx,dy,start)=>{
 if(w.classList.contains('full'))return
 if(start){x=w.offsetLeft;y=w.offsetTop}
 w.style.left=x+dx+'px';w.style.top=y+dy+'px';fit(w)
 })
 w.style.left=(innerWidth-w.offsetWidth)/2+i*5+'px'
 w.style.top=($('main').clientHeight-w.offsetHeight)/2+i*4+'px'
 }
 if(theme==='pixel')pixelLabels()
 w.hidden=false;w.task.className='';fit(w);w.style.zIndex=++z;indicate();(w.querySelector(".shell input,.calc button")||w.querySelector("button")).focus({preventScroll:true});w.task.scrollIntoView({block:"nearest",inline:"nearest"})
}
onresize=()=>wins.forEach(w=>w&&!w.hidden&&fit(w))

setTimeout(()=>$('#boot').remove(),motion&&theme!=='room'?1150:0)




