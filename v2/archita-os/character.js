// Full-body renders. Heights are relative to a standing adult at the same depth.
// The last two values register the horizontal pivot and sole/seat baseline.
function createArchito(c){
 const poses={
  raise:[1,.62],wave:[1,.57],greet:[1,.68],quarter:[1,.55],side:[1,.58],
  reach:[1,.66],squat:[.81],kneel:[.73],sit:[.68],dream:[.67],smile:[.67],peaceful:[.67],
  readBlink:[.68],read:[.68],page:[.68],lookup:[.68],game:[.68],focus:[.62],win:[.69],
  rest:[.45],nap:[.39],sleep:[.36],
  turnSit:[.66],unfold:[.86],perch:[.87],push:[.88],rise:[.94],upright:[1],
  turn:[1,.55],lower:[.90,.40],seated:[.80,.32],keys:[.80,.33],type:[.80,.33],mouse:[.80,.32],
  bend:[.92],catch:[1],dribble:[1],toss:[1,.38],look:[.9,.3],tool:[.91,.36],sway:[1,.45],dance:[1.03,.45],
  walk0:[.98,.48],walk1:[.99,.42],walk2:[1,.44],walk3:[.99,.42],walk4:[.98,.43],walk5:[.99,.43],walk6:[1,.46],walk7:[.99,.43]
 }
 const sets={
  idle:'front blink quarter squat kneel sit dream smile peaceful',hello:'front raise wave greet blink',
  relax:'squat kneel sit dream smile peaceful',work:'quarter turn lower seated keys type mouse',
  coffee:'reach mug lift sip',read:'squat kneel sit read page lookup readBlink',game:'squat kneel sit game focus win',
  music:'adjust listen music sing',sleep:'squat kneel sit rest nap sleep',
  ball:'bend catch dribble toss',arm:'quarter look tool',camera:'hold raiseCam photo check',
  dance:'sway dance',spin:'front quarter side turn back',walk:'turnSit unfold perch push rise upright quarter side walk0 walk1 walk2 walk3 walk4 walk5 walk6 walk7'
 }
 const cache=new Map(), contours=new WeakMap()
 // Use the sprite alpha for both pointer hit testing and a thin silhouette.
 function contour(image){
  if(contours.has(image))return contours.get(image)
  const mask=document.createElement('canvas'),ctx=mask.getContext('2d')
  mask.width=image.width;mask.height=image.height
  ctx.drawImage(image,0,0)
  ctx.globalCompositeOperation='source-in';ctx.fillStyle='#eed5ff';ctx.fillRect(0,0,mask.width,mask.height)
  let clip='ellipse(43% 49% at 50% 50%)'
  try{
   const {data}=ctx.getImageData(0,0,mask.width,mask.height)
   const left=[],right=[]
   for(let y=0;y<mask.height;y+=3){
    let l=mask.width,r=0
    for(let x=0;x<mask.width;x++)if(data[(mask.width*y+x)*4+3]>60){l=Math.min(l,x);r=x}
    if(r>l){const point=x=>(x/mask.width*100).toFixed(1)+'% '+(y/mask.height*100).toFixed(1)+'%'
     left.push(point(l));right.unshift(point(r))}
   }
   clip='polygon('+left.concat(right).join(',')+')'
  }catch{} // Local file previews may prohibit reading pixels.
  const result={mask,clip};contours.set(image,result);return result
 }
 let directory='cozy'
 function load(key){
  if(!cache.has(key)){
   const image=new Image()
   image.decoding='async';image.src='character/'+directory+'/'+key+'.webp'
   cache.set(key,image.decode().then(()=>image))
  }
  return cache.get(key)
 }
 async function prepare(folder,...setsNeeded){
  if(folder!==directory){cache.clear();directory=folder}
  const keep=new Set(['front','blink',...setsNeeded.flatMap(name=>sets[name].split(' '))])
  // Keep only the current and next sequences decoded.
  for(const key of cache.keys())if(!keep.has(key))cache.delete(key)
  const batch=await Promise.all([...keep].map(async k=>[k,await load(k)]))
  return new Map(batch)
 }
 function paint(images,name,x,y,height,flip,breath,hit,highlight){
  const image=images.get(name)||images.get('front')
  const [scale,pivot=.5]=poses[name]||[1]
  const h=height*scale,w=h*image.width/image.height
  c.save();c.translate(Math.round(x),Math.round(y));if(flip)c.scale(-1,1)
  // Only the upper silhouette rises with breathing. The ground stays fixed.
  const {mask,clip}=contour(image)
  hit.style.cssText=rect(x-(flip?1-pivot:pivot)*w,y-h,w,h)
  hit.style.clipPath=clip
  hit.style.transform=flip?'scaleX(-1)':''
  if(highlight){
   c.save();c.globalAlpha=.88
   for(const [dx,dy] of [[-3,0],[3,0],[0,3],[0,-3],[-2,2],[2,-2],[2,2],[-2,-2]]){
    c.drawImage(mask,-pivot*w+dx,-h-breath+dy,w,h+breath)
   }
   c.restore()
  }
  c.drawImage(image,-pivot*w,-h-breath,w,h+breath)
  c.restore()
  return h
 }
 return {prepare,paint}
}

