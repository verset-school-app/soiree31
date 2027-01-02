{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),now=()=>Date.now(),rnd=n=>Math.floor(Math.random()*n);
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
/* k : qcm (réponse au téléphone), buzz (au micro), trouve (mime), defi */
const G={
quiz:{n:'Quiz',k:'qcm',s:20,d:'Quatre réponses, une seule est bonne',m:'Au téléphone'},
vf:{n:'Vrai ou faux',k:'qcm',s:12,d:'Une affirmation, deux choix',m:'Au téléphone'},
emo:{n:'Emojis',k:'qcm',s:25,d:'Quel récit biblique se cache ici ?',m:'Au téléphone'},
verset:{n:'La suite du verset',k:'qcm',s:20,d:'Retrouvez la fin du verset',m:'Au téléphone'},
micro:{n:'Buzzer',k:'buzz',s:15,d:'La première table à buzzer répond',m:'Au micro'},
qui:{n:'Qui suis-je ?',k:'buzz',s:15,d:'Quatre indices, de plus en plus faciles',m:'Au micro'},
nombre:{n:'Le juste nombre',k:'num',s:30,d:'La table la plus proche gagne',m:'Au téléphone'},
ordre:{n:"Dans l'ordre",k:'ord',s:40,d:'Remettez quatre étapes dans le bon ordre',m:'Au téléphone'},
parole:{n:'Qui a dit ça ?',k:'qcm',s:20,d:'Une parole, quatre personnages',m:'Au téléphone'},
intrus:{n:"L'intrus",k:'qcm',s:20,d:'Trois vont ensemble, pas le quatrième',m:'Au téléphone'},
mot:{n:'Le mot manquant',k:'qcm',s:18,d:'Complétez le verset',m:'Au téléphone'},
testa:{n:'Ancien ou Nouveau ?',k:'qcm',s:12,d:'Dans quel Testament est-ce écrit ?',m:'Au téléphone'},
perso:{n:'Vos questions',k:'qcm',s:20,d:'Les questions écrites par vos proches',m:'Au téléphone'},
culture:{n:'Culture générale',k:'qcm',s:20,d:'Géographie, histoire, sciences, sport, arts…',m:'Au téléphone'},
blind:{n:'Blind test',k:'buzz',neu:1,s:0,d:'Lancez votre musique, la première table buzze',m:'Au micro'},
libreb:{n:'Buzzer libre',k:'buzz',neu:1,s:0,d:'Posez vos propres questions au micro',m:'Au micro'},
maj:{n:'La majorité',k:'qcm',neu:1,s:15,d:'Choisissez comme la salle pour gagner',m:'Au téléphone'},
salle:{n:'Jeux de salle',k:'salle',neu:1,s:0,d:'Des petits jeux tout prêts, à faire assis',m:'À table'},
libre:{n:'Jeu libre',k:'salle',neu:1,s:0,d:'Votre jeu, avec chrono et points',m:'À table'},
mime:{n:"Dos à l'écran",k:'trouve',s:45,d:'La table mime, le joueur devine',m:'À table'},
defi:{n:'Défis',k:'defi',s:60,d:'Une table tirée au sort relève le défi',m:'À table'}};
const FAM=[['Avec la Bible',['quiz','vf','emo','verset','parole','intrus','mot','testa','micro','qui','nombre','ordre']],['Pour toute la salle',['culture','blind','libreb','maj','salle','libre','mime','defi']]],PLUS=[],PTS=[1,5,10,20],DUR=[0,30,60,120,180,300],LAR=[10,5,3];
const NIV=['Progressif','Facile','Moyen','Difficile'],BONUS=[5,3,1],EQ=['Joie','Paix','Foi','Espérance','Amour'],RAMPE=[1,1,2,2,3,2,3,3];
let N=typeof Net!=='undefined'?Net:null;const lettres=()=>Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[rnd(24)]).join('');
let S={v:'accueil',g:null,tel:true,ppl:80,per:10,t:[],own:{},code:lettres(),ser:'essai',pw:'',done:{essai:[],soir:[]},th:[],niv:0,bonus:true,snd:true,hist:[],goal:0,egl:'',cv:'anim',ct:'barres',gift:'Un goûter pour toute la salle',tire:[],rc:'',lib:10,dur:60,lnom:'',man:{},enf:false,regle:{}};
let R={ph:'rien'},DATA=ESSAI,sel=new Set(),pts0=10,demo=false,up=false,vu={},sure=0,last=0,dit=0,ac,tir=false,saisie=false;
const save=()=>{try{localStorage.setItem(JB.cle(),JSON.stringify(S));localStorage.setItem(JB.cle()+'R',JSON.stringify({...R,att:0,g:S.g}))}catch(e){}};
const unite=n=>(S.tel?'table':'équipe')+(n>1?'s':''),nom=i=>esc(S.t[i]?.n??'?'),sec=ms=>(ms/1000).toFixed(1).replace('.',',')+' s';
const defaut=(i,n)=>S.tel?'Table '+(i+1):n===5?EQ[i]:'Équipe '+(i+1);
const pp=n=>`${n} point${n>1?'s':''}`,neu=g=>!!G[g??S.g]?.neu,muet=()=>neu()&&K()==='buzz',sansFin=g=>['blind','libreb','libre'].includes(g);
const nb=n=>{n=Math.min(JB.max,Math.max(2,Math.round(n)||2));S.t=Array.from({length:n},(_,i)=>{const t=S.t[i]||{s:0};return{...t,n:t.c?t.n:defaut(i,n)}});for(const i in S.own)if(i>=n)delete S.own[i];S.hist=S.hist.filter(h=>Object.keys(h).every(i=>i<n))};
const parGens=()=>{const n=Math.ceil(S.ppl/S.per);nb(S.tel?n:Math.min(5,n))},but=()=>S.goal||S.t.length*200;
const vivant=i=>demo||!!S.own[i]&&now()-(vu[i]||0)<50000,enLigne=()=>S.t.reduce((a,_,i)=>a+(vivant(i)?1:0),0);
const son=(f,d=.15,v=.22)=>{if(!S.snd)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}};
/* l'éclat du nom : il passe devant la bonne réponse, puis s'efface */
const bam=()=>{if(!Object.keys(R.res||{}).length||R.ph!=='fin')return;document.querySelector('.bam')?.remove();const d=document.createElement('div');d.className='bam';d.setAttribute('aria-hidden','true');d.innerHTML=`<svg viewBox="0 0 700 560"><path d="M676 308L549 335L602 404L506 400L544 508L436 444L412 524L351 460L283 557L266 445L181 483L195 401L67 422L152 336L62 307L142 262L38 194L169 191L134 114L226 135L215 22L306 104L349 30L392 104L482 21L472 134L565 112L530 189L661 191L558 260Z" fill="#7c0a1b" transform="translate(9 14)"/><path d="M676 308L549 335L602 404L506 400L544 508L436 444L412 524L351 460L283 557L266 445L181 483L195 401L67 422L152 336L62 307L142 262L38 194L169 191L134 114L226 135L215 22L306 104L349 30L392 104L482 21L472 134L565 112L530 189L661 191L558 260Z" fill="#d9182f"/><path d="M640 305L525 328L574 390L487 385L522 482L425 424L405 497L351 438L291 526L276 425L200 460L214 386L99 406L176 330L94 304L168 264L73 204L191 202L158 132L242 153L230 51L311 126L349 58L387 125L467 50L457 152L541 131L508 200L626 201L532 263Z" fill="none" stroke="#ffd77f" stroke-width="7"/><g font-family="Bagel" text-anchor="middle" transform="rotate(-7 350 280)"><text x="357" y="346" font-size="176" fill="#7c0a1b">BAM !</text><text x="350" y="337" font-size="176" fill="#fff8e8">BAM !</text></g></svg>`;document.body.append(d);setTimeout(()=>d.remove(),1500)};
const accord=()=>[523,659,784,1047].forEach((f,i)=>setTimeout(son,i*130,f,.7));
let avis={m:'',n:0},tt;const dire=m=>{$('toast').textContent=m;avis={m,n:now()};clearTimeout(tt);tt=setTimeout(()=>$('toast').textContent='',3500)};
const gain=m=>{for(const i in m)if(S.t[i])S.t[i].s+=m[i];S.hist.push(m);S.hist=S.hist.slice(-60)};

