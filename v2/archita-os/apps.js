// Set these relative paths when authorised files are available.
const media={music:[],resume:'../../assets/resume.pdf'}
function buildApp(i,a,w){
 a.className='pane'
 if(i===17)library(a,w)
 if(i===18)photoWall(a)
 if([3,6,16].includes(i))return profile(a,i)
 if(i===4)a.innerHTML='<h1>Say hello.</h1><p>'+about[4]+'</p>'+email+contactLinks
 if(i===7)explorer(a)
 if(i===8)calculator(a)
 if(i===9)calendar(a)
 if(i===10)notes(a)
 if(i===11)terminal(a)
 if(i===12)snake(a,w)
 if(i===13)a.innerHTML='<h2>Rejected ideas</h2><p>Three perfectly fictional design decisions.</p><details><summary>Invisible navigation</summary>Still looking for it.</details><details><summary>Mandatory 45-minute splash screen</summary>Too short for a feature film.</details><details><summary>Every button says Maybe</summary>Possibly.</details>'
 if(i===14)playlist(a,w)
 if(i===15)resumeApp(a,w)
 if(i===13)binApp(a)
}
function explorer(a){
 function home(){
 a.innerHTML='<h2>My Projects</h2>'+projects.map(([t],i)=>`<button class="entry">${desktopIcon(i)}${pic(i,i===0?7:0)}${t} →</button>`).join('')
 a.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
 a.innerHTML=`<button>← Back</button> <button>My Projects</button> / ${projects[i][0]}<p>${projects[i][2]}</p><button class="entry" data-app="${i}">${pic(i,i===0?7:0)}Open Project ↗</button>`
 a.firstChild.onclick=a.children[1].onclick=home
 })
 }
 home()
}
function calculator(a){
 let value='0',stored=null,op='',fresh=false
 a.innerHTML='<div class="calc"><output>0</output>'+['C','±','⌫','÷',7,8,9,'×',4,5,6,'−',1,2,3,'+',0,'.','='].map(k=>'<button>'+k+'</button>').join('')+'</div>'
 function key(k){
 if(k==='C'||value==='Error'){value='0';stored=null;op='';fresh=false}
 if(/^[0-9.]$/.test(k)){
 if(fresh)value='0'
 fresh=false
 if(k==='.'&&!value.includes('.'))value+='.'
 if(k!=='.'&&value.length<15)value=value==='0'?k:value+k
 }else if(k==='±')value=String(-Number(value))
 else if(k==='⌫')value=value.slice(0,-1).replace(/^-$|^$/,'0')
 else if(['+','−','×','÷','='].includes(k)){
 const v=Number(value)
 if(op&&(!fresh||k==='=')){
 const result={'+':stored+v,'−':stored-v,'×':stored*v,'÷':stored/v}[op]
 value=Number.isFinite(result)?String(+result.toPrecision(12)):'Error'
 }
 stored=Number(value);op=k==='='?'':k;fresh=true
 }
 a.querySelector('output').textContent=value
 }
 a.querySelectorAll('button').forEach(b=>b.onclick=()=>key(b.textContent))
 a.onkeydown=e=>{
 const k=({'*':'×','-':'−','/':'÷',Backspace:'⌫',Enter:'='})[e.key]||e.key
 if(/^[0-9.+×÷−=⌫]$/.test(k)){e.preventDefault();key(k)}
 }
}
function calendar(a){
 const now=new Date();let date=new Date(now.getFullYear(),now.getMonth(),1)
 function draw(){
 const y=date.getFullYear(),m=date.getMonth()
 a.innerHTML='<div class="month"><button aria-label="Previous month">←</button>'+date.toLocaleDateString('en',{month:'long',year:'numeric'})+'<button aria-label="Next month">→</button></div><div class="days">'+['Su','Mo','Tu','We','Th','Fr','Sa'].map(t=>'<b>'+t+'</b>').join('')+repeat(date.getDay(),()=>'<span></span>')+repeat(new Date(y,m+1,0).getDate(),i=>'<span '+(new Date(y,m,i+1).toDateString()===now.toDateString()?'aria-current="date"':'')+'>'+(i+1)+'</span>')+'</div><button>Today</button>'
 a.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{date=i===2?new Date(now.getFullYear(),now.getMonth(),1):new Date(y,m+(i?1:-1),1);draw()})
 }
 draw()
}
function notes(a){
 const items=JSON.parse(read('notes','[]'))
 a.innerHTML='<button>+ New note</button><div class="board"></div>'
 const board=a.lastChild,persist=()=>save('notes',JSON.stringify(items))
 function add(item){
 const el=document.createElement('div');el.className='memo'
 el.innerHTML='<div tabindex="0" aria-label="Move note with arrow keys">··· <button aria-label="Delete note">×</button></div><textarea aria-label="Note text"></textarea>'
 board.append(el)
 const box=el.lastChild;box.value=item.text;box.oninput=()=>{item.text=box.value;persist()}
 el.querySelector('button').onclick=()=>{items.splice(items.indexOf(item),1);el.remove();persist()}
 function pos(x,y){
 item.x=clamp(x,0,board.clientWidth-el.offsetWidth);item.y=clamp(y,0,board.clientHeight-el.offsetHeight)
 el.style.left=item.x+'px';el.style.top=item.y+'px'
 }
 let x,y
 drag(el.firstChild,(dx,dy,first)=>{if(first){x=item.x;y=item.y}pos(x+dx,y+dy)},persist)
 el.firstChild.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();pos(item.x+12*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),item.y+12*((e.key==='ArrowDown')-(e.key==='ArrowUp')));persist()}}
 el.onpointerdown=()=>el.style.zIndex=++z
 pos(item.x,item.y)
 }
 items.forEach(add)
 a.firstChild.onclick=()=>{sounds.play("ok");const item={text:'',x:items.length*30%220,y:items.length*40%180};items.push(item);add(item);persist();board.lastChild.lastChild.focus()}
}
function terminal(a){
 a.innerHTML='<div class="shell"><pre aria-live="polite">Archita.OS / Type help to begin. Tab completes commands.</pre><form>→ <input autocomplete="off" spellcheck="false" aria-label="Command"></form><small></small></div>'
 const input=a.querySelector('input'),log=a.querySelector('pre'),hint=a.querySelector('small')
 const history=[]
 let cursor=0,draft=''
 const room=()=>{if(theme!=='room')applyTheme('room');dismissIntro();$('#desktop').click()}
 const lighting=day=>{room();if(document.body.hasAttribute('data-day')!==day)$('#lamp').click()}
 const commands={
  about:['About Archita',()=>about.join(' ')],projects:['List projects',()=>projects.map(p=>p[0]).join(' / ')],
  skills:['Design and development skills',()=>skills],interests:['Things I love',()=>loves.join(', ')],
  contact:['Show my email',()=> 'storymtch@gmail.com'],theme:['Current theme',()=>names[theme]+' · Use Personalisation to switch.'],
  whoami:['Meet the designer',()=> 'Archita Upadhyay · UI/UX Designer'],
  hi:['Greet Archita',()=> 'Hi there! Welcome to my room.'],hello:['Say hello',()=> 'Hello! Try archito hello for a wave.'],
  day:['Turn on daylight',()=>lighting(true)],night:['Bring back the stars',()=>lighting(false)],
  secret:['Discover a hidden move',()=>{room();mini.choose('dance')}],
  clear:['Clear this session’s output',()=>{}],
  exit:['Close Terminal',()=>a.parentElement.querySelector('.bar [aria-label="Close"]').click()],
  help:['List commands',()=>Object.entries(commands).map(([k,[desc]])=>k.padEnd(20)+desc).join('\n')]
 }
 for(const [cmd,id,desc] of [['open yappy',0,'Open the Yappy case study'],['resume',15,'Open résumé'],['play snake',12,'Visit the arcade'],['music',14,'Open playlist'],['books',17,'Browse my library'],['sudo hire archita',4,'Get in touch']]){
  commands[cmd]=[desc,()=>{launch(id)}]
 }
 for(const key of ['work','sleep','dance','hello'])commands['archito '+key]=['Mini Archito · '+key,()=>{room();mini.choose(key)}]
 const value=()=>input.value.trim().toLowerCase().replace(/\s+/g,' ')
 const matches=()=>Object.keys(commands).filter(k=>k.startsWith(value()))
 input.oninput=()=>hint.textContent=value()?matches().join(' · '):''
 input.onkeydown=e=>{
  e.stopPropagation()
  if(e.key==='Tab'&&!e.shiftKey&&value()){
   const list=matches()
   if(!list.length||list.includes(value()))return
   e.preventDefault();input.value=list.length===1?list[0]:list.reduce((s,k)=>{while(!k.startsWith(s))s=s.slice(0,-1);return s})
   input.oninput()
  }
  if(['ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault()
   if(cursor===history.length)draft=input.value
   cursor=Math.max(0,Math.min(history.length,cursor+(e.key==='ArrowUp'?-1:1)))
   input.value=history[cursor]??draft;input.oninput()
  }
 }
 a.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  const cmd=value()
  if(!cmd)return
  history.push(cmd);cursor=history.length;draft=input.value=hint.textContent=''
  const known=Object.hasOwn(commands,cmd)
  sounds.play(known?'ok':'error')
  const answer=known?commands[cmd][1]():'I don’t know that one yet. Type help or press Tab after a few letters.'
  log.textContent=cmd==='clear'?'':log.textContent+'\n> '+cmd+'\n'+(answer||'')
  if(input.isConnected)input.scrollIntoView({block:'nearest'})
 }
}
