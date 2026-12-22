// Svaki korak povezuje područje na skici s radnjom u stvarnom programu.
const projectStep=['tree','Pronađi mapu projekta','Klikni ikonu mape na vrhu lijeve trake. Otvara se Project, popis mapa i datoteka. Klikni strelicu uz portfolio da vidiš što je unutra. Ako popisa nema, odaberi View → Tool Windows → Project.']
const openFile=['code','Otvori index.html','Dvoklikni index.html u popisu lijevo. U sredini se otvara kartica s imenom datoteke. Tekst koji ovdje upišeš postaje dio stranice.']
const openTerminal=['menu','Otvori Terminal','Na lijevoj traci pri dnu klikni pravokutnik sa znakom >_ ili odaberi View → Tool Windows → Terminal. Ako vidiš samo ☰, prvo otvori taj izbornik. U postavkama pod Tools → Terminal provjeri koji je program odabran pod Shell path.']
const openCommit=['menu','Otvori prozor Commit','Klikni kružić s vodoravnom crtom ispod mape ili odaberi View → Tool Windows → Commit. Na mjestu popisa projekta obično se pojavi popis izmjena. Samo otvaranje prozora još ništa ne sprema.']
const selectFile=['changes','Što ulazi u ovu verziju?','U popisu Changes označi kvačicu uz index.html. Dvoklik na ime otvara usporedbu s prošlom verzijom. Ako nema promjena, provjeri je li datoteka izmijenjena ili već spremljena u Git.']
const commitResult=['log','Provjeri zapis u povijesti','Klikni razgranatu liniju na dnu lijeve trake pa karticu Log. U vrhu popisa potraži svoju poruku. Verzija je sada na računalu. Za slanje na GitHub koristi Push.']
const goOnline=['menu','Iz WebStorma u preglednik','U povezanom projektu odaberi Git → GitHub → Open on GitHub. Otvorit će se stranica repozitorija. Ako se otvori pojedinačna datoteka, klikni naziv repozitorija pri vrhu.']
const goPages=['settings','Pronađi postavke repozitorija','U pregledniku na vrhu repozitorija odaberi Settings, zatim u lijevom stupcu Pages. Ako nemaš Settings, provjeri imaš li prava uređivanja postavki tog repozitorija.']
const pushReview=['push','Provjeri smjer slanja','U prozoru Push provjeri naziv projekta i grane. Lijevo je tvoja grana, a desno odredište na GitHubu. Pregledaj popis verzija, zatim klikni Push. Ako se pojavi prijava, odaberi svoj račun.']
const pushResult=['repo','Pronađi poslanu verziju','U pregledniku otvori svoj repozitorij na GitHubu i osvježi karticu Code. Na odgovarajućoj grani potraži posljednju poruku i index.html.']
const previewStep=['preview','Pogledaj rezultat','U uređivaču pomakni pokazivač u gornji desni kut i odaberi ikonu preglednika. Otvara se lokalni pregled. Ako vidiš naslov bez HTML oznaka, preglednik je pročitao tvoju datoteku.']
const wsLessons=[
 [
  ['tree','Prvo otvori mapu','Na početnom zaslonu klikni Open i odaberi mapu za vježbu. Ako je još nemaš, prvo je izradi na računalu. Njezin naziv pojavit će se lijevo u prozoru Project.'],
  openTerminal,
  ['terminal','Piši u donji dio prozora','Klikni u terminal. Upiši echo Bok i pritisni Enter. Sredinu prozora ostavi za tekst datoteka.'],
  ['output','Pročitaj odgovor računala','Ispod tvoje naredbe pojavljuje se Bok, a u novom retku možeš pisati dalje. Ako se echo Bok pojavio u datoteci, poništi unos i klikni u Terminal.']
 ],
 [openTerminal,['terminal','Zatraži popis',()=> 'Klikni u donji prozor. Upiši '+shell.list+' pa pritisni Enter. '+shell.tip],['tree','Usporedi dva prikaza','Usporedi imena u ispisu dolje i u popisu Project lijevo. Ako gledaš istu mapu, prepoznat ćeš njezine datoteke. Sadržaj na tvojem računalu može biti drukčiji.']],
 [['menu','Otvori mapu kao projekt','Odaberi File → Open. U prozoru za odabir pronađi mapu portfolio. Ako je nema, izradi je na računalu.'],['tree','Provjeri naziv na vrhu','Kad potvrdiš odabir, portfolio treba biti naziv najviše mape u prozoru Project. Sve datoteke koje ovdje izradiš pripadaju tom projektu.'],['terminal','Gdje je sada terminal?','Otvori View → Tool Windows → Terminal. Novi terminal obično kreće u mapi projekta. Upiši pwd i pritisni Enter. Ako putanja završava s portfolio, već si unutra. cd portfolio koristiš iz mape iznad.']],
 [projectStep,['menu','Izradi datoteku','Označi mapu portfolio pa odaberi File → New → HTML File. Upiši index i potvrdi. Ako već imaš index.html u toj mapi, otvori ga dvoklikom.'],['code','Napiši naslov u uređivaču','U sredini potraži <body> i </body>. Između njih u novi redak upiši <h1>Bok, svijete!</h1>. Spremi s Ctrl+S.'],previewStep],
 [projectStep,openFile,['tree','Ako datoteka nedostaje','Provjeri ime otvorene mape. Ako si preuzeo index.html iz vježbe, datoteka je možda u Preuzimanjima. Premjesti je u portfolio pa ponovno pogledaj popis.']],
 [openTerminal,['terminal','Provjeri verziju','U donji prozor upiši git --version pa pritisni Enter. Broj iza git version znači da terminal može pokrenuti Git.'],['test','Može li i WebStorm pokrenuti Git?','U Settings → Version Control → Git pronađi Path to Git executable. To je lokacija programa Git. Klikni Test. Ako provjera ne uspije, provjeri instalaciju Gita i odabranu putanju.']],
 [projectStep,['menu','Uključi praćenje verzija','Za novi projekt odaberi VCS → Enable Version Control Integration. Ako već vidiš Git i povijest projekta, preskoči uključivanje.'],['init','Što pita ovaj prozor?','WebStorm pita koji alat želiš koristiti za verzije. Odaberi Git i potvrdi s OK. Datoteke ostaju gdje jesu. Prvu verziju tek treba spremiti pomoću Commit.']],
 [projectStep,['add','Desni klik na novu datoteku','U popisu Project klikni desnom tipkom na index.html i odaberi Git → Add. Ako si pri stvaranju datoteke već potvrdio Add to Git, ovaj korak je gotov.'],['changes','Provjeri popis izmjena','Otvori View → Tool Windows → Commit. Potraži index.html među promjenama. Ako je još pod Unversioned Files, Git je još ne prati. Za već praćene datoteke samo odaberi željene izmjene.']],
 [openCommit,selectFile,['message','Opiši promjenu','U polje za poruku ispod popisa upiši Prva verzija. Poruka je bilješka za tebe i kolege. Neće se prikazati na web stranici.'],['save','Spremi verziju','Klikni Commit ispod poruke. Ako Git prvi put traži ime i e-adresu autora, unesi svoje podatke.'],commitResult],
 [openFile,['code','Promijeni naslov','Zamijeni tekst između oznaka h1 i spremi datoteku. Time si promijenio sadržaj na disku. Sljedeći korak stvara zapis o promjeni.'],openCommit,selectFile,['save','Dodaj poruku i potvrdi','Ispod popisa upiši Novi naslov pa klikni Commit.'],commitResult],
 [['menu','Odaberi kako započeti','Ako već imaš repozitorij na GitHubu, prijeđi na povezivanje u idućoj misiji. Za izradu novoga iz postojećeg Git projekta odaberi Git → GitHub → Share Project on GitHub.'],['share','Provjeri što će biti javno','Po potrebi se prijavi. Unesi portfolio kao naziv i provjeri račun i vidljivost. Prije Share provjeri da projekt ne sadrži lozinke ni privatne podatke. Share stvara repozitorij i postavlja vezu.'],pushResult],
 [['repo','Kopiraj adresu s GitHuba','U pregledniku otvori svoj postojeći repozitorij. Klikni Code, odaberi HTTPS pa ikonu za kopiranje. Adresa u skici samo je primjer.'],['menu','Vrati se u WebStorm','Odaberi Git → Manage Remotes. To je popis povezanih repozitorija. Ako origin već postoji, provjeri adresu. Inače klikni +.'],['remote','Poveži ime i adresu','U polje Name upiši origin. U URL zalijepi kopiranu adresu svojeg repozitorija i potvrdi s OK. Povezivanje samo pamti adresu. Za slanje koristi Push.']],
 [['menu','Otvori pregled slanja','Nakon barem jednog commita odaberi Git → Push. Prvi klik otvara pregled verzija koje još nisu poslane.'],pushReview,pushResult],
 [['menu','Pripremi preuzimanje','U ovoj vježbi sve su tvoje promjene već spremljene u Git. Provjeri naziv trenutne grane na vrhu pa odaberi Git → Pull.'],['pull','Odakle dolaze promjene?','U prozoru Pull Changes odaberi origin i granu main. Klikni Pull. WebStorm preuzima i uklapa promjene u tvoju trenutnu granu.'],['code','Provjeri rezultat','Otvori index.html i potraži izmjene kolegice. Ako WebStorm javi da je projekt već ažuran, nema novih verzija za preuzimanje.']],
 [['menu','Zatraži pregled','U ovom primjeru već si poslao granu dizajn na GitHub. Odaberi Git → GitHub → Create Pull Request.'],['request','Pročitaj strelicu','Izvor je dizajn, a cilj main. Provjeri obje grane i pregledaj izmjene. Upiši naslov i opis pa klikni Create Pull Request. Kolege sad mogu komentirati prijedlog prije spajanja.']],
 [projectStep,openFile,previewStep],
 [goOnline,goPages,['source','Izaberi način objave','U odjeljku Build and deployment pronađi Source. Za ovaj primjer odaberi Deploy from a branch. GitHub će uzimati datoteke iz grane koju odabereš.']],
 [goOnline,goPages,['branch','Pronađi početnu mapu','Ispod Source u retku Branch odaberi main i /(root) pa Save. To znači da je index.html na vrhu grane main. Napredak objave provjeri na kartici Actions.']],
 [goOnline,goPages,['visit','Pronađi javnu adresu','Nakon uspješne objave pri vrhu stranice Pages klikni Visit site. Ako gumba još nema, provjeri je li objava završila u Actions.'],['public','Usporedi adrese','Na vrhu preglednika vidiš adresu s github.io za ovaj primjer. Za razliku od lokalnog pregleda s localhost, tu poveznicu možeš podijeliti s kolegama.']],
 [openCommit,selectFile,['save','Spremi i pripremi slanje','Nakon izmjene naslova upiši poruku Novi naslov i odaberi Commit and Push. Time spremaš verziju i otvaraš pregled slanja.'],pushReview,['public','Provjeri objavu','Na GitHubu otvori Actions. Nakon uspješne objave osvježi javnu stranicu u pregledniku i potraži novi naslov.']]
]

