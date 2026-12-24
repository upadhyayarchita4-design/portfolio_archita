const glyph={D:'e999e',E:'f8e8f',S:'f8f1f',I:'72227',G:'f8b9f',N:'9db99',A:'69f99',R:'e9ea9',C:'f888f'}
$('h1').innerHTML=['DESIGN','ARCADE'].map(word=>{
 let path=''
 Array.from(word).forEach((c,i)=>Array.from(glyph[c]).forEach((row,y)=>{
 for(let x=0;x<4;x++)if(parseInt(row,16)&(8>>x))path+='M'+(i*5+x)+' '+y+'h1v1h-1Z'
 }))
 return `<svg viewBox="0 0 29 5"><path d="${path}"/></svg>`
}).join('')
$('#city').innerHTML=Array.from({length:70},(_,i)=>{
 const h=40+i*53%120
 return `<rect fill="#cdc5ff" x="${i*113%1000}" y="${i*67%470}" width="3" height="3"/><g transform="translate(${i*30} ${600-h})"><path fill="#110f39" stroke="#845cff" d="M0 160V0h30v160"/><path stroke="#fc60cb" stroke-width="6" stroke-dasharray="4 7" d="M9 9v90M20 9v55"/></g>`
}).join('')
let sound=false,ctx,i=0,coins=0
const visited=new Set()
function beep(freq=450){
 if(!sound)return
 ctx??=new AudioContext()
 const o=ctx.createOscillator(),g=ctx.createGain()
 o.type='square';o.frequency.value=freq;g.gain.value=.035;o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.09)
}
$('#sound').onclick=e=>{sound=!sound;e.target.textContent='Sound '+(sound?'on':'off');beep()}
$('#coin').onclick=()=>{beep(880);if(++coins%3===0){document.body.classList.toggle('bonus');$('output').textContent='★ BONUS PALETTE'}}
$('#player').onclick=()=>{$('#player').innerHTML='★ Archita Upadhyay';beep(720)}
function draw(step=0){
 i=(i+step+3)%3
 $('#progress').textContent=projects.map((_,k)=>visited.has(k)?'◆':'◇').join(' ')+'   '+visited.size+'/3 explored'
 $('#level').innerHTML=`<small>LEVEL 0${i+1} • ${projects[i][1]}</small><h2>${projects[i][0]}</h2><button aria-label="Explore ${projects[i][0]}">${pic(i)}</button>`
 $('#level button').onclick=play
}
function play(){visited.add(i);draw();$('#play').focus();beep(660);explore(i)}
$('#play').onclick=play
$('nav button').onclick=()=>{draw(-1);beep()}
$('nav button:last-child').onclick=()=>{draw(1);beep()}
$('#start').onclick=()=>{beep();$('section').hidden=true;$('article').hidden=false;draw();$('#play').focus()}
$('#back').onclick=()=>{$('article').hidden=true;$('section').hidden=false;$('#start').focus()}

$('footer').insertAdjacentHTML('beforeend',email)
