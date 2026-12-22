const $ = s => document.querySelector(s)
const paths = {
 git:'M6 3v12M6 14c0-6 12 0 12-9M3 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0M15 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 hub:'M9 22v-4c-4 1-4-2-6-2m12 6v-4q0-2-1-2c7-1 8-7 5-10q.5-2 0-4l-4 2q-3-1-6 0L5 2q-.5 2 0 4c-3 3-2 9 5 10q-1 0-1 2',
 web:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 next:'M9 6l6 6-6 6',enter:'M20 5v10H4m5-5-5 5 5 5',
 bulb:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4',
 quiz:'M9 9a3 3 0 1 1 4 3q-1 0-1 2m0 3v.1M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0',
 reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7'
}
function icon(name,size=20){
 return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'
}
const modules = [
 ['Osnove Gita','git','Nauči pratiti promjene u projektu, spremiti prvu verziju i pregledati povijest izmjena.'],
 ['GitHub','hub','Poveži lokalni projekt s GitHubom, podijeli svoj kod i nauči surađivati s kolegama.'],
 ['GitHub Pages','web','Pretvori svoj projekt u javnu web stranicu i objavi prvi studentski portfolio.']
]
// Lekcija s naredbom sadrži očekivani unos i ispis, a pitanje nudi odgovore i indeks rješenja.
const lessons = [
 ['Što je Git?','Git pamti verzije tvojih datoteka pa se možeš vratiti na raniju verziju ako nešto pođe po zlu. U simuliranom terminalu provjeri verziju Gita naredbom <code>git --version</code>.','git --version','git version 2.47.0','Git je instaliran u simulaciji. Na svojem računalu istu naredbu možeš pokrenuti u terminalu.'],
 ['Prvi repozitorij','U mapi portfolio već postoji index.html. Repozitorij je projekt čiju povijest prati Git. Pokreni <code>git init</code> u toj mapi.','git init','Initialized empty Git repository in portfolio/.git/','Git je stvorio skrivenu mapu .git. Još nema spremljenih verzija.'],
 ['Priprema promjena','Naredba <code>git status</code> pokazuje da Git još ne prati index.html. Pripremi tu datoteku za spremanje naredbom <code>git add index.html</code>.','git add index.html','', 'Datoteka je spremna za commit. Git add obično ništa ne ispisuje. Nakon novih izmjena ponovi git add.','git status\nUntracked files:\n  index.html'],
 ['Prvi commit','Commit je snimka pripremljenih promjena. Spremi prvu verziju naredbom <code>git commit -m "Prva verzija"</code>. Poruka opisuje što se promijenilo.','git commit -m "Prva verzija"','[main (root-commit) a1b2c3d] Prva verzija\n 1 file changed, 1 insertion(+)','Verzija je spremljena lokalno na grani main. Povijest možeš pregledati naredbom git log --oneline.'],
 ['Provjeri znanje','Promijenio si naslov u index.html. Kako ćeš spremiti tu promjenu u lokalnu povijest?',['git status pa git init','git add index.html pa git commit -m "Novi naslov"','git add index.html pa git log'],1,'Git add priprema promjene, a git commit ih sprema. Status i log služe za pregled.'],
 ['Novi repozitorij','GitHub je servis za čuvanje Git repozitorija i suradnju. Prijavljen si kao ana-hita. Već imaš lokalni commit. Koji izbor nakon klika na + → New repository stvara prazan javni projekt za naš primjer?',['portfolio · Public · bez README-a, licence i .gitignore','portfolio · Private · Add README','New gist'],0,'Klikni Create repository. Prazan repozitorij može primiti tvoju postojeću povijest bez spajanja. Javno objavljuj samo sadržaj koji smiješ dijeliti.'],
 ['Povezivanje projekta','U mapi portfolio dodaj adresu udaljenog repozitorija pod imenom origin. Koristi <code>git remote add origin https://github.com/ana-hita/portfolio.git</code>.','git remote add origin https://github.com/ana-hita/portfolio.git','','Veza je zapamćena. Provjeri je s git remote -v. U stvarnom projektu koristi URL svojeg repozitorija.'],
 ['Slanje na GitHub','Glavna grana u našem projektu zove se main. Pošalji njezine commitove na GitHub naredbom <code>git push -u origin main</code>.','git push -u origin main','To https://github.com/ana-hita/portfolio.git\n * [new branch] main -> main','Opcija -u povezuje grane pa je ubuduće dovoljan git push. U stvarnom terminalu možda ćeš se morati prijaviti.'],
 ['Preuzimanje izmjena','Kolegica je poslala novi commit. Lokalno nemaš nespremljenih promjena i tvoja grana main samo zaostaje. Preuzmi i uklopi izmjene naredbom <code>git pull</code>.','git pull','Updating a1b2c3d..db849ad\nFast-forward\n index.html | 2 ++','Sada imaš i njezine izmjene. Za prvu kopiju projekta na drugom računalu koristi git clone i adresu repozitorija.'],
 ['Provjeri znanje','Na zasebnoj grani pripremio si novi dizajn i poslao granu na GitHub. Želiš da kolege pregledaju promjene prije spajanja u main. Što otvaraš?',['Novi repozitorij','GitHub Pages','Pull request'],2,'Pull request prikazuje razlike između grana i omogućuje raspravu prije spajanja.'],
 ['Početna stranica','GitHub Pages objavljuje statičke datoteke poput HTML-a, CSS-a i JavaScripta. Koju datoteku postavljaš u korijen projekta za početnu HTML stranicu?',['Index.HTML','index.html','home.html'],1,'Upotrijebi mala slova. Za CSS u istoj mapi koristi relativnu putanju ./style.css.'],
 ['Uključi Pages','U javnom repozitoriju portfolio otvori Settings → Pages. Želiš objaviti običan HTML izravno iz grane. Što biraš pod Build and deployment → Source?',['Deploy from a branch','Delete repository','GitHub Actions'],0,'Deploy from a branch omogućuje odabir grane i mape. GitHub Actions je drugi način objave s vlastitim postupkom.'],
 ['Odaberi izvor','Datoteka index.html nalazi se na vrhu grane main. Koju kombinaciju odabireš prije klika na Save?',['main · /docs','gh-pages · /(root)','main · /(root)'],2,'Odaberi main i /(root) pa Save. Prati objavu u kartici Actions. Objavljivanje može potrajati nekoliko minuta.'],
 ['Adresa stranice','Korisničko ime je ana-hita, a projekt se zove portfolio. Koja je zadana adresa objavljene projektne stranice?',['https://github.com/ana-hita/portfolio','https://ana-hita.github.io/portfolio/','https://portfolio.github.io/ana-hita/'],1,'Projektna adresa sadrži korisničko ime i naziv repozitorija. Nakon uspješne objave otvori Visit site u Settings → Pages.'],
 ['Provjeri znanje','Lokalno si promijenio naslov u index.html na grani main. Kako ažuriraš stranicu koja se automatski objavljuje iz te grane?',['git add index.html → git commit -m "Naslov" → git push','Samo osvježim stranicu','git pull → git status'],0,'Kad pošalješ commit na odabranu granu, Pages pokreće novu objavu. Provjeri rezultat u Actions pa osvježi stranicu.']
]
paths.term='M4 5l7 7-7 7m9-1h8'
modules.unshift(['Terminal','term','Od prve naredbe do vlastite web stranice! Ovdje možeš vježbati bez instalacije. Sve se odvija u pregledniku.'])
lessons.unshift(
 ['Pozdravi računalo!','U terminalu računalu daješ naredbe. Upiši <code>echo Bok</code> i pritisni <strong>Enter</strong>.','echo Bok','Bok','Računalo ti je vratilo pozdrav! Naredba echo ispisuje tekst koji joj pošalješ.'],
 ['Što je u mapi?','Mapa je poput ladice za datoteke. Zavirimo u nju. Upiši <code>dir</code> i pritisni Enter.','dir','Mode    Name\nd----   glazba\nd----   portfolio\nd----   slike','Pronašli smo tri mape! Naša se zove portfolio. U njoj ćemo izraditi tvoju stranicu.'],
 ['Uđi u portfolio','U običnom prozoru otvorili bismo mapu dvoklikom. U terminalu pišemo <code>cd portfolio</code>. Ostavi razmak između naredbe i imena mape.','cd portfolio','','Sada smo u mapi portfolio. Naredbom pwd možeš provjeriti u kojoj si mapi. Za povratak jednu razinu gore koristi cd ..'],
 ['Tvoja prva stranica','HTML daje strukturu web stranici. Oznake <code>&lt;h1&gt;</code> i <code>&lt;/h1&gt;</code> okružuju glavni naslov. Upiši naslov između njih, odaberi maskotu i spremi stranicu.',null,null,'Nastala je datoteka index.html! Možeš je preuzeti i otvoriti u pregledniku. Za pamćenje različitih verzija upoznat ćemo Git.'],
 ['Izgubljena datoteka','Bit je zaboravio kako se zove njegova datoteka. Kojom naredbom može ispisati sadržaj trenutne mape?',['cd portfolio','echo Bok','dir'],2,'Naredba dir ispisuje imena datoteka i mapa. U našem bi primjeru vidio index.html.']
)
const tips = [
 null,null,
 'cd znači change directory, odnosno „promijeni mapu”.',
 'Isprobaj naslov „Moj prvi korak u svemir”. Odmah ćeš vidjeti kako izgleda!',
 'Jedna naredba otvara mapu, druga ponavlja riječi, a treća pokazuje što je u mapi.',
 'Dvije kratke crtice ispred version dio su naredbe. Git ih koristi za posebne opcije.',
 'Init je skraćeno od initialize. Ovaj korak radiš samo jednom za novi projekt.',
 'Zamisli da pakiraš ruksak. Add znači „dodaj”. Untracked files su datoteke koje Git još ne prati.',
 'Kao kad spremiš poziciju u igri! Grana je niz verzija projekta. Naša glavna grana zove se main.',
 'Prvo napuni ruksak, zatim spremi cijeli sadržaj.',
 'Public znači da svi mogu vidjeti datoteke. Nikada ne dodaj lozinke ni privatne podatke.',
 'Origin je nadimak za dugu adresu. Klikni naredbu da je prepišem bez greške.',
 'Push znači „gurni”. Smjer je od tvojeg računala prema GitHubu.',
 'Pull znači „povuci”. Sada promjene putuju s GitHuba prema tebi.',
 'Na drugoj grani možeš eksperimentirati bez mijenjanja glavne verzije. Tražimo zahtjev za pregled i spajanje izmjena.',
 'Prisjeti se imena datoteke koju smo spremili. Pazi na velika i mala slova.',
 'Settings su postavke, Source je izvor, a branch je grana.',
 'Korijen je početna mapa projekta. Na engleskom se zove root.',
 'Potraži github.io i provjeri čije ime dolazi prvo.',
 'Promjene najprije pripremi, zatim spremi pa pošalji na GitHub.'
]
const titles = ['Terminalski istraživač','Čuvar verzija','Timski igrač','Web zvijezda']
let project={name:'Moja prva stranica',pet:'🚀'}
let done=new Set(),current=0
try{
 const saved=JSON.parse(localStorage.getItem('bit-v1'))
 if(saved){
  done=new Set(saved.done)
  current=saved.current
  project=saved.project
 }else done=new Set(JSON.parse(localStorage.getItem('hita-done')||'[]').map(n=>n+5))
}catch{}
function earned(m){
 return [0,1,2,3,4].every(i=>done.has(m*5+i))
}
function progress(){
 try{localStorage.setItem('bit-v1',JSON.stringify({done:[...done],current,project}))}catch{}
 $('#percent').textContent=done.size*5+'%'
 $('progress').value=done.size
 const start=current-current%5
 $('#count').textContent=lessons.slice(start,start+5).filter((_,i)=>done.has(start+i)).length+' / 5'
 document.querySelectorAll('#list button').forEach((btn,i)=>{
  const ok=done.has(start+i)
  btn.classList.toggle('done',ok)
  btn.querySelector('span').innerHTML=ok?'✓':i===4?icon('quiz',18):i+1
 })
 $('#badges').innerHTML='<strong>⭐ '+done.size*10+' XP</strong>'+titles.map((title,i)=>
  '<span class="'+(earned(i)?'earned':'')+'" title="'+title+'" aria-label="'+title+(earned(i)?' osvojeno':' zaključano')+'">'+['🧭','📸','🤝','🏆'][i]+'</span>').join('')
}
function celebrate(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 for(let i=0;i<24;i++){
  const spark=document.createElement('span')
  spark.className='spark'
  spark.style.background=['#f65a31','#eaaf26','#22bd91','#8973ef'][i%4]
  document.body.append(spark)
  spark.animate([{transform:'translate(0,0)'},{transform:'translate('+(Math.random()*90-45)+'vw,-'+(20+Math.random()*50)+'vh) rotate(350deg)',opacity:0}],850+i*16).onfinish=()=>spark.remove()
 }
}
function preview(p){
 $('#preview').replaceChildren()
 const pet=document.createElement('div'),heading=document.createElement('h1')
 pet.textContent=p.pet
 heading.textContent=p.name
 $('#preview').append(pet,heading)
}
function download(){
 preview(project)
 const html='<!doctype html><html lang="hr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Moj portfolio</title><style>body{display:grid;place-content:center;text-align:center;min-height:100vh;margin:0;background:#25223e;color:white;font:18px system-ui;overflow-wrap:anywhere}div{font-size:80px}</style><body>'+$('#preview').innerHTML+'</body></html>'
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([html],{type:'text/html'}))
 link.download='index.html'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),3000)
}
function editor(check){
 $('#task').innerHTML='<label class="editor">&lt;h1&gt;<input maxlength="55" aria-label="Naslov" placeholder="Tvoj naslov">&lt;/h1&gt;</label><div id="pets"></div><div id="preview"></div><button id="save">Spremi index.html</button>'
 const draft={...project}
 const input=$('.editor input')
 input.value=done.has(3)?project.name:''
 function update(){
  draft.name=input.value.trim()
  preview(draft)
  $('#save').disabled=!draft.name
  $('#save').textContent='Spremi index.html'
  $('#feedback').textContent=''
  $('article footer .primary').disabled=true
  document.querySelectorAll('#pets button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===draft.pet))
 }
 for(const pet of ['🚀','🐱','🦖','👾','🦊','🐙']){
  const b=document.createElement('button')
  b.textContent=pet
  b.onclick=()=>{draft.pet=pet;update()}
  $('#pets').append(b)
 }
 input.oninput=update
 update()
 $('#save').onclick=()=>{
  project={...draft}
  check(true)
  $('#save').textContent='Spremljeno ✓'
  $('#feedback').insertAdjacentHTML('beforeend','<button id="download">Preuzmi index.html ↓</button>')
  $('#download').onclick=download
 }
}
const shells={
 windows:{
  name:'PowerShell',list:'dir',
  path:String.raw`C:\vjezba\portfolio`,
  listing:'Mode    Name\nd----   glazba\nd----   portfolio\nd----   slike',
  tip:'U popisu potraži mapu portfolio. U njoj ćemo napraviti tvoju stranicu.',
 },
 linux:{
  name:'Bash',list:'ls',
  path:'/home/ana/vjezba/portfolio',
  listing:'glazba  portfolio  slike',
  tip:'ls počinje malim slovom L. Bash razlikuje velika i mala slova. Ime mape portfolio upiši točno kako je prikazano.',
 }
}
let shell=shells.windows
try{if(localStorage.getItem('hita-shell')==='linux')shell=shells.linux}catch{}
let refreshMissionShell
function syncPickers(){
 document.querySelectorAll('[data-shell]').forEach(b=>b.setAttribute('aria-pressed',shells[b.dataset.shell]===shell))
}
document.querySelectorAll('.shellPicker').forEach(picker=>{
 picker.setAttribute('role','group')
 picker.setAttribute('aria-label','Odaberi terminal')
 for(const [id,item] of Object.entries(shells)){
  const button=document.createElement('button')
  button.textContent=item.name
  button.dataset.shell=id
  button.onclick=()=>{
   if(shell===item)return
   const oldList=shell.list
   shell=item
   try{localStorage.setItem('hita-shell',id)}catch{}
   syncPickers()
   updateCommands()
   refreshMissionShell(oldList)
  }
  picker.append(button)
 }
})
syncPickers()
function lessonFor(n){
 const lesson=[...lessons[n]]
 if(n===1){
  lesson[1]=lesson[1].replace('dir',shell.list)
  lesson[2]=shell.list
  lesson[3]=shell.listing
 }
 if(n===4){
  lesson[2]=['cd portfolio','echo Bok',shell.list]
  lesson[4]='Naredba '+shell.list+' ispisuje imena datoteka i mapa. U našem bi primjeru vidio index.html.'
 }
 return lesson
}
function tipFor(n){
 if(n===0)return 'Bok, ja sam Bit! Klikni na narančastu naredbu i upisat ću je za tebe.'
 return n===1?shell.tip:tips[n]
}
function terminal(n,check){
 const [,,answer,result,,initial]=lessonFor(n)
 $('#task').innerHTML=`<div class="terminal"><div>${icon('term',18)} <span class="shellName">${shell.name} · simulacija</span><button aria-label="Ponovi vježbu" onclick="render(${n})">${icon('reset',16)}</button></div><pre></pre><form><input aria-label="Naredba" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ovdje upiši naredbu…"><button>Enter ${icon('enter',16)}</button></form></div>
 <button class="help">${icon('bulb',17)}Pokaži mi kako</button><div id="hint"></div>`
 $('pre').textContent=initial?initial+'\n':''
 const cmd=[...document.querySelectorAll('.instructions code')].at(-1)
 cmd.innerHTML='<button class="fill">'+cmd.textContent+'</button>'
 const fill=()=>{ $('input').value=answer; $('input').focus() }
 $('.fill').onclick=fill
 $('.help').onclick=()=>{
  $('#hint').textContent='Upisao sam primjer za tebe. Pritisni Enter za pokretanje. Ovdje vježbamo samo naredbu iz ove misije.'
  fill()
 }
 $('form').onsubmit=e=>{
  e.preventDefault()
  const value=$('input').value.trim().replace(/\s+/g,' ').replaceAll("'",'"')
  const greeting=n===0 && /^echo (?:[\p{L}\p{N},.!?]+|"[\p{L}\p{N} ,.!?]+")$/u.test(value)
  if(value===answer || greeting || (n===1 && shell===shells.windows && /^(ls|dir|get-childitem)$/i.test(value))){
   $('.fill').replaceWith(answer)
   const output=greeting?value.slice(5).replaceAll('"',''):result
   $('pre').textContent+=value+(output?'\n'+output:'')
   if(n===0)document.querySelector('.wsTerm .part')?.replaceChildren(output)
   $('form').remove()
   $('.help').remove()
   $('#hint').remove()
   check(true)
  }else{
   const i=[...answer].findIndex((c,j)=>c!==value[j])
   check(false,n===1 && shell===shells.linux && value==='dir'?'Na nekim Linux sustavima postoji i dir. Ovdje vježbamo ls.':n===0 && value.startsWith('echo')?'Iza echo dodaj razmak i pozdrav. Za ovu vježbu koristi obične riječi, primjerice echo "Bok svima!"':!value?'Upiši naredbu ili klikni na nju iznad terminala.':/^(ana@hita:|PS |[>$]|[a-z]:\\)/i.test(value)?'Upiši samo naredbu, bez putanje i početnog znaka.':i<0?'Ukloni višak teksta na kraju.':'Na mjestu '+(i+1)+' očekujem '+(answer[i]===' '?'razmak.':'znak „'+answer[i]+'”.'))
   $('input').focus()
  }
 }
}
const routes={
 6:['portfolio','Git repozitorij'],
 7:['index.html','Pripremljeno'],
 8:['Pripremljeno','Verzija 1'],
 11:['origin','Adresa projekta'],
 12:['Moje računalo','GitHub'],
 13:['GitHub','Moje računalo'],
 19:['Moje računalo','GitHub','Pages']
}
function render(n,scroll=false,guideState){
 current=n
 const m=Math.floor(n/5), start=m*5
 $('nav').innerHTML=modules.map(([name,id],i)=>`<button class="${i===m?'active':''}" onclick="render(${i*5})">${icon(id)}${name}</button>`).join('')
 $('#intro').innerHTML=`<div class="label">Modul 0${m+1} / 04</div><h1>${m?modules[m][0]:'Bok, terminale!'}</h1><p>${modules[m][2]}</p>`
 if(m===1){
  $('#intro').insertAdjacentHTML('beforeend','<div class="gitExtras"><button class="primary movieLaunch">Kako radi Git?</button><button class="ignoreLaunch">Čemu služi .gitignore?</button></div>')
  $('.movieLaunch').onclick=openGitMovie
 }
 $('#list').innerHTML=lessons.slice(start,start+5).map(([name],i)=>`<button class="${start+i===n?'active':''}" onclick="render(${start+i},true)"><span></span>${name}${start+i===n?icon('next',16):''}</button>`).join('')
 progress()
 const [title,description,answer,result,explain]=lessonFor(n)
 $('article').innerHTML=`<div class="label">Misija ${n%5+1} od 5 · 10 XP</div><h2>${title}</h2>
 <div class="parallel">
 <section class="practice">
 <h3>${icon('term',20)} ${typeof answer==='string'?'Terminal':n===3?'HTML uređivač':'Provjeri znanje'}</h3>
 <p class="instructions">${description}</p>
 <div id="route">${(routes[n]||[]).map(s=>'<span>'+s+'</span>').join(' → ')}</div>
 <div id="task"></div><div id="feedback" role="status"></div>
 <div class="guide"><img src="bit.svg" alt="Bit">${tipFor(n)}</div>
 <footer><button onclick="render(${n-1},true)" ${n?'':'disabled'}>← Prethodna</button><button class="primary" ${done.has(n)?'':'disabled'}>${n===19?'Završi vodič':n%5===4?'Sljedeći modul':'Dalje'} →</button></footer>
 </section>
 <details id="ws" open><summary><span>WS</span> WebStorm · vodič kroz prozore</summary><div id="walk"></div></details>
 </div>`
 if(n===7||n===10){
  $('.guide').insertAdjacentHTML('afterend','<button class="ignoreLaunch">Isprobaj .gitignore</button>')
 }
 document.querySelectorAll('.ignoreLaunch').forEach(button=>button.onclick=openIgnoreLesson)
 const refreshGuide=setupWalkthrough(n,guideState)
 refreshMissionShell=oldList=>{
  if(!$('#task'))return
  refreshGuide()
  if(n===4){
   const choices=document.querySelectorAll('.choice')
   choices[2].textContent=shell.list
   if(choices[2].disabled)$('#feedback').textContent=$('#feedback').textContent.replace('Naredba '+oldList,'Naredba '+shell.list)
  }
  if(typeof answer!=='string')return
  $('.shellName').textContent=shell.name+' · simulacija'
  if(n!==1)return
  $('.instructions').innerHTML=lessonFor(n)[1]
  $('.guide').lastChild.textContent=tipFor(n)
  const input=$('.terminal input')
  if(input){
   const draft=input.value
   terminal(n,check)
   $('.terminal input').value=draft===oldList?shell.list:draft
   $('#feedback').textContent=''
  }else{
   $('.terminal pre').textContent=shell.list+'\n'+shell.listing
  }
 }
 function check(correct,error){
  const feedback=$('#feedback')
  feedback.className=correct?'ok':''
  feedback.textContent=correct?'Bravo! '+explain:error||'Pokušaj ponovno. '+tipFor(n)
  if(!correct)return
  if(!done.has(n)){
   done.add(n)
   feedback.textContent+=earned(m)?' 🏅 Nova značka: '+titles[m]+'!':' +10 XP'
   celebrate()
  }
  $('#route').className='success'
  if(n===18){
   $('#task').insertAdjacentHTML('beforeend','<div id="preview"></div>')
   preview(project)
   feedback.textContent+=' Ovo je pregled tvoje stranice u simulaciji.'
  }
  progress()
  $('article footer .primary').disabled=false
  document.querySelectorAll('.choice').forEach(b=>b.disabled=true)
  requestAnimationFrame(()=>feedback.scrollIntoView({block:'nearest'}))
 }
 if(n===3)editor(check)
 else if(Array.isArray(answer)){
  $('#task').innerHTML=answer.map(a=>`<button class="choice">${a}</button>`).join('')
  document.querySelectorAll('.choice').forEach((b,i)=>b.onclick=()=>{
   check(i===result)
   b.style.background=i===result?'#dcf8e9':'#fff0ea'
   b.style.opacity=1
  })
 }else terminal(n,check)
 $('article footer .primary').onclick=()=>{
  if(n<19)return render(n+1,true)
  const missing=lessons.findIndex((_,i)=>!done.has(i))
  if(missing>=0)return render(missing,true)
  $('article').innerHTML='<h2>🏆 Bravo, svih 20 misija je riješeno!</h2><p>Osvojeno je 200 XP i sve četiri značke! Objava je bila simulacija. Preuzmi svoju stranicu i otvori je dvoklikom.</p><div id="preview"></div><button id="download">Preuzmi index.html ↓</button><footer><button onclick="render(0)">Ponovi misije</button></footer>'
  preview(project)
  $('#download').onclick=download
  celebrate()
 }
 const active=$('#list .active')
 $('#list').scrollLeft=active.offsetLeft-$('#list').offsetLeft
 if(scroll) $('article').scrollIntoView({block:'start'})
}
$('#reference').insertAdjacentHTML('afterbegin',icon('book',18))
$('#reference').onclick=()=>$('#cheatsheet').showModal()
$('#shellHelp').onclick=()=>$('#shellIntro').showModal()
function updateCommands(){
$('#commands').innerHTML=[
 ['echo Bok','Ispiši pozdrav.'],[shell.list,'Prikaži sadržaj mape u programu '+shell.name+'.'],['pwd','Prikaži putanju trenutačne mape.'],['cd portfolio','Uđi u mapu portfolio.'],['cd ..','Vrati se jednu razinu gore.'],
 ['git --version','Provjeri verziju Gita.'],['git init','Pokreni repozitorij u trenutnoj mapi.'],['git status','Pregledaj promjene.'],['git add index.html','Pripremi datoteku.'],['git commit -m "Opis"','Spremi pripremljene promjene.'],['git log --oneline','Prikaži povijest.'],['git clone URL','Kopiraj udaljeni projekt.'],['git remote add origin URL','Poveži projekt s adresom repozitorija. Zamijeni URL stvarnom adresom.'],['git push -u origin main','Pošalji granu main i poveži je s udaljenom granom.'],['git push','Pošalji commitove.'],['git pull','Preuzmi i uklopi izmjene.']
].map(([cmd,txt])=>`<p><code>${cmd}</code><br>${txt}</p>`).join('')
}
updateCommands()

function openIgnoreLesson(){
 const rules=[...document.querySelectorAll('#ignoreRules button')]
 const files=['.idea/workspace.xml','index.html','debug.log']
 function previewRules(){
  const active=rules.map(b=>b.getAttribute('aria-pressed')==='true')
  $('#ignoreFile').textContent=rules.filter((_,i)=>active[i]).map(b=>b.textContent).join('\n')||'# Još nema pravila'
  $('#ignoreStatus').textContent=['Untracked files:', '.gitignore', ...files.filter((_,i)=>!active[i])].join('\n')
  $('#ignoreHint').textContent=active[1]?'Ukloni pravilo index.html kako bi Git mogao dodati tvoju stranicu.':
   !active[0]?'WebStorm sprema postavke u mapu .idea. Kosa crta na kraju pravila označava mapu.':
   !active[2]?'Zvjezdica zamjenjuje bilo koji naziv. Koje pravilo preskače sve datoteke s nastavkom .log?':
   'Bravo! Git sada nudi samo stranicu i datoteku s pravilima. Obje možeš uključiti u commit.'
 }
 rules.forEach(button=>{
  button.setAttribute('aria-pressed','false')
  button.onclick=()=>{
   button.setAttribute('aria-pressed',button.getAttribute('aria-pressed')!=='true')
   previewRules()
  }
 })
 previewRules()
 $('#ignoreLesson').showModal()
}

const movie=$('#gitMovie')
const fileSteps=[
 ['Spremi verziju na računalu','Datoteka index.html nalazi se u radnoj mapi (Working Copy). U ovom primjeru to je tvoj trenutni direktorij, mapa portfolio u kojoj radiš na projektu. Datoteka je već pripremljena za spremanje. Klikni Commit na slici ili ispod.','Commit'],
 ['Pošalji verziju na GitHub','Git je spremio verziju u lokalni repozitorij (Local Repository). Datoteka je i dalje u radnoj mapi. Klikni Push da pošalješ verziju kolegama.','Push'],
 ['Verzija je stigla na GitHub','Udaljeni repozitorij (Remote Repository) sada ima istu verziju datoteke index.html. Kolege s pristupom projektu mogu je preuzeti.','Nastavi s misijom']
]
const fileCommands=['git add index.html','git commit -m "Prva verzija"','git push -u origin main']
let fileStep=0,fileMotion=null
function drawFileDemo(){
 const [title,description,action]=fileSteps[fileStep]
 $('#demoCount').textContent=fileStep===2?'Gotovo':'Korak '+(fileStep+1)+' od 2'
 $('#demoHeading').textContent=title
 $('#demoInfo').textContent=description
 $('#demoAction').textContent=action
 $('#demoAction').disabled=false
 $('#diagramCommit').disabled=fileStep!==0
 $('#diagramPush').disabled=fileStep!==1
 $('.fileTag.local').hidden=fileStep<1
 $('.fileTag.remote').hidden=fileStep<2
 $('.fileTag.flying').hidden=true
 $('#demoOutput').textContent=fileCommands.slice(0,fileStep+1).join('\n')
}
function takeFileStep(){
 if(fileMotion)return
 if(fileStep===2){movie.close();return}
 $('#demoAction').disabled=$('#diagramCommit').disabled=$('#diagramPush').disabled=true
 $('#demoOutput').textContent+='\n'+fileCommands[fileStep+1]
 const move=$('.fileTag.flying')
 move.hidden=false
 const path=fileStep===0?
  [[37.5,48.6],[53,44],[68.7,48.6]]:
  [[68.7,48.6],[44,43],[44,30],[53.5,4.7]]
 fileMotion=move.animate(path.map(([x,y])=>({left:x+'%',top:y+'%'})),{
  duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:1200,easing:'ease-in-out',fill:'forwards'
 })
 fileMotion.onfinish=()=>{
  stopFileMotion()
  fileStep++
  drawFileDemo()
  $('#demoAction').focus({preventScroll:true})
 }
}
function stopFileMotion(){
 if(!fileMotion)return
 fileMotion.onfinish=null
 fileMotion.cancel()
 fileMotion=null
}
function resetFileDemo(){
 stopFileMotion()
 fileStep=0
 drawFileDemo()
}
function openGitMovie(){
 resetFileDemo()
 movie.showModal()
}
$('#diagramCommit').onclick=$('#diagramPush').onclick=$('#demoAction').onclick=takeFileStep
$('#again').onclick=resetFileDemo
$('#closeMovie').onclick=()=>movie.close()
movie.onclose=stopFileMotion
render(current)