/* ---------- questions ---------- */
const K=()=>G[S.g]?.k,liste=g=>DATA[g]||COMMUN[g]||[],niveau=()=>S.enf?1:S.niv,reste=(g,n)=>liste(g).filter(x=>(!n||neu(g)||g==='perso'||x.n===n)&&!(S.enf&&x.ad)&&!S.done[S.ser].includes(x.k));
function tirer(){if(sansFin(S.g))return {n:1,q:S.g==='libre'?S.lnom:'',k:S.g+now()};const p=reste(S.g,niveau());if(!p.length)return null;const libre=p.filter(x=>!x.th||!S.th.includes(x.th)),q=libre.length?libre:p;
if(niveau()||neu())return q[rnd(q.length)];
const c=liste(S.g).length-reste(S.g).length,v=RAMPE[c]??(c%2?3:2),m=Math.min(...q.map(x=>Math.abs(x.n-v))),z=q.filter(x=>Math.abs(x.n-v)===m);return z[rnd(z.length)]}
const id=()=>now().toString(36)+rnd(99);
/* la règle à lire, puis une manche d'essai sans points, puis la vraie partie */
function regle(){sel.clear();R={g:S.g,ph:'regle',x:{n:1,q:''},id:id(),ans:{},buzz:[],out:[],first:null,i:1,pick:null,el:0,ser:S.ser,enf:S.enf}}
const etapes=()=>{const r=REGLES[S.g];return r.p.map((t,i)=>i===1&&!S.tel&&r.c?r.c:t)},regpt=()=>neu()?`${pp(S.lib)} pour la table gagnante`:REGLES[S.g].g;
const marque=m=>{if(!R.essai)gain(m)};
/* images : tout est chargé d'avance, rien ne se télécharge pendant une question */
const garde=[],charge=u=>{const i=new Image();i.src=u;garde.push(i);return i.decode?.().catch(()=>{})},scenes={};
const vue=x=>{const n=/^emo(\d+)$/.exec(x?.k||'');return n&&S.g==='emo'?scenes[S.ser+n[1]]||'':''};
async function chargerScenes(){const s=S.ser;for(const i of (DATA.emo||[]).map(x=>+x.k.slice(3))){if(scenes[s+i]||S.ser!==s)continue;try{let u='img/e'+i+'.webp';await charge(u);scenes[s+i]=u}catch(e){}}}
async function chargerImages(){for(const k in G)await charge('img/v-'+k+'.webp');for(const k of FAM.flatMap(f=>f[1]))await charge('img/c-'+k+'.webp');await chargerScenes();for(const x of DATA.emo||[])for(const u of Decor.emoji(x.q).map(e=>e.u))if(!garde.some(i=>i.src.endsWith(u)))await charge(u)}
function preparer(es){const x=es===true?{...REGLES[S.g].x,...(S.g==='libre'?{q:S.lnom}:{})}:S.g?tirer():null;sel.clear();if(S.g)S.regle[S.g]=1;
R={g:S.g,ph:x?'cache':'vide',x,id:id(),ans:{},buzz:[],out:[],first:null,i:1,pick:null,el:0,num:sansFin(S.g)?(S.man[S.g]||0)+1:liste(S.g||'quiz').length-reste(S.g||'quiz').length+1,ser:S.ser,enf:S.enf,essai:es===true};if(!x)return;
if(S.g==='quiz'||S.g==='culture'){R.o=mix(x.o);R.ok=R.o.indexOf(x.o[0])}
else if(S.g==='maj')R.o=x.o;
else if(S.g==='ordre'){do R.o=mix(x.o);while(R.o.every((o,i)=>o===x.o[i]))}
else if(x.o){R.o=mix(x.o);R.ok=R.o.indexOf(x.o[0])}
else if(S.g==='vf'){R.o=['Vrai','Faux'];R.ok=x.b?0:1}
else if(S.g==='testa'){R.o=['Ancien Testament','Nouveau Testament'];R.ok=x.b?0:1}
else if(x.d&&!S.enf){R.o=mix([x.a,...x.d]);R.ok=R.o.indexOf(x.a)} // pièges écrits à la main ; les enfants gardent des choix très différents
else if(K()==='qcm'){const a=mix(liste(S.g).filter(y=>y.a!==x.a&&!(x.x||[]).includes(y.a))).sort((a,b)=>Math.abs(a.n-x.n)-Math.abs(b.n-x.n)).slice(0,3).map(y=>y.a);R.o=mix([x.a,...a]);R.ok=R.o.indexOf(x.a)}}
const duree=()=>(S.g==='defi'||S.g==='salle'?R.x.s:S.g==='libre'?S.dur:Math.round(G[S.g].s*(R.enf?1.5:1)))*1000||Infinity,points=()=>neu()?S.lib:S.g==='qui'?(5-R.i)*10:R.x.n*10;
const lecture=()=>{if(muet())return 2500;const t=S.g==='qui'?R.x.i[R.i-1]:(S.g==='emo'?'':R.x.q)+(R.o&&S.g!=='vf'?R.o.join(' '):'');return Math.min(9000,Math.max(S.g==='qui'?2500:3500,1800+t.length*48))*(R.enf?1.4:1)};
const joue=()=>['lire','go','premier'].includes(R.ph)&&K()!=='salle';
function lire(){R.ph='lire';R.at=now()+lecture();R.d0=R.at-now();son(440)}
function ouvrir(){R.ph='go';R.t0=now();R.fin=now()+(R.reste||duree());R.reste=0;dit=0;son(880,.3);if(demo)robots()}
function fermer(){if(R.ph==='go'){R.el+=now()-R.t0;R.clos=now()}R.ph='stop'}
function finir(){R.ph='fin';setTimeout(bam,0);if(R.essai)return;if(sansFin(S.g))S.man[S.g]=(S.man[S.g]||0)+1;else if(!S.done[S.ser].includes(R.x.k))S.done[S.ser].push(R.x.k);if(R.x.th)S.th.push(R.x.th)}
const juste=a=>K()==='ord'?a.a.every((j,p)=>R.o[j]===R.x.o[p]):R.ok===9||a.a===R.ok;
function corriger(){ // points automatiques : à égalité au dixième de seconde, même bonus
if(S.g==='maj'){const c=[0,0];Object.values(R.ans).forEach(a=>c[a.a]++);if(S.tel&&c[0]+c[1])R.ok=c[0]===c[1]?9:c[0]>c[1]?0:1}
if(!S.tel||R.paye)return;R.paye=true;R.res={};R.top=[];
if(K()==='num'){const a=Object.entries(R.ans).map(([i,a])=>({i:+i,v:a.a,e:Math.abs(a.a-R.x.a)})).sort((a,b)=>a.e-b.e);
a.forEach((x,k)=>{x.r=k&&x.e===a[k-1].e?a[k-1].r:k;const g=x.r?(S.bonus?[0,5,3][x.r]||0:0):points()+(!x.e&&S.bonus?5:0);if(g)R.res[x.i]=g});R.top=a.slice(0,5);if(a.length)marque(R.res);return}
const b=Object.entries(R.ans).filter(([,a])=>juste(a)).map(([i,a])=>({i:+i,t:Math.round(a.dt/100)})).sort((a,b)=>a.t-b.t),m={};
b.forEach((x,k)=>{x.r=k&&x.t===b[k-1].t?b[k-1].r:k;m[x.i]=points()+(S.bonus&&!neu()&&!R.enf?BONUS[x.r]||0:0)});R.top=b.filter(x=>x.r<3).slice(0,4);R.res=m;if(b.length)marque(m)}
const indice=()=>{R.i++;R.id=id();R.out=[];R.buzz=[];R.first=null;R.el=0;R.reste=0;lire()};

/* Le grand bouton : une seule chose à faire à chaque moment. */
function principal(){const k=K();switch(R.ph){
case 'regle':preparer(true);break;
case 'cache':if(k==='trouve'||k==='salle')ouvrir();else if(k==='defi')piocher();else lire();break;
case 'pret':ouvrir();break;case 'lire':ouvrir();break;
case 'go':if(S.g==='qui'&&R.i<4){R.ph='stop';indice()}else{fermer();if(muet()&&S.tel){R.res={};finir()}}break;
case 'stop':if(aLaMain()){R.res=Object.fromEntries([...sel].map(i=>[i,points()]));if(sel.size){marque(R.res);accord()}sel.clear();finir()}
else if(k==='defi'){R.res={[R.pick]:points()};marque(R.res);R.bon=true;finir();accord()}else{corriger();finir();son(988,.5)}break;
case 'premier':marque({[R.first]:points()});R.res={[R.first]:points()};R.bon=true;finir();accord();break;
case 'fin':if(R.x.e)R.ph='sens';else preparer();break;
case 'sens':preparer();break}}
const suite=()=>{if(R.ph==='fin'||R.ph==='regle')preparer()},rep=x=>neu()?'':S.g==='ordre'?x.o.join(', '):S.g==='quiz'||S.g==='culture'?x.o[0]:S.g==='vf'?(x.b?'Vrai':'Faux'):x.a||'';
const repT=x=>S.g==='nombre'?`${x.a.toLocaleString('fr-FR')}\u00a0${x.u}`:rep(x),aff=()=>S.g==='maj'&&S.tel?R.ok===9?'Égalité parfaite':R.x.o[R.ok]:repT(R.x);
/* fin de manche où l'animateur désigne lui-même les tables gagnantes */
const aLaMain=()=>K()==='trouve'||K()==='salle'||muet();
function piocher(){let p=S.t.map((_,i)=>i).filter(i=>!S.tire.includes(i));if(!p.length){S.tire=[];p=S.t.map((_,i)=>i).filter(i=>i!==R.pick)}R.pick=p[rnd(p.length)];if(!R.essai)S.tire.push(R.pick);R.ph='pret';son(784,.4)}
function rate(){ // mauvaise réponse au micro, ou défi manqué
if(K()==='defi'){finir();son(220,.4);return}
R.out.push(R.first);R.buzz.shift();son(220,.4);
if(R.buzz.length){R.first=R.buzz[0].i;R.mic=now();return}
R.first=null;if(S.t.some((_,i)=>vivant(i)&&!R.out.includes(i))){R.reste=Math.max(6000,R.garde||0);ouvrir()}else if(muet()){R.res={};finir()}else R.ph='stop'}
function passer(){if(R.essai)return preparer();if(R.x&&sansFin(S.g));else if(R.x&&!S.done[S.ser].includes(R.x.k)&&R.ph!=='cache')S.done[S.ser].push(R.x.k);else if(R.x&&R.ph==='cache'&&reste(S.g,niveau()).length>1){const a=R.x.k;for(let i=0;i<12&&R.x.k===a;i++)preparer();return}preparer()}

/* ---------- réponses des tables ---------- */
function recu(m){const i=m.i,k=K();if(m.r!==R.id||!S.t[i])return;const tard=R.ph==='stop'&&now()-(R.clos||0)<1500,attente=R.ph==='premier'&&k==='buzz';if(R.ph!=='go'&&!tard&&!attente)return;
const dt=Math.min(duree()*4,Math.max(0,+m.dt||0));
if(['qcm','num','ord'].includes(k)){if(R.ans[i])return;let a=m.a;if(k==='qcm'){if(!R.o[a])return}else if(k==='num'){a=Math.round(+a);if(m.a===''||m.a==null||!(a>=0&&a<1e9))return}else if(!Array.isArray(a)||a.length!==4||[0,1,2,3].some(j=>!a.includes(j)))return;
R.ans[i]={a,dt};direct();if(R.ph==='go'&&S.t.every((_,j)=>R.ans[j]||!vivant(j))){fermer();dessiner();pousser()}}
else if(k==='trouve'){if(R.buzz.some(b=>b.i===i))return;R.buzz.push({i,dt});sel.add(i);son(700);direct()}
else if(k==='buzz'){if(R.out.includes(i)||R.buzz.some(b=>b.i===i)||tard)return;if(attente){const f=R.buzz.shift();R.buzz.push({i,dt});R.buzz.sort((a,b)=>a.dt-b.dt);R.buzz.unshift(f);return direct()}
R.buzz.push({i,dt});R.buzz.sort((a,b)=>a.dt-b.dt);son(700);
if(!R.att){const r=R.id;R.att=setTimeout(()=>{R.att=0;if(R.id!==r||R.ph!=='go'&&R.ph!=='stop')return;R.garde=R.fin-now();if(R.ph==='go')fermer();R.clos=0;R.ph='premier';R.mic=now();R.first=R.buzz[0].i;son(1046,.5);dessiner();pousser()},700)}}}
function robots(){const r=R.id,k=K();S.t.forEach((_,i)=>{if(S.own[i])return;const dt=900+Math.random()*Math.min(9000,(duree()+1||1e9)*.6),f=x=>setTimeout(()=>{if(demo&&R.id===r&&R.ph==='go')x()},dt);
if(k==='num')f(()=>recu({r,i,a:Math.round(R.x.a*(.5+Math.random())),dt}));else if(k==='ord')f(()=>recu({r,i,a:Math.random()<.5?R.x.o.map(o=>R.o.indexOf(o)):mix([0,1,2,3]),dt}));else if(k==='qcm')f(()=>recu({r,i,a:R.ok!=null&&Math.random()<.8-R.x.n*.13?R.ok:rnd(R.o.length),dt}));else if(k==='trouve'&&Math.random()<.7||k==='buzz'&&(Math.random()<.12||i===(R.i+R.num)%S.t.length))f(()=>recu({r,i,dt:R.el+now()-R.t0}))})}

