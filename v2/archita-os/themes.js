function vaporScene(){
 return scene(1200,760,`${grad('dusk','140848 371079 8e24ba ff52a7')}${grad('sun','fff0fc ffa3db ff18ad')}
 <rect width="1200" height="760" fill="url(#dusk)"/>
 ${repeat(85,i=>`<circle class="spark" cx="${i*107%1200}" cy="${i*83%350}" r="${1+i%2}" fill="white"/>`)}
 <circle cx="600" cy="325" r="214" fill="url(#sun)"/>
 ${repeat(10,i=>`<rect x="380" y="${308+i*21}" width="440" height="${3+i}" fill="#9924aa"/>`)}
 <path fill="#220951" d="M0 320L131 410 260 359 492 496H700L881 373 926 400 1200 310V760H0Z"/>
 <g stroke="#56d8ff" fill="none">${repeat(37,i=>`<path d="M${237+i*20} 496L${i*80-840} 760"/>`)}${repeat(14,i=>`<path d="M0 ${496+i*i*1.75}H1200"/>`)}</g>
 ${repeat(2,i=>`<g transform="translate(${i?918:237} ${i?258:190}) scale(${i?-.82:1} 1)" fill="#160637">
 <path d="M-8 0Q-12 209 -75 374H-35Q15 152 6 0"/>
 ${repeat(9,j=>`<path transform="rotate(${j*34-138})" d="M0 0Q100 -93 166 43L132 13 139 28 100 0 110 15 75 -3 84 10 47 -1 54 6Z"/>`)}</g>`)}
 <g transform="translate(600 490) scale(.86)" stroke="#471676" stroke-width="3">
 <path fill="url(#foil)" d="M-140 70V31Q-124 4-55-9L-40-84Q-113-132-85-213Q-38-293 55-245L86-213 77-167 99-129 79-124 72-77Q67-62 23-65L30-15Q114 2 128 37V70Z"/>
 <path fill="#7144bb" d="M-52-13L-40-91 23-66 23-51 -19-45ZM-7-174L71-170 55-156 28-159ZM50-105L76-109 69-102Z"/>
 <path fill="#fff2ff" d="M35-158l29-3-10 9zM-16-13L25-46 35-9 89 24Z"/>
 ${repeat(20,i=>`<circle fill="url(#foil)" cx="${-5+85*Math.cos(2.85+i*.19)}" cy="${-190+65*Math.sin(2.85+i*.19)}" r="${21+i%3*4}"/>`)}
 <path fill="url(#steel)" d="M-151 65H145V88H-151Z M-116 88H116V112H-116Z"/>
 </g>`)
}
function settings(a){
 a.className='choices'
 a.innerHTML=ids.map(t=>`<button data-theme="${t}" aria-pressed="${theme===t}"><img alt="" src="${t}.webp">${names[t]}${t==='room'?' (default)':''}</button>`).join('')+'<a href="preview.html" target="_blank">Compare all themes ↗</a>'
 a.querySelectorAll('button').forEach(b=>b.onclick=()=>applyTheme(b.dataset.theme))
}
function selectIcon(i){
 Array.from($('nav').children).forEach((b,k)=>b.classList.toggle('selected',k===i))
}
$('nav').onfocusin=e=>selectIcon([...$('nav').children].indexOf(e.target))
$('main').addEventListener('pointerdown',e=>{if(!e.target.closest('button,section'))selectIcon(-1)})
function applyTheme(id){
 const changed=theme!==id;theme=id;if(changed)sounds.play("theme");save('theme',id)
 if(location.hash)try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
 document.body.className=id
 document.querySelectorAll('header strong,#boot strong').forEach(el=>el.textContent='Archita.OS')
 $('#wall').innerHTML=({chrome:chromeScene,pixel:pixelScene,vapor:vaporScene})[theme]?.()||''
 const cursor={room:'#e9d5ff',pixel:'#ffc3e8',paper:'#f6dae5',chrome:'#86dfff',vapor:'#fa38cc'}[id]
 const path={pixel:'M2 2h4v4h4v4h4v4h4v3H9v4H5v3H2Z',paper:'M2 2l20 7-10 3-3 10z',chrome:'M2 2Q16 5 22 18L11 14 5 22Z',vapor:'M2 2l20 15-10-1-5 7z',room:'M2 2v20l6-6h12Z'}[id]
 document.body.style.cursor='url("data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26"><path d="${path}" fill="${cursor}" stroke="black" stroke-width="2"/></svg>`)+'") 2 2, auto'
 titles.forEach((t,i)=>{
 const b=$('nav').children[i]
 if(b)b.innerHTML=icon(i)+'<span>'+t+'</span>'
 if(wins[i]){
 wins[i].task.innerHTML=icon(i)+t
 wins[i].querySelector('b').innerHTML=icon(i)+t
 }
 })
 document.querySelectorAll('.choices button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===id))
 refreshTheme()
 if(theme==='pixel')pixelLabels()
 onresize()
}
const menu=document.createElement('div')
menu.id='menu';menu.hidden=true
menu.innerHTML=['Change theme →','Personalisation','Refresh desktop','Reset window positions','Arrange icons','Reset desktop layout','Snap to grid'].map(t=>'<button>'+t+'</button>').join('')
document.body.append(menu)
function showMenu(x,y){
 menu.hidden=false
 menu.style.left=clamp(x,0,innerWidth-menu.offsetWidth)+'px'
 menu.style.top=clamp(y,0,innerHeight-menu.offsetHeight)+'px'
 menu.firstChild.focus()
}
$('#more').onclick=()=>showMenu(innerWidth,42)
document.oncontextmenu=e=>{
 if(e.target.closest('section'))return
 e.preventDefault();showMenu(e.clientX,e.clientY)
}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#menu,#more'))menu.hidden=true})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!menu.hidden){menu.hidden=true;$('#more').focus()}
 if(e.key==='F10'&&e.shiftKey){e.preventDefault();showMenu(innerWidth,42)}
})
menu.onfocusout=e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))menu.hidden=true}
menu.onclick=e=>{
 const i=[...menu.children].indexOf(e.target);menu.hidden=true
 if(i===0)applyTheme(ids[(ids.indexOf(theme)+1)%5])
 if(i===1)openApp(5)
 if(i===2){applyTheme(theme);selectIcon(-1);tick()}
 if(i===4||i===5)arrange()
 if(i===6)toggleSnap()
 if(i===3||i===5){
 resetNotes()
 wins.forEach((w,k)=>{
 if(!w)return
 const hidden=w.hidden
 w.hidden=false;w.classList.remove('full')
 w.style.width=w.style.height=''
 w.style.left=(innerWidth-w.offsetWidth)/2+k*5+'px'
 w.style.top=($('main').clientHeight-w.offsetHeight)/2+k*4+'px'
 fit(w);w.hidden=hidden
 })
 }
}
applyTheme(theme)
updateSnap()
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(ids.includes(id)||id==='book')applyTheme(id==='book'?'room':id)})
