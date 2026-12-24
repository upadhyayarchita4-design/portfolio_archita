const mini=(()=>{
 const labels={hello:'Say Hello',relax:'Relax',work:'Work',read:'Read',coffee:'Drink Coffee',game:'Play Games',music:'Listen to Music',ball:'Play Volleyball',walk:'Walk',sleep:'Sleep',arm:'Robotics',camera:'Photography',dance:'Dance',random:'Random Activity'}
 const speech={coffee:'Coffee first, debugging later.',work:'Currently designing something cool.',game:'Just one more episode...',sleep:'Five more minutes of sleep.',idle:'Have you explored my Yappy project yet?',dance:'Deadline? What deadline?',ball:'Time for a volleyball break!'}
 const a=roomRig.anchors
 Object.assign(a,{home:[357,801],desk:[865,904],chair:[798,908],seat:[811,749],bed:[357,801],entry:[692,921],far:[1280,905],bookshelf:[1240,904],coffee:[704,926],headphones:[706,925],controller:[160,838],volleyball:[1330,909],arm:[1290,903],camera:[1318,905],backpack:[1428,866]})
 const stops={hello:"entry",dance:"entry",relax:"home",work:'desk',read:'bed',coffee:'coffee',game:'bed',sleep:'bed',music:'headphones',ball:'volleyball',walk:'far',arm:'arm',camera:'camera'}
 const phases={relax:"Relaxing",work:'Working',read:'Reading',coffee:'Drinking',game:'Gaming',sleep:'Sleeping',music:'Listening',ball:'Playing',arm:'Inspecting',camera:'Photographing',walk:'Walking',hello:'Greeting',dance:'Dancing'}
 const settings={enabled:true,auto:true,paused:false}
 for(const k in settings)settings[k]=read('mini.'+k,String(settings[k]))==='true'
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const control=document.createElement('button'),panel=document.createElement('dialog')
 control.id='miniToggle';control.title='Mini Archito';control.setAttribute('aria-label','Mini Archito controls')
 control.innerHTML=glyph('star')+'<span>Mini Archito</span>'
 $('#welcome').before(control)
 panel.id='miniPanel';panel.setAttribute('aria-label','Mini Archito')
 panel.innerHTML=`<div><b>Mini Archito</b><button aria-label="Close Mini Archito">×</button></div>
 <small role="status"></small>
 <div class="activities">${Object.entries(labels).map(([key,label])=>'<button data-do="'+key+'">'+label+'</button>').join('')}<button data-do="wardrobe">Dresses</button></div>
 <fieldset>${['Show Mini Archito','Autonomous activities','Pause animations'].map((label,i)=>'<label><input type="checkbox" data-setting="'+Object.keys(settings)[i]+'"> '+label+'</label>').join('')}</fieldset>
 <button data-do="reset">Reset position</button>`
 document.body.append(panel)
 const status=panel.querySelector('small')
 const looks={cozy:'Cozy Designer',varsity:'Berry Varsity'}
 let images,loading=false,version=0,canvas,c,draw,hit,bubble,frame=0,last=0,clock=0,age=0,autoAt=40,mode='idle',action='idle',previous='',queued='',heading=1
 let stillTimer
 let pos=a.home.slice(),origin,destination,travel,manual=false,triggered=false,outfit=read('look')==='varsity'?'varsity':'cozy',hover=false
 const clamp01=v=>Math.max(0,Math.min(1,v)),smooth=v=>{v=clamp01(v);return v*v*(3-2*v)}
 const mix=(x,y,k)=>x+(y-x)*k
 const pair=(u,v,k)=>u.map((n,i)=>mix(n,v[i],k))
 const duration=()=>({relax:14,hello:3.4,work:12,walk:1,read:11,sleep:13,dance:6}[action]||8)
 const valid=()=>theme==='room'&&!document.hidden&&settings.enabled
 const text=()=>!settings.enabled?'Hidden':settings.paused?'Paused':reduce.matches?'Reduced motion · still poses':mode==='walk'?'Walking':mode==='home'?'Returning':mode==='idle'?'Idle':phases[action]
 const pick=()=>{
  const hour=new Date().getHours()
  const favorites=hour<6||hour>=22?['read','sleep']:hour<12?['coffee','music']:hour<17?['work','arm']:['game','music','ball']
  const choices=[...Object.keys(stops),...favorites,...favorites].filter(k=>k!==previous)
  return choices[Math.floor(Math.random()*choices.length)]
 }
 function schedule(){autoAt=clock+30+Math.random()*30}
 function show(){
  closeOrbit();dismissIntro()
  panel.querySelectorAll('input').forEach(el=>el.checked=settings[el.dataset.setting])
  status.textContent=text()+' · '+looks[outfit]
  panel.showModal()
 }
 control.onclick=show
 panel.onclick=e=>{
  const key=e.target.dataset.do
  if(key==='wardrobe'){panel.close();wardrobe();return}
  if(e.target===panel||e.target.matches('[aria-label]')||key)panel.close()
  if(key)choose(key)
 }
 panel.onchange=e=>{
  const k=e.target.dataset.setting
  if(!k)return
  save('mini.'+k,settings[k]=e.target.checked)
  if(k==='auto')schedule()
  sync();status.textContent=text()
 }
 function mount(){
  canvas=document.createElement('canvas');canvas.id='miniScene'
  canvas.width=1672;canvas.height=941;canvas.setAttribute('aria-hidden','true')
  c=canvas.getContext('2d');draw=createArchito(c)
  hit=document.createElement('button');hit.id='miniHit';hit.setAttribute('aria-label','Mini Archito activities');hit.onclick=toggleOrbit;hit.setAttribute('aria-expanded','false')
  hit.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=true;render()}}
  hit.onpointerleave=()=>{hover=false;render()}
  hit.onfocus=hit.onblur=()=>render()
  bubble=document.createElement('span');bubble.id='miniSpeech'
  studio.append(canvas,hit,bubble,tip,sleepMarks)
  prepare('idle')
  schedule()
 }
 function prepare(key){
  const request=++version
  loading=true
  const sets=['idle',key]
  if(!inBed(key))sets.push('walk')
  draw.prepare(outfit,...sets).then(batch=>{
   if(request!==version)return
   images=batch;loading=false
   if(reduce.matches&&mode==='act')stillTimer=setTimeout(()=>{if(valid()&&!settings.paused&&orbit.hidden&&!closet.open){atBed();sync()}},5500)
   sync()
  }).catch(()=>{if(request===version){loading=false;status.textContent='Character artwork unavailable. Try Reset position.'}})
 }
 const tip=document.createElement('span'),sleepMarks=document.createElement('span')
 tip.id='miniTip';tip.textContent='Click me ✦'
 sleepMarks.id='miniSleep';sleepMarks.innerHTML='<i>Z</i><i>z</i><i>z</i>'
 tip.hidden=sleepMarks.hidden=true
 const orbit=document.createElement('div'),closet=document.createElement('dialog')
 orbit.id='miniOrbit';orbit.hidden=true;orbit.setAttribute('role','group');orbit.setAttribute('aria-label','Mini Archito activities')
 const actions={sleep:'Sleep',camera:'Click Pictures',read:'Read',walk:'Walk',wardrobe:'Dresses',game:'Play'}
 orbit.innerHTML=Object.entries(actions).map(([key,name],i)=>`<button data-action="${key}" style="--i:${i}"><img alt="" src="character/icons/${key}.webp"><span>${name}</span></button>`).join('')
 closet.id='miniCloset';closet.setAttribute('aria-label','Mini Archito wardrobe')
 closet.innerHTML='<div><b>Wardrobe</b><button aria-label="Close wardrobe">×</button></div><p>Pick a look for Mini Archito</p><div class="looks">'+Object.entries(looks).map(([key,label])=>`<button data-look="${key}"><img src="character/${key}/dream.webp" alt="">${label}</button>`).join('')+'</div><button data-look="cozy">Reset to original outfit</button>'
 document.body.append(orbit,closet)
 function wardrobe(){
  closeOrbit(false);cancelAnimationFrame(frame)
  closet.querySelectorAll('.looks button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.look===outfit))
  closet.showModal()
 }
 closet.onclose=sync
 closet.onclick=e=>{
  const b=e.target.closest('button')
  if(!b&&e.target!==closet)return
  if(b?.dataset.look){
   outfit=b.dataset.look;save('look',outfit)
   if(canvas)prepare(action)
  }
  closet.close()
 }
 function closeOrbit(resume=true){
  if(orbit.hidden)return
  orbit.hidden=true;hit.setAttribute('aria-expanded','false')
  studio.querySelectorAll('.orbitCovered').forEach(el=>el.classList.remove('orbitCovered'))
  if(resume)sync()
 }
 function positionOrbit(){
  if(orbit.hidden)return
  const r=hit.getBoundingClientRect(),v=pan.getBoundingClientRect()
  const margin=6,low=v.bottom-($('#zones').offsetHeight||0)-12
  const size=Math.min(108,Math.max(55,Math.min(v.width*.19,v.height*.135)))
  const rx=Math.min((v.width-size)/2-margin,Math.max(size*1.27,r.width*.54+size*.61))
  const ry=Math.min((low-v.top-size)/2-margin,Math.max(size*1.35,r.height*.50+size*.57))
  const edge=size/2+margin
  const x=Math.max(v.left+rx+edge,Math.min(v.right-rx-edge,r.left+r.width/2))
  const y=Math.max(v.top+ry+edge,Math.min(low-ry-edge,r.top+r.height/2))
  orbit.style.cssText='left:'+x+'px;top:'+y+'px;--size:'+size+'px;--rx:'+rx+'px;--ry:'+ry+'px'
  const centers=Array.from(orbit.children,(b,i)=>{
   const dx=Math.sin(i*Math.PI/3)*rx,dy=-Math.cos(i*Math.PI/3)*ry
   b.style.setProperty('--x',dx+'px');b.style.setProperty('--y',dy+'px')
   return [x+dx,y+dy]
  })
  for(const tag of studio.querySelectorAll('.floatTag')){
   const box=tag.getBoundingClientRect()
   tag.classList.toggle('orbitCovered',centers.some(([cx,cy])=>cx+edge>box.left&&cx-edge<box.right&&cy+edge>box.top&&cy-edge<box.bottom))
  }
 }
 function toggleOrbit(e){
  if(!orbit.hidden){closeOrbit();return}
  dismissIntro()
  cancelAnimationFrame(frame);orbit.hidden=false
  hit.setAttribute('aria-expanded','true')
  positionOrbit();render();bubble.hidden=true;tip.hidden=true
  if(e.detail===0)orbit.firstElementChild.focus()
 }
 orbit.onclick=e=>{
  const button=e.target.closest('button')
  if(!button)return
  const key=button.dataset.action
  closeOrbit(false)
  if(key==='wardrobe')wardrobe()
  else choose(key)
 }
 document.addEventListener('pointerdown',e=>{
  if(!orbit.hidden&&!orbit.contains(e.target)&&e.target!==hit)closeOrbit()
 },true)
 document.addEventListener('keydown',e=>{
  if(orbit.hidden)return
  if(e.key==='Escape'){e.preventDefault();closeOrbit();hit.focus({preventScroll:true})}
  if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault()
   const i=Array.from(orbit.children).indexOf(document.activeElement)
   orbit.children[(i+(['ArrowLeft','ArrowUp'].includes(e.key)?5:1))%6].focus()
  }
 })
 pan.addEventListener('scroll',()=>closeOrbit())
 addEventListener('resize',()=>closeOrbit())
 const inBed=key=>!stops[key]||stops[key]==='bed'||stops[key]==='home'
 const change=phase=>{mode=phase;age=0}
 function cleanup(){
  clearTimeout(stillTimer)
  studio.classList.remove('shutter','nearBed','nearShelf','borrowsMusic','borrowsRead','borrowsBall','borrowsCoffee')
  $('#ball svg').style.transform=''
  sleepMarks.hidden=true
 }
 function walk(to,phase){
  change(phase);origin=pos.slice();destination=to
  travel=.35+Math.hypot(to[0]-pos[0],to[1]-pos[1])/360
  heading=to[0]>=pos[0]?1:-1
 }
 function begin(key){
  action=key;previous=key;triggered=false
  prepare(key)
  if(reduce.matches){
   pos=(a[stops[key]]||a.home).slice()
   change('act');age=key==='camera'?4.22:duration()*.45
  }else change(inBed(key)?'act':'depart')
 }
 function atBed(){
  cleanup();pos=a.home.slice();action='idle';change('idle')
  if(queued){const next=queued;queued='';begin(next)}
  else {if(manual&&valid())zone(0);manual=false}
 }
 function choose(key){
  closeOrbit()
  if(theme!=='room')applyTheme('room')
  dismissIntro()
  if(!canvas)mount()
  if(key==='reset'){
   queued='';atBed();prepare('idle');zone(0);schedule();sync();return
  }
  if(key==='random')key=pick()
  if(!Object.hasOwn(phases,key))return
  if(!settings.enabled)save('mini.enabled',settings.enabled=true)
  if(settings.paused)save('mini.paused',settings.paused=false)
  manual=true
  if(mode==='idle'||reduce.matches){
   queued='';cleanup();pos=a.home.slice();begin(key)
  }else{
   queued=key
   if(mode==='act')age=duration()-Math.min(age,duration()-age,1.25)
  }
  schedule();sync()
 }
 function advance(dt){
  age+=dt;clock+=dt
  if(mode==='depart'||mode==='settle'){
   // Interpolate through seated, leg-over-edge, planted and standing anchors.
   const k=(mode==='depart'?1:-1)*clamp01(age/1.55)+(mode==='depart'?0:1)
   const points=[a.home,[372,766],[451,850],[502,888],[561,912],[633,919],a.entry]
   const segment=Math.min(5,Math.floor(k*6))
   pos=pair(points[segment],points[segment+1],smooth(k*6-segment))
   if(age>=1.55){
    if(mode==='settle')atBed()
    else if(queued)change('settle')
    else walk(a[stops[action]],'walk')
   }
  }else if(mode==='walk'||mode==='home'){
   const t=clamp01(age/travel)
   pos=pair(origin,destination,smooth(t))
   if(t===1){
    if(mode==='home')change('settle')
    else if(queued)walk(a.entry,'home')
    else change('act')
   }
  }else if(mode==='act'&&age>=duration()){
   cleanup()
   if(inBed(action))atBed()
   else walk(a.entry,'home')
  }else if(mode==='idle'&&clock>autoAt&&settings.auto&&!active()&&!panel.open&&!hover&&tour.hidden){
   begin(pick());schedule()
  }
 }
 // Poses are authored full-body frames. Reversing the entry sequence
 // returns held objects before the next walk starts.
 function render(){
  if(!images||loading)return
  const crossing=mode==='depart'||mode==='settle',moving=mode==='walk'||mode==='home',still=reduce.matches
  const key=moving?'walk':mode==='idle'?'idle':action
  const t=age,edge=key==='idle'?(still?3:t):Math.min(t,duration()-t)
  const pickFrame=(names,time=edge,step=.18)=>{
   const frames=names.split(' ')
   return frames[Math.min(frames.length-1,Math.max(0,Math.floor(time/step)))]
  }
  const cycle=(names,speed)=>{const frames=names.split(' ');return frames[Math.floor(t/speed)%frames.length]}
  let [x,y]=pos,pose='front',flip=false
  const blink=!still&&clock%4.8>4.64
  const bed=mode==='idle'||mode==='act'&&inBed(action),seat=bed
  let ballHeight=0
  const ball=$('#ball svg')
  ball.style.transform=''
  if(crossing){
   const k=clamp01(t/1.55)
   pose=pickFrame('sit turnSit unfold perch push rise upright',mode==='depart'?k:1-k,1/7)
  }else if(moving){
   const distance=Math.abs(destination[0]-origin[0])
   const progress=Math.abs(x-origin[0])/Math.max(1,distance)
   // One stride is two planted steps. The profile turn bookends both contacts.
   const steps=Math.max(1,Math.round(distance/201))
   const phase=Math.round(progress*steps*4)
   flip=heading<0
   pose=Math.min(t,travel-t)<.08?'quarter':progress<.07||progress>.93?'side':'walk'+phase%8
  }else if(seat){
   pose=blink?'peaceful':t%9>6?'smile':'dream'
   if(key==='sleep')pose=edge<.25?'sit':edge<.78?'rest':edge<1.2?'nap':'sleep'
   if(key==='game')pose=edge<.38?'sit':cycle('game game focus game win game focus',.76)
   if(key==='read'){
    const phase=t%5.1
    pose=edge<.34?'sit':phase<2.7?'read':phase<3.22?'page':phase<3.8?'read':
     phase>4.24&&phase<4.40?'readBlink':'lookup'
   }
   if(key==='sleep')x-=smooth(edge/.94)*50
  }else if(key==='walk'){
   pose=t<.28?'quarter':t<.73?'front':'quarter';flip=t>.62
  }else if(key==='work'){
   pose=edge<1.12?pickFrame('quarter turn lower seated',edge,.28):t%4>3.05?'mouse':cycle('keys type keys keys type',.24)
   flip=true;x=mix(x,902,smooth(edge/1.1))
   y=mix(y,863,smooth(edge/1.1))
  }else if(key==='hello'){
   pose=edge<.54?pickFrame('front raise wave'):cycle('wave greet wave raise',.24)
  }else if(key==='coffee'){
   pose=edge<1.3?pickFrame('quarter reach mug lift',edge,.32):cycle('sip sip lift mug mug lift',.68)
  }else if(key==='music'){
   pose=edge<.94?pickFrame('front adjust listen',edge,.32):cycle('music music sing music listen',.73)
  }else if(key==='camera'){
   pose=edge<1.1?pickFrame('quarter hold raiseCam',edge,.36):t<3.9?'raiseCam':t<4.85?'photo':'check'
  }else if(key==='arm'){
   pose=edge<.7?pickFrame('quarter look',edge,.35):cycle('look tool tool look',.83)
   if(!triggered&&t>1.8&&!still){roomRig.play('arm');triggered=true}
  }else if(key==='dance'){
   pose=edge<.22?'front':cycle('sway front dance sway',.36);flip=t%2.88>1.44
  }else if(key==='ball'){
   const u=clamp01((t-1.25)/(duration()-2.5))*3
   const b=u%1,k=smooth((edge-.35)/.78)
   pose=edge<.35?'quarter':edge<.82?'bend':b>.13&&b<.89?'dribble':'catch'
   const ref=roomRig.ball
   const bx=mix(ref.x,x+(pose==='catch'?6:-34),k)
   const by=mix(ref.y,y-286+4*b*(1-b)*249,k)
   ball.style.transform='translate('+(bx-ref.x)/16.72+'cqw,'+(by-ref.y)/9.41+'cqh)'
   ballHeight=Math.max(0,ref.y-by)
  }
  studio.classList.toggle('nearBed',bed)
  studio.classList.toggle('nearShelf',x>1090)
  studio.classList.toggle('borrowsMusic',key==='music')
  studio.classList.toggle('borrowsRead',['page','read','lookup','readBlink'].includes(pose))
  studio.classList.toggle('borrowsBall',key==='ball')
  const cup=['sip','lift','mug'].includes(pose)
  studio.classList.toggle('borrowsCoffee',cup)
  c.clearRect(0,0,1672,941)
  const day=document.body.hasAttribute('data-day')
  const art=studio.querySelector('.background canvas:nth-child('+(day?2:1)+')')
  function patch(path,dx,dy){
   if(!art)return
   c.save();c.clip(new Path2D(path));c.drawImage(art,dx,dy);c.restore()
  }
  if(art&&['focus','win','game'].includes(pose)){
   // Feather the replacement fabric beyond the controller's silhouette.
   c.save();c.filter='blur(4px)';c.fillRect(82,792,151,102);c.restore()
   c.save();c.globalCompositeOperation='source-in';c.drawImage(art,-164,0);c.restore()
  }
  if(['hold','raiseCam','photo','check'].includes(pose))patch('M1305 318H1381V367H1305Z',-75,0)
  if(key==='music'&&art){
   c.save()
   c.clip(new Path2D('M437 477H514L536 538V584H437Z'))
   c.drawImage(art,405,422,75,54,437,470,100,115)
   c.lineCap='round';c.lineWidth=5;c.strokeStyle=day?'#724f7a':'#482341'
   c.beginPath();c.moveTo(485,585);c.lineTo(485,496);c.stroke()
   c.fillStyle=c.strokeStyle;c.beginPath();c.ellipse(485,496,24,5,0,0,Math.PI*2);c.fill();c.restore()
  }
  if(cup&&art){
   c.drawImage(art,603,515,21,27,574,543,52,44)
   c.drawImage(art,640,489,14,35,625,555,15,32)
   c.drawImage(art,544,592,26,16,573,586,57,22)
   c.drawImage(art,529,566,33,22,562,566,34,22)
  }
  function shadow(cx,cy,w,h,opacity){
   c.save();c.translate(cx,cy);c.scale(w,h)
   const shade=c.createRadialGradient(0,0,0,0,0,1)
   shade.addColorStop(0,'rgba(24,7,34,'+opacity+')');shade.addColorStop(1,'#18072200')
   c.fillStyle=shade;c.fillRect(-1,-1,2,2);c.restore()
  }
  const seated=['keys','mouse','type','seated'].includes(pose)
  const resting=seat||crossing
  const depth=.89+.11*clamp01((y-770)/155)
  const height=630*depth
  if(seated)shadow(x-117,y-2,70,10,.82)
  else shadow(x,y-6,resting?213:119,resting?33:17,.8)
  if(ballHeight>0)shadow(x-30,y-4,36,7,.55-ballHeight*.0015)
  const highlight=orbit.hidden&&(hover||hit.matches(':focus-visible'))
  const breath=still||moving?0:Math.sin(clock*(key==='sleep'?1.6:2.15))*(highlight||key==='sleep'?3:1.2)
  const h=draw.paint(images,pose,x,y,height,flip,breath,hit,highlight)
  c.save()
  c.globalCompositeOperation='source-atop'
  c.fillStyle=day?'#ffddbb0a':'#7655a518'
  c.fillRect(x-310,y-h-10,620,h+20)
  c.restore()
  if(seated||pose==='lower'){
   // Negative space reveals the untouched illustrated chair and desk.
   c.save();c.globalCompositeOperation='destination-out'
   c.fill(new Path2D('M710 688L749 684 800 699 800 710 771 714 784 813 817 827 803 829 759 815 744 712 710 698Z M820 754Q817 724 822 699L856 568Q861 543 895 541L996 535Q1010 520 1060 530L1100 867H889L846 847 781 823 781 758Z'))
   c.restore()
   if(pose==='mouse'&&art){
    const dx=4+Math.sin(t*5)*4
    c.drawImage(art,1094,593,15,4,1084,570,29,19)
    c.save();c.translate(dx,0)
    c.clip(new Path2D('M1084 570Q1100 564 1112 584Q1114 591 1084 589Z'))
    c.drawImage(art,0,0);c.restore()
   }
  }
  if(pose==='photo'&&!still&&Math.abs(t-4.22)<.16){
   if(!triggered){sounds.play('key');triggered=true}
   const light=c.createRadialGradient(x,y-h*.76,1,x,y-h*.76,92)
   light.addColorStop(0,'white');light.addColorStop(1,'#fff0')
   c.fillStyle=light;c.fillRect(x-92,y-h*.76-92,184,184)
  }
  const headX=x+(pose==='sleep'?-110:0),headY=y-h+Math.min(98,h*.3)
  const top=y-h
  tip.hidden=!highlight||!valid()||!tour.hidden
  tip.style.left=(bed?145:headX)/16.72+'%';tip.style.top=(bed?548:Math.max(95,top-11))/9.41+'%'
  sleepMarks.hidden=pose!=='sleep'||!valid()
  sleepMarks.style.left=(x-120)/16.72+'%';sleepMarks.style.top=(top+10)/9.41+'%'
  studio.classList.toggle('shutter',key==='camera'&&pose==='photo'&&Math.abs(t-4.22)<.14&&!still)
  hit.dataset.state=key;hit.dataset.pose=pose
  bubble.hidden=bed||!speech[key]||t<1.75||t>4.7||still||key==='idle'||!tour.hidden
  if(!bubble.hidden){
   bubble.textContent=speech[key]
   bubble.style.left=(key==='work'?578:headX)/16.72+'%'
   bubble.style.top=Math.max(132,y-h-14)/9.41+'%'
  }
  if(orbit.hidden&&manual&&mode!=='idle'&&pan.scrollWidth>pan.clientWidth+5){
   const px=headX*studio.offsetWidth/1672
   if(px-pan.scrollLeft<110||px-pan.scrollLeft>pan.clientWidth-110)pan.scrollLeft+=(px-pan.clientWidth*.5-pan.scrollLeft)*(still?1:.25)
  }
 }
 function loop(now){
  frame=0
  if(loading||!valid()||settings.paused||reduce.matches||!orbit.hidden||closet.open)return
  const elapsed=now-last
  if(elapsed>=(mode==='idle'&&!hover?85:30)){
   last=now;advance(Math.min(.12,elapsed/1000));render()
  }
  frame=requestAnimationFrame(loop)
 }
 function sync(){
  if(theme==='room'&&!canvas&&settings.enabled)mount()
  if(!canvas)return
  cancelAnimationFrame(frame);frame=0
  if(theme!=='room'&&panel.open)panel.close()
  canvas.hidden=hit.hidden=!valid()
  if(!valid()){closeOrbit(false);if(closet.open)closet.close();tip.hidden=true;cleanup();bubble.hidden=true;$('#ball svg').style.transform='';return}
  render();last=performance.now()
  if(!loading&&!settings.paused&&!reduce.matches)frame=requestAnimationFrame(loop)
 }
 document.addEventListener('visibilitychange',sync)
 reduce.addEventListener('change',()=>{if(reduce.matches&&theme==='room'&&canvas)choose('reset');else sync()})
 return {sync,choose,outfits:Object.values(looks)}
})()

