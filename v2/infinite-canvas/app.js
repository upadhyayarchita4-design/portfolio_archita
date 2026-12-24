const coords=[[60,100],[975,54],[710,585]],world=$('#world'),mapBox=$('#map')
projects.forEach(([name,type],i)=>{
 const [x,y]=coords[i]
 world.insertAdjacentHTML('beforeend',`<section style="left:${x}px;top:${y}px"><button>0${i+1} &nbsp; ${name} ⌖</button><div>${[0,1,2].map(j=>`<button>${pic(i,j)}</button>`).join('')}</div>${type}</section>`)
 const [title,...shots]=world.lastChild.querySelectorAll('button')
 title.onclick=()=>focusAt(i)
 shots.forEach((b,j)=>b.onclick=()=>explore(i,j))
 $('nav').insertAdjacentHTML('beforeend','<button>'+name+' ↗</button>')
 $('nav').lastChild.onclick=()=>explore(i)
 mapBox.insertAdjacentHTML('beforeend',`<button aria-label="Focus ${name}" style="left:${x/15}%;top:${y/9}%"></button>`)
 mapBox.lastChild.onclick=()=>focusAt(i)
})
$('nav').insertAdjacentHTML('beforeend',email)
let x,y,k,a,b
function paint(smooth=false){
 world.style.transition=smooth?'transform .45s':'none'
 world.style.transform=`translate(${innerWidth/2-x*k}px,${innerHeight/2-y*k}px) scale(${k})`
 $('main').style.backgroundPosition=`${-x*k}px ${-y*k}px`
 $('output').textContent=Math.round(k*100)+'%'
 Object.assign($('#map i').style,{left:(x-innerWidth/2/k)/15+'%',top:(y-innerHeight/2/k)/9+'%',width:innerWidth/k/15+'%',height:innerHeight/k/9+'%'})
}
function reset(){x=750;y=450;k=Math.min(innerWidth/1500,(innerHeight-115)/900);paint(true)}
function focusAt(i){x=coords[i][0]+220;y=coords[i][1]+130;k=Math.min(innerWidth/495,(innerHeight-150)/330,1.8);paint(true)}
function zoom(f){k=clamp(k*f,.16,3);paint(true)}
const [minus,plus,home]=document.querySelectorAll('footer button')
minus.onclick=()=>zoom(.8);plus.onclick=()=>zoom(1.25);home.onclick=reset
drag($('main'),(dx,dy,start)=>{if(start){a=x;b=y}x=clamp(a-dx/k,0,1500);y=clamp(b-dy/k,0,900);paint()})
world.onfocusin=e=>{if(e.target.matches(':focus-visible'))focusAt([...document.querySelectorAll('section')].indexOf(e.target.closest('section')))}
onresize=reset;reset()
