function save(key,val){try{localStorage.setItem('archita.'+key,val)}catch{}}
function read(key,def=''){try{return localStorage.getItem('archita.'+key)??def}catch{return def}}
function active(){return wins.filter(w=>w&&!w.hidden).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0]}
function indicate(){const top=active();wins.forEach(w=>{if(w)w.task.classList.toggle('current',w===top)})}
function desktopIcon(i){
 if(i<6&&theme!=='book'&&i>=3)return svgIcon(i,theme)
 const path=['M16 38l8-9 8 7 14 4v5H16Z M16 49h31','M30 44l-2-8-9-4 3-3 9 1 9-9 4 2-6 11 3 8-2 2-5-6Z','M19 25h26v15H32l-9 6v-6h-4Z M24 33h3m4 0h3m4 0h3','M24 29a8 8 0 1 0 16 0a8 8 0 1 0-16 0M18 49q14-24 28 0','M15 24h34v23H15z M15 24l17 14 17-14','M20 24h25M20 34h25M20 44h25M27 20v8m12 2v8m-10 2v8'][[2,0,1][i]??i]||'M18 18h28v28H18zM18 26h28M24 33h16M24 39h11'
 const color={room:'#e9d5ff',chrome:'url(#foil)',pixel:'#fff8dd',paper:'#f7cdda',vapor:'#fc9fe2',book:'#f2dfb8'}[theme]
 const back=theme==='book'?'M8 7H53V58H8Z M16 7V58 M39 8V18L44 14L49 18V8':theme==='vapor'?'M4 6H60V52H4Z M20 58H44 M32 52V58 M4 16H60 M9 11H15':'M4 11H24L30 17H60V54H4Z M4 21H60'
 return `<svg viewBox="0 0 64 64" aria-hidden="true" stroke="var(--ink)" stroke-width="3" stroke-linejoin="${theme==='pixel'?'miter':'round'}"><path d="${back}" fill="${color}"/><path d="${path}" fill="none" stroke-width="3.5"/></svg>`
}
const launcher=$('#launcher'),search=launcher.firstChild
function launch(i){launcher.hidden=true;openApp(i)}
function findApps(all=false){
 const q=search.value.trim().toLowerCase()
 const entries=all||q?titles.map((_,i)=>i):[0,1,2,7,3,15,-1,5,4,-2]
 $('#results').replaceChildren()
 entries.forEach(i=>{
 const t=({'-1':'All Applications →','-2':'Restart Desktop'})[i]||(!all&&!q&&i===7?'Selected Work':titles[i])
 if(!(t+({14:" music player spotify",12:" snake playground games",17:" books"}[i]||"")).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(q.normalize('NFD').replace(/[\u0300-\u036f]/g,'')))return
 const b=document.createElement('button');b.textContent=t;if(i===0)b.dataset.featured="true"
 b.onclick=()=>i===-1?findApps(true):i===-2?location.reload():launch(i)
 $('#results').append(b)
 })
 if(!all&&!q)$('#results').insertAdjacentHTML('beforeend',profiles)
 if(!$('#results').children.length)$('#results').textContent='No applications found'
}
$('#start').onclick=()=>{launcher.hidden=!launcher.hidden;if(!launcher.hidden)sounds.play("start");search.value='';findApps();if(!launcher.hidden)search.focus()}
search.oninput=()=>findApps(true)
search.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#results button')?.click()}}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#launcher,#start'))launcher.hidden=true})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!launcher.hidden){launcher.hidden=true;$('#start').focus()}})
$('#welcome').onclick=()=>launch(6)
$('#trayTheme').onclick=()=>launch(5)
$('#clock').onclick=()=>launch(9)
$('#work').onclick=()=>launch(7)
let snap=read('snap')==='true'
function updateSnap(){menu.lastChild.textContent='Snap to grid '+(snap?'✓':'')}
function toggleSnap(){snap=!snap;save('snap',snap);updateSnap()}
const desk=$('main')
function movable(el,key,grid=false){
 const container=grid?desk:craft;let x,y,moved=false
 const restore=()=>{
 const pos=read(key).split(',')
 if(pos.length===2&&el.offsetWidth)place(+pos[0]*container.clientWidth,+pos[1]*container.clientHeight)
 }
 function place(a,b){
 const r=el.getBoundingClientRect(),d=container.getBoundingClientRect()
 const q=grid&&snap?24:1
 const left=clamp(Math.round(a/q)*q,0,d.width-r.width),top=clamp(Math.round(b/q)*q,0,d.height-r.height)
 el.style.translate=(parseFloat(el.style.getPropertyValue('--dx'))||0)+left-r.left+d.left+'px '+((parseFloat(el.style.getPropertyValue('--dy'))||0)+top-r.top+d.top)+'px'
 const [dx,dy]=el.style.translate.split(' ')
 el.style.setProperty('--dx',dx);el.style.setProperty('--dy',dy||'0')
 }
 function start(){const r=el.getBoundingClientRect(),d=container.getBoundingClientRect();x=r.left-d.left;y=r.top-d.top}
 function persist(){start();save(key,[x/container.clientWidth,y/container.clientHeight])}
 drag(el,(dx,dy,first)=>{if(first)start();place(x+dx,y+dy)},did=>{if(did){persist();moved=true;setTimeout(()=>moved=false,0)}})
 el.addEventListener('click',e=>{if(moved)e.stopImmediatePropagation()},true)
 el.addEventListener('keydown',e=>{
 if(!e.altKey||!e.key.startsWith('Arrow'))return
 e.preventDefault();start()
 place(x+24*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),y+24*((e.key==='ArrowDown')-(e.key==='ArrowUp')));persist()
 })
 el.restore=restore;el.reset=()=>{save(key,'');el.style.translate='';el.style.removeProperty('--dx');el.style.removeProperty('--dy')}
}
const shortcuts=[...$('nav').children]
shortcuts.forEach((b,i)=>{movable(b,(i<3?'featuredIcon':'icon')+i,true);if(i<3)b.title='Open Project'})
function arrange(){shortcuts.forEach(b=>b.reset())}
function refreshTheme(){
 if(theme==='paper')prepareScrap()
 roomTheme()
 ;[3,6,16].forEach(i=>{if(wins[i])profile(wins[i].lastChild,i)})
 shortcuts.forEach(b=>b.restore())
}
addEventListener('resize',()=>{shortcuts.forEach(b=>b.restore());document.querySelectorAll('#craft .movable').forEach(b=>b.restore())})

