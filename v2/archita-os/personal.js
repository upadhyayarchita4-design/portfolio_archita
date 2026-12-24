const categories=['English Literature','Hindi Literature','Russian Literature','Fantasy','World Literature']
const shelf=[
 ['A Thousand Splendid Suns','Khaled Hosseini',4,'Historical fiction','In Kabul, the lives of Mariam and Laila become intertwined. Their friendship carries them through decades of upheaval in Afghanistan.'],
 ['White Nights','Fyodor Dostoevsky',2,'Novella','A lonely dreamer meets Nastenka on a bridge in St Petersburg. Across four luminous nights, the two share their hopes, memories and longings.'],
 ['The Metamorphosis','Franz Kafka',4,'Absurdist fiction','Gregor Samsa wakes transformed into a giant insect-like creature. His family must confront how much they depended on him.'],
 ['Godan','Munshi Premchand',1,'Social realism','Hori, a farmer who hopes to own a cow, faces debts and the demands of family and caste in rural India.'],
 ['Gunahon Ka Devta','Dharamvir Bharati',1,'Romance','In Allahabad, Chander and Sudha navigate a deep attachment shaped by social expectations and Chander’s ideals.'],
 ['The Kite Runner','Khaled Hosseini',4,'Historical fiction','Amir looks back on his childhood friendship with Hassan in Kabul and returns to Afghanistan to face a betrayal.'],
 ['Crime and Punishment','Fyodor Dostoevsky',2,'Psychological fiction','A former student commits murder in St Petersburg. His theory that exceptional people can stand above moral law unravels under the weight of guilt.'],
 ['The Stranger','Albert Camus',4,'Philosophical fiction','In colonial Algeria, Meursault is tried for killing a man. His response to his mother’s death becomes central to how the court judges him.'],
 ['The Bell Jar','Sylvia Plath',0,'Psychological fiction','Esther Greenwood returns from a magazine internship in New York and struggles with depression and the narrow futures offered to her.'],
 ['The Picture of Dorian Gray','Oscar Wilde',0,'Gothic fiction','Dorian keeps his youthful appearance as a hidden portrait records the passage of time and the consequences of his choices.'],
 ['The Little Prince','Antoine de Saint-Exupéry',4,'Fable','A pilot stranded in the desert meets a traveller from a tiny planet who tells him about a rose, a fox and the people he has met.'],
 ['Nirmala','Munshi Premchand',1,'Social fiction','After a broken engagement, Nirmala marries an older widower. His suspicions unsettle the household in this critique of the dowry system.'],
 ['Raag Darbari','Shrilal Shukla',1,'Satire','Ranganath visits Shivpalganj and encounters the rivalries and political manoeuvring behind its village institutions.'],
 ['No Longer Human','Osamu Dazai',4,'Psychological fiction','Through notebooks, Yozo describes the comic persona he adopts to conceal his fear and estrangement from others.'],
 ['And the Mountains Echoed','Khaled Hosseini',4,'Family saga','The separation of siblings Abdullah and Pari echoes through interconnected stories spanning countries and generations.'],
 ...[
 ['the Philosopher’s Stone','Harry discovers his magical heritage, starts school at Hogwarts and investigates a hidden stone.'],
 ['the Chamber of Secrets','A series of attacks at Hogwarts draws Harry into the mystery of a sealed chamber.'],
 ['the Prisoner of Azkaban','An escaped prisoner leads Harry to question the story he knows about his parents and their friends.'],
 ['the Goblet of Fire','Harry is unexpectedly entered in the Triwizard Tournament, a dangerous competition between three magical schools.'],
 ['the Order of the Phoenix','As the Ministry denies a growing threat, Harry helps students practise defensive magic in secret.'],
 ['the Half-Blood Prince','Harry explores memories of Voldemort’s past while following notes in a mysterious potions textbook.'],
 ['the Deathly Hallows','Harry, Ron and Hermione leave school to search for the objects that keep Voldemort alive.']
 ].map(([t,d])=>['Harry Potter and '+t,'J.K. Rowling',3,'Fantasy',d])
].map(([title,author,category,genre,description],id)=>({title,author,category:categories[category],genre,description,id,note:'',status:''}))
const dyes=['#693448','#294b67','#433460','#365950','#873e5d','#493462','#69334d','#3d456c']
function binding(b){
 return `<span class="binding" style="--dye:${dyes[b.id%dyes.length]}"><small>${b.author}</small><b>${b.title}</b>${glyph(['star','books','themes'][b.id%3])}<small>№ ${String(b.id+1).padStart(2,'0')}</small></span>`
}
function library(a,w){
 a.className='personal stacks'
 a.innerHTML=`<h2>My Little Library</h2><div class="searchBooks"><input type="search" placeholder="Search titles or authors" aria-label="Search books"><select aria-label="Category"><option>All categories</option>${categories.map(c=>'<option>'+c+'</option>').join('')}</select></div><div class="catalogue"></div><div class="bookInfo" hidden></div>`
 const [input,filter]=a.querySelectorAll('input,select'),catalogue=a.querySelector('.catalogue'),info=a.lastChild
 let last
 function render(){
 const q=input.value.trim().toLowerCase()
 const matches=shelf.filter(b=>(!filter.selectedIndex||filter.value===b.category)&&(b.title+' '+b.author).toLowerCase().includes(q))
 catalogue.innerHTML=''
 for(const group of [false,true]){
 const collection=matches.filter(b=>(b.category==='Fantasy')===group)
 if(collection.length)catalogue.insertAdjacentHTML('beforeend',`<h3>${group?'Harry Potter · The seven books':'From the shelves'}</h3><div class="wood">${collection.map(b=>`<button data-book="${b.id}">${binding(b)}</button>`).join('')}</div>`)
 }
 if(!matches.length)catalogue.textContent='No matching books. Try another title or category.'
 }
 function back(){
 info.hidden=true;catalogue.hidden=false;a.querySelector('.searchBooks').hidden=false
 if(last?.isConnected)last.focus();else input.focus()
 }
 w.showBook=id=>{
 const b=shelf[id]
 last=catalogue.querySelector('[data-book="'+id+'"]')
 info.innerHTML=`<button>← Back to shelves</button><div class="spreadInfo">${binding(b)}<div><small>${b.category} · ${b.genre}</small><h3>${b.title}</h3><b>${b.author}</b><p>${b.description}</p>${b.status?'<em>'+b.status+'</em>':''}${b.note?'<p>'+b.note+'</p>':''}</div></div><details><summary>Your private reading notes</summary><label>Reading status <select><option>No status</option><option>Want to read</option><option>Reading</option><option>Finished</option></select></label><textarea aria-label="Personal note" placeholder="Your note, saved on this device"></textarea></details>`
 const note=info.querySelector('textarea'),status=info.querySelector('select')
 note.value=read('note.'+b.title)
 status.selectedIndex=Number(read('reading.'+b.title,'0'))
 note.oninput=()=>save('note.'+b.title,note.value)
 status.onchange=()=>save('reading.'+b.title,status.selectedIndex)
 info.firstChild.onclick=back
 catalogue.hidden=true;a.querySelector('.searchBooks').hidden=true;info.hidden=false;a.scrollTop=0
 info.firstChild.focus({preventScroll:true});sounds.play('page')
 }
 catalogue.onclick=e=>{const el=e.target.closest('[data-book]');if(el)w.showBook(+el.dataset.book)}
 a.onkeydown=e=>{if(e.key==='Escape'&&!info.hidden)back()}
 input.oninput=filter.onchange=render;render()
}

