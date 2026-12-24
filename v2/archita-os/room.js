// All room positions are measured in the original illustration's coordinate system.
const studio=$('#studio'),pan=$('#panorama')
const symbols4={
 notes:'M4 3h16v12l-6 6H4ZM14 21v-6h6M8 8h8M8 12h4',
 home:'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',
 projects:'M2 6V4h7l3 3h10v13H2ZM2 10h20',
 resume:'M5 2h10l4 4v16H5ZM9 11h6m-6 4h6M14 2v5h5',
 about:'M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21c0-10 16-10 16 0Z',
 music:'M8 18V6l12-3v13M8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 games:'M6 6h12q3 0 4 11 0 5-6-1H8q-6 6-6 1Q3 6 6 6ZM6 11h4M8 9v4m8-3h.5m2 2h.5',
 contact:'M2 5h20v14H2ZM2 5l10 8L22 5',
 books:'M12 6Q6 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 grid:'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
 star:'M12 2Q13 11 22 12 13 13 12 22 11 13 2 12 11 11 12 2Z',
 themes:'M12 2 1 8l11 6 11-6ZM2 13l10 5 10-5M2 17l10 5 10-5'
}
const glyph=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${symbols4[k]}"/></svg>`
const pins=[[7,'projects','Projects'],[15,'resume','Résumé'],[3,'about','About Me'],[14,'music','Music'],[12,'games','Games'],[4,'contact','Contact']]
$('#pinned').innerHTML=pins.map(([i,k,name])=>`<button data-app="${i}" title="${name}" aria-label="${name}">${glyph(k)}<span>${name}</span></button>`).join('')
$('#home').innerHTML=glyph('home')+'<span>Return to My Room</span>'
$('#home').onclick=()=>{applyTheme('room');$('#desktop').click();centerDesk()}
$('#desktop').insertAdjacentHTML('afterend','<button id="roomHome" title="Return to My Room">'+glyph('home')+'<span>Home</span></button>')
$('#roomHome').onclick=()=>{$('#desktop').click();dismissIntro();centerDesk()}
$('#start').insertAdjacentHTML('afterbegin',glyph('grid'))
$('#trayTheme').insertAdjacentHTML('afterbegin',glyph('themes'))
function enlargePhoto(src){
 const d=document.createElement('dialog')
 d.className='enlarge'
 d.innerHTML='<button aria-label="Close photograph">×</button><img src="'+src+'" alt="Archita Upadhyay">'
 document.body.append(d);d.onclose=()=>d.remove();d.onclick=()=>d.close();d.showModal()
}
function photoWall(a){
 a.innerHTML='<h2>Photo Wall</h2><div class="photoSet">'+Object.values(photos).map((url,i)=>`<button aria-label="Enlarge photograph ${i+1}"><img src="${url}" alt="Archita Upadhyay"></button>`).join('')+'</div><button data-app="3">About Me ↗</button>'
 a.querySelectorAll('.photoSet button').forEach(el=>el.onclick=()=>enlargePhoto(el.firstChild.src))
}
function rect(x,y,w,h){return `left:${x/16.72}%;top:${y/9.41}%;width:${w/16.72}%;height:${h/9.41}%`}
function item(id,box,name,run,html='',tag='',icon=''){
 const b=document.createElement('button')
 b.id=id;b.className='object';b.style.cssText=rect(...box)
 b.title=name;b.setAttribute('aria-label',name)
 if(typeof run==='number')b.dataset.app=run
 else b.onclick=()=>{dismissIntro();run(b)}
 b.innerHTML=html+(tag?`<span class="floatTag">${glyph(icon)}${tag}</span>`:'')
 studio.append(b);return b
}
function react(b,text,sound='sticker'){
 sounds.play(sound)
 b.classList.remove('react');void b.offsetWidth;b.classList.add('react')
 let s=b.querySelector('.reaction')
 if(!s){s=document.createElement('span');s.className='reaction';b.append(s)}
 s.textContent=text
 clearTimeout(b.restoreTimer);b.restoreTimer=setTimeout(()=>{b.classList.remove('react');s.remove()},1650)
}
function furnish(){
 studio.innerHTML=`<div class="lampLight"></div>
 <div class="outside" aria-hidden="true">${repeat(47,i=>`<i style="left:${i*17%100}%;--d:${.6+i%7*.08}s;animation-delay:-${i*.3}s"></i>`)}
 ${repeat(9,i=>`<b style="left:${12+i*17%85}%;top:${i*23%65}%;animation-delay:-${i*.7}s"></b><em style="left:${i*41%100}%;animation-delay:-${i}s"></em>`)}<div class="cloudbank"></div></div>
 <div class="motes" aria-hidden="true">${repeat(20,i=>`<i style="left:${i*43%100}%;top:${i*17%85}%;animation-delay:-${i}s"></i>`)}</div><div class="steam"><i></i><i></i></div>`
 item('monitor',[688,327,333,186],'View Yappy case study',0,`<img class="interface" src="../../assets/yappy/invite%20(2).png" alt="Yappy desktop workspace"><span>View Case Study ↗</span>`)
 item('roomProjects',[769,246,170,58],'Browse all three projects',7,'','Projects','projects')
 const frames=[[92,162,100,115],[211,176,98,105],[102,289,96,106],[213,295,96,109]]
 ;[portrait,photos.chrome,photos.book,photos.vapor].forEach((url,i)=>item('photo'+i,frames[i],'Enlarge photograph '+(i+1),()=>enlargePhoto(url),'<img src="'+url+'" alt="Archita Upadhyay">').classList.add('polaroid'))
 item('roomAbout',[129,412,152,47],'Meet Archita',3,'','About Me','about')
 item('lamp',[555,269,120,131],'Switch to daylight',b=>{
 const day=document.body.toggleAttribute('data-day')
 b.title=day?'Switch to night':'Switch to daylight';b.setAttribute('aria-label',b.title)
 b.setAttribute('aria-pressed',day);mini.sync();sounds.sync();sounds.play('ok')
 })
 item('roomMusic',[437,471,102,133],'Open Music Player',14,'','Music','music')
 item('speakerL',[624,479,54,108],'Sound and rain controls',()=>$('#sound').click())
 item('speakerR',[1042,472,55,94],'Volume controls',()=>$('#sound').click())
 item('roomResume',[1120,540,130,62],'View or download résumé',15,'','Résumé','resume')
 item('keyboard',[728,562,141,43],'Open Terminal',11)
 item('roomGames',[81,793,152,100],'Play Snake',12,'','Games','games')
 item('roomContact',[1121,738,158,89],'Contact Archita',4,glyph('contact'),'Contact','contact')
 item('roomLibrary',[1247,98,221,51],'Browse My Little Library',17,'','My Little Library','books')
 shelf.slice(0,5).forEach((book,i)=>{
 const b=item('novel'+i,i<2?[1385+44*i,266,42,100]:[1258+(i-2)*24,145,24,84],book.title+' — '+book.author,()=>{launch(17);wins[17].showBook(i)})
 b.classList.add('spine');b.style.setProperty('--book',dyes[i])
 // Typeset along the spine in artwork units, independent of viewport fonts.
 const lines=[['A Thousand','Splendid Suns'],[book.title],['The','Metamorphosis'],[book.title],['Gunahon','Ka Devta']][i]
 const [length,width]=i<2?[100,42]:[84,24]
 const size=i<2?10:8
 b.innerHTML=`<svg aria-hidden="true" viewBox="0 0 ${width} ${length}" preserveAspectRatio="none">
 <g transform="translate(${width} 0) rotate(90)" font-family="Georgia,serif" font-size="${size}" text-anchor="middle">
 <path d="M5 3V${width-3}M${length-5} 3V${width-3}" stroke="currentColor" stroke-opacity=".58" stroke-width=".65"/>
 ${lines.map((line,j)=>`<text x="${length/2}" y="${width/2+(j-(lines.length-1)/2)*size*1.1+size*.33}">${line}</text>`).join('')}
 </g></svg>`
 })
 item('camera',[1291,311,94,63],'Open photo wall',18)
 item('robot',[1326,147,56,89],'Say hello to the little robot',b=>react(b,'Hi!'))
 item('arm',[1336,470,123,117],'Wake the robotic arm',()=>roomRig.play('arm'))
 item('drone',[1228,412,164,67],'Fly the miniature drone',()=>roomRig.play('drone'))
 item('guitar',[1490,357,121,283],'Strum the guitar',()=>roomRig.play('guitar'),repeat(6,i=>'<i id="string'+i+'" style="left:'+(25+i*2.35)+'%"></i>'))
 const {x:bx,y:by,diameter}=roomRig.ball
 item('ball',[bx-diameter/2,by-diameter/2,diameter,diameter],'Bounce the volleyball',()=>roomRig.play('ball'),`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="leather" cx=".3" cy=".25" r=".76"><stop stop-color="#fff" stop-opacity=".44"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#160e30" stop-opacity=".69"/></radialGradient></defs><circle cx="50" cy="50" r="50" fill="#fff3df"/>${repeat(3,i=>`<g transform="rotate(${i*120} 50 50)" stroke="#4c3663" stroke-width=".75"><path fill="#6953a8" d="M50 50Q30 26 50 0A50 50 0 0 1 91 21Q59 8 50 50Z"/><path fill="#f5c2d9" d="M50 50Q59 8 91 21Q59 12 50 50Z"/><path fill="none" d="M50 50Q42 18 69 4"/></g>`)}<circle cx="50" cy="50" r="50" fill="url(#leather)"/></svg>`)
 roomRig.mount()
 item('litHeart',[148,88,58,55],'Send a heart',b=>react(b,'♥'))
 item('litStar',[238,113,68,65],'Make a wish',b=>react(b,'✦ ✧ ✦'))
 item('memoLink',[285,431,104,47],'Open Sticky Notes',10,'','Notes','notes')
 item('roomClock',[735,66,99,51],'Open Calendar',9)
 const list=document.createElement('div')
 list.className='wallList'
 list.innerHTML='<button data-app="16">Things I Love ♡</button>'+checklist()
 studio.append(list)
 list.querySelectorAll('label').forEach((l,i)=>l.lastChild.textContent=['Music','Movies','Reading books','Coding','Designing','Editing','Robotics','Photography','Playing sports','Sleeping'][i])
 const order=[0,1,2,4,5,6,7,8,3,9]
 list.querySelectorAll('input').forEach((b,i)=>{b.dataset.love=order[i];b.checked=shared.has(order[i])})
}
const tour=document.createElement('aside')
tour.id='tour';tour.hidden=true
tour.innerHTML=`<button id="skip">Skip intro ×</button><h2>Hey, I'm Archita.</h2><p>Welcome to my little corner of the internet. Explore my work, discover the things I love, and make yourself at home.</p><div><button data-app="7">Explore My Work</button><button data-app="15">View Résumé</button><button id="look">Explore the Room</button></div>`
desk.append(tour)
function dismissIntro(){
 if(!tour.hidden){save('intro4','seen');tour.hidden=true}
 studio.classList.remove('arriving')
}
$('#skip').onclick=$('#look').onclick=dismissIntro
const zones=document.createElement('div')
zones.id='zones'
zones.innerHTML='<button>← Bed</button><button>Desk</button><button>Shelves →</button><button>Quick access</button>'
desk.append(zones)
function zone(k,behavior='auto'){
 const max=studio.offsetWidth-pan.clientWidth
 pan.scrollTo({left:[0,.52*max,max][k],behavior})
}
function centerDesk(){zone(read('mini.enabled','true')==='true'?0:1)}
Array.from(zones.children).forEach((b,i)=>b.onclick=()=>{dismissIntro();if(i===3)$('#start').click();else zone(i,motion?'smooth':'auto')})
function roomTheme(){
 const inRoom=theme==='room'
 if(inRoom&&!studio.children.length)furnish()
 roomRig.sync()
 mini.sync()
 if(inRoom){
 roomTick()
 centerDesk()
 if(read('intro4')!=='seen'){
 studio.classList.add('arriving');tour.hidden=false
 }
 }else if(!tour.hidden)dismissIntro()
 sounds.sync()
}
pan.addEventListener('pointerdown',dismissIntro)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!tour.hidden)dismissIntro()})
addEventListener('resize',()=>{if(theme==='room')centerDesk()})
function roomTick(){
 if(theme!=='room'||!$('#roomClock'))return
 const now=new Date()
 $('#roomClock').innerHTML=String(now.getHours()).padStart(2,'0')+'<span>:</span>'+String(now.getMinutes()).padStart(2,'0')
}
setInterval(roomTick,1000)