/* ---------- liaison ---------- */
let pt,envoi=0,fin;
function etat(){const e={n:now(),eg:S.egl,t:S.t.map(t=>t.n),sc:S.t.map(t=>t.s),own:S.own,m:'wait'};if(!S.tel)return{...e,m:'off'};if(S.v!=='jeu'||!R.x)return e;const k=K();
e.r=R.id;e.k=k;e.g=G[S.g].n;if(R.ph==='regle')return {...e,m:'regle',rg:etapes()};if(R.essai)e.es=1;e.lv=R.x.n;e.pt=points();e.d=isFinite(duree())?duree():0;if(neu())e.neu=1;if(R.enf)e.enf=1;e.m={cache:'cache',pret:'cache',lire:'lire',go:'go',stop:'stop',premier:'premier',fin:'fin',sens:'sens'}[R.ph];
if(k==='defi'||k==='salle'){e.m='voir';e.ti=S.g==='defi'?'':R.x.q;e.ru=R.x.ru||'';if(R.ph==='fin')e.res=R.res||{};return e}if(R.ph==='cache')return e;
if(R.ph==='sens'){e.ex=[S.g==='verset'?'':repT(R.x),R.x.e,R.x.v,R.x.vr];return e}
if(k==='qcm'||k==='ord'){e.q=R.x.q;e.o=R.o}else if(k==='num'){e.q=R.x.q;e.u=R.x.u}else if(S.g==='micro')e.q=R.x.q;else if(S.g==='qui')e.q=R.x.i[R.i-1];
if(R.ph==='lire')e.lo=Math.max(0,R.at-now());if(R.ph==='go'){e.e=R.el+now()-R.t0;e.l=isFinite(R.fin)?Math.max(0,R.fin-now()):0}
if(R.ph==='fin'){e.res=R.res||{};if(k==='qcm')e.ok=R.ok;else if(k==='ord')e.bon=R.x.o;else if(k==='num')e.rep=repT(R.x);else if(k==='buzz')e.rep=R.x.a||''}
e.f=R.first;e.out=R.out;return e}
function pousser(){pousserA();if(!N||!S.tel)return;clearTimeout(pt);const f=()=>{envoi=now();N.send('joubams-'+S.code+'-d',etat(),2)};document.hidden?f():pt=setTimeout(f,40)}
function recevoir(m){if(!m||typeof m!=='object'||!S.tel)return;const i=m.i,q=String(m.id||'').slice(0,12);if(i===-1)return pousser();if(!q||!Number.isInteger(i)||!S.t[i])return;
if(m.k==='hi'){const o=S.own[i];if(o&&o!==q&&vivant(i)&&!m.f)return pousser();const deja=o===q&&vivant(i);for(const j in S.own)if(S.own[j]===q&&+j!==i)delete S.own[j];S.own[i]=q;vu[i]=now();if(!deja||m.w){save();pousser()}if(!deja&&S.v==='accueil')liens();puce()}
else if(m.k==='ans'&&S.own[i]===q){vu[i]=now();recu(m)}}
const brancher=()=>{fin?.();up=false;if(N)fin=N.listen('joubams-'+S.code+'-u',recevoir,s=>{up=s;puce();if(s)pousser()})};
/* ---------- télécommande de l'animateur : canal secret, distinct de celui des tables ---------- */
let rcFin,rcVu=0,rcT,rcEnvoi=0,rcDit=new Set(),relier=false,rcDeja=false;
const secret=()=>Array.from(crypto.getRandomValues(new Uint8Array(20)),x=>'abcdefghijkmnpqrstuvwxyz23456789'[x%32]).join('');
const rcOn=()=>now()-rcVu<16000,rcLien=()=>new URL('animateur.html#'+S.rc,location.href.split('#')[0]).href;
function etatA(){const x=R.x,k=K(),e={n:now(),v:$('ouv').classList.contains('fin')?S.v:'ouverture',tel:S.tel,ser:S.ser,niv:S.niv,enf:S.enf,on:demo?S.t.length:enLigne(),demo,t:S.t.map(t=>[t.n,t.s]),h:S.hist.length,avis,mi,ph:R.ph,id:R.id,cle:R.id+R.ph+(R.first??''),j:Object.entries(G).map(([k,g])=>[k,g.n,sansFin(k)?-1:reste(k,niveau()).length]),fam:FAM,cv:S.cv,ct:S.ct,vuc:Object.entries(VUC),thc:Object.entries(THC),un:unite(1)};
if(S.g&&x&&R.ph==='regle')return Object.assign(e,{g:G[S.g].n,gk:S.g,k,lv:1,pt:0,b:actions(),rg:etapes(),rp:regpt()});
if(S.g&&x){Object.assign(e,{es:!!R.essai,g:G[S.g].n,gk:S.g,k,lv:x.n,pt:points(),b:actions(),num:R.num,r:x.r||'',nt:x.t||'',neu:neu(),lib:S.lib,ru:x.ru||'',lnom:S.lnom,dur:S.dur});
e.q=S.g==='qui'?'':x.q;e.rep=repT(x);if(x.e)e.ex=[x.e,x.v,x.vr];if(R.o&&S.g!=='vf')e.o=R.o.map((o,i)=>[o,R.ok===9||i===R.ok]);if(R.ph==='fin'&&aLaMain())e.gag=Object.keys(R.res||{}).map(i=>S.t[i]?.n);if(S.g==='qui')e.i=x.i.map((t,i)=>[t,i<R.i&&R.ph!=='cache']);
e.nb=['qcm','num','ord'].includes(k)?Object.keys(R.ans).length:R.buzz.length;e.f=R.first!=null?S.t[R.first]?.n:'';e.file=R.ph==='premier'?R.buzz.slice(1,4).map(b=>S.t[b.i]?.n):[];e.pick=R.pick!=null?S.t[R.pick]?.n:'';
if(R.ph==='lire')e.l=R.at-now();if(R.ph==='go'&&isFinite(R.fin))e.l=R.fin-now();if(R.ph==='fin'&&R.res&&['qcm','ord'].includes(k))e.ok=Object.keys(R.res).length;if(choisir())e.sel=[...sel]}return e}
function pousserA(ms=30){if(!N||!S.rc||!rcVu)return;const f=()=>{clearTimeout(rcT);rcT=0;rcEnvoi=now();N.send('joubam-'+S.rc+'-d',etatA(),2)};if(document.hidden)return f();if(!rcT)rcT=setTimeout(f,ms)}
const RC=['clv','clt','main','suite','rate','passer','autre','cartes','view','jouer','retour','niv','sel','annule','essaiM','lib','dur','nomL','enf','regle'];
function commande(m){if(!m||typeof m!=='object')return;const neuf=!rcOn();rcVu=now();
if(neuf){dire(rcDeja?'Télécommande reconnectée.':'Télécommande reliée.');rcDeja=true;if(relier){relier=false;dessiner()}else if(S.v==='accueil')dessiner()}
if(m.k!=='cmd')return pousserA();if(rcDit.has(m.c))return;rcDit.add(m.c);if(rcDit.size>200)rcDit=new Set([...rcDit].slice(-50));
if(m.a==='conf'){confettis();return pousserA()}if(m.a==='clv'&&!VUC[m.dk]||m.a==='clt'&&!THC[m.dk])return;if(m.a==='entrer'){entrer();return pousserA(60)}
if(m.a==='pts'){const p=Math.max(-100,Math.min(100,Math.round(+m.p)||0)),t=(Array.isArray(m.t)?m.t:[]).filter(i=>S.t[i]);if(p&&t.length){gain(Object.fromEntries(t.map(i=>[i,p])));dire(`${p>0?'+':''}${p} points : ${t.map(i=>S.t[i].n).join(', ')}`);dessiner();pousser()}return}
if(!RC.includes(m.a))return;if(['main','suite','rate','cartes','passer','autre','regle'].includes(m.a)&&m.p!==R.id+R.ph+(R.first??''))return pousserA(); // appui parti avant un changement d'étape
const d={};if(typeof m.dk==='string')d.k=m.dk;if(Number.isInteger(m.di))d.i=m.di;if(typeof m.tx==='string')d.tx=m.tx;if(m.a==='view'&&!['accueil','jeux','score','minuit'].includes(d.k)||m.a==='jouer'&&!G[d.k]||m.a==='niv'&&!NIV[d.i]||m.a==='sel'&&!S.t[d.i]||m.a==='lib'&&!PTS.includes(d.i)||m.a==='dur'&&!DUR.includes(d.i)||m.a==='nomL'&&d.tx==null)return;
last=0;agir(m.a,d,true)}
const brancherA=()=>{rcFin?.();if(N&&S.rc)rcFin=N.listen('joubam-'+S.rc+'-u',commande,()=>{})};
const lien=()=>new URL('jouer.html?c='+S.code,location.href.split('#')[0]).href;

/* après un rechargement, on retrouve la question là où elle en était */
function reprendre(){if(!G[S.g])return;let a=null;try{a=JSON.parse(localStorage.getItem(JB.cle()+'R'))}catch(e){}
if(a?.x&&a.g===S.g&&a.ser===S.ser){R=a;if(R.fin==null)R.fin=Infinity;if(R.reste==null)R.reste=0;if(R.garde==null)R.garde=0;
if(['lire','go'].includes(R.ph)&&K()!=='salle'&&K()!=='defi'){R.id=id();R.ans={};R.buzz=[];R.first=null;R.el=0;R.reste=0;if(K()==='trouve')ouvrir();else lire()}}
else if(S.v==='jeu')preparer()}
const raz=()=>{S.t.forEach(t=>t.s=0);S.hist=[];S.done[S.ser]=JB.raz();S.th=[];S.tire=[];S.man={};S.regle={};R={ph:'rien'}};