const tracks=[
 ['BIRDS OF A FEATHER','6dOtVTDdiauQNBQEDOtlAB'],
 ['WILDFLOWER','3QaPy1KgI7nu9FJEQUgn6h'],
 ['ocean eyes','7hDVYcQq6MxkdJGweuCtl9'],
 ['lovely','7b4eqsDeLUzSrGth8uB2D1','Billie Eilish & Khalid'],
 ['everything i wanted','7wxrjOQlPYZYF1KY7yKVy7'],
 ['CHIHIRO','7BRD7x5pt8Lqa1eGYC4dzj'],
 ['BLUE','2prqm9sPLj10B4Wg0wE5x9'],
 ["when the party's over",'43zdsphuZLzwA9k4DJhU0I'],
 ['What Was I Made For?','6wf7Yu7cxBSPrRlWeSeK0Q'],
 ['i love you','6CcJMwBtXByIz4zQLzFkKc'],
 ['TV','4CVj4pJssjTjtca8PVfUDd'],
 ['THE GREATEST','6TGd66r0nlPaYm3KIoI7ET']
].map(([title,id,artist='Billie Eilish'])=>({title,id,artist}))
function playlist(a,w){
 const list=[...tracks],player=new Audio()
 let index=0,analysis,raf,disposed=false
 a.className='personal playlist'
 a.innerHTML=`<h2>Archita's Playlist</h2>
 <div class="turntable"><div class="vinyl"><i>✦</i></div><div class="sleeve"><small>ARCHITA.OS　/　SIDE A</small><b></b><span></span></div></div>
 <div class="transport"><button aria-label="Previous track">◀</button><button>Load Spotify</button><button aria-label="Next track">▶</button></div>
 <div class="spotify"></div><div class="localDeck" hidden><canvas width="450" height="50" aria-label="Local audio frequency levels"></canvas><input type="range" min="0" max="100" step=".05" aria-label="Playback progress"><output></output></div>
 <div class="mixRow"><label>Master<input type="range" aria-label="Master volume"></label><label>Local music<input type="range" aria-label="Local music volume"></label><label><input type="checkbox"> Night rain</label></div>
 <small class="hint" role="status"></small><label class="pick">＋ Add local audio<input type="file" multiple accept="audio/*"></label>
 <div class="queue"></div>`
 a.append(player)
 const [prev,play,next]=a.querySelectorAll('.transport button'),queue=a.querySelector('.queue'),embed=a.querySelector('.spotify'),hint=a.querySelector('.hint'),deck=a.querySelector('.localDeck')
 const [seek,master,music,rain,files]=a.querySelectorAll('input'),canvas=deck.firstChild,ctx=canvas.getContext('2d')
 let external=false
 function report(){
 master.value=sounds.muted?0:sounds.master.value
 if(list[index].id&&!external)play.textContent=sounds.muted?'Enable & load Spotify':'Load Spotify'
 music.value=sounds.music.value;rain.checked=sounds.rainBox.checked
 if(sounds.muted&&external){embed.querySelector('iframe')?.remove();external=false;play.textContent='Enable & load Spotify'}
 hint.textContent=sounds.muted?'Muted · Raise Master to listen.':rain.checked&&(theme!=='room'||document.body.hasAttribute('data-day')||!sounds.fx.checked)?'Rain needs Room at night with effects on.':list[index].id?'Spotify manages playback, artwork, volume and preview availability.':'Local audio stays on this device.'
 }
 function select(i){
 cancelAnimationFrame(raf);a.classList.remove('spinning');player.pause();player.removeAttribute('src');player.load();external=false
 index=(i+list.length)%list.length
 const track=list[index]
 a.querySelector('.sleeve b').textContent=track.title
 a.querySelector('.sleeve span').textContent=track.artist
 a.querySelector('.sleeve').style.setProperty('--hue',index*17+'deg')
 embed.innerHTML=track.id?`<a href="https://open.spotify.com/track/${track.id}" target="_blank" rel="noopener noreferrer">Open on Spotify ↗</a>`:''
 deck.hidden=!!track.id;play.textContent=track.id?'Load Spotify':'Play'
 if(!track.id){player.src=track.url;seek.value=0;deck.lastChild.textContent='0:00'}
 queue.replaceChildren()
 list.forEach((song,j)=>{
 const b=document.createElement('button');b.textContent=String(j+1).padStart(2,'0')+'　'+song.title
 b.setAttribute('aria-pressed',j===index);b.onclick=()=>{select(j);queue.children[j].focus()}
 queue.append(b)
 })
 report()
 }
 function visual(){
 if(disposed||player.paused||!analysis)return
 const bins=new Uint8Array(analysis.meter.frequencyBinCount)
 analysis.meter.getByteFrequencyData(bins)
 ctx.clearRect(0,0,450,50)
 bins.forEach((v,i)=>{ctx.fillStyle=i%2?'#a887da':'#5c4379';ctx.fillRect(i*7,50-v/5,5,v/5)})
 if(motion)raf=requestAnimationFrame(visual)
 }
 play.onclick=async()=>{
 const track=list[index]
 if(track.id){
 if(external){select(index);return}
 if(sounds.muted)sounds.setLevel(+sounds.master.value||25)
 const frame=document.createElement('iframe')
 frame.src='https://open.spotify.com/embed/track/'+track.id+'?theme=0'
 frame.title=track.title+' · Spotify';frame.allow='encrypted-media; fullscreen; picture-in-picture';frame.height=152
 embed.prepend(frame);external=true;play.textContent='Close Spotify'
 hint.textContent='Press play in Spotify or use Open on Spotify if the player is blocked. Spotify controls its volume.'
 return
 }
 if(!player.paused){player.pause();return}
 try{
 if(sounds.muted)sounds.setLevel(+sounds.master.value||25)
 if(!analysis&&window.AudioContext)analysis=sounds.analyse(player)
 sounds.sync();await player.play()
 }catch{hint.textContent='This file could not play. Try a different audio format.'}
 }
 player.onplaying=()=>{play.textContent='Pause';a.classList.add('spinning');visual()}
 player.onpause=()=>{cancelAnimationFrame(raf);ctx.clearRect(0,0,450,50);a.classList.remove('spinning');if(!list[index].id)play.textContent='Play'}
 const time=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 player.ontimeupdate=()=>{if(player.duration){seek.value=100*player.currentTime/player.duration;deck.lastChild.textContent=time(player.currentTime)+' / '+time(player.duration)}}
 seek.oninput=()=>{if(player.duration)player.currentTime=player.duration*seek.value/100}
 prev.onclick=()=>select(index-1);next.onclick=()=>select(index+1)
 files.onchange=()=>{
 const start=list.length
 for(const f of files.files)list.push({title:f.name.replace(/\.[^.]+$/,''),url:URL.createObjectURL(f),artist:'Local file'})
 if(list.length>start)select(start)
 files.value=''
 }
 master.oninput=()=>sounds.setLevel(master.value)
 music.oninput=()=>{sounds.music.value=music.value;sounds.music.dispatchEvent(new Event('input'))}
 rain.onchange=()=>{sounds.rainBox.checked=rain.checked;sounds.rainBox.dispatchEvent(new Event('change'));report()}
 document.addEventListener('mixchange',report)
 w.dispose=()=>{disposed=true;player.pause();cancelAnimationFrame(raf);analysis?.close();list.forEach(t=>{if(t.url)URL.revokeObjectURL(t.url)});document.removeEventListener('mixchange',report)}
 select(0)
}