const wsDialogs={
 init:['Enable Version Control Integration','Version control system','Git ▾','OK'],
 test:['Settings / Version Control / Git','Path to Git executable','git','Test'],
 share:['Share Project on GitHub','Repository name','portfolio','Share'],
 remote:['Define Remote','Name · origin','URL · https://github.com/ana-hita/portfolio.git','OK'],
 push:['Push Commits','portfolio · main → origin/main','✓  Prva verzija','Push'],
 pull:['Pull Changes','Remote · origin','Branch · main','Pull'],
 request:['Create Pull Request','main ← dizajn','Title · Novi dizajn','Create Pull Request'],
 add:['index.html','Git →','Add','']
}
const wsExplore=[
 ['menu','Glavni izbornik','Ovdje biraš što želiš napraviti. File služi za datoteke, View za prikaz prozora, a Git za verzije. Ako je skriven, klikni ☰ gore lijevo.'],
 projectStep,openFile,
 ['terminal','Terminal · upute računalu',()=> 'Ovdje upisuješ naredbe poput '+shell.list+' i pokrećeš ih tipkom Enter. Za otvaranje odaberi View → Tool Windows → Terminal.'],
 ['changes','Commit · priprema verzije','Otvori View → Tool Windows → Commit. Ovaj prozor obično zamjenjuje Project na lijevoj strani. Gore biraš datoteke, dolje opisuješ promjenu i potvrđuješ spremanje verzije.'],
 ['log','Git · povijest projekta','Otvori View → Tool Windows → Git pa Log. U donjem dijelu umjesto terminala vidiš popis verzija. Odabirom jedne možeš pregledati što se promijenilo.']
]
// Središta ikona u izvornoj snimci. Praznina između grupa prilagođava se visini skice.
const wsTools=[
 [28,'Project',1], [68,'Commit',4], [108,'Pull Requests',6],
 [159], [199], [239], [279],
 [805], [845,'Terminal',3], [885], [925], [965,'Git',5]
]
function wsRail(area){
 const selected={tree:1,add:1,changes:4,message:4,save:4,request:6,terminal:3,output:3,log:5}[area]
 const buttons=wsTools.map(([y,name,index])=>{
  const style='style="background-position:-5px '+(15-y)+'px"'
  if(!name)return '<span aria-hidden="true" '+style+'></span>'
  return `<button ${style} aria-label="${name}" title="${name}" data-part="${index}" aria-pressed="${index===selected}"></button>`
 })
 return '<div class="wsRail" role="group" aria-label="Alati WebStorma">'+buttons.join('')+'</div>'
}
wsExplore.push(['request','Pull Requests · pregled prijedloga','Treća ikona odozgo otvara prijedloge izmjena na GitHubu. Odaberi prijedlog za pregled promjena i komentara. Za novi prijedlog koristi Git → GitHub → Create Pull Request.'])
function wsSketch(area,n){
 const frame=(id,content,cls='')=>`<div class="part ${cls} ${id===area?'lit':''}">${content}</div>`
 const web=['repo','settings','source','branch','visit','preview','public'].includes(area)
 const top=title=>`<div class="wsTop"><span>● ● ●</span> ${title}</div>`
 if(web){
  const site=area==='preview'||area==='public'
  const address=site?(area==='preview'?'localhost:63342/portfolio/index.html':'ana-hita.github.io/portfolio/'):'github.com/ana-hita/portfolio'
  const page=site?frame(area,n===19?'Novi naslov':'Bok, svijete!','wsSite'):
    area==='repo'?frame('repo',n===11?'Code ▾<br>HTTPS · Kopiraj URL ⧉':'Code &nbsp; main ▾<br>index.html &nbsp; · &nbsp; Prva verzija'):
    frame('settings','Code &nbsp; Actions &nbsp; <strong>Settings</strong> → Pages')+
    (area==='visit'?frame('visit','Your site is live &nbsp; ↗ Visit site'):
     frame('source','Build and deployment<br>Source &nbsp; Deploy from a branch ▾')+frame('branch','Branch &nbsp; main ▾ &nbsp; /(root) ▾ &nbsp; Save'))
  return top('Preglednik')+frame('',address,'address')+page
 }
 const commit=['changes','message','save'].includes(area)
 const before=n<3 || (n===3 && area!=='code')
 const name=n<2?'vjezba':'portfolio'
 const title=n===9||n===19?'Novi naslov':'Prva verzija'
 const left=commit?'<div class="wsCommit">'+frame('changes','Commit<br>⌄ Changes<br>☑ index.html')+frame('message',title)+frame('save',n===19?'Commit and Push':'Commit')+'</div>':
  frame('tree','<strong>Project</strong><br>⌄ '+name+'<br>'+(n===1?'　glazba<br>　portfolio<br>　slike':before?'':'　index.html'),'wsTree')
 const code=frame('code',before?'Uređivač<br><span>Otvori datoteku dvoklikom</span>':
  'index.html &nbsp; ×<br><span>1</span> &lt;body&gt;<br><span>2</span> &nbsp; &lt;h1&gt;'+(n===9||n===19?'Novi naslov':'Bok, svijete!')+'&lt;/h1&gt;<br><span>3</span> &lt;/body&gt;','wsCode')
 const sample={0:['echo Bok','Bok'],1:[shell.list,shell.listing.replaceAll('\n','<br>')],2:['pwd',shell.path],5:['git --version','git version 2.47.0']}[n]||[shell.list,'index.html']
 const lower=area==='log'?frame('log','Git &nbsp; • &nbsp; Log<br>● &nbsp; main &nbsp; '+title):
  frame('terminal','Terminal · '+shell.name+'<br>'+sample[0]+(area==='output'||n!==0?'':' ▏')+((area==='output'||n!==0)?frame('output',sample[1]):''),'wsTerm')
 const dialog=area==='push'&&n===19?['Push Commits','portfolio · main → origin/main','✓  Novi naslov','Push']:wsDialogs[area]
 const overlay=dialog?frame(area,'<strong>'+dialog[0]+'</strong><br>'+dialog[1]+'<br>'+dialog[2]+(dialog[3]?'<br><em>'+dialog[3]+'</em>':''),'wsDialog'):''
 return top('WebStorm · '+name)+'<div class="wsWorkspace">'+wsRail(area)+'<div class="wsMain">'+frame('menu','☰ &nbsp; File &nbsp; View &nbsp; '+(n<=6?'VCS':'Git &nbsp; ⑂ main'))+
 '<div class="wsBody">'+left+code+'</div>'+(['terminal','output','log'].includes(area)||n===1?lower:'')+overlay+'</div></div>'
}
function setupWalkthrough(n,state={}){
 const panel=document.querySelector('#ws')
 const walk=panel.querySelector('#walk')
 let {exploring=false,step=0,part=0}=state
 panel.open=state.open??true
 walk.innerHTML=`<div class="wsModes"><button>Koraci misije</button><button>Upoznaj prozore</button></div>
 <div class="wsRegions"></div><div class="wsText" aria-live="polite"><h3></h3><p></p></div>
 <div class="wsSketch"></div>
 <div class="wsCaption">Žuti okvir označava dio prozora koji opisujemo.</div>
 <div class="walkControls"><button class="back">← Natrag</button><span></span><button class="forward"></button></div>
 <a href="https://www.jetbrains.com/help/webstorm/guided-tour-around-the-user-interface.html" target="_blank" rel="noopener">Pogledaj stvarni prozor u uputama JetBrainsa ↗</a>`
 const find=s=>walk.querySelector(s)
 const modes=walk.querySelectorAll('.wsModes button')
 const regions=find('.wsRegions')
 ;['Izbornik','Project','Uređivač','Terminal','Commit','Git Log','Pull Requests'].forEach((name,i)=>{
  const button=document.createElement('button')
  button.textContent=name
  button.onclick=()=>{part=i;show()}
  regions.append(button)
 })
 function show(){
  const steps=wsLessons[n]
  const [area,title,body]=exploring?wsExplore[part]:steps[step]
  modes.forEach((b,i)=>b.setAttribute('aria-pressed',i===Number(exploring)))
  regions.hidden=!exploring
  Array.from(regions.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===part))
  find('h3').textContent=title
  find('p').textContent=typeof body==='function'?body():body
  find('.wsSketch').innerHTML=wsSketch(area,exploring?8:n)
  const rail=find('.wsRail')
  find('.wsCaption').textContent=rail?
   'Klikni ikonu za Project, Commit, Pull Requests, Terminal ili Git za objašnjenje. Žuti okvir pokazuje gdje gledati.':
   'Ovo je preglednik. Žuti okvir pokazuje gdje gledati.'
  if(rail)rail.querySelectorAll('button').forEach(button=>{
   button.onclick=()=>{
    exploring=true
    part=Number(button.dataset.part)
    show()
    find('.wsRail [aria-pressed=true]').focus({preventScroll:true})
   }
  })
  find('.walkControls').hidden=exploring
  find('.back').disabled=step===0
  find('.walkControls span').textContent=(step+1)+' / '+steps.length
  find('.forward').textContent=step===steps.length-1?'Na vježbu ↓':'Sljedeći korak →'
 }
 modes.forEach((b,i)=>b.onclick=()=>{exploring=!!i;show()})
 find('.back').onclick=()=>{step--;show()}
 find('.forward').onclick=()=>{
  if(step<wsLessons[n].length-1){step++;show();return}
  if(matchMedia("(max-width: 899px)").matches)panel.open=false
  step=0
  show()
  const task=document.querySelector('#task')
  task.querySelector('input,button')?.focus({preventScroll:true})
  task.scrollIntoView({block:'center'})
 }
 show()
 show.state=()=>({exploring,step,part,open:panel.open})
 return show
}
