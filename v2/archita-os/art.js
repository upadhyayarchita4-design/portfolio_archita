const names={room:"Archita's Room",chrome:'Y2K Futurism',pixel:'Pixel Art',vapor:'Vaporwave',paper:'Scrapbook Maximalism'}
const ids=Object.keys(names)
let theme='room'
try{theme=localStorage.getItem('archita.theme')}catch{}
const requested=location.hash.slice(1)
if(requested==="book")theme="room"
if(ids.includes(requested))theme=requested
if(!ids.includes(theme))theme='room'
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const grad=(id,colors,extra='x2="0" y2="1"')=>`<linearGradient id="${id}" ${extra}>${colors.split(' ').map((c,i,a)=>`<stop offset="${i/(a.length-1)}" stop-color="#${c}"/>`).join('')}</linearGradient>`
const metal='ffffff 8b91ef fffaff 423491 a9ddff fffcff b19ade'
const glint='M0 -49 Q4 -5 40 0 Q4 4 0 49 Q-4 4 -40 0 Q-4 -5 0 -49'
const defs= `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
${grad('steel',metal)}${grad('foil','79b9ff ffffff ffacf4 b29aff 6ddfff','x2="1" y2="1"')}
<radialGradient id="orb" cx=".32" cy=".21" r=".85"><stop stop-color="white"/><stop offset=".32" stop-color="#c2eaff"/><stop offset=".6" stop-color="#7777ed"/><stop offset=".85" stop-color="#5130ac"/><stop offset="1" stop-color="#ffccfd"/></radialGradient>
</defs></svg>`
document.body.insertAdjacentHTML('afterbegin',defs)
function icon(i){return desktopIcon(i)}
function svgIcon(i,t){
 const fill=['#fccee8','#c2deff','#b4f1da','#ffcdde','#fff9d9','#d4bfff'][i]
 const badge=['M18 34q6 2 8-10l13 10 7 1v6H18Z','M30 25h4v6l10 6v3l-10-3v5l3 3H27l3-3v-5l-10 3v-3l10-6Z','M20 26h24v13H33l-7 6v-6h-6Z','M25 21h14v15H25ZM18 52v-8l8-5h12l8 5v8Z','M8 19h48v30H8ZM8 19l24 18 24-18','M11 17h42M11 32h42M11 47h42M21 11v12M42 26v12M26 41v12'][i]
 let art=''
 if(t==='chrome'){
 art=i<3?'<path fill="url(#steel)" d="M4 49V14Q4 8 10 8H24L32 15H56Q61 15 61 22L56 51Z"/><path fill="url(#foil)" d="M6 52L2 24Q2 20 8 20H53Q59 20 60 26L56 52Z"/>':'<circle cx="32" cy="32" r="28" fill="url(#orb)"/>'
 art+=`<path fill="url(#steel)" stroke="#51418c" stroke-width="2.5" d="${badge}"/><path fill="white" stroke="none" transform="translate(49 12) scale(.28)" d="${glint}"/>`
 }else if(t==='pixel'){
 const sprites=['M6 9h3V7h3v2h1v3H4v-2h2z','M3 10h3V8h2V5h2v2h2V6h2v3h-3v2H8v2H6v-2H3Z','M3 6h2V4h6v2h2v5H9v1H7v1H5v-2H3z','M3 3h2v2h6V3h2v9h-2v2H5v-2H3z','M2 4h12v9H2z M2 5h2v2h2v2h4V7h2V5h2','M6 1h4v3h3v2h2v4h-2v2h-3v3H6v-3H3v-2H1V6h2V4h3z']
 art=`<g transform="scale(4)" stroke-width="1" shape-rendering="crispEdges">${i<3?'<path fill="#ffe8f6" d="M1 3h6v2h8v9H1Z"/>':''}<path fill="${fill}" d="${sprites[i]}"/>${i===5?'<path fill="white" d="M6 6h4v4H6z"/>':i===3||i===2?'<path d="M6 7v2m4-2v2M7 10h2"/>':''}<path stroke="white" d="M4 6h2"/></g>`
 }else{
 const frame=t==='paper'?'<path fill="'+fill+'" stroke="white" stroke-width="5" d="M3 13L26 5 57 10 61 47 44 59 6 53Z"/>':t==='vapor'?'<path fill="#65ffff" d="M4 7H53V49H4Z"/><path fill="#ff95da" d="M11 13H60V56H11Z"/><path d="M11 21H60M15 17h4m3 0h4"/>':'<path fill="var(--accent)" stroke="white" stroke-width="5" d="M5 4h54v55H5z"/>'
 art=frame+`<path transform="${t==='vapor'?'translate(11 14) scale(.75)':'translate(0)'}" fill="${i===5?'none':'#fff9ed'}" stroke-width="4" d="${badge}"/>`
 }
 return `<svg aria-hidden="true" viewBox="0 0 64 64" stroke="${t==='chrome'?'white':t==='pixel'?'#44285f':'#180f29'}" fill="none" stroke-width="2">${art}</svg>`
}
const scene=(w,h,content)=>`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">${content}</svg>`
function chromeScene(){
 return scene(1200,760,`
 ${grad('dream','8d9dfc bbb8ff f8dfff dceaff 9deaff')}
 <rect width="1200" height="760" fill="url(#dream)"/>
 ${repeat(15,i=>`<ellipse cx="600" cy="370" rx="${370+i*11}" ry="${96+i*6}" fill="none" stroke="#ffffff66" transform="rotate(-27 600 370)"/>`)}
 <circle cx="600" cy="376" r="184" fill="url(#orb)" stroke="white"/>
 <ellipse cx="553" cy="278" rx="91" ry="46" transform="rotate(-24 553 278)" fill="#ffffff60"/>
 ${repeat(2,i=>`<path transform="rotate(${i?24:-26} 600 376)" d="M415 272 C-136 312 504 607 975 398 Q1150 291 782 265 Q1040 319 887 379 C544 502 26 373 415 272" fill="url(#steel)" stroke="white"/>`)}
 ${repeat(11,i=>`<path transform="translate(${240+i*173%740} ${125+i*247%530}) scale(${.35+i%4*.42})" d="${glint}" fill="url(#steel)" stroke="white"/>`)}
 ${repeat(28,i=>`<path class="spark" style="animation-delay:-${i/7}s" transform="translate(${i*257%1200} ${i*197%760}) scale(.3)" d="${glint}" fill="white"/>`)}`)
}
function pixelScene(){
 const ridge=(n,col)=>repeat(122,i=>{
 const y=Math.floor(101+n*16+12*Math.sin(i*.12+n)+6*Math.cos(i*.28)+3*Math.sin(i*.49))
 return `<rect x="${i*3}" y="${y}" width="3" height="120" fill="${col}"/>`
 })
 return scene(360,216,`${grad('sky','8874da ffcccc fffade')}
 <g shape-rendering="crispEdges"><rect width="360" height="216" fill="url(#sky)"/>
 <path fill="#fff9da" d="M170 24h20v4h7v6h4v7h3v16h-4v7h-6v5h-28v-5h-6v-7h-4V41h3v-7h4v-6h7z"/>
 ${repeat(52,i=>`<path class="spark" fill="white" transform="translate(${i*47%360} ${i*19%86})" d="M0 0h3v1h-3zm1-1h1v3H1z"/>`)}
 <g class="cloud">${repeat(7,i=>`<path transform="translate(${i*54-15} ${30+i*29%58})" fill="#fff0fa" stroke="#e5abde" d="M0 10h6V6h8V1h12v4h6v4h9v4H0Z"/>`)}</g>
 ${ridge(0,'#b48cd9')}${ridge(1,'#8063b1')}
 <path fill="#d8aff7" d="M0 130H360V216H0z"/>
 ${repeat(62,i=>`<rect fill="#fff4fa" x="${i*31%360}" y="${130+i*7%41}" width="${3+i%13}" height="1"/>`)}
 <path fill="#64468c" d="M147 131v-23h8V86h9v18h9V77h13v23h10V89h8v20h9v22Z"/>
 ${repeat(3,i=>`<g transform="translate(${151+i*20} ${i===1?77:87})"><path fill="#f997cd" d="M0 0v-4h3v-6h3v-6h4v6h3v6h3v4Z"/><path stroke="#fff5ce" stroke-width="3" d="M8 6v6m0 4v6"/></g>`)}
 ${ridge(4,'#422c66')}
 ${repeat(36,i=>`<path fill="#392355" transform="translate(${i*12-20} ${138+Math.floor(30*Math.cos((i-16)*.14))+i%4*4})" d="M0 0h4v9h4v9h4v8h-4v4h8v10h-12v20h-4V40h-12V30h8v-4h-4v-8h4V9h4Z"/>`)}
 ${repeat(98,i=>`<path fill="#ffaee4" transform="translate(${i*107%360} ${186+i*3%30})" d="M0 0h4v2h-4zm1-1h2v4h-2z"/>`)}</g>`)
}
// Five rows per glyph, packed as 3-bit octal values.
function pixelLabels(){
 const alphabet='ABCDEFGHIJKLMNOPQRSTUVWX YZ.'.replace(' ','')
 const glyphs='25755 65656 34443 65556 74647 74644 34553 55755 72227 11152 55655 44447 57755 57775 25552 65644 25573 65655 34216 72222 55557 55552 55775 55255 55222 71247 00002'.split(' ')
 document.querySelectorAll('nav span,.bar b,strong').forEach(el=>{
 const label=el.querySelector('.bitmap')?.getAttribute('aria-label')||el.textContent
 const path=Array.from(label.toUpperCase()).map((c,k)=>Array.from(glyphs[alphabet.indexOf(c)]||'00000').map((r,y)=>repeat(3,x=>r&(4>>x)?'M'+(k*4+x)+' '+y+'h1v1h-1Z':'')).join('')).join('')
 const logo=el.matches('strong')
 el.innerHTML='<svg aria-label="'+label+'" role="img" class="bitmap" width="'+(label.length*4-1)*(logo?3:2)+'" height="'+(logo?15:10)+'" viewBox="0 0 '+(label.length*4-1)+' 5"><path fill="currentColor" d="'+path+'"/></svg>'
 })
}


