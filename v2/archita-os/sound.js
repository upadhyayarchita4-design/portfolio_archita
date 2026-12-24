const sounds=(()=>{
 const button=$('#sound'),panel=document.createElement('div')
 panel.id='mixer';panel.hidden=true
 panel.innerHTML=`<label>Master volume <output></output><input type="range" min="0" max="100" aria-label="Master volume"></label>
 <button id="mute"></button><label><input type="checkbox"> System sound effects</label>
 <label>Music Player <output></output><input type="range" min="0" max="100" aria-label="Music Player volume"></label>
 <button id="testSound">Test Sound</button><small role="status"></small>`
 document.body.append(panel)
 const [master,fx,music]=panel.querySelectorAll('input'),[out,mout]=panel.querySelectorAll('output'),status=panel.lastChild
 master.value=read('master','25');music.value=read('music','60');fx.checked=read('effects','true')==='true'
 let muted=read('mute','true')==='true',context,bus,voice,unlocked=false
 const silent=()=>muted||!+master.value
 const notes={guitar:[-12,-5,0,4,7],key:[-12],level:[0,4,7,12,16],startup:[0,4,7,12],open:[0,7],close:[5,0],min:[3,-4],max:[3,10],folder:[0,5,9],start:[5,7],theme:[0,7,12],ok:[7,12],error:[0,-6],sticker:[12,16,19],book:[-7,0],shut:[0,-12],page:[2],eat:[7,14],move:[5],game:[0,3,7],bin:[2,-7,-12],restore:[-7,2,7]}
 const styles={chrome:[650,.19,.07],pixel:[440,.072,.065],vapor:[330,.31,.085],paper:[800,.09,.06],room:[494,.21,.063]}
 function stop(){if(voice){voice.stop();voice.disconnect();voice=null}}
 function fail(){status.textContent='Audio unavailable in this browser.'}
 function activate(){
 try{
 unlocked=true
 if(!context){
 context=new (window.AudioContext||window.webkitAudioContext)()
 bus=context.createGain();bus.connect(context.destination);sync()
 }
 if(context.state!=='running')context.resume().catch(fail)
 }catch{fail()}
 }
 function gesture(e){
 if(!e.isTrusted)return
 if(!silent()&&fx.checked&&context?.state!=="running")activate()
 }
 for(const event of ['pointerdown','keydown','click'])document.addEventListener(event,gesture,true)
 function sync(){
 const level=silent()?0:+master.value/100
 if(!level||!fx.checked)stop()
 if(bus)bus.gain.value=level;weather()
 document.querySelectorAll('audio').forEach(el=>{el.muted=!level;el.volume=level*music.value/100})
 const count=level===0?0:level<=.33?1:level<=.66?2:3
 button.title=level?'Volume '+master.value+'%':'Muted'
 button.setAttribute('aria-label','Sound settings · '+button.title)
 button.setAttribute('aria-expanded',!panel.hidden)
 button.innerHTML=`<svg width="24" height="22" viewBox="0 0 28 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path fill="currentColor" d="M2 9H6L12 4V20L6 15H2Z"/>${count?repeat(count,i=>'<path d="M'+(15+i*3)+' '+(9-i*3)+'q'+(3+i*3)+' '+(3+i*3)+' 0 '+(6+i*6)+'"/>'):'<path d="M17 8l8 8m-8 0 8-8"/>'}</svg>`
 out.textContent=master.value+'%';mout.textContent=music.value+'%'
 $('#mute').textContent=silent()?'Unmute':'Mute'
 $('#mute').setAttribute('aria-pressed',silent())
 panel.style.setProperty('--level',master.value+'%');document.dispatchEvent(new Event('mixchange'))
 }
 function play(event){
 if(!unlocked||silent()||!fx.checked||!bus)return
 try{
 const [root,length,interval]=event==='purr'?[93,3.6,0]:event==='guitar'?[330,.78,.052]:styles[theme],sequence=event==='purr'?[0]:notes[event]||notes.ok
 const rate=context.sampleRate,buffer=context.createBuffer(1,Math.ceil(rate*(length+interval*(sequence.length-1))),rate)
 const data=buffer.getChannelData(0)
 const rustle=theme==='paper'
 let low=0
 for(let i=0;i<data.length;i++){
 const time=i/rate
 let sample=0
 for(let j=0;j<sequence.length;j++){
 const t=time-j*interval
 if(t<0||t>=length)continue
 const phase=2*Math.PI*root*2**(sequence[j]/12)*t
 let tone=Math.sin(phase)
 if(event==='purr'){
 const cycle=2*Math.PI*t
 tone=(tone+.32*Math.sin(phase*2)+.09*(Math.random()-.5))*(.6+.35*Math.cos(cycle*24+Math.sin(cycle)))*Math.min(t*4,1)
 }
 if(event==='key')tone*=Math.exp(-t*120)*.5
 if(event==='guitar')tone+=.4*Math.sin(phase*2)+.18*Math.sin(phase*3)
 if(theme==='chrome')tone+=.32*Math.sin(phase*2.01)
 if(theme==='vapor')tone=.6*tone+.4*Math.sin(phase*1.012)
 if(theme==='pixel')tone=.52*Math.sign(tone)
 if(rustle){
 const noise=Math.random()*2-1
 low+=.22*(noise-low)
 const weight=event==='page'||event==='shut'?.12:.6
 tone=weight*tone+(theme==='book'?low*2:(noise-low)*.47)*(1+.35*Math.cos(t*120))
 }
 sample+=tone*Math.min(1,t*280)*Math.exp(-4*t/length)*(1-t/length)
 }
 data[i]=sample*.21
 }
 stop()
 const source=context.createBufferSource()
 source.buffer=buffer;source.connect(bus);voice=source
 source.onended=()=>{source.disconnect();if(voice===source)voice=null}
 source.start(context.currentTime+.015)
 }catch{fail()}
 }
 function change(){
 save('mute',muted);save('master',master.value);save('music',music.value);save('effects',fx.checked)
 status.textContent='';sync()
 }
 button.onclick=()=>{
 panel.hidden=!panel.hidden
 if(!panel.hidden){panel.style.right=Math.max(6,Math.min(innerWidth-panel.offsetWidth-6,innerWidth-button.getBoundingClientRect().right))+'px';master.focus()}
 sync()
 }
 document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!e.target.closest('#mixer,#sound')){panel.hidden=true;sync()}})
 document.addEventListener('keydown',e=>{if(!panel.hidden&&e.key==='Escape'){panel.hidden=true;button.focus();sync()}})
 $('#mute').onclick=()=>{
 muted=!silent()
 if(!muted&&!+master.value)master.value=25
 change();if(!muted){activate();if(context)context.resume().then(()=>play("startup")).catch(fail)}
 }
 master.oninput=music.oninput=change
 fx.onchange=()=>{change();if(fx.checked&&!silent()){activate();play('ok')}}
 $('#testSound').onclick=()=>{
 if(silent()||!fx.checked){status.textContent=silent()?'Unmute to test sound.':'Enable system effects to test.';return}
 activate();play('startup')
 }
 document.addEventListener('click',e=>{if(e.target.closest('.doodles button:not([data-app]),.sticker'))play('sticker')})

 let rain
 const rainControl=document.createElement('label')
 rainControl.innerHTML='<input type="checkbox"> Rain ambience at night'
 panel.insertBefore(rainControl,music.parentElement)
 const rainBox=rainControl.firstChild
 rainBox.checked=read('rain')==='true'
 rainBox.onchange=()=>{save('rain',rainBox.checked);if(!silent())activate();weather();document.dispatchEvent(new Event('mixchange'))}
 function weather(){
 const on=rainBox.checked&&theme==='room'&&!document.body.hasAttribute('data-day')&&!document.hidden&&!silent()&&fx.checked&&bus
 if(!on){if(rain){rain.stop();rain.disconnect();rain=null}return}
 if(rain)return
 try{
 const buffer=context.createBuffer(1,context.sampleRate*3,context.sampleRate),values=buffer.getChannelData(0)
 let smooth=0
 for(let i=0;i<values.length;i++){const sample=Math.random()*2-1;smooth+=.18*(sample-smooth);values[i]=smooth*.11+sample*.017}
 rain=context.createBufferSource();rain.buffer=buffer;rain.loop=true;rain.connect(bus);rain.start()
 }catch{fail()}
 }
 document.addEventListener('visibilitychange',weather)
 document.addEventListener('keydown',e=>{if(theme==='room'&&!e.repeat&&e.key.length===1&&e.target.matches('input,textarea'))play('key')})
 sync()

 function analyse(audio){
 activate()
 if(!context)return
 const node=context.createMediaElementSource(audio),meter=context.createAnalyser()
 meter.fftSize=128;node.connect(meter);meter.connect(context.destination)
 return {meter,close(){node.disconnect();meter.disconnect()}}
 }
 function setLevel(n){
 master.value=n;muted=+master.value===0;change()
 if(!muted)activate()
 }
 return {play,sync,weather,analyse,setLevel,master,music,rainBox,fx,get muted(){return silent()}}

})()