/* ---------- affichage ---------- */
const niveaux=()=>`${S.enf?'<p class="enfl">Niveau facile, temps allongé</p>':''}<button data-a="enf" class="enfb" aria-pressed="${S.enf}">Mode enfants</button>`+(S.enf?'':`<div class="seg" role="group" aria-label="Difficulté">${NIV.map((n,i)=>`<button data-a="niv" data-i="${i}" aria-pressed="${S.niv===i}">${n}</button>`).join('')}</div>`);
const reglNeutre=()=>!neu()||!['cache','stop'].includes(R.ph)?'':`<div class="lig rn"><span>Points</span><div class="seg">${PTS.map(p=>`<button data-a="lib" data-i="${p}" aria-pressed="${S.lib===p}">${p}</button>`).join('')}</div>${S.g==='libre'&&R.ph==='cache'?`<span>Chrono</span><div class="seg">${DUR.map(p=>`<button data-a="dur" data-i="${p}" aria-pressed="${S.dur===p}">${p?p<60?p+' s':p/60+' min':'Sans'}</button>`).join('')}</div>`:''}</div>`;
const opts=()=>`<div class="opts ${S.g==='vf'?'vf':''} ${R.ph==='lire'?'att':''}">${R.o.map((o,i)=>`<div class="opt c${S.g==='vf'?[3,0][i]:i} ${R.ph==='fin'&&(S.g!=='maj'||S.tel)?R.ok===9||i===R.ok?'oui':'non':''}">${S.g==='vf'?'':`<b>${'ABCD'[i]}</b>`}<span>${esc(o)}</span>${R.ph==='fin'&&S.tel?`<em>${Object.values(R.ans).filter(a=>a.a===i).length}</em>`:''}</div>`).join('')}</div>`;
const note=()=>`<p class="nt">${R.x.t&&!R.x.e?esc(R.x.t)+' ':''}<b>${esc(R.x.r||'')}</b></p>`;
function scene(){const x=R.x,p=R.ph,f=p==='fin',c=(a,b='')=>`<div class="cadre" style="background-image:linear-gradient(160deg,#132b7ad9,#0a1746f0 60%),url(img/c-${S.g}.webp)"><p class="scr">${a}</p>${b}</div>`,inf=(R.essai?'<p class="enft">Essai, sans points</p>':neu()?`<p>${pp(points())}</p>`:`<p>${R.enf||S.g==='perso'?'':NIV[x.n]+', '}${S.g==='qui'?'jusqu’à 40 points':pp(points())}</p>`)+(R.enf?'<p class="enft">Aux enfants de jouer !</p><p class="enfr">Le plus jeune de la table répond. Les adultes ne soufflent pas.</p>':'');
const gg=Object.keys(R.res||{}),bravo=()=>gg.length?`<p class="rep ${gg.length>3?'long':''}">${gg.map(nom).join(', ')}</p><h1 class="q">${gg.length>1?'gagnent':'gagne'} ${R.essai?'cet essai':pp(points())} !</h1>`:'<h1 class="q">Pas de gagnant cette fois</h1>';
if(muet())return p==='cache'?c(G[S.g].n,`<p>${R.essai?'Tout le monde buzze !':S.g==='blind'?`Extrait ${R.num}`:`Manche ${R.num}`}</p>${inf}`):p==='premier'?'':f?bravo():c(p==='lire'?'Prêts ?':p==='stop'?'Qui a trouvé ?':S.g==='blind'?'Écoutez bien…':'À vos buzzers !');
if(K()==='salle'){const h=S.g==='libre'?S.lnom||'Jeu libre':x.q;return f?`<p class="nt">${esc(h)}</p>${bravo()}`:p==='stop'?`<h1 class="scr" style="font-size:clamp(34px,calc(var(--u)*5.4),90px)">${esc(h)}</h1>`:c(esc(h),`${x.ru?`<p>${esc(x.ru)}</p>`:''}${S.g==='libre'&&p==='cache'?`<input id="lnom" maxlength="40" placeholder="Nom de votre jeu" aria-label="Nom de votre jeu" value="${esc(S.lnom)}">`:''}${p==='cache'?inf:''}`)}
if(p==='cache')return S.g==='mime'?c("Dos à l'écran !",`<p>Un joueur par table se retourne. Les autres miment, sans parler.</p>${inf}`):S.g==='defi'?c('Qui relève le défi ?',inf):c(R.essai?'Question d’essai':S.g==='qui'?`Personnage ${R.num}`:`Question ${R.num}`,`${x.c?`<p class="doux">${x.c}</p>`:''}${inf}`);
if(p==='sens'){const u=vue(x),h=`<div class="sens ${x.v?'':'seul'}">${S.g==='verset'?'':`${['qui','parole','mot'].includes(S.g)?'':`<p class="${S.g==='emo'?'emo':'qs'}">${S.g==='emo'?Decor.emo(x.q):esc(x.q)}</p>`}<p class="rep ${repT(x).length>50?'long':''}">${esc(repT(x))}</p>`}<p class="exp">${esc(x.e)}</p>${x.v?`<blockquote class="${x.v.length>(S.g==="emo"?130:170)?'long':''}"><p>« ${esc(x.v).replace(/(\S+)$/,'<span style="white-space:nowrap">$1')} »</span></p><cite>${esc(x.vr)}</cite></blockquote>`:''}</div>`;return u?`<div class="avec"><figure><img src="${u}" alt=""></figure>${h}</div>`:h}
if(S.g==='nombre')return `<h1 class="q">${esc(x.q)}</h1>${f?`<p class="rep">${repT(x)}</p>${note()}`:''}`;
if(S.g==='ordre')return `<h1 class="q">${esc(x.q)}</h1>${f?`<div class="opts">${x.o.map((o,i)=>`<div class="opt c${R.o.indexOf(o)}"><b>${i+1}</b><span>${esc(o)}</span></div>`).join('')}</div>${note()}`:opts()}`;
if(S.g==='maj')return `<h1 class="q">${esc(x.q)}</h1>${opts()}`;
if(['perso','quiz','culture','vf','parole','intrus','mot','testa'].includes(S.g))return `<h1 class="q">${esc(x.q)}</h1>${opts()}${f?note():''}`;
if(S.g==='emo')return `<div class="emo" role="img" aria-label="Énigme en images">${Decor.emo(x.q)}</div>${opts()}${f?note():''}`;
if(S.g==='verset')return `<h1 class="q">${esc(x.q)}</h1>${opts()}${f?note():''}`;
if(S.g==='micro')return `<h1 class="q">${esc(x.q)}</h1>${f?`<p class="rep ${x.a.length>60?'long':''}">${esc(x.a)}</p>${note()}`:''}`;
if(S.g==='qui')return `<div class="ind ${f?'pt':''}">${x.i.slice(0,f?4:R.i).map((t,i)=>`<p class="${!f&&i===R.i-1?'der':''}">${esc(t)}</p>`).join('')}</div>${f?`<p class="rep">${esc(x.a)}</p>${note()}`:''}`;
if(S.g==='mime')return p==='go'||f?`<p class="rep">${esc(x.q)}</p>`:`<p class="rep">${esc(x.q)}</p>`;
return `${R.pick!=null?`<p class="rep">${nom(R.pick)}</p>`:''}<h1 class="q">${esc(x.q)}</h1>${f?`<p class="nt">${R.bon?'Défi réussi !':'Pas cette fois, on les applaudit quand même !'}</p>`:''}`}
function directHtml(){if(!R.x)return '';const k=K(),n=enLigne();
if(R.ph==='premier')return `<div class="mic"><b>${nom(R.first)}</b>au micro !</div>${R.buzz.length>1?`<p class="lead">Ensuite : ${R.buzz.slice(1,4).map(b=>nom(b.i)).join(', ')}</p>`:''}`;
if(R.ph==='lire')return `<p class="lead">${muet()?'':'Lisez bien. '}${k==='buzz'?'Le buzzer s’ouvre':'Les réponses s’ouvrent'} pour tout le monde en même temps.</p>`;
if(!S.tel){return R.ph==='go'?`<p class="lead">${{qcm:S.g==='vf'?'Bras levés : vrai. Bras croisés : faux.':S.g==='quiz'?'Préparez votre carton.':S.g==='maj'||S.g==='testa'?'Levez A ou B.':'Levez A, B, C ou D.',num:'Écrivez votre nombre sur une feuille.',ord:'Notez les quatre lettres dans le bon ordre.',salle:'',buzz:'Levez la main pour répondre.',trouve:'Le joueur lève la main quand il a trouvé.'}[k]||''}</p>`:''}
if(k==='salle')return '';
if(k==='num'&&R.ph==='fin')return R.top?.length?`<p class="lead">Les plus proches :</p><ol class="pod">${R.top.map(x=>`<li>${x.r+1}. <b>${nom(x.i)}</b> ${x.v.toLocaleString('fr-FR')} ${R.res[x.i]&&!R.essai?`<i>+${R.res[x.i]}</i>`:''}</li>`).join('')}</ol>`:'<p class="lead">Aucune réponse reçue.</p>';
if(S.g==='maj'&&R.ph==='fin'){const z=Object.keys(R.res).length;return `<p class="lead">${z?`${z} ${unite(z)} ${z>1?'gagnent':'gagne'}${R.essai?'':' '+pp(points())}`:'Aucune réponse reçue.'}</p>`}
if(['qcm','num','ord'].includes(k)){const a=Object.entries(R.ans).sort((x,y)=>x[1].dt-y[1].dt);
if(R.ph==='fin')return R.top?.length?`<p class="lead">${(z=>`${z} ${unite(z)} sur ${Math.max(n,a.length)} ${z>1?'ont':'a'} trouvé`)(Object.keys(R.res).length)}. Les plus rapides :</p><ol class="pod">${R.top.map(x=>`<li>${x.r+1}. <b>${nom(x.i)}</b> ${sec(x.t*100)}${R.essai?'':` <i>+${R.res[x.i]}</i>`}</li>`).join('')}</ol>`:`<p class="lead">${a.length?'Personne n’a trouvé cette fois.':'Aucune réponse reçue.'}</p>`;
if(R.ph==='go'||R.ph==='stop')return `<p class="lead">${a.length} sur ${n} ${a.length>1?'ont':'a'} répondu</p>${a.length?`<ol class="pod">${a.slice(0,5).map(([i,x],k)=>`<li>${k+1}. <b>${nom(i)}</b> ${sec(x.dt)}</li>`).join('')}</ol>`:''}`}
if(k==='buzz'&&R.ph==='go')return `<p class="lead">Buzzez !</p>`;
if(k==='trouve'&&(R.ph==='go'||R.ph==='stop'))return `<p class="lead">${R.buzz.length} sur ${n} ${R.buzz.length>1?'ont':'a'} trouvé</p>${R.buzz.length?`<ol class="pod">${R.buzz.slice(0,6).map((b,i)=>`<li>${i+1}. <b>${nom(b.i)}</b></li>`).join('')}</ol>`:''}`;
return R.ph==='cache'&&!n&&k!=='defi'&&k!=='salle'?`<p class="lead">Aucune table connectée. Affichez le code depuis l'accueil.</p>`:''}
const direct=()=>{const l=$('live');if(l)l.innerHTML=directHtml();pousserA(350)};
const grille=()=>`<div class="tab ${S.t.length<9?'gd':''}">${S.t.map((t,i)=>`<button data-a="sel" data-i="${i}" aria-pressed="${sel.has(i)}">${S.t.length<9?esc(t.n):i+1}</button>`).join('')}</div>`;
function jeu(){if(R.ph==='vide')return `<div class="sc"><div class="cadre"><p class="scr">${G[S.g].n}</p><p>${niveau()&&!neu()?`Toutes les questions du niveau ${NIV[niveau()].toLowerCase()} ont été jouées.`:'Jeu terminé, bravo ! Touchez « Autres jeux » pour continuer.'}</p>${neu()?'':niveaux()}</div></div>`;
if(R.ph==='regle')return `<div class="rgl"><figure><img src="img/c-${S.g}.webp" alt=""></figure><div><h1 class="scr">${G[S.g].n}</h1><ol>${etapes().map(t=>`<li>${t}</li>`).join('')}</ol><p class="pt">${regpt()}</p></div></div>`;
const x=R.x,cartes=choisir();
return `<div class="tete"><span><b>${G[S.g].n}</b>${R.essai?' <em class="enfp">Essai, sans points</em>':R.ph==='cache'?'':neu()?` ${pp(points())}`:` ${S.g==='perso'?'':NIV[x.n].toLowerCase()+', '}${pp(points())}`}${R.enf&&R.ph!=='cache'?' <em class="enfp">Aux enfants de jouer !</em>':''}</span><span class="chr" id="chr" style="flex:none"></span></div><div class="bar" id="bar"><div></div></div><div class="sc">${scene()}${reglNeutre()}</div><div id="live" aria-live="polite">${directHtml()}</div>${cartes?`<div class="eq"><p class="lead">${K()==='trouve'?'Qui a trouvé ?':aLaMain()?`Qui a gagné ? Touchez la ${unite(1)} gagnante, ou plusieurs.`:S.g==='nombre'?'Qui est le plus proche ?':S.g==='maj'?'Qui est dans la majorité ?':'Qui a la bonne réponse ?'}</p>${grille()}</div>`:''}`}
function actions(){const p=R.ph,k=K();if(p==='vide'||!R.x)return {};if(p==='regle')return {m:'Faire un essai',a:'main',f:'',suite:true,sn:'Commencer sans essai'};const es=R.essai,vrai='Lancer la vraie partie',don=es?'Valider':`Donner ${pp(points())}`;
let m={cache:{trouve:'Afficher le mot',salle:'Lancer le jeu',defi:`Tirer une ${unite(1)}`}[k]||(S.g==='qui'?'Premier indice':muet()?'Ouvrir le buzzer':'Afficher la question'),pret:'Lancer le chrono',lire:'Ouvrir maintenant',go:S.g==='qui'&&R.i<4?'Indice suivant':muet()&&S.tel?'Personne ne trouve':k==='salle'?'Terminer':'Arrêter',stop:aLaMain()?sel.size?don:k==='trouve'?'Continuer':'Sans gagnant':'Voir la réponse',fin:R.x.e?'Voir l’explication':es?vrai:muet()?'Manche suivante':k==='salle'?'Autre jeu':k==='defi'||k==='trouve'?'Suivant':'Question suivante',sens:es?vrai:'Question suivante'}[p],a='main',f='';
if(p==='premier'){m=es?'Juste':`Juste : +${points()}`;f='Faux'}if(p==='stop'&&k==='defi'){m=es?'Réussi':`Réussi : +${points()}`;f='Raté'}
if(p==='fin'&&!S.tel&&!R.donne&&!aLaMain()&&k!=='defi'&&sel.size){m=don;a='cartes'}
return {m,a,f,autre:p==='pret',passer:p!=='fin'&&p!=='sens'&&(es||!(p==='cache'&&sansFin(S.g))),pn:es?'Passer l’essai':'Passer',sn:es?vrai:'Question suivante',regle:p==='cache'&&!es,suite:p==='fin'&&!!R.x.e}}
const choisir=()=>!!R.x&&!S.tel&&(R.ph==='fin'&&!aLaMain()&&K()!=='defi'&&!R.donne||R.ph==='stop'&&aLaMain())||!!R.x&&R.ph==='stop'&&(K()==='salle'||K()==='trouve');
function pied(){if(R.ph==='vide')return `<button data-a="view" data-k="jeux">Autres jeux</button><span></span><div></div>`;const b=actions(),g=`<button class="go" data-a="${b.a}">${b.m}</button>`;
return `<div><button data-a="view" data-k="jeux">Jeux</button></div>${b.f?`<div class="pair">${g}<button class="non" data-a="rate">${b.f}</button></div>`:g}<div>${b.autre?`<button data-a="autre">Autre ${unite(1)}</button>`:''}${b.regle?'<button data-a="regle">Règle</button>':''}${b.passer?`<button data-a="passer">${b.pn}</button>`:''}${b.suite?`<button data-a="suite">${b.sn}</button>`:''}<button data-a="tiroir">Points</button></div>`}
function jeux(){return `<div class="jx"><h1 class="scr">Choisissez un jeu</h1>${niveaux()}</div>${FAM.map(([f,l])=>`<h2 class="fam">${f}</h2><div class="jeux" style="flex:${Math.ceil(l.length/4)}">${l.map(k=>{const g=G[k],r=reste(k,niveau()).length;return `<button data-a="jouer" data-k="${k}" style="background-image:linear-gradient(90deg,#0b1a4c 34%,#0b1a4cd0 58%,#0b1a4c30),url(img/c-${k}.webp)"><span class="scr">${g.n}</span><small>${g.d}</small><i>${S.tel||g.m==='À table'?g.m:g.k==='num'||g.k==='ord'?'Sur une feuille':g.k==='buzz'?'Main levée':'Avec les cartons'}, ${sansFin(k)?'à volonté':`${r?r+' à jouer':'à rejouer'}`}</i></button>`}).join('')}</div>`).join('')}${PLUS.length?`<h2 class="fam">Dans la version complète : ${PLUS.length} autres jeux, et vos propres questions</h2>`:''}<div class="jeux plus">${PLUS.map(k=>`<button data-a="complet" style="background-image:linear-gradient(90deg,#0b1a4c 30%,#0b1a4cb0 60%,#0b1a4c20),url(img/v-${k}.webp)"><span class="scr">${G[k].n}</span></button>`).join('')}</div>`}
/* ---------- classement : lisible du fond de la salle ---------- */
const THC={barres:'Grandes barres',circuit:'Circuit',ballons:'Montgolfières',jarres:'Jarres',tuiles:'Tableau'},VUC={anim:'Animé',liste:'Liste',top:'Top 3'};
const COU=['#d9182f','#2f6bff','#f3bd4d','#1f9d62','#ff7a3d','#8f55f5','#19a9bd','#ef4f93'],cou=i=>COU[i%8],num=i=>S.t[i].n===defaut(i,S.t.length)&&S.tel?i+1:esc([...S.t[i].n][0].toUpperCase()),ord=r=>r===1?'1re':r+'e';
const classes=()=>S.t.map((t,i)=>({i,n:t.n,s:t.s,r:1+S.t.filter(x=>x.s>t.s).length})).sort((a,b)=>b.s-a.s||a.i-b.i);
let pageC=0,pageT=0,vusC={},topT=[];
const parPage=()=>{const e=$('main').clientWidth<700;return S.cv==='liste'?e?8:S.t.length>8?16:8:['ballons','jarres'].includes(S.ct)?e?4:S.t.length>8?6:8:S.ct==='tuiles'?e?6:12:e?6:8};
function score(){const tot=S.t.reduce((a,t)=>a+Math.max(0,t.s),0),pc=Math.min(100,tot/but()*100);
return `<div class="tt"><h1 class="scr">${S.cv==='top'?'Le podium':tot?'Qui fera BAM ?':'Toute la salle joue !'}</h1><p class="pgc" id="pgc"></p></div><div class="cls v-${S.cv} t-${S.ct}" id="cls"></div>${S.cv==='top'?'':`<div class="jauge"><span>${pc>=100?'Réussi tous ensemble :':'Ensemble :'} ${esc(S.gift)}</span><div role="img" aria-label="${Math.round(pc)} %"><i style="width:${pc}%"></i></div><span>${tot} / ${but()}</span></div>`}`}
const voiture=i=>`<svg viewBox="0 0 120 60" aria-hidden="true"><g fill="#0a0f24"><rect x="18" y="1" width="22" height="11" rx="4"/><rect x="78" y="1" width="22" height="11" rx="4"/><rect x="18" y="48" width="22" height="11" rx="4"/><rect x="78" y="48" width="22" height="11" rx="4"/></g><path d="M8 14Q8 7 18 7H86Q118 10 118 30T86 53H18Q8 53 8 46Z" fill="${cou(i)}" stroke="#fff8e8" stroke-width="2.5"/><path d="M2 8H10V52H2Z" fill="#fff8e8"/><path d="M82 13Q94 30 82 47L74 43V17Z" fill="#0b1a4c"/><circle cx="48" cy="30" r="20" fill="#fff8e8"/><text x="48" y="40">${num(i)}</text></svg>`;
const ballon=i=>`<svg viewBox="0 0 120 150" aria-hidden="true"><path d="M44 104L50 126M76 104L70 126" stroke="#fff8e8" stroke-width="2.5"/><path d="M60 2C24 2 4 28 4 54C4 80 34 98 44 108H76C86 98 116 80 116 54C116 28 96 2 60 2Z" fill="${cou(i)}"/><path d="M60 2C46 14 38 32 38 54C38 78 48 96 52 108H68C72 96 82 78 82 54C82 32 74 14 60 2Z" fill="#fff8e8" opacity=".24"/><circle cx="60" cy="54" r="33" fill="#fff8e8"/><text x="60" y="70">${num(i)}</text><path d="M47 126H73L70 146H50Z" fill="#b9762c"/><path d="M45 123H75V130H45Z" fill="#ffd77f"/></svg>`;
const jarre=(i,s)=>`<svg viewBox="0 0 120 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs><clipPath id="jr${i}"><path d="M40 8H80V26C104 36 114 62 110 92C107 120 94 142 82 145H38C26 142 13 120 10 92C6 62 16 36 40 26Z"/></clipPath></defs><g clip-path="url(#jr${i})"><rect width="120" height="150" fill="#1b3796"/><g class="jus"><path d="M-40 6Q-25 -3 -10 6T20 6T50 6T80 6T110 6T140 6T170 6V160H-40Z" fill="${cou(i)}"/></g></g><path d="M40 8H80V26C104 36 114 62 110 92C107 120 94 142 82 145H38C26 142 13 120 10 92C6 62 16 36 40 26Z" fill="none" stroke="#ffe2a0" stroke-width="4.5"/><path d="M34 5H86V14H34Z" fill="#ffe2a0"/><text x="60" y="100" class="sj">${s}</text></svg>`;
const couronne='<svg class="cour" viewBox="0 0 120 84" aria-hidden="true"><path d="M8 20L34 46L60 6L86 46L112 20L100 74H20Z" fill="#f3bd4d" stroke="#8a5a08" stroke-width="3" stroke-linejoin="round"/><path d="M20 62H100L98 78H22Z" fill="#ffd77f" stroke="#8a5a08" stroke-width="3"/><g fill="#d9182f"><circle cx="60" cy="69" r="5"/><circle cx="38" cy="69" r="4"/><circle cx="82" cy="69" r="4"/></g><g fill="#fff8e8" stroke="#8a5a08" stroke-width="2"><circle cx="8" cy="18" r="6"/><circle cx="60" cy="7" r="6"/><circle cx="112" cy="18" r="6"/></g></svg>';
const stade=`<svg class="stade" viewBox="0 0 1600 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 0H1600V800H0Z" fill="#0b1a4c"/><g fill="#a9c4f5" opacity=".13"><path d="M90 60L560 800H1000Z"/><path d="M1510 60L1040 800H600Z"/><path d="M90 60L760 800H1330Z"/><path d="M1510 60L840 800H270Z"/></g>${[0,1,2].map(r=>`<path d="M0 ${430+r*52}Q800 ${350+r*52} 1600 ${430+r*52}V${482+r*52}Q800 ${402+r*52} 0 ${482+r*52}Z" fill="${['#12297a','#163391','#1a3ca6'][r]}"/><g fill="#dbe7ff" opacity=".5">${Array.from({length:38},(_,k)=>{const x=20+k*42+r*16,y=446+r*52-80*(1-((x-800)/800)**2)*.5;return `<circle cx="${x}" cy="${(y+6).toFixed(0)}" r="9"/>`}).join('')}</g>`).join('')}<path d="M0 590Q800 500 1600 590V800H0Z" fill="#b5301f"/><g fill="none" stroke="#fff8e8" stroke-width="5" opacity=".85">${[0,1,2,3].map(k=>`<path d="M0 ${598+k*56}Q800 ${508+k*50} 1600 ${598+k*56}"/>`).join('')}</g><g fill="#fff8e8"><path d="M50 30H130V78H50Z"/><path d="M1470 30H1550V78H1470Z"/></g><g fill="#ffd77f">${[62,90,118,1482,1510,1538].map(x=>`<circle cx="${x}" cy="44" r="9"/><circle cx="${x}" cy="65" r="9"/>`).join('')}</g></svg>`;
function podium(){const c=classes().filter(x=>x.s>0&&x.r<4);if(!c.length)return stade+'<p class="vide scr">Le podium attend ses champions</p>';
return stade+`<div class="pod3">${[2,1,3].map(r=>{const g=c.filter(x=>x.r===r);if(!g.length)return '';const l=g.slice(0,3).map(x=>esc(x.n)).join('<br>')+(g.length>3?`<br>et ${g.length-3} de plus`:'');
return `<div class="marche m${r} ${g.length>1?'ex':''}"><div class="haut">${r===1?couronne:''}<div class="meds">${g.slice(0,3).map(x=>`<span class="med">${num(x.i)}</span>`).join('')}</div><p class="nomp">${l}</p></div><div class="bloc"><b>${r}</b><span>${pp(g[0].s)}</span></div></div>`}).join('')}</div>`}
/* remplit la scène ; les tables partent de leur dernier score affiché, puis avancent */
function classer(){const z=$('cls');if(!z)return;const neuf=$('main').classList.contains('neuf');topT.forEach(clearTimeout);topT=[];
if(S.cv==='top'){$('pgc').textContent='';z.innerHTML=podium();if(neuf&&S.t.some(t=>t.s>0)){const t=matchMedia('(prefers-reduced-motion:reduce)').matches?0:2700;topT.push(setTimeout(()=>son(392,.4),t/6),setTimeout(()=>son(523,.4),t/2),setTimeout(()=>{accord();confettis()},t))}return}
const tout=classes(),pn=parPage(),np=Math.ceil(tout.length/pn);if(pageC>=np)pageC=0;const L=tout.slice(pageC*pn,(pageC+1)*pn),n=L.length,mx=Math.max(100,tout[0].s),fr=s=>Math.max(0,Math.min(1,s/mx)).toFixed(4);
$('pgc').textContent=np>1?`Places ${pageC*pn+1} à ${pageC*pn+n} sur ${tout.length}`:'';
const med=x=>x.s>0&&x.r<4?' or'+x.r:'',pos=x=>`<b class="rg">${ord(x.r)}</b>`;
if(S.cv==='liste')z.innerHTML=`<ol class="lst ${pn===16&&n>8?'deux':''}" style="--l:${pn===16&&n>8?8:Math.max(n,5)}">${L.map((x,k)=>`<li class="${med(x)}" style="--d:${k}">${pos(x)}<span>${esc(x.n)}</span><i>${x.s}</i></li>`).join('')}</ol>`;
else if(S.ct==='tuiles')z.innerHTML=`<div class="tui" style="--c:${pn===6?2:n>9?4:n>4?Math.ceil(n/2)>4?4:Math.ceil(n/2):Math.min(n,pn===6?2:4)}">${L.map((x,k)=>`<div class="${med(x)}" style="--d:${k}">${pos(x)}<span class="${x.n.length>10?'lgn':''}">${esc(x.n)}</span><i>${x.s}</i></div>`).join('')}</div>`;
else{const vert=['ballons','jarres'].includes(S.ct),av=i=>neuf?vusC[i]??0:S.t[i].s,o0=[...L].sort((a,b)=>av(b.i)-av(a.i)||a.i-b.i),sty=(k,f)=>`--k:${k};--f:${f}`;
z.innerHTML=`<div class="${vert?'cols':'rows'} ${L.some(x=>x.n.length>10)?'lg2':''}" style="--n:${vert?n:Math.max(n,4)}">${L.map(x=>{const st=`style="${sty(o0.indexOf(x),fr(av(x.i)))};--co:${cou(x.i)}"`;
return vert?`<div class="it${med(x)}" ${st}><div class="ciel"><div class="ob">${S.ct==='ballons'?ballon(x.i):jarre(x.i,x.s)}</div></div><p class="no ${x.n.length>10?'lgn':''}">${esc(x.n)}</p><p class="pt3">${pos(x)}${S.ct==='ballons'?` <i>${x.s}</i>`:''}</p></div>`
:`<div class="it${med(x)}" ${st}>${pos(x)}<span class="no ${x.n.length>10?'lgn':''}">${esc(x.n)}</span><div class="pis">${S.ct==='circuit'?`<div class="ob">${voiture(x.i)}</div>`:'<div class="ba"></div>'}</div><i>${x.s}</i></div>`}).join('')}</div>`;
if(neuf)setTimeout(()=>{if(!z.isConnected)return;z.querySelectorAll('.it').forEach((e,k)=>{e.style.setProperty('--k',k);e.style.setProperty('--f',fr(L[k].s))})},450)}
S.t.forEach((t,i)=>vusC[i]=t.s)}
/* plus de tables que de lignes : les pages tournent toutes seules */
setInterval(()=>{if(S.v!=='score'||S.cv==='top'||tir||relier||S.t.length<=parPage()){pageT=now();return}if(now()-pageT<8000)return;pageT=now();pageC=(pageC+1)%Math.ceil(S.t.length/parPage());const m=$('main');m.classList.add('neuf');classer();m.classList.remove('neuf');$('cls').classList.remove('tourne');void $('cls').offsetWidth;$('cls').classList.add('tourne')},500);
/* confettis : un toucher sur le classement, le bouton, ou la télécommande */
let cf=null,cfP=[],cfR=0;
function confettis(x,y){if(!cf){cf=document.createElement('canvas');cf.className='conf';cf.setAttribute('aria-hidden','true');document.body.append(cf)}
const W=cf.clientWidth,H=cf.clientHeight,d=Math.min(1.5,devicePixelRatio||1);if(cf.width!==Math.round(W*d)||cf.height!==Math.round(H*d)){cf.width=Math.round(W*d);cf.height=Math.round(H*d)}
const c=cf.getContext('2d'),e=Math.max(.55,Math.min(W/1500,H/800)),jet=(px,py,a,o,n,v)=>{for(let i=0;i<n;i++){const q=a+(Math.random()-.5)*o,w=v*(.35+Math.random()*.8)*e;cfP.push({x:px,y:py,vx:Math.cos(q)*w,vy:Math.sin(q)*w,r:Math.random()*6.3,vr:(Math.random()-.5)*11,t:(9+Math.random()*13)*e,c:COU[rnd(8)],b:Math.random()<.25,p:Math.random()*6.3,l:0})}};
if(x==null){jet(0,H*.82,-1.02,.8,95,1500);jet(W,H*.82,-Math.PI+1.02,.8,95,1500)}else jet(x*W,y*H,-Math.PI/2,Math.PI*2,90,850);
if(cfP.length>700)cfP=cfP.slice(-700);son(1320,.09,.12);setTimeout(()=>son(1760,.12,.1),70);if(cfR)return;let t0=performance.now();
const pas=t=>{const s=Math.min(.04,(t-t0)/1000);t0=t;c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,cf.clientWidth,cf.clientHeight);const h=cf.clientHeight;cfP=cfP.filter(p=>p.y<h+40&&p.l<7);
for(const p of cfP){p.l+=s;p.vx*=1-1.7*s;p.vy=p.vy*(1-1.7*s)+900*e*s;p.x+=(p.vx+Math.sin(p.l*4+p.p)*40*e)*s;p.y+=p.vy*s;p.r+=p.vr*s;c.save();c.translate(p.x,p.y);c.rotate(p.r);c.fillStyle=p.c;if(p.b){c.beginPath();c.arc(0,0,p.t*.42,0,6.3);c.fill()}else{c.scale(1,Math.cos(p.l*7+p.p));c.fillRect(-p.t/2,-p.t*.32,p.t,p.t*.64)}c.restore()}
if(cfP.length)cfR=requestAnimationFrame(pas);else{cfR=0;cf.remove();cf=null}};cfR=requestAnimationFrame(pas)}
document.addEventListener('click',e=>{if(S.v!=='score'||e.target.closest('[data-a]')||!e.target.closest('#main')||!$('ouv').classList.contains('fin'))return;confettis(e.clientX/innerWidth,e.clientY/innerHeight)});
const apercu={barres:'<path d="M8 10H92V22H8Z" fill="#d9182f"/><path d="M8 28H70V40H8Z" fill="#2f6bff"/><path d="M8 46H48V58H8Z" fill="#f3bd4d"/>',circuit:'<path d="M0 8H100V60H0Z" fill="#2b3350"/><path d="M0 34H100" stroke="#fff8e8" stroke-width="2" stroke-dasharray="8 6"/><rect x="52" y="13" width="30" height="15" rx="6" fill="#d9182f"/><rect x="22" y="40" width="30" height="15" rx="6" fill="#2f6bff"/>',ballons:'<g fill="#d9182f"><circle cx="28" cy="20" r="14"/><path d="M23 40H33V47H23Z"/></g><g fill="#f3bd4d"><circle cx="70" cy="34" r="14"/><path d="M65 53H75V60H65Z"/></g>',jarres:'<path d="M14 14H42V58H14Z" fill="#1b3796"/><path d="M14 22H42V58H14Z" fill="#1f9d62"/><path d="M58 14H86V58H58Z" fill="#1b3796"/><path d="M58 38H86V58H58Z" fill="#ff7a3d"/><g fill="none" stroke="#ffe2a0" stroke-width="3"><rect x="14" y="12" width="28" height="46" rx="9"/><rect x="58" y="12" width="28" height="46" rx="9"/></g>',tuiles:'<g><rect x="6" y="8" width="27" height="23" rx="4" fill="#f3bd4d"/><rect x="37" y="8" width="27" height="23" rx="4" fill="#dfe7f5"/><rect x="68" y="8" width="27" height="23" rx="4" fill="#d98a4b"/><rect x="6" y="36" width="27" height="23" rx="4" fill="#2450c4"/><rect x="37" y="36" width="27" height="23" rx="4" fill="#2450c4"/><rect x="68" y="36" width="27" height="23" rx="4" fill="#2450c4"/></g>'};
const choixTh=()=>`<h2 class="scr">Thème du classement animé</h2><div class="thc">${Object.entries(THC).map(([k,n])=>`<button data-a="clt" data-k="${k}" aria-pressed="${S.ct===k}"><svg viewBox="0 0 100 66" aria-hidden="true">${apercu[k]}</svg>${n}</button>`).join('')}</div>`;
const piedC=()=>`<div><button data-a="view" data-k="jeux">Jeux</button>${S.g&&R.x?'<button data-a="retour">Continuer le jeu</button>':''}</div><div class="seg" role="group" aria-label="Affichage du classement">${Object.entries(VUC).map(([k,n])=>`<button data-a="clv" data-k="${k}" aria-pressed="${S.cv===k}">${n}</button>`).join('')}</div><div><button data-a="conf" class="cfb">Confettis !</button><button data-a="tiroir">Points</button></div>`;
function accueil(){return `<div class="acc"><section><h1 class="scr">Préparez votre salle</h1>
<div class="duo"><label>Participants<input type="number" id="ppl" min="4" max="1000" inputmode="numeric" value="${S.ppl}"></label><label>Personnes par table<input type="number" id="per" min="2" max="30" inputmode="numeric" value="${S.per}"></label></div>
<div class="nb"><b>${S.t.length}</b><span>${unite(2)}</span><button data-a="moins" aria-label="Une de moins">−</button><button data-a="plus" aria-label="Une de plus">+</button></div>
<div class="lig"><span>Réponses</span><div class="seg"><button data-a="tel" data-i="1" aria-pressed="${S.tel}">Téléphones</button><button data-a="tel" data-i="0" aria-pressed="${!S.tel}">Cartons</button></div></div>
${N?`<div class="lig"><span>Animateur</span><button data-a="relier">${rcOn()?"Téléphone relié":"Piloter avec mon téléphone"}</button></div>`:""}<button class="go" data-a="view" data-k="jeux" style="font-size:24px;min-height:60px">Choisir un jeu</button></section><section class="join" id="join">${rejoindre()}</section></div>`}
function rejoindre(){if(!S.tel)return `<p class="q" style="font-size:28px">On joue avec les cartons</p><p class="doux">Rouge A, bleu B, jaune C, vert D. Les tables voisines forment une équipe, et l'animateur donne les points.</p>`;
let q='';if(N){const z=qrcode(0,'M');z.addData(lien());z.make();q=`<div class="qr">${z.createSvgTag({scalable:true,margin:2})}</div><p>Un téléphone par table. Scannez, ou ouvrez<br><span class="url">${esc(lien().split('?')[0].replace(/^https?:\/\//,''))}</span></p><div class="code">${S.code}</div>`}
const on=S.t.map((_,i)=>i).filter(vivant);return q+`<p class="lead">${demo?`Essai : ${S.t.length} tables virtuelles`:on.length?`${on.length} sur ${S.t.length} prêtes : ${on.map(i=>S.t[i].n.replace(/^Table /,'')).map(esc).join(', ')}`:'En attente des tables'}</p><div class="lig" style="justify-content:center"><button data-a="copier">Copier le lien des tables</button><button data-a="demo" aria-pressed="${demo}">${demo?"Arrêter l'essai":'Essayer sans téléphones'}</button></div>`}
const liens=()=>{const j=$('join');if(j)j.innerHTML=rejoindre()};
const regl=()=>`<div class="reg"><h1 class="scr" style="font-size:44px">Réglages</h1><div class="lig"><button data-a="snd" aria-pressed="${S.snd}">${S.snd?'Son activé':'Son coupé'}</button><button data-a="bonus" aria-pressed="${S.bonus}">${S.bonus?'Bonus de rapidité activé':'Bonus de rapidité coupé'}</button><button data-a="plein">Plein écran</button><button data-a="raz">${sure===1?'Appuyez encore pour confirmer':'Nouvelle partie (scores à zéro)'}</button>${S.tel&&N?`<button data-a="deco">${sure===2?'Appuyez encore pour confirmer':'Déconnecter tous les téléphones (nouveau code)'}</button>`:''}</div><p class="doux">Avec le bonus, les trois tables les plus rapides gagnent 5, 3 et 1 points de plus. Sans lui, seule la bonne réponse compte.</p>
${choixTh()}<label class="l">Récompense de toute la salle<input id="gift" maxlength="60" value="${esc(S.gift)}"></label><label class="l">Objectif de points de la salle<input id="goal" type="number" min="100" step="100" value="${but()}"></label><h2 class="scr">Noms des ${unite(2)}</h2><div class="noms">${S.t.map((t,i)=>`<input id="n${i}" data-n="${i}" maxlength="22" aria-label="Nom ${i+1}" value="${esc(t.n)}">`).join('')}</div></div>`;
let mi=0,essaiM=false;const minuitReel=()=>{const d=new Date();essaiM=false;mi=+new Date(d.getMonth()===0&&d.getDate()===1?d.getFullYear():d.getFullYear()+1,0,1)};
const an=()=>new Date(mi).getFullYear()+(essaiM&&new Date(mi).getMonth()===11?1:0);
function panneauRelier(){if(rcOn())return `<div role="dialog" aria-label="Télécommande"><p class="scr" style="font-size:32px">Votre téléphone est relié</p><p>Vous pouvez animer depuis la salle. Gardez cet écran ouvert.</p><div class="lig"><button class="go" data-a="relier">Fermer</button><button data-a="autreRc">Relier un autre téléphone</button></div></div>`;
const z=qrcode(0,'M');z.addData(rcLien());z.make();return `<div role="dialog" aria-label="Télécommande"><p class="scr" style="font-size:32px">${rcDeja?'Reconnecter mon téléphone':'Piloter avec mon téléphone'}</p><div class="lig" style="gap:24px"><div class="qr" style="width:min(100%,300px)">${z.createSvgTag({scalable:true,margin:2})}</div><div style="flex:1 1 240px;display:grid;gap:12px"><p>Scannez ce code avec le téléphone de l’animateur.</p><p class="doux">${rcDeja?'Le téléphone déjà relié se reconnecte aussi tout seul dès qu’il a du réseau. ':'Faites-le avant l’arrivée des invités : '} ce code montre les réponses et donne la main sur le jeu. Il disparaît dès que votre téléphone est relié.</p><div class="lig"><button data-a="copierRc">Copier le lien</button><button data-a="relier">Fermer</button></div></div></div></div>`}
const minuit=()=>`<div class="min"><canvas id="cm"></canvas><p class="scr" id="mt" style="font-size:clamp(28px,calc(var(--u)*4),70px)"></p><div class="scr h" id="mh"></div><h1 class="scr" id="ma"></h1><p class="q" id="mv" style="font-size:clamp(18px,calc(var(--u)*2.6),44px);color:var(--ivoire)"></p></div>`;
const hms=d=>{const p=n=>String(n).padStart(2,'0'),h=Math.floor(d/3600);return (h?h+':':'')+(h?p(Math.floor(d/60)%60):Math.floor(d/60))+':'+p(d%60)};
function puce(){const q=$('rcp'),on=rcOn();q.hidden=!S.rc||!rcDeja&&!on;q.className=on?'on':'';q.setAttribute('aria-label',on?'Télécommande reliée':'Télécommande déconnectée, afficher le code');const c=$('chip');c.textContent=!S.tel?`${S.t.length} équipes`:demo?`${S.t.length} tables virtuelles`:N&&!up?'Connexion…':`${enLigne()} sur ${S.t.length} tables`;c.className=S.tel&&N&&!up&&!demo?'mal':''}
let clN=0;const NAV=[['jeux','Jeux'],['score','Classement'],['regl','Réglages']];
function dessiner(){const m=$('main'),v=S.v,meme=m.dataset.v===v,y=m.scrollTop;m.dataset.v=v;$('nav').innerHTML=NAV.map(([k,n])=>`<button data-a="view" data-k="${k}" aria-pressed="${v===k||k==='jeux'&&v==='jeu'}">${n}</button>`).join('');puce();
const cl=v+(v==='jeu'?R.id+R.ph+R.i:v==='score'?S.cv+S.ct+clN:'');m.classList.toggle('neuf',m.dataset.cl!==cl);m.dataset.cl=cl;if(v!=='score')pageC=0;m.innerHTML={accueil,jeux,jeu,score,minuit,regl}[v]();$('foot').innerHTML=v==='jeu'?pied():v==='minuit'?`<button data-a="essaiM">Essai de 10 s</button><span></span><button data-a="plein">Plein écran</button>`:v==='score'?piedC():'';
if(v==='score')classer();if(v==='minuit')Decor.eclat($('cm'),false);m.scrollTop=meme?y:0;
const t=$('tiroir');t.hidden=!tir&&!relier;t.innerHTML=relier?panneauRelier():tir?`<div role="dialog" aria-label="Points à la main"><p class="scr" style="font-size:30px">Points à la main</p>${grille()}<div class="lig"><div class="seg">${[5,10,20,30].map(p=>`<button data-a="val" data-i="${p}" aria-pressed="${pts0===p}">${p}</button>`).join('')}</div><button class="go" data-a="ajout">Ajouter ${pts0}</button><button data-a="retire">Retirer ${pts0}</button><button data-a="annule" ${S.hist.length?'':'disabled'}>Annuler les derniers points</button><button data-a="tiroir">Fermer</button></div></div>`:'';battre();save()}
let dernier='';
function battre(){const t=now();if(!mi)minuitReel();
if(S.v==='jeu'||R.ph==='go'){ // horloge de la manche
if(R.ph==='lire'&&t>=R.at){ouvrir();dessiner();pousser();return}
if(R.ph==='go'&&t>=R.fin){son(330,.8);if(S.g==='qui'&&R.i<4&&!R.att){R.ph='stop';indice()}else fermer();dessiner();pousser();return}
const c=$('chr'),b=$('bar')?.firstChild;if(c){let l=0,d=1,x='';if(R.ph==='lire'){l=R.at-t;d=R.d0}else if(R.ph==='go'){l=R.fin-t;d=duree();const s=Math.ceil(l/1000);if(s<=5&&s!==dit){dit=s;son(620,.1)}}
else if(R.ph==='cache'||R.ph==='pret'){l=d=duree()}if(!isFinite(l)||!isFinite(d))l=0;if(l>0)x=Math.ceil(l/1000);c.textContent=x;c.className='chr '+(R.ph==='go'?l<=5000?'vite':'':'att');b.style.transform=`scaleX(${Math.min(1,l/d)})`;$('bar').className='bar '+(R.ph==='go'?'':'att');$('bar').style.visibility=l>0?'':'hidden'}}
const r=Math.ceil((mi-t)/1000);if(!essaiM){const a=r>86400?`Minuit le 31 dans ${Math.floor(r/86400)} j ${Math.floor(r%86400/3600)} h`:r>0?'Minuit dans '+hms(r):'Bonne année !';if(a!==dernier)$('avant').textContent=dernier=a}
const h=$('mh');if(h){if(r>0){const s=r<=60?String(r):hms(r%86400);if(h.dataset.s!==s){h.dataset.s=s;h.innerHTML=[...s].map(x=>`<i class="${x===':'?'s':''}">${x}</i>`).join('');if(r<=10)son(520,.3)}$('mt').textContent=essaiM?'Essai du compte à rebours':(r>86400?`Encore ${Math.floor(r/86400)} jour${r>=172800?'s':''} et`:'Bientôt '+an());$('ma').textContent=$('mv').textContent=''}
else if(h.dataset.s!=='fin'){h.dataset.s='fin';h.innerHTML='';$('mt').textContent='';$('ma').textContent=`Bonne année ${an()} !`;$('mv').textContent='« Elles se renouvellent chaque matin. Oh ! que ta fidélité est grande ! » Lamentations 3.23';accord();Decor.eclat($('cm'),true)}}}

