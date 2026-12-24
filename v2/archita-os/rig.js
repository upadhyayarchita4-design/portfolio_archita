// Native illustration coordinates. Each part owns two transparent canvases,
// so changing the light never interrupts a joint or changes its pivot.
const roomRig=(()=>{
 const ball={x:1412,y:816,diameter:62}
 const anchors={desk:[831,880],chair:[900,903],bed:[690,913],bookshelf:[1332,859],coffee:[689,870],wardrobe:[1572,865],guitar:[1480,872],lamp:[694,850],seat:[889,779]}
 const parts={},busy=new Map(),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let ready=false,away=true
 function sync(){
  away=document.hidden||theme!=='room'
  studio.classList.toggle('still',away||reduce.matches)
  if(away||reduce.matches){
   for(const group of busy.values())group.forEach(a=>a.cancel())
   busy.clear()

  }
 }
 document.addEventListener('visibilitychange',sync)
 reduce.addEventListener('change',sync)
 const layer=(name,parent=studio,x=0,y=0)=>{
  const el=document.createElement('div')
  el.className='rig '+name;el.ariaHidden='true'
  el.style.transformOrigin=x/16.72+'% '+y/9.41+'%'
  parent.append(el);return parts[name]=el
 }
 async function mount(){
  sync()
  const [night,day,...blankets]=await Promise.all(['night','day','character/blanket-night','character/blanket-day'].map(async n=>{
   const img=new Image();img.src=n+'.webp';await img.decode();return img
  }))
  const art=[night,day]
  const plate=layer('background'),floor=layer('floor'),furniture=layer('furniture')
  layer('character');const front=layer('foreground');layer('lighting')
  function paint(el,[x,y,w,h],draw){
   art.forEach((img,d)=>{
    const canvas=document.createElement('canvas')
    canvas.width=w;canvas.height=h;canvas.style.cssText=rect(x,y,w,h)
    const c=canvas.getContext('2d');c.translate(-x,-y)
    const clip=(path,fn)=>{
     c.save();c.clip(new Path2D(path));fn();c.restore()
    }
    const clone=(path,dx=0,dy=0)=>clip(path,()=>c.drawImage(img,dx,dy))
    draw(c,clone,d,clip,img)
    el.append(canvas)
   })
  }
  function cut(name,parent,box,path,x,y){
   const node=layer(name,parent,x,y)
   paint(node,box,(_,clone)=>clone(path));return node
  }
  function shade(parent,name,x,y,w,h){
   const node=layer(name,parent,x,y)
   const shadow=document.createElement('div');shadow.style.cssText=rect(x-w,y-h,2*w,2*h)
   shadow.className='contact';node.append(shadow)
  }
  const headset='M443 544C436 454 539 453 531 544Q535 576 501 582C472 580 508 514 517 536C514 472 458 476 456 534C482 523 505 596 459 582Q440 575 443 544Z'
  const leaf='M365 31Q349 34 361 59L370 67Q386 38 365 31Z'
  const tip='M590 158Q580 158 592 177Q601 161 590 158Z'
  const drone='M1258 428L1284 429Q1305 412 1333 429H1358L1361 419 1368 433 1366 439 1323 441 1335 472 1329 478 1279 477 1281 463 1288 441 1258 440Z'
  // Clone adjoining surfaces within the silhouettes. Continue the shelf lip,
  // desk, cabinet and blanket separately to retain their perspective.
  paint(plate,[0,0,1672,941],(c,clone,d,clip,img)=>{
   c.drawImage(img,0,0)
   // Feather a small matching patch into the blanket without disturbing the original room.
   const patch=document.createElement('canvas')
   patch.width=353;patch.height=156
   const fabric=patch.getContext('2d')
   fabric.drawImage(blankets[d],0,0)
   fabric.globalCompositeOperation='destination-in'
   fabric.filter='blur(5px)'
   fabric.fill(new Path2D('M17 124Q48 34 128 22Q188 5 250 22L325 47 311 116Q139 162 17 124Z'))
   c.drawImage(patch,39,634)
   clone(headset,89,124)
   clone(leaf,37,0)
   clone(tip,-25,0)
   // Rebuild the two shelf bays from adjacent unobstructed strips.
   // Blend between unobstructed pixels at each height, retaining shelf lighting.
   function bridge(x,end,top,bottom){
    const height=bottom-top
    c.drawImage(img,x,top,1,height,x,top,end-x,height)
    for(let k=x;k<end;k++){
     c.globalAlpha=(k-x)/(end-x)
     c.drawImage(img,end,top,1,height,k,top,1,height)
    }
    c.globalAlpha=1
   }
   bridge(1226,1240,418,430)
   bridge(1273,1340,444,478)
   // Sample the repaired wall below the rotor, away from the landing gear.
   for(let row=417;row<444;row++){
    const w=row<428?132:115
    c.drawImage(img,1258,415,w,1,1258,row,w,1)
    c.globalAlpha=(row-415)/30
    c.drawImage(c.canvas,1258,445,w,1,1258,row,w,1)
    c.globalAlpha=1
   }
   bridge(1382,1452,466,480)
   bridge(1342,1452,480,487)
   bridge(1326,1452,487,537)
   bridge(1402,1452,537,555)
   // Keep the shelf and the base fasteners in front of the repairs.
   clone('M1330 537H1373V556H1330Z M1384 556H1458V588H1384Z')
  })
  cut('phones',front,[438,472,100,116],headset,486,480)
  cut('vineTip',front,[348,28,35,42],leaf,366,32)
  cut('trailingLeaf',front,[580,155,23,25],tip,590,158)
  shade(furniture,'flightShadow',1306,475,52,5)
  const fly=layer('fly',front,1307,441)
  paint(fly,[1226,417,164,64],(c,clone)=>{
   clone(drone)
   c.globalCompositeOperation='destination-out'
   c.fill(new Path2D('M1291 448L1299 451 1296 471 1285 471Z M1317 451L1322 448 1329 469 1319 470Z M1289 475H1326V478H1289Z'))
  })
  for(const x of [1260,1361]){
   const prop=layer('blade'+x,fly,x,424)
   paint(prop,[x-30,420,60,8],c=>{c.fillStyle='#e0c8ff';c.beginPath();c.ellipse(x,424,29,1.6,0,0,7);c.fill()})
  }
  cut('post',front,[1240,390,19,92],'M1241 390H1258V482H1241Z')
  const base=cut('base',front,[1404,526,44,38],'M1407 540Q1408 522 1433 529Q1451 532 1440 554L1439 561H1414Z',1424,559)
  const lower=cut('lower',base,[1405,465,44,92],'M1410 529L1424 492 1413 477Q1423 454 1445 482L1446 493 1436 531Q1454 554 1429 556Q1400 555 1410 529Z',1429,542)
  const upper=cut('upper',lower,[1353,464,94,56],'M1355 499L1409 473Q1420 456 1441 475Q1455 506 1412 490L1369 514Z',1429,484)
  const wrist=cut('wrist',upper,[1334,491,42,39],'M1337 514L1346 499Q1371 484 1373 506Q1369 522 1353 520Q1336 531 1337 514Z',1361,506)
  cut('jawL',wrist,[1329,508,28,29],'M1350 512L1343 525 1330 525 1333 531 1349 535 1356 514Z',1349,517)
  cut('jawR',wrist,[1340,513,25,24],'M1358 515Q1356 532 1341 530L1346 536Q1364 535 1362 516Z',1360,517)
  shade(floor,'ballShadow',ball.x,ball.y+ball.diameter/2,ball.diameter*.61,7)
  ready=true;sync()
 }

 function play(id){
  if(!ready||away||busy.has(id))return
  const group=[]
  const track=(name,ms,frames,options={})=>{
   const el=parts[name]||studio.querySelector(name)
   group.push(el.animate(frames,{duration:ms,...options}))
  }
  const pose=(name,values,ms=3600,times=[0,.12,.34,.44,.54,.72,.87,1])=>track(name,ms,values.map((v,i)=>({transform:typeof v==='number'?'rotate('+v+'deg)':v,offset:times[i],easing:'ease-in-out'})))
  sounds.play(({ball:'eat',drone:'game',guitar:'guitar'})[id]||'sticker')
  if(reduce.matches)return
  if(id==='arm'){
   pose('base',[0,3,3,3,3,-2,1,0])
   pose('lower',[0,-2,10,10,10,-6,4,0])
   pose('upper',[0,0,17,17,17,26,7,0])
   pose('wrist',[0,0,-22,-22,-22,8,-9,0])
   pose('jawL',[0,0,0,32,0,0,0,0]);pose('jawR',[0,0,0,-30,0,0,0,0])
  }
  if(id==='drone'){
   pose('fly',[0,0,-36,-42,-37,-43,0,0].map((y,i)=>'translate('+[0,0,9,14,18,7,0,0][i]+'px,'+y+'px)'),4200)
   track('flightShadow',4200,[{opacity:1},{opacity:.2,offset:.34},{opacity:.2,offset:.72},{opacity:1}])
   for(const x of [1260,1361])track('blade'+x,4200,Array.from({length:81},(_,j)=>({transform:'scaleX('+(j%2?.12:1)+')',offset:.5-Math.cos(Math.PI*j/80)/2})))
  }
  if(id==='ball'){
   const keys=[],shadows=[]
   let time=0
   for(const height of [145,62,23,7,2]){
    const duration=Math.sqrt(height)
    for(let k=0;k<24;k++){
     const u=k/24,y=4*u*(1-u)*height
     keys.push({transform:'translateY('+(-y/ball.diameter*100)+'%)',offset:time+duration*u})
     shadows.push({opacity:1-y/175,transform:'scale('+ (1+y/300)+')',offset:time+duration*u})
    }
    time+=duration
   }
   for(const frames of [keys,shadows])frames.forEach(f=>f.offset/=time)
   keys.forEach(f=>f.transform+=" rotate("+360*f.offset+"deg)")
   keys.push({transform:'rotate(360deg)'});shadows.push({opacity:1,transform:'scale(1)'})
   track('#ball svg',1850,keys);track('ballShadow',1850,shadows)
  }
  if(id==='guitar')for(let i=0;i<6;i++)track('#string'+i,690,Array.from({length:24},(_,j)=>({opacity:1-j/23,transform:'translateX('+((j%2?1:-1)*(1-j/23)*2)+'px)'})),{delay:i*42})
  busy.set(id,group)
  Promise.allSettled(group.map(a=>a.finished)).then(()=>{if(busy.get(id)===group)busy.delete(id)})
 }
 return {mount,play,sync,anchors,ball}
})()
