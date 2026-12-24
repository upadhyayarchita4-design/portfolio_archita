const profiles='<a href="https://www.linkedin.com/in/archita-upadhyay-3a9823340/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> <a href="https://archita-portfolio-2026.vercel.app/" target="_blank" rel="noopener noreferrer">Portfolio ↗</a>'
const contactLinks='<div class="network">'+profiles+' <button data-app="15">Résumé</button></div>'
function reading(w,on){
 w.classList.toggle('reading',on)
 if(on)w.style.zIndex=++z
 else fit(w)
}
document.addEventListener('keydown',e=>{
 const w=active()
 if(e.key==='Escape'&&w?.classList.contains('reading')&&!document.querySelector('dialog[open]')){
 reading(w,false);w.querySelector('.focusMode').textContent='Full screen'
 }
})
function resumeApp(a,w){
 a.className='documentApp'
 const url=media.resume
 a.innerHTML=`<div class="docbar"><button>View Résumé</button><a href="${url}" download="Archita_Upadhyay_Resume.pdf">Download Résumé</a><a target="_blank" rel="noopener noreferrer" href="${url}">Open in New Tab ↗</a><button class="focusMode">Full screen</button>${profiles}</div><small role="status">Loading résumé…</small><div class="pdfBox"><iframe title="Archita Upadhyay résumé" src="${url}#view=FitH&zoom=${Math.min(100,Math.floor(innerWidth/8.9))}"></iframe></div>`
 const pdf=a.querySelector('iframe'),status=a.querySelector('small')
 const help='For a larger view or an unsupported preview, open the PDF in your browser’s PDF viewer.'
 pdf.onload=()=>{status.textContent=help}
 pdf.onerror=()=>{status.textContent=help;sounds.play('error')}
 const timer=setTimeout(()=>status.textContent=help,6000)

 w.dispose=()=>clearTimeout(timer)
 a.querySelector('button').onclick=()=>{pdf.focus();pdf.scrollIntoView({block:'nearest'});if(navigator.pdfViewerEnabled===false)window.open(url,'_blank','noopener,noreferrer');else pdf.src=url+'#page=1&zoom='+Math.min(120,Math.floor(pdf.clientWidth/8.5))}
 const full=a.querySelector('.focusMode')
 full.onclick=()=>{reading(w,!w.classList.contains('reading'));full.textContent=w.classList.contains('reading')?'Exit full screen':'Full screen'}
 if(location.protocol==='file:')a.querySelector('[download]').onclick=e=>{
 e.preventDefault();window.open(url,'_blank','noopener,noreferrer')
 status.textContent='Use the PDF viewer’s Save button. The named download is available over HTTP.'
 }
}
function binApp(a){
 const tray=document.createElement('div')
 tray.innerHTML='<p>Try moving a fictional draft to the bin. Your portfolio files stay untouched.</p><button>Move “Final_final_v9” to bin</button>'
 let inside=false
 const b=tray.querySelector('button')
 b.onclick=()=>{inside=!inside;b.textContent=inside?'Restore “Final_final_v9”':'Move “Final_final_v9” to bin';sounds.play(inside?'bin':'restore')}
 a.append(tray)
}
const screens=[
 [12,'Loading','The paired chat mark sits above a compact progress bar.'],
 [13,'Create an account','Email, username and password fields sit above social sign-up options.'],
 [15,'Verify your email','A confirmation asks the new member to check their inbox or change their email.'],
 [14,'Welcome back','Email and password sign-in with a recovery link and social options.'],
 [16,'Recover access','An inbox prompt confirms the login link request.'],
 [9,'Friends dashboard','Find friends, send a request and check the Active Now column.'],
 [0,'First server','Choose between creating a server and joining one.'],
 [1,'Choose a template','Start from scratch or use a gaming, friends, study or school template.'],
 [2,'Choose an audience','Decide whether the server is for friends or a wider community.'],
 [3,'Make it yours','Upload a picture or choose a character and name the server.'],
 [5,'Join with a link','Paste an invitation into the join dialog.'],
 [6,'Community welcome','Three actions introduce invitations, personalisation and the first message.'],
 [4,'Invite friends','Invite individual friends or copy a shareable server link.'],
 [7,'An empty channel','A headphone-wearing character keeps the space company before anyone arrives.'],
 [8,'First arrival','A small character and welcome activity appear beneath the channel illustration.'],
 [10,'Group chat · dark bubbles','Avatars, reactions and alternating message positions distinguish speakers.'],
 [11,'Group chat · coral bubbles','A second treatment highlights outgoing messages against the dark channel.']
]
const topics=['Project overview','The challenge','Inspiration and creative direction','Meet the Yappy characters','Visual design and interface','Designing as a team','From Figma to frontend','Final interface showcase','What I learned','Looking ahead']
const groups={0:'Account access',5:'Friends and server setup',10:'Joining and invitations',13:'Channel life'}
const shot=(id,cls='')=>`<button class="shot ${cls}" data-shot="${id}" aria-label="Enlarge ${screens.find(s=>s[0]===id)[1]}"><img loading="lazy" src="${src(0,id)}" alt="${screens.find(s=>s[0]===id)[1]}"></button>`
function imageLibrary(){
 return screens.map(([id,title,desc],i)=>`${groups[i]?'<h3>'+groups[i]+'</h3>':''}<figure>${shot(id)}<figcaption><b>${title}</b>${desc}</figcaption></figure>`).join('')
}
function zoomShot(id){
 const d=document.createElement('dialog')
 d.className='detailShot'
 d.innerHTML='<div><button aria-label="Previous screenshot">←</button><b></b><button aria-label="Next screenshot">→</button><button>Zoom</button><button aria-label="Close screenshot">×</button></div><div tabindex="0"><img></div><p></p>'
 document.body.append(d)
 let k=screens.findIndex(s=>s[0]===id)
 const [prev,next,zoom,close]=d.querySelectorAll('button'),img=d.querySelector('img')
 function show(step){
 k=(k+step+screens.length)%screens.length
 const [i,title,desc]=screens[k]
 d.querySelector('b').textContent=(k+1)+' / 17 · '+title
 img.alt=title;img.src=src(0,i);img.className='';img.parentNode.scrollTo(0,0)
 zoom.textContent='Zoom';d.querySelector('p').textContent=desc
 }
 prev.onclick=()=>show(-1);next.onclick=()=>show(1)
 zoom.onclick=img.onclick=()=>zoom.textContent=img.classList.toggle('actual')?'Fit':'Zoom'
 close.onclick=()=>d.close();d.onclose=()=>d.remove()
 d.onkeydown=e=>{if(e.key==='ArrowLeft')show(-1);if(e.key==='ArrowRight')show(1);e.stopPropagation()}
 show(0);d.showModal()
}
function yappy(a,w){
 a.className='study'
 const heading=i=>`<h2 id="chapter${i}"><small>0${i+1} / 10</small>${topics[i]}</h2>`.replace('010 /','10 /')
 const galleryMarkup=imageLibrary()
 a.innerHTML=`<div class="studyNav"><button aria-pressed="true">Case Study</button><button aria-pressed="false">Design Gallery</button><select aria-label="Jump to section"><option>Overview</option>${topics.map((t,i)=>'<option>'+(i+1)+' · '+t+'</option>').join('')}</select><button class="focusMode">Full screen</button></div>
 <div class="meter" aria-valuenow="0" role="progressbar" aria-label="Reading progress" aria-valuemin="0" aria-valuemax="100"><i></i></div>
 <div class="story" tabindex="0">
 <div class="heroY"><div><small>COMMUNITY CHAT　 /　 FIGMA</small><h1>Yappy</h1><h3>Making digital communities feel more human.</h3></div>${shot(7,'mascot')}</div>
 <div class="introY"><p>A community chat application designed to bring people together through conversations, shared interests and a playful visual identity.</p>
 <dl><dt>Project type</dt><dd>Collaborative group project</dd><dt>My role</dt><dd>UI/UX Designer</dd><dt>Design tool</dt><dd>Figma</dd><dt>Category</dt><dd>Community and social communication</dd><dt>Key contributions</dt><dd>Interface design, character-driven visual identity, frontend collaboration and design handoff</dd></dl></div>
 <div class="splitY"><div>${heading(0)}<p>Our team was asked to design a community application inspired by Discord. We wanted to give people a place to meet, talk and participate in online communities.</p><p>I wanted the navigation to feel familiar while giving Yappy a visual identity of its own.</p></div>${shot(6)}</div>
 <div class="darkY">${heading(1)}<p>How could I make a busy community space feel approachable without losing the structure people already know?</p>
 <ul><li>Make the first encounter welcoming.</li><li>Keep controls consistent from screen to screen.</li><li>Make navigation easy to follow.</li><li>Bring a playful personality into everyday interactions.</li><li>Keep the designs practical for the frontend developer to implement.</li></ul></div>
 <div class="splitY">${shot(8)}<div>${heading(2)}<p>While exploring Discord, I noticed how much of its personality came from its characters. That inspired me to use Yappy’s characters as a recurring part of the interface.</p><p>They greet people in a quiet channel and give them a way to personalise a new server.</p></div></div>
 <div class="cast">${heading(3)}<p>Every community has a personality. I wanted Yappy to have one too.</p>${shot(3,'avatars')}<p>Choosing a face for a server brings the illustrations into a decision that members make themselves.</p></div>
 <div class="darkY">${heading(4)}<p>I used spacing, alignment and type hierarchy to separate navigation from conversation. Compare the same chat with dark and coral outgoing messages. The character avatars stay in place as the emphasis changes.</p>
 <div class="pairY">${shot(10,'bubble')}${shot(11,'bubble')}</div>
 <h3>Colours sampled from the screens</h3><div class="swatches">${['101010','FAF3E6','D9C4F8','C3E8C8','E38683','23A559'].map(c=>'<span style="--sw:#'+c+'">#'+c+'</span>').join('')}</div></div>
 <div class="splitY"><div>${heading(5)}<p>I worked directly with the frontend developer. As soon as a screen was complete, I shared its Figma design and marked it <b>Ready for Dev</b>.</p><p>This incremental handoff let design and development progress alongside each other. Keeping the files organised made it clear which screen was ready next.</p></div>${shot(3)}</div>
 <div class="handoff">${heading(6)}<p>One screen at a time</p><ol>${['Design','Review','Developer communication','Figma handoff','Ready for Dev'].map((t,i)=>'<li style="--step:'+i+'">'+t+'</li>').join('')}</ol><p>I designed an individual screen in Figma, reviewed the layout and visual consistency, then completed the design. I spoke with the developer, shared the finished screen and marked it ready before moving on to the next one.</p></div>
 <div class="showY">${heading(7)}<p>Explore all 17 original screens. Select any image for a closer look.</p><div class="library">${galleryMarkup}</div></div>
 <div class="darkY">${heading(8)}<p>Yappy taught me how closely interface design and implementation are connected. Designing with a team meant explaining ideas clearly, keeping the character illustrations and interface consistent, and organising completed screens in Figma so the developer could follow each handoff.</p></div>
 <div class="outroY">${heading(9)}<p>If I revisited Yappy, I’d explore usability testing and accessibility improvements, refine the community experience using feedback and look for more interactions where the characters could help.</p><button data-app="1">Next project　/　Allbirds ↗</button></div></div>
 <div class="story galleryY" hidden tabindex="0"><div class="galleryMark"><img loading="lazy" alt="Yappy logo" src="${src(0,12)}"></div><h1>Design Gallery</h1><div class="library">${galleryMarkup}</div></div>`
 const nav=a.firstChild,[study,design,full]=nav.querySelectorAll('button'),sel=nav.querySelector('select'),views=[...a.querySelectorAll('.story')],meter=a.querySelector('.meter')
 let current=views[0]
 function update(){
 const percent=Math.round(current.scrollTop/Math.max(1,current.scrollHeight-current.clientHeight)*100)
 meter.firstChild.style.width=percent+'%';meter.setAttribute('aria-valuenow',percent)
 }
 function tab(i){
 current=views[i];views.forEach((v,j)=>v.hidden=j!==i)
 study.setAttribute('aria-pressed',!i);design.setAttribute('aria-pressed',!!i);sel.hidden=!!i;update();current.focus({preventScroll:true})
 }
 study.onclick=()=>tab(0);design.onclick=()=>tab(1)
 sel.onchange=()=>{
 const h=a.querySelector('#chapter'+(sel.selectedIndex-1))
 current.scrollTo({top:h?h.getBoundingClientRect().top-current.getBoundingClientRect().top+current.scrollTop-18:0,behavior:motion?'smooth':'instant'})
 current.focus({preventScroll:true});sel.selectedIndex=0
 }
 full.onclick=()=>{reading(w,!w.classList.contains('reading'));full.textContent=w.classList.contains('reading')?'Exit full screen':'Full screen'}
 views.forEach(v=>v.onscroll=update)
 a.addEventListener('click',e=>{const b=e.target.closest('[data-shot]');if(b)zoomShot(+b.dataset.shot)})
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');observer.unobserve(e.target)}}))
 a.querySelectorAll('.shot,.handoff').forEach(el=>observer.observe(el))
 const size=new ResizeObserver(update);views.forEach(v=>size.observe(v))
 w.dispose=()=>{observer.disconnect();size.disconnect()}
}
