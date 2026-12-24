const photos={chrome:'../../assets/portraits/photo-1.jpg',pixel:portrait,vapor:'../../assets/portraits/photo-4.jpg',book:'../../assets/portraits/photo-3.jpg'}
const about=[
 "I'm Archita Upadhyay, a second-year Electronics and Communication Engineering student at Ajay Kumar Garg Engineering College.",
 "My curiosity for design and technology drives me to explore how digital experiences can be both functional and visually expressive.",
 "I enjoy experimenting with different design styles, learning new tools and turning ideas into interactive experiences.",
 "Beyond design, I love exploring technology, robotics, music, books, sports and creative projects.",
 "I'm currently looking for opportunities to learn, collaborate and grow as a UI/UX designer.",
 "Always curious. Always creating. Always learning."
]
const skills='Wireframing, interface design, visual design and motion. Figma, Adobe Photoshop, Adobe Illustrator, After Effects, Premiere Pro and CapCut.'
const loves=['Listening to music','Watching movies','Reading books','Playing sports','Coding','Designing','Video editing','Robotics','Photography','Sleeping']
const drawings=['M6 16V5l13-3v12M6 16a2 2 0 1 1-4 0a2 2 0 1 1 4 0M19 14a2 2 0 1 1-4 0a2 2 0 1 1 4 0','M2 5h18v14H2zM9 9l5 3-5 3Z','M2 4l9 2 9-2v14l-9 2-9-2ZM11 6v14','M2 11a9 9 0 1 1 18 0a9 9 0 1 1-18 0M2 11h18M11 2v18','M7 5l-5 6 5 6M15 5l5 6-5 6M13 3L9 19','M3 20l1-6L16 2l4 4L8 18Z','M2 6h12v11H2zM14 10l6-4v11l-6-4','M3 6h16v12H3zM11 6V2M7 10v3m8-3v3','M2 6h5l2-3h5l2 3h4v13H2zM7 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0','M11 2A9 9 0 1 0 20 13Q9 14 11 2Z']
const shared=new Set()
function checklist(){return '<div class="interests">'+loves.map((t,i)=>`<label><input type="checkbox" data-love="${i}" ${shared.has(i)?'checked':''}><svg viewBox="0 0 22 22" aria-hidden="true"><path d="${drawings[i]}"/></svg>${t}</label>`).join('')+'<output aria-live="polite"></output></div>'}
document.addEventListener('change',e=>{
 const b=e.target
 if(!b.matches('[data-love]'))return
 const n=+b.dataset.love
 if(b.checked)sounds.play('ok')
 if(b.checked)shared.add(n);else shared.delete(n)
 document.querySelectorAll('[data-love="'+n+'"]').forEach(el=>el.checked=b.checked)
 document.querySelectorAll('.interests output').forEach(o=>o.textContent=shared.size?'We have something in common!':'')
})
function frame(t=theme==='room'?'pixel':theme){
 return `<figure class="portrait ${theme==="room"?"room":t}Frame"><div><img src="${photos[t]||portrait}" alt="Archita Upadhyay"></div><figcaption>${theme==='room'?'Archita Upadhyay':({chrome:'✧  ARCHITA  ✧',pixel:'♥ ♥ ♥  PLAYER 01',vapor:'REC ▸ 00:00:01',paper:'hello, it’s me!',book:'Archita Upadhyay'})[t]}</figcaption></figure>`
}
function profile(a,i){
 a.className='profile pane'
 if(i===16){a.innerHTML='<h2>Things I Love</h2>'+checklist();return}
 a.innerHTML=frame()+ (i===6?`<h1>Hi, I'm Archita!</h1><b>UI/UX Designer · Engineering Student · Creative Thinker</b><p>I'm a UI/UX designer and engineering student exploring the intersection of creativity, design and technology.</p><p>I love experimenting with ideas, solving problems and creating digital experiences that feel intuitive, meaningful and a little unexpected.</p><button data-app="0">Explore my work</button> <button data-app="3">More about me</button>`:
 '<h1>About Me</h1>'+about.map(t=>'<p>'+t+'</p>').join('')+'<h2>Creative toolkit</h2><p>'+skills+'</p><button data-app="16">Things I Love</button> '+email+contactLinks+'<button data-app="0">Explore my work</button>')
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-app]');if(b)launch(+b.dataset.app)})
const craft=$('#craft')
function prepareScrap(){
 if(!craft.children.length){
 craft.innerHTML=Object.values(photos).map((src,i)=>`<button class="print movable" aria-label="Enlarge portrait ${i+1}"><img draggable="false" alt="Archita Upadhyay" src="${src}">${['a day out','hello, it’s me!','fresh air','little moments'][i]}</button>`).join('')+
 '<div class="note list movable" tabindex="0"><h2>Things I Love</h2>'+checklist()+'</div><div class="doodles"><button aria-label="Fill heart">♡</button><button aria-label="Sparkle">✧</button><button data-app="3" aria-label="About me">↝</button></div><button class="sticker" aria-label="Spin flower">✿</button>'
 craft.querySelectorAll('.movable').forEach((el,i)=>{
 el.querySelectorAll('label').forEach(l=>l.onpointerdown=e=>e.stopPropagation())
 movable(el,'scrap'+i)
 if(i<4)el.onclick=()=>{
 const d=document.createElement('dialog')
 d.className='enlarge';d.innerHTML='<button aria-label="Close">×</button><img alt="Archita Upadhyay" src="'+el.firstChild.src+'">'
 d.onclick=()=>d.close();d.onclose=()=>d.remove();document.body.append(d);d.showModal()
 }
 })
 const [heart,star]=craft.querySelectorAll('.doodles button')
 heart.onclick=()=>{heart.textContent='♥';burst(heart,'♥')}
 star.onclick=()=>burst(star,'✦')
 $('.sticker').onclick=e=>{if(motion)e.target.animate([{transform:'rotate(0)'},{transform:'translateY(-22px) rotate(220deg)'},{transform:'rotate(360deg)'}],600);else e.target.style.rotate=+parseInt(e.target.style.rotate||0)+45+'deg'}
 }
 craft.querySelectorAll('.movable').forEach(el=>el.restore())
}
function burst(b,g){
 for(let i=0;i<7;i++){
 const s=document.createElement('i');s.textContent=g;s.setAttribute('aria-hidden','true');b.append(s)
 if(motion)s.animate([{opacity:1},{opacity:0,transform:'translate('+(i-3)*16+'px,-'+(35+i%3*17)+'px)'}],700)
 setTimeout(()=>s.remove(),690)
 }
}
function resetNotes(){craft.querySelectorAll('.movable').forEach(el=>el.reset())}