/* ---------- commandes ---------- */
const A={
view:d=>{if(joue()&&S.v==='jeu')return dire('Terminez ou passez d’abord la question en cours.');S.v=d.k;sure=0;saisie=false;essaiM=false;minuitReel()},
jouer:d=>{if(liste(d.k).every(x=>S.done.essai.includes(x.k))){(S.refait=S.refait||[]).push(d.k);S.done.essai=S.done.essai.filter(k=>!liste(d.k).some(x=>x.k===k))}if(d.k!==S.g||!R.x||R.ph==='fin'||R.ph==='sens'){S.g=d.k;S.regle[d.k]?preparer():regle()}S.v='jeu';if(S.tel&&!demo&&!enLigne())dire('Aucune table n’est encore reliée. Affichez le code depuis l’accueil.')},clv:d=>{if(!VUC[d.k])return;S.cv=d.k;pageC=0;clN++},clt:d=>{if(!THC[d.k])return;S.ct=d.k;if(S.v==='score')S.cv='anim';pageC=0},conf:()=>confettis(),complet:()=>dire('Ce jeu est dans la version complète.'),regle,retour:()=>{S.v='jeu'},
enf:()=>{S.enf=!S.enf;dire(S.enf?'Mode enfants activé.':'Mode enfants arrêté.');if(R.ph==='cache'||R.ph==='vide')preparer()},niv:d=>{S.niv=+d.i;S.enf=false;if(R.ph==='cache'||R.ph==='vide')preparer()},main:()=>{const p=R.ph;if(now()-last<450)return;last=now();principal()},suite,rate,passer,autre:piocher,
sel:d=>{const i=+d.i;sel.has(i)?sel.delete(i):sel.add(i)},cartes:()=>{marque(Object.fromEntries([...sel].map(i=>[i,points()])));sel.clear();R.donne=true;accord()},
lib:d=>{S.lib=+d.i},dur:d=>{S.dur=+d.i},nomL:d=>{S.lnom=String(d.tx).trim().slice(0,40)},
tiroir:()=>{tir=!tir;if(K()!=='trouve')sel.clear()},val:d=>{pts0=+d.i},ajout:()=>{if(!sel.size)return dire(`Touchez d’abord une ${unite(1)}.`);gain(Object.fromEntries([...sel].map(i=>[i,pts0])));sel.clear();son(1047,.4)},retire:()=>{if(!sel.size)return dire(`Touchez d’abord une ${unite(1)}.`);gain(Object.fromEntries([...sel].map(i=>[i,-pts0])));sel.clear()},
annule:()=>{const h=S.hist.pop();for(const i in h||{})if(S.t[i])S.t[i].s-=h[i];dire('Derniers points annulés.')},
plus:()=>nb(S.t.length+1),moins:()=>nb(S.t.length-1),tel:d=>{const t=d.i==='1';if(t===S.tel)return;if(!t)N?.send('joubams-'+S.code+'-d',{...etat(),m:'off'});S.tel=t;demo=false;R={ph:'rien'};S.t.forEach(t=>t.c=false);parGens()},
demo:()=>{demo=!demo;if(demo)S.tel=true;if(!demo)raz();dire(demo?'Les tables virtuelles répondront toutes seules.':'Essai terminé, points effacés.')},
copier:()=>navigator.clipboard?.writeText(lien()).then(()=>dire('Lien des tables copié.'),()=>dire(lien())),
snd:()=>{S.snd=!S.snd},bonus:()=>{S.bonus=!S.bonus},raz:()=>{if(sure===1){raz();sure=0;dire('Nouvelle partie prête.')}else sure=1},
/* nouveau code : tous les téléphones des tables sont libérés ; les points et la télécommande restent */
deco:()=>{if(sure!==2){sure=2;return}sure=0;N?.send('joubams-'+S.code+'-d',{...etat(),own:{},m:'vieux'},3);const c=S.code;do S.code=lettres();while(S.code===c);S.own={};vu={};save();brancher();S.v='accueil';dire('Nouveau code prêt. Les tables rescannent.')},
plein:()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch?.(()=>{})},
relier:()=>{relier=!relier;if(relier&&!S.rc){S.rc=secret();brancherA()}},autreRc:()=>{S.rc=secret();rcVu=0;brancherA()},copierRc:()=>navigator.clipboard?.writeText(rcLien()).then(()=>dire('Lien de l’animateur copié. Ne le partagez pas aux tables.'),()=>dire('La copie n’a pas marché, scannez le code.')),
essaiM:()=>{essaiM=true;mi=now()+10300;son(1,.01)}};
const agir=async(a,d,loin)=>{await A[a](d);dessiner();if(!loin)document.querySelector(a==='main'?'footer .go':`[data-a="${a}"]${d.i!=null?`[data-i="${d.i}"]`:''}${d.k?`[data-k="${d.k}"]`:''}`)?.focus({preventScroll:true});pousser()};
document.addEventListener('click',e=>{if(e.target===$('tiroir'))return agir(relier?'relier':'tiroir',{});const b=e.target.closest('[data-a]');if(b?.dataset.a==='conf')return confettis();if(b)agir(b.dataset.a,{...b.dataset})});
document.addEventListener('change',e=>{const t=e.target,v=t.value;if(t.dataset.n!=null){const i=+t.dataset.n;S.t[i].c=!!v.trim();S.t[i].n=v.trim()||defaut(i,S.t.length);t.value=S.t[i].n;save();return pousser()}
if(t.id==='lnom'){S.lnom=v.trim().slice(0,40);save();return pousser()}if(t.id==='gift')S.gift=v;if(t.id==='egl'){S.egl=v.trim().slice(0,40);$('nomegl').textContent=S.egl;pousser()}if(t.id==='goal')S.goal=Math.max(100,+v||0);if(t.id==='ppl'||t.id==='per'){if(t.id==='ppl')S.ppl=Math.min(1000,Math.max(4,Math.round(+v)||80));else S.per=Math.min(30,Math.max(2,Math.round(+v)||10));parGens();const f=document.activeElement?.id;dessiner();$(f)?.focus();pousser()}save()});
/* clavier et télécommande de présentation */
document.addEventListener('keydown',e=>{if(!$('ouv').classList.contains('fin')){if(e.target.id==='egl'&&e.key!=='Enter')return;if([' ','Enter','PageDown','ArrowRight'].includes(e.key)){e.preventDefault();entrer()}return}
if(e.key==='Escape'&&relier)return agir('relier',{});if(e.key==='Escape'&&tir)return agir('tiroir',{});if(S.v!=='jeu'||tir||relier||/INPUT/.test(e.target.tagName)||e.repeat||e.ctrlKey||e.metaKey)return;if(['PageDown','ArrowRight'].includes(e.key)||[' ','Enter'].includes(e.key)&&!e.target.closest('button')){e.preventDefault();if(R.ph!=='vide')agir('main',{})}});
/* un seul onglet commande : deux onglets ouverts se disputeraient les tables et la télécommande */
let bc;try{bc=new BroadcastChannel('joubam-jeu');bc.onmessage=e=>{if(e.data!=='pris')return;fin?.();rcFin?.();N=null;$('double').hidden=false}}catch(e){}
let stopE;const entrer=()=>{const o=$('ouv');if(o.classList.contains('fin'))return;o.classList.add('fin');try{sessionStorage.setItem('jbentrej','1')}catch(e){}setTimeout(()=>{stopE?.();o.querySelector('.txt').remove()},800);N?.eveil();pousserA(60)};
$('entrer').addEventListener('click',entrer);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){N?.eveil();battre();pousser()}});
/* écrans 2K et 4K : tout grandit d'un bloc, pour que la salle lise aussi bien qu'en Full HD */
const echelle=()=>{const z=Math.min(innerWidth/1920,innerHeight/1000),h=document.documentElement.style,v=z>1.05?z.toFixed(3):'1';h.setProperty('--z',v);h.zoom=v};echelle();
let tr;addEventListener('resize',()=>{echelle();clearTimeout(tr);tr=setTimeout(()=>{if(S.v==='score'){$('main').classList.remove('neuf');classer()}},150)});
(async()=>{const o=$('ouv');o.insertAdjacentHTML('afterbegin',Decor.drap+Decor.flot);o.querySelector('.txt').insertAdjacentHTML('afterbegin',Decor.logo);let deja=0;try{deja=sessionStorage.getItem('jbentrej')}catch(e){}if(deja){o.classList.add('fin');o.style.transition='none'}else stopE=Decor.eclat(o.querySelector('canvas'));
let neuf=true;try{const a=JSON.parse(localStorage.getItem(JB.cle()));if(a){Object.assign(S,a);neuf=false}}catch(e){}for(const i in S.own)vu[i]=now();if(!S.t.length)parGens();S.ser='essai';JB.init(S,FAM,PLUS,nb,neuf);$('egl').value=$('nomegl').textContent=S.egl;
bc?.postMessage('pris');reprendre();dessiner();setTimeout(chargerImages,600);brancher();brancherA();setInterval(()=>{if(N||!bc)battre()},100);N?.eveil();let k=0;(N?.tic||(f=>setInterval(f,1000)))(()=>{if(!N&&typeof Net!=='undefined')return;if(document.hidden)battre();if(++k%15===0)N?.eveil();if(k%2)return;puce();if(now()-envoi>8000)pousser();if(rcOn()&&now()-rcEnvoi>3500)pousserA()})})();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