// Reserve connected groups of 2×2 tiles so every remaining region has a path out.
const speeds=[215,175,160,146,128,118,101]
const pace=level=>speeds[level-1]??Math.max(68,101-(level-7)*5)
function arcadeWalls(level,snake,food){
 const walls=new Set(),tiles=new Set(),occupied=new Set([...snake,food])
 if(level<3)return walls
 const layout=[[2,2],[5,5],[2,5],[5,2],[2,1],[5,6],[2,6],[5,1],[3,5],[4,2],[1,2],[6,5],[1,4],[6,3]]
 const limit=level===3?1:level<=5?3:level===6?8:Math.min(14,level+3)
 for(const [x,y] of layout){
 if(tiles.size>=limit)break
 const t=y*8+x,k=y*32+x*2,cells=[k,k+1,k+16,k+17]
 if(cells.some(n=>occupied.has(n)||Math.abs(n%16-snake[0]%16)+Math.abs((n>>4)-(snake[0]>>4))<=2))continue
 tiles.add(t)
 const reachable=new Set([0])
 for(const j of reachable){
 for(const n of [j-1,j+1,j-8,j+8]){
 if(n>=0&&n<64&&Math.abs(n%8-j%8)<=1&&!tiles.has(n))reachable.add(n)
 }
 }
 if(reachable.size!==64-tiles.size){tiles.delete(t);continue}
 cells.forEach(n=>walls.add(n))
 }
 return walls
}
function snake(a,w){
 a.className='personal arcade'
 a.innerHTML=`<h2>Archita's Arcade</h2><div class="stats"></div><progress max="5" value="0" aria-label="Food toward next level"></progress>
 <div class="arcadeBody"><div class="court"><canvas width="384" height="384" tabindex="0" aria-label="Snake. Arrow keys, WASD or swipe to turn. Space to pause."></canvas><output aria-live="polite"></output></div>
 <div class="joystick"><button>Play</button><button>Restart</button><div class="pad">${['Up','Left','Down','Right'].map((d,i)=>'<button aria-label="'+d+'">'+['↑','←','↓','→'][i]+'</button>').join('')}</div><small>Arrows · WASD · Swipe</small></div></div>`
 const canvas=a.querySelector('canvas'),ctx=canvas.getContext('2d'),status=a.querySelector('output'),stats=a.querySelector('.stats')
 const [play,again,...arrows]=a.querySelectorAll('button')
 const dirs=[-16,-1,16,1]
 let best=Number(read('snake.high','0')),highest=Number(read('snake.top','1'))
 let body,dir,next,food,obstacles,level,timer,ended,notice
 function score(){return body.length-3}
 function draw(){
 const style=getComputedStyle(document.body)
 const color=k=>style.getPropertyValue('--'+k)
 ctx.fillStyle=color('ink');ctx.fillRect(0,0,384,384)
 function tile(n,t,size=21){ctx.fillStyle=t;ctx.fillRect((n%16)*24+(24-size)/2,(n>>4)*24+(24-size)/2,size,size)}
 for(let n=0;n<256;n++)tile(n,'#ffffff33',2)
 obstacles.forEach(n=>{tile(n,'#94849d');tile(n,'#47394f',11)})
 body.forEach((n,i)=>tile(n,i?color('lime'):color('paper')))
 const h=body[0];tile(h,color('ink'),6)
 if(food!=null){ctx.fillStyle=color('pink');ctx.beginPath();ctx.arc(food%16*24+12,(food>>4)*24+12,10,0,Math.PI*2);ctx.fill()}
 stats.innerHTML=['Score '+score(),'Level '+level,'Best '+best,'Top level '+highest].map(t=>'<span>'+t+'</span>').join('')
 a.querySelector('progress').value=score()%5
 }
 function pause(text='Paused'){
 clearTimeout(timer);timer=null;clearTimeout(notice);status.classList.remove('levelNotice');status.textContent=text
 play.textContent=ended?'Play again':'Resume'
 }
 function init(){
 pause('Collect five to level up')
 body=[118,117,116];dir=next=1;food=122;level=1;obstacles=new Set();ended=false
 play.textContent='Play';draw()
 }
 function run(){
 if(ended)init()
 status.textContent='';play.textContent='Pause';sounds.play('game')
 timer=setTimeout(step,pace(level));canvas.focus({preventScroll:true})
 }
 function step(){
 if(w.hidden||active()!==w||document.hidden){pause();return}
 dir=next
 const n=body[0]+dir,eats=n===food
 if(n<0||n>=256||Math.abs(n%16-body[0]%16)>1||obstacles.has(n)||body.slice(0,eats?body.length:-1).includes(n)){
 ended=true;pause('Game over · '+score());sounds.play('error');return
 }
 body.unshift(n)
 if(!eats)body.pop()
 else{
 const previous=level
 level=1+Math.floor(score()/5)
 best=Math.max(best,score());highest=Math.max(highest,level)
 save('snake.high',best);save('snake.top',highest)
 if(previous!==level){
 obstacles=arcadeWalls(level,body,food)
 status.classList.add('levelNotice');status.textContent='Level '+level
 if(motion)status.animate([{scale:.6},{scale:1.12},{scale:1}],{duration:500})
 notice=setTimeout(()=>{status.textContent='';status.classList.remove('levelNotice')},700);sounds.play('level')
 }else sounds.play('eat')
 const free=Array.from({length:256},(_,i)=>i).filter(i=>!obstacles.has(i)&&!body.includes(i))
 if(!free.length){food=null;ended=true;draw();pause('Board cleared!');return}
 food=free[Math.floor(Math.random()*free.length)]
 }
 draw();timer=setTimeout(step,pace(level))
 }
 function steer(i){if(timer&&dirs[i]!==-dir){next=dirs[i];sounds.play('move')}}
 arrows.forEach((b,i)=>b.onclick=()=>steer(i))
 play.onclick=()=>timer?pause():run()
 again.onclick=()=>{init();run()}
 w.onkeydown=e=>{
 const key=e.key.toLowerCase(),i=['arrowup','arrowleft','arrowdown','arrowright','w','a','s','d'].indexOf(key)
 if(i>=0){e.preventDefault();steer(i%4)}
 if(key===' '&&e.target===canvas){e.preventDefault();play.click()}
 }
 let origin
 canvas.onpointerdown=e=>{origin=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointerup=e=>{
 if(!origin)return
 const dx=e.clientX-origin[0],dy=e.clientY-origin[1];origin=null
 if(Math.max(Math.abs(dx),Math.abs(dy))>12)steer(Math.abs(dx)>Math.abs(dy)?dx>0?3:1:dy>0?2:0)
 }
 function check(){if(timer&&(document.hidden||w.hidden||active()!==w))pause()}
 document.addEventListener('visibilitychange',check)
 const observer=new MutationObserver(()=>{check();draw()})
 observer.observe(document.body,{attributeFilter:['class']})
 observer.observe(w,{attributeFilter:['hidden']})
 w.dispose=()=>{clearTimeout(timer);clearTimeout(notice);observer.disconnect();document.removeEventListener('visibilitychange',check)}
 init()
}
