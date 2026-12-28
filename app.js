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
mime:{n:"Dos à l'écran",k:'trouve',s:45,d:'La table mime, le joueur devine',m:'À table'},
defi:{n:'Défis',k:'defi',s:60,d:'Une table tirée au sort relève le défi',m:'À table'}};
const NIV=['Progressif','Facile','Moyen','Difficile'],BONUS=[5,3,1],EQ=['Joie','Paix','Foi','Espérance','Amour'],RAMPE=[1,1,2,2,3,2,3,3];
const N=typeof Net!=='undefined'?Net:null,lettres=()=>Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[rnd(24)]).join('');
let S={v:'accueil',g:null,tel:true,ppl:225,per:10,t:[],own:{},code:lettres(),ser:'essai',pw:'',done:{essai:[],soir:[]},th:[],niv:0,bonus:true,snd:true,hist:[],goal:0,gift:'Un chant choisi par les enfants',tire:[],rc:''};
let R={ph:'rien'},DATA=ESSAI,sel=new Set(),pts0=10,demo=false,up=false,vu={},sure=0,last=0,dit=0,ac,tir=false,saisie=false;
const save=()=>{try{localStorage.setItem('traversee',JSON.stringify(S))}catch(e){}};
const unite=n=>(S.tel?'table':'équipe')+(n>1?'s':''),nom=i=>esc(S.t[i]?.n??'?'),sec=ms=>(ms/1000).toFixed(1).replace('.',',')+' s';
const defaut=(i,n)=>S.tel?'Table '+(i+1):n===5?EQ[i]:'Équipe '+(i+1);
const nb=n=>{n=Math.min(40,Math.max(2,Math.round(n)||2));S.t=Array.from({length:n},(_,i)=>{const t=S.t[i]||{s:0};return{...t,n:t.c?t.n:defaut(i,n)}});for(const i in S.own)if(i>=n)delete S.own[i];S.hist=S.hist.filter(h=>Object.keys(h).every(i=>i<n))};
const parGens=()=>{const n=Math.ceil(S.ppl/S.per);nb(S.tel?n:Math.min(5,n))},but=()=>S.goal||S.t.length*200;
const vivant=i=>demo||!!S.own[i]&&now()-(vu[i]||0)<50000,enLigne=()=>S.t.reduce((a,_,i)=>a+(vivant(i)?1:0),0);
const son=(f,d=.15,v=.22)=>{if(!S.snd)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}};
const accord=()=>[523,659,784,1047].forEach((f,i)=>setTimeout(son,i*130,f,.7));
let avis={m:'',n:0},tt;const dire=m=>{$('toast').textContent=m;avis={m,n:now()};clearTimeout(tt);tt=setTimeout(()=>$('toast').textContent='',3500)};
const gain=m=>{for(const i in m)if(S.t[i])S.t[i].s+=m[i];S.hist.push(m);S.hist=S.hist.slice(-60)};

/* ---------- questions ---------- */
const K=()=>G[S.g]?.k,liste=g=>DATA[g]||[],reste=(g,n)=>liste(g).filter(x=>(!n||x.n===n)&&!S.done[S.ser].includes(x.k));
function tirer(){const p=reste(S.g,S.niv);if(!p.length)return null;const libre=p.filter(x=>!x.th||!S.th.includes(x.th)),q=libre.length?libre:p;
if(S.niv)return q[rnd(q.length)];
const c=liste(S.g).length-reste(S.g).length,v=RAMPE[c]??(c%2?3:2),m=Math.min(...q.map(x=>Math.abs(x.n-v))),z=q.filter(x=>Math.abs(x.n-v)===m);return z[rnd(z.length)]}
const id=()=>now().toString(36)+rnd(99);
function preparer(){const x=S.g?tirer():null;sel.clear();
R={g:S.g,ph:x?'cache':'vide',x,id:id(),ans:{},buzz:[],out:[],first:null,i:1,pick:null,el:0,num:liste(S.g||'quiz').length-reste(S.g||'quiz').length+1};if(!x)return;
if(S.g==='quiz'){R.o=mix(x.o);R.ok=R.o.indexOf(x.o[0])}
else if(S.g==='vf'){R.o=['Vrai','Faux'];R.ok=x.b?0:1}
else if(K()==='qcm'){const a=mix(liste(S.g).filter(y=>y.a!==x.a&&!(x.x||[]).includes(y.a))).sort((a,b)=>Math.abs(a.n-x.n)-Math.abs(b.n-x.n)).slice(0,3).map(y=>y.a);R.o=mix([x.a,...a]);R.ok=R.o.indexOf(x.a)}}
const duree=()=>(S.g==='defi'?R.x.s:G[S.g].s)*1000,points=()=>S.g==='qui'?(5-R.i)*10:R.x.n*10;
const lecture=()=>{const t=S.g==='qui'?R.x.i[R.i-1]:(S.g==='emo'?'':R.x.q)+(R.o&&S.g!=='vf'?R.o.join(' '):'');return Math.min(9000,Math.max(S.g==='qui'?2500:3500,1800+t.length*48))};
const joue=()=>['lire','go','premier'].includes(R.ph)&&K()!=='defi'||R.ph==='go';
function lire(){R.ph='lire';R.at=now()+lecture();R.d0=R.at-now();son(440)}
function ouvrir(){R.ph='go';R.t0=now();R.fin=now()+(R.reste||duree());R.reste=0;dit=0;son(880,.3);if(demo)robots()}
function fermer(){if(R.ph==='go'){R.el+=now()-R.t0;R.clos=now()}R.ph='stop'}
function finir(){R.ph='fin';if(!S.done[S.ser].includes(R.x.k))S.done[S.ser].push(R.x.k);if(R.x.th)S.th.push(R.x.th)}
function corriger(){ // points automatiques : à égalité au dixième de seconde, même bonus
if(!S.tel||R.paye)return;const b=Object.entries(R.ans).filter(([,a])=>a.a===R.ok).map(([i,a])=>({i:+i,t:Math.round(a.dt/100)})).sort((a,b)=>a.t-b.t),m={};
b.forEach((x,k)=>{x.r=k&&x.t===b[k-1].t?b[k-1].r:k;m[x.i]=points()+(S.bonus?BONUS[x.r]||0:0)});R.top=b.filter(x=>x.r<3).slice(0,4);R.res=m;R.paye=true;if(b.length)gain(m)}
const indice=()=>{R.i++;R.id=id();R.out=[];R.buzz=[];R.first=null;R.el=0;R.reste=0;lire()};

/* Le grand bouton : une seule chose à faire à chaque moment. */
function principal(){const k=K();switch(R.ph){
case 'cache':if(k==='trouve')ouvrir();else if(k==='defi')piocher();else lire();break;
case 'pret':ouvrir();break;case 'lire':ouvrir();break;
case 'go':if(S.g==='qui'&&R.i<4){R.ph='stop';indice()}else fermer();break;
case 'stop':if(k==='trouve'){if(sel.size){gain(Object.fromEntries([...sel].map(i=>[i,points()])));accord()}R.res={...sel};finir()}
else if(k==='defi'){gain({[R.pick]:points()});R.bon=true;finir();accord()}else{corriger();finir();son(988,.5)}break;
case 'premier':gain({[R.first]:points()});R.res={[R.first]:points()};R.bon=true;finir();accord();break;
case 'fin':if(R.x.v)R.ph='sens';else preparer();break;
case 'sens':preparer();break}}
const suite=()=>{if(R.ph==='fin')preparer()},rep=x=>S.g==='quiz'?x.o[0]:S.g==='vf'?(x.b?'Vrai':'Faux'):x.a||'';
function piocher(){let p=S.t.map((_,i)=>i).filter(i=>!S.tire.includes(i));if(!p.length){S.tire=[];p=S.t.map((_,i)=>i).filter(i=>i!==R.pick)}R.pick=p[rnd(p.length)];S.tire.push(R.pick);R.ph='pret';son(784,.4)}
function rate(){ // mauvaise réponse au micro, ou défi manqué
if(K()==='defi'){finir();son(220,.4);return}
R.out.push(R.first);R.buzz.shift();son(220,.4);
if(R.buzz.length){R.first=R.buzz[0].i;R.mic=now();return}
R.first=null;if(R.out.length<Math.max(1,enLigne())){R.reste=Math.max(6000,R.garde||0);ouvrir()}else R.ph='stop'}
function passer(){if(R.x&&!S.done[S.ser].includes(R.x.k)&&R.ph!=='cache')S.done[S.ser].push(R.x.k);else if(R.x&&R.ph==='cache'&&reste(S.g,S.niv).length>1){const a=R.x.k;for(let i=0;i<12&&R.x.k===a;i++)preparer();return}preparer()}

/* ---------- réponses des tables ---------- */
function recu(m){const i=m.i,k=K();if(m.r!==R.id||!S.t[i])return;const tard=R.ph==='stop'&&now()-(R.clos||0)<1500;if(R.ph!=='go'&&!tard)return;
const dt=Math.min(duree()*4,Math.max(0,+m.dt||0));
if(k==='qcm'){if(R.ans[i]||!R.o[m.a])return;R.ans[i]={a:m.a,dt};direct();if(R.ph==='go'&&Object.keys(R.ans).length>=Math.max(1,enLigne())){fermer();dessiner();pousser()}}
else if(k==='trouve'){if(R.buzz.some(b=>b.i===i))return;R.buzz.push({i,dt});sel.add(i);son(700);direct()}
else if(k==='buzz'){if(R.out.includes(i)||R.buzz.some(b=>b.i===i)||tard)return;R.buzz.push({i,dt});R.buzz.sort((a,b)=>a.dt-b.dt);son(700);
if(!R.att){const r=R.id;R.att=setTimeout(()=>{R.att=0;if(R.id!==r||R.ph!=='go'&&R.ph!=='stop')return;R.garde=R.fin-now();if(R.ph==='go')fermer();R.clos=0;R.ph='premier';R.mic=now();R.first=R.buzz[0].i;son(1046,.5);dessiner();pousser()},700)}}}
function robots(){const r=R.id,k=K();S.t.forEach((_,i)=>{if(S.own[i])return;const dt=900+Math.random()*Math.min(9000,duree()*.6),f=x=>setTimeout(()=>{if(demo&&R.id===r&&R.ph==='go')x()},dt);
if(k==='qcm')f(()=>recu({r,i,a:Math.random()<.8-R.x.n*.13?R.ok:rnd(R.o.length),dt}));else if(k==='trouve'&&Math.random()<.7||k==='buzz'&&(Math.random()<.12||i===R.i))f(()=>recu({r,i,dt:R.el+now()-R.t0}))})}

/* ---------- liaison ---------- */
let pt,envoi=0,fin;
function etat(){const e={n:now(),t:S.t.map(t=>t.n),sc:S.t.map(t=>t.s),own:S.own,m:'wait'};if(!S.tel)return{...e,m:'off'};if(S.v!=='jeu'||!R.x)return e;const k=K();
e.r=R.id;e.k=k;e.g=G[S.g].n;e.lv=R.x.n;e.pt=points();e.d=duree();e.m={cache:'cache',pret:'cache',lire:'lire',go:'go',stop:'stop',premier:'premier',fin:'fin',sens:'sens'}[R.ph];
if(k==='defi'){e.m='voir';return e}if(R.ph==='cache')return e;
if(R.ph==='sens'){e.ex=[S.g==='verset'?'':rep(R.x),R.x.e,R.x.v,R.x.vr];return e}
if(k==='qcm'){e.q=R.x.q;e.o=R.o}else if(S.g==='micro')e.q=R.x.q;else if(S.g==='qui')e.q=R.x.i[R.i-1];
if(R.ph==='lire')e.lo=Math.max(0,R.at-now());if(R.ph==='go'){e.e=R.el+now()-R.t0;e.l=Math.max(0,R.fin-now())}
if(R.ph==='fin'){e.res=R.res||{};if(k==='qcm')e.ok=R.ok;else if(k==='buzz')e.rep=R.x.a}
e.f=R.first;e.out=R.out;return e}
function pousser(){pousserA();if(!N||!S.tel)return;clearTimeout(pt);pt=setTimeout(()=>{envoi=now();N.send('soiree-'+S.code+'-d',etat(),2)},40)}
function recevoir(m){if(!m||typeof m!=='object'||!S.tel)return;const i=m.i,q=String(m.id||'').slice(0,12);if(i===-1)return pousser();if(!q||!Number.isInteger(i)||!S.t[i])return;
if(m.k==='hi'){const o=S.own[i];if(o&&o!==q&&vivant(i)&&!m.f)return pousser();const deja=o===q&&vivant(i);for(const j in S.own)if(S.own[j]===q&&+j!==i)delete S.own[j];S.own[i]=q;vu[i]=now();if(!deja||m.w){save();pousser()}if(!deja&&S.v==='accueil')liens();puce()}
else if(m.k==='ans'&&S.own[i]===q){vu[i]=now();recu(m)}}
const brancher=()=>{fin?.();up=false;if(N)fin=N.listen('soiree-'+S.code+'-u',recevoir,s=>{up=s;puce();if(s)pousser()})};
/* ---------- télécommande de l'animateur : canal secret, distinct de celui des tables ---------- */
let rcFin,rcVu=0,rcT,rcEnvoi=0,rcDit=new Set(),relier=false;
const secret=()=>Array.from(crypto.getRandomValues(new Uint8Array(20)),x=>'abcdefghijkmnpqrstuvwxyz23456789'[x%32]).join('');
const rcOn=()=>now()-rcVu<25000,rcLien=()=>new URL('animateur.html#'+S.rc,location.href.split('#')[0]).href;
function etatA(){const x=R.x,k=K(),e={n:now(),v:$('ouv').classList.contains('fin')?S.v:'ouverture',tel:S.tel,ser:S.ser,niv:S.niv,on:demo?S.t.length:enLigne(),demo,t:S.t.map(t=>[t.n,t.s]),h:S.hist.length,avis,mi,ph:R.ph,id:R.id,cle:R.id+R.ph+(R.first??''),j:Object.entries(G).map(([k,g])=>[k,g.n,reste(k,S.niv).length]),un:unite(1)};
if(S.g&&x){Object.assign(e,{g:G[S.g].n,gk:S.g,k,lv:x.n,pt:points(),b:actions(),num:R.num,r:x.r||'',nt:x.t||''});
e.q=S.g==='qui'?'':x.q;e.rep=rep(x);if(x.v)e.ex=[x.e,x.v,x.vr];if(R.o&&S.g!=='vf')e.o=R.o.map((o,i)=>[o,i===R.ok]);if(S.g==='qui')e.i=x.i.map((t,i)=>[t,i<R.i&&R.ph!=='cache']);
e.nb=k==='qcm'?Object.keys(R.ans).length:R.buzz.length;e.f=R.first!=null?S.t[R.first]?.n:'';e.file=R.ph==='premier'?R.buzz.slice(1,4).map(b=>S.t[b.i]?.n):[];e.pick=R.pick!=null?S.t[R.pick]?.n:'';
if(R.ph==='lire')e.l=R.at-now();if(R.ph==='go')e.l=R.fin-now();if(R.ph==='fin'&&R.res&&k==='qcm')e.ok=Object.keys(R.res).length;if(choisir())e.sel=[...sel]}return e}
function pousserA(ms=30){if(!N||!S.rc||!rcVu)return;if(rcT)return;rcT=setTimeout(()=>{rcT=0;rcEnvoi=now();N.send('traversee-'+S.rc+'-d',etatA(),2)},ms)}
const RC=['main','suite','rate','passer','autre','cartes','view','jouer','retour','niv','sel','annule','essaiM'];
function commande(m){if(!m||typeof m!=='object')return;const neuf=!rcOn();rcVu=now();
if(neuf){dire('Télécommande reliée.');if(relier){relier=false;dessiner()}else if(S.v==='accueil')dessiner()}
if(m.k!=='cmd')return pousserA();if(rcDit.has(m.c))return;rcDit.add(m.c);if(rcDit.size>200)rcDit=new Set([...rcDit].slice(-50));
if(m.a==='entrer'){entrer();return pousserA(60)}
if(m.a==='pts'){const p=Math.max(-100,Math.min(100,Math.round(+m.p)||0)),t=(Array.isArray(m.t)?m.t:[]).filter(i=>S.t[i]);if(p&&t.length){gain(Object.fromEntries(t.map(i=>[i,p])));dire(`${p>0?'+':''}${p} points : ${t.map(i=>S.t[i].n).join(', ')}`);dessiner();pousser()}return}
if(!RC.includes(m.a))return;if(['main','suite','rate','cartes','passer','autre'].includes(m.a)&&m.p!==R.id+R.ph+(R.first??''))return pousserA(); // appui parti avant un changement d'étape
const d={};if(typeof m.dk==='string')d.k=m.dk;if(Number.isInteger(m.di))d.i=m.di;if(m.a==='view'&&!['accueil','jeux','score','minuit'].includes(d.k)||m.a==='jouer'&&!G[d.k]||m.a==='niv'&&!NIV[d.i]||m.a==='sel'&&!S.t[d.i])return;
last=0;agir(m.a,d,true)}
const brancherA=()=>{rcFin?.();if(N&&S.rc)rcFin=N.listen('traversee-'+S.rc+'-u',commande,()=>{})};
const lien=()=>new URL('jouer.html?c='+S.code,location.href.split('#')[0]).href;

/* ---------- questions du 31 ---------- */
async function ouvrirSoir(c){const o=x=>Uint8Array.from(atob(x),y=>y.charCodeAt(0)),z=c.toUpperCase().replace(/[^A-Z0-9]/g,''),b=await crypto.subtle.importKey('raw',new TextEncoder().encode(z),'PBKDF2',false,['deriveKey']);
const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:o(SOIR.s),iterations:600000,hash:'SHA-256'},b,{name:'AES-GCM',length:256},false,['decrypt']);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:o(SOIR.i)},k,o(SOIR.d))))}
const raz=()=>{S.t.forEach(t=>t.s=0);S.hist=[];S.done[S.ser]=[];S.th=[];S.tire=[];R={ph:'rien'}};

/* ---------- affichage ---------- */
const niveaux=()=>`<div class="seg" role="group" aria-label="Difficulté">${NIV.map((n,i)=>`<button data-a="niv" data-i="${i}" aria-pressed="${S.niv===i}">${n}</button>`).join('')}</div>`;
const opts=()=>`<div class="opts ${S.g==='vf'?'vf':''} ${R.ph==='lire'?'att':''}">${R.o.map((o,i)=>`<div class="opt c${S.g==='vf'?[3,0][i]:i} ${R.ph==='fin'?i===R.ok?'oui':'non':''}">${S.g==='vf'?'':`<b>${'ABCD'[i]}</b>`}<span>${esc(o)}</span>${R.ph==='fin'&&S.tel?`<em>${Object.values(R.ans).filter(a=>a.a===i).length}</em>`:''}</div>`).join('')}</div>`;
const note=()=>`<p class="nt">${R.x.t&&!R.x.e?esc(R.x.t)+' ':''}<b>${esc(R.x.r||'')}</b></p>`;
function scene(){const x=R.x,p=R.ph,f=p==='fin',c=(a,b='')=>`<div class="cadre"><p class="scr">${a}</p>${b}</div>`,inf=`<p>${NIV[x.n]}, ${S.g==='qui'?'jusqu’à 40':points()} points</p>`;
if(p==='cache')return S.g==='mime'?c("Dos à l'écran !",`<p>Un joueur par table se retourne. Les autres miment, sans parler.</p>${inf}`):S.g==='defi'?c('Qui relève le défi ?',inf):c(S.g==='qui'?`Personnage ${R.num}`:`Question ${R.num}`,`${x.c?`<p class="doux">${x.c}</p>`:''}${inf}`);
if(p==='sens')return `<div class="sens">${S.g==='verset'?'':`${S.g==='qui'?'':`<p class="${S.g==='emo'?'emo':'qs'}">${esc(x.q)}</p>`}<p class="rep ${rep(x).length>60?'long':''}">${esc(rep(x))}</p>`}<p class="exp">${esc(x.e)}</p><blockquote class="${x.v.length>(S.g==="emo"?130:170)?'long':''}"><p>« ${esc(x.v)} »</p><cite>${esc(x.vr)}</cite></blockquote></div>`;
if(S.g==='quiz'||S.g==='vf')return `<h1 class="q">${esc(x.q)}</h1>${opts()}${f?note():''}`;
if(S.g==='emo')return `<div class="emo" role="img" aria-label="Énigme en emojis">${x.q}</div>${opts()}${f?note():''}`;
if(S.g==='verset')return `<h1 class="q">${esc(x.q)}</h1>${opts()}${f?note():''}`;
if(S.g==='micro')return `<h1 class="q">${esc(x.q)}</h1>${f?`<p class="rep ${x.a.length>60?'long':''}">${esc(x.a)}</p>${note()}`:''}`;
if(S.g==='qui')return `<div class="ind ${f?'pt':''}">${x.i.slice(0,f?4:R.i).map((t,i)=>`<p class="${!f&&i===R.i-1?'der':''}">${esc(t)}</p>`).join('')}</div>${f?`<p class="rep">${esc(x.a)}</p>${note()}`:''}`;
if(S.g==='mime')return p==='go'||f?`<p class="rep">${esc(x.q)}</p>`:`<h1 class="q">Qui a trouvé ?</h1><p class="rep">${esc(x.q)}</p>`;
return `${R.pick!=null?`<p class="rep">${nom(R.pick)}</p>`:''}<h1 class="q">${esc(x.q)}</h1>${f?`<p class="nt">${R.bon?'Défi réussi !':'Pas cette fois, on les applaudit quand même !'}</p>`:''}`}
function directHtml(){if(!R.x)return '';const k=K(),n=enLigne();
if(R.ph==='premier')return `<div class="mic"><b>${nom(R.first)}</b>au micro !</div>${R.buzz.length>1?`<p class="lead">Ensuite : ${R.buzz.slice(1,4).map(b=>nom(b.i)).join(', ')}</p>`:''}`;
if(R.ph==='lire')return `<p class="lead">Lisez bien. ${k==='buzz'?'Le buzzer s’ouvre':'Les réponses s’ouvrent'} pour tout le monde en même temps.</p>`;
if(!S.tel){return R.ph==='go'?`<p class="lead">${{qcm:S.g==='vf'?'Bras levés : vrai. Bras croisés : faux.':S.g==='quiz'?'Préparez votre carton.':'Levez A, B, C ou D.',buzz:'Levez la main pour répondre.',trouve:'Le joueur lève la main quand il a trouvé.'}[k]||''}</p>`:''}
if(k==='qcm'){const a=Object.entries(R.ans).sort((x,y)=>x[1].dt-y[1].dt);
if(R.ph==='fin')return R.top?.length?`<p class="lead">${(z=>`${z} ${unite(z)} sur ${Math.max(n,a.length)} ${z>1?'ont':'a'} trouvé`)(Object.keys(R.res).length)}. Les plus rapides :</p><ol class="pod">${R.top.map(x=>`<li>${x.r+1}. <b>${nom(x.i)}</b> ${sec(x.t*100)} <i>+${R.res[x.i]}</i></li>`).join('')}</ol>`:`<p class="lead">${a.length?'Personne n’a trouvé cette fois.':'Aucune réponse reçue.'}</p>`;
if(R.ph==='go'||R.ph==='stop')return `<p class="lead">${a.length} sur ${n} ${a.length>1?'ont':'a'} répondu</p>${a.length?`<ol class="pod">${a.slice(0,5).map(([i,x],k)=>`<li>${k+1}. <b>${nom(i)}</b> ${sec(x.dt)}</li>`).join('')}</ol>`:''}`}
if(k==='buzz'&&R.ph==='go')return `<p class="lead">Buzzez !</p>`;
if(k==='trouve'&&(R.ph==='go'||R.ph==='stop'))return `<p class="lead">${R.buzz.length} sur ${n} ${R.buzz.length>1?'ont':'a'} trouvé</p>${R.buzz.length?`<ol class="pod">${R.buzz.slice(0,6).map((b,i)=>`<li>${i+1}. <b>${nom(b.i)}</b></li>`).join('')}</ol>`:''}`;
return R.ph==='cache'&&!n&&k!=='defi'?`<p class="lead">Aucune table connectée. Affichez le code depuis l'accueil.</p>`:''}
const direct=()=>{const l=$('live');if(l)l.innerHTML=directHtml();pousserA(350)};
const grille=()=>`<div class="tab ${S.t.length<9?'gd':''}">${S.t.map((t,i)=>`<button data-a="sel" data-i="${i}" aria-pressed="${sel.has(i)}">${S.t.length<9?esc(t.n):i+1}</button>`).join('')}</div>`;
function jeu(){if(R.ph==='vide')return `<div class="sc"><div class="cadre"><p class="scr">${G[S.g].n}</p><p>${S.niv?`Toutes les questions du niveau ${NIV[S.niv].toLowerCase()} ont été jouées.`:'Toutes les questions ont été jouées.'}</p>${niveaux()}</div></div>`;
const x=R.x,cartes=choisir();
return `<div class="tete"><span><b>${G[S.g].n}</b>${R.ph==='cache'?'':` ${NIV[x.n].toLowerCase()}, ${points()} points`}</span><span class="chr" id="chr" style="flex:none"></span></div><div class="bar" id="bar"><div></div></div><div class="sc">${scene()}</div><div id="live" aria-live="polite">${directHtml()}</div>${cartes?`<div class="eq"><p class="lead">Qui a la bonne réponse ?</p>${grille()}</div>`:''}`}
function actions(){const p=R.ph,k=K();if(p==='vide'||!R.x)return {};
let m={cache:{trouve:'Afficher le mot',defi:`Tirer une ${unite(1)}`}[k]||(S.g==='qui'?'Premier indice':'Afficher la question'),pret:'Lancer le chrono',lire:'Ouvrir maintenant',go:S.g==='qui'&&R.i<4?'Indice suivant':'Arrêter',stop:k==='trouve'?sel.size?`Donner ${points()} points`:'Continuer':'Voir la réponse',fin:R.x.v?'Voir l’explication':k==='defi'||k==='trouve'?'Suivant':'Question suivante',sens:'Question suivante'}[p],a='main',f='';
if(p==='premier'){m=`Juste : +${points()}`;f='Faux'}if(p==='stop'&&k==='defi'){m=`Réussi : +${points()}`;f='Raté'}
if(p==='fin'&&!S.tel&&!R.donne&&(k==='qcm'||k==='buzz')&&sel.size){m=`Donner ${points()} points`;a='cartes'}
return {m,a,f,autre:p==='pret',passer:p!=='fin'&&p!=='sens',suite:p==='fin'&&!!R.x.v}}
const choisir=()=>!!R.x&&!S.tel&&(R.ph==='fin'&&(K()==='qcm'||K()==='buzz')&&!R.donne||R.ph==='stop'&&K()==='trouve');
function pied(){if(R.ph==='vide')return `<button data-a="view" data-k="jeux">Autres jeux</button><span></span><div></div>`;const b=actions(),g=`<button class="go" data-a="${b.a}">${b.m}</button>`;
return `<div><button data-a="view" data-k="jeux">Jeux</button></div>${b.f?`<div class="pair">${g}<button class="non" data-a="rate">${b.f}</button></div>`:g}<div>${b.autre?`<button data-a="autre">Autre ${unite(1)}</button>`:''}${b.passer?'<button data-a="passer">Passer</button>':''}${b.suite?'<button data-a="suite">Question suivante</button>':''}<button data-a="tiroir">Points</button></div>`}
function jeux(){return `<div class="jx"><h1 class="scr">Choisissez un jeu</h1>${niveaux()}</div><div class="jeux">${Object.entries(G).map(([k,g])=>`<button data-a="jouer" data-k="${k}"><span class="scr">${g.n}</span><small>${g.d}</small><i>${S.tel||g.m==='À table'?g.m:'Avec les cartons'}, ${reste(k,S.niv).length} à jouer</i></button>`).join('')}</div>`}
const bateau=(n,r)=>`<svg viewBox="0 0 60 58" aria-hidden="true"><path d="M30 0V38" stroke="#ffe2a0" stroke-width="2.5"/><path d="M33 2C52 9 55 24 54 35H33z" fill="${r?'#c3142d':'#fff8e8'}"/><path d="M27 7C15 13 9 25 8 35H27z" fill="${r?'#e2465a':'#c9d9fb'}"/><path d="M2 37H58C56 50 48 58 39 58H21C12 58 4 50 2 37z" fill="${r?'#ffe2a0':'#f3bd4d'}" stroke="#0b1a4c" stroke-width="1.5"/><text x="30" y="54">${n}</text></svg>`;
function score(){const r=S.t.map((t,i)=>({...t,i})).sort((a,b)=>b.s-a.s),tot=S.t.reduce((a,t)=>a+t.s,0),rg=x=>1+S.t.filter(t=>t.s>x.s).length,pc=Math.min(100,tot/but()*100);
return `<div class="tt"><h1 class="scr">${tot?'Cap sur 2027':'Tous à bord !'}</h1><ol class="pod">${tot?r.slice(0,5).map(x=>`<li>${rg(x)}. <b>${esc(x.n)}</b> <i>${x.s}</i></li>`).join(''):''}</ol></div>
<div class="mer" id="mer">${Decor.flot}<div class="rive a scr">2026<small>Reconnaissance</small></div><div class="rive b scr">2027<small>Espérance</small></div></div>
<div class="jauge"><span>${pc>=100?'Réussi tous ensemble :':'Ensemble :'} ${esc(S.gift)}</span><div role="img" aria-label="${Math.round(pc)} %"><i style="width:${pc}%"></i></div><span>${tot} / ${but()}</span></div>`}
function flotte(){const m=$('mer');if(!m)return;m.querySelectorAll('.bat').forEach(b=>b.remove());const W=m.clientWidth,H=m.clientHeight,n=S.t.length,b=Math.max(24,Math.min(84,W/8,H*.78/(1+(n-1)/3.7))),pas=n>1?Math.min((H*.8-b)/(n-1),b*1.25):0,y0=H*.185+(H*.8-b-pas*(n-1))/2,lab=n<9?Math.min(150,W*.26):8,top=Math.max(...S.t.map(t=>t.s)),mx=Math.max(100,top*1.08);
S.t.forEach((t,i)=>{const d=document.createElement('div');d.className='bat';const x1=10+Math.max(0,t.s)/mx*(W-b-lab-20);d.style.cssText=`width:${b}px;top:${y0+i*pas}px;left:${flotte.av?.[i]??10}px;z-index:${n-i+1}`;d.innerHTML=bateau(i+1,top>0&&t.s===top)+(n<9?`<span>${esc(t.n)} ${t.s}</span>`:'');m.append(d);requestAnimationFrame(()=>requestAnimationFrame(()=>d.style.left=x1+'px'));(flotte.nv=flotte.nv||[])[i]=x1});flotte.av=flotte.nv.slice(0,n)}
function accueil(){return `<div class="acc"><section><h1 class="scr">Préparez la traversée</h1>
<div class="duo"><label>Participants<input type="number" id="ppl" min="4" max="1000" inputmode="numeric" value="${S.ppl}"></label><label>Personnes par table<input type="number" id="per" min="2" max="30" inputmode="numeric" value="${S.per}"></label></div>
<div class="nb"><b>${S.t.length}</b><span>${unite(2)}</span><button data-a="moins" aria-label="Une de moins">−</button><button data-a="plus" aria-label="Une de plus">+</button></div>
<div class="lig"><span>Réponses</span><div class="seg"><button data-a="tel" data-i="1" aria-pressed="${S.tel}">Téléphones</button><button data-a="tel" data-i="0" aria-pressed="${!S.tel}">Cartons</button></div></div>
<div class="lig"><span>Questions</span><div class="seg"><button data-a="ser" data-k="essai" aria-pressed="${S.ser==='essai'}">Essai</button><button data-a="ser" data-k="soir" aria-pressed="${S.ser==='soir'}">Soirée du 31</button></div></div>
${saisie?`<div class="lig"><input id="cle" placeholder="Code de l'animateur" aria-label="Code de l'animateur" autocomplete="off" style="flex:1"><button class="go" data-a="cle">Valider</button></div>`:''}
${N?`<div class="lig"><span>Animateur</span><button data-a="relier">${rcOn()?"Téléphone relié":"Piloter avec mon téléphone"}</button></div>`:""}<button class="go" data-a="view" data-k="jeux" style="font-size:24px;min-height:60px">Choisir un jeu</button></section><section class="join" id="join">${rejoindre()}</section></div>`}
function rejoindre(){if(!S.tel)return `<p class="q" style="font-size:28px">On joue avec les cartons</p><p class="doux">Rouge A, bleu B, jaune C, vert D. Les tables voisines forment une équipe, et l'animateur donne les points.</p>`;
let q='';if(N){const z=qrcode(0,'M');z.addData(lien());z.make();q=`<div class="qr">${z.createSvgTag({scalable:true,margin:2})}</div><p>Un téléphone par table. Scannez, ou ouvrez<br><span class="url">${esc(lien().split('?')[0].replace(/^https?:\/\//,''))}</span></p><div class="code">${S.code}</div>`}
const on=S.t.map((_,i)=>i).filter(vivant);return q+`<p class="lead">${demo?`Essai : ${S.t.length} tables virtuelles`:on.length?`${on.length} sur ${S.t.length} à bord : ${on.map(i=>S.t[i].n.replace(/^Table /,'')).map(esc).join(', ')}`:'En attente des tables'}</p><div class="lig" style="justify-content:center"><button data-a="copier">Copier le lien des tables</button><button data-a="demo" aria-pressed="${demo}">${demo?"Arrêter l'essai":'Tables virtuelles'}</button></div>`}
const liens=()=>{const j=$('join');if(j)j.innerHTML=rejoindre()};
const regl=()=>`<div class="reg"><h1 class="scr" style="font-size:44px">Réglages</h1><div class="lig"><button data-a="snd" aria-pressed="${S.snd}">${S.snd?'Son activé':'Son coupé'}</button><button data-a="bonus" aria-pressed="${S.bonus}">${S.bonus?'Bonus de rapidité activé':'Bonus de rapidité coupé'}</button><button data-a="plein">Plein écran</button><button data-a="raz">${sure?'Appuyez encore pour confirmer':'Nouvelle partie (scores à zéro)'}</button></div><p class="doux">Avec le bonus, les trois tables les plus rapides gagnent 5, 3 et 1 points de plus. Sans lui, seule la bonne réponse compte.</p>
<label class="l">Récompense de toute la salle<input id="gift" maxlength="60" value="${esc(S.gift)}"></label><label class="l">Objectif de points de la salle<input id="goal" type="number" min="100" step="100" value="${but()}"></label><h2 class="scr">Noms des ${unite(2)}</h2><div class="noms">${S.t.map((t,i)=>`<input id="n${i}" data-n="${i}" maxlength="22" aria-label="Nom ${i+1}" value="${esc(t.n)}">`).join('')}</div></div>`;
let mi=0,essaiM=false;const minuitReel=()=>{const d=new Date();essaiM=false;mi=+new Date(d.getMonth()===0&&d.getDate()===1?d.getFullYear():d.getFullYear()+1,0,1)};
const an=()=>new Date(mi).getFullYear()+(essaiM&&new Date(mi).getMonth()===11?1:0);
function panneauRelier(){if(rcOn())return `<div role="dialog" aria-label="Télécommande"><p class="scr" style="font-size:32px">Votre téléphone est relié</p><p>Vous pouvez animer depuis la salle. Gardez cet écran ouvert.</p><div class="lig"><button class="go" data-a="relier">Fermer</button><button data-a="autreRc">Relier un autre téléphone</button></div></div>`;
const z=qrcode(0,'M');z.addData(rcLien());z.make();return `<div role="dialog" aria-label="Télécommande"><p class="scr" style="font-size:32px">Piloter avec mon téléphone</p><div class="lig" style="gap:24px"><div class="qr" style="width:min(100%,300px)">${z.createSvgTag({scalable:true,margin:2})}</div><div style="flex:1 1 240px;display:grid;gap:12px"><p>Scannez ce code avec le téléphone de l’animateur.</p><p class="doux">Faites-le avant l’arrivée des invités : ce code montre les réponses et donne la main sur le jeu. Il disparaît dès que votre téléphone est relié.</p><div class="lig"><button data-a="copierRc">Copier le lien</button><button data-a="relier">Fermer</button></div></div></div></div>`}
const minuit=()=>`<div class="min"><canvas id="cm"></canvas><p class="scr" id="mt" style="font-size:clamp(28px,calc(var(--u)*4),70px)"></p><div class="scr h" id="mh"></div><h1 class="scr" id="ma"></h1><p class="q" id="mv" style="font-size:clamp(18px,calc(var(--u)*2.6),44px);color:var(--ivoire)"></p></div>`;
const hms=d=>{const p=n=>String(n).padStart(2,'0'),h=Math.floor(d/3600);return (h?h+':':'')+(h?p(Math.floor(d/60)%60):Math.floor(d/60))+':'+p(d%60)};
function puce(){const c=$('chip');c.textContent=!S.tel?`${S.t.length} équipes`:demo?`${S.t.length} tables virtuelles`:N&&!up?'Connexion…':`${enLigne()} sur ${S.t.length} tables`;c.className=S.tel&&N&&!up&&!demo?'mal':''}
const NAV=[['jeux','Jeux'],['score','Classement'],['minuit','Minuit'],['regl','Réglages']];
function dessiner(){const m=$('main'),v=S.v,meme=m.dataset.v===v,y=m.scrollTop;m.dataset.v=v;$('nav').innerHTML=NAV.map(([k,n])=>`<button data-a="view" data-k="${k}" aria-pressed="${v===k||k==='jeux'&&v==='jeu'}">${n}</button>`).join('');puce();
if(v!=='score')flotte.av=null;m.innerHTML={accueil,jeux,jeu,score,minuit,regl}[v]();$('foot').innerHTML=v==='jeu'?pied():v==='minuit'?`<button data-a="essaiM">Essai de 10 s</button><span></span><button data-a="plein">Plein écran</button>`:v==='score'?`<div><button data-a="view" data-k="jeux">Jeux</button></div>${S.g&&R.x?'<button class="go" data-a="retour">Continuer le jeu</button>':'<span></span>'}<div><button data-a="tiroir">Points</button></div>`:'';
if(v==='score')flotte();if(v==='minuit')Decor.eclat($('cm'),false);m.scrollTop=meme?y:0;
const t=$('tiroir');t.hidden=!tir&&!relier;t.innerHTML=relier?panneauRelier():tir?`<div role="dialog" aria-label="Points à la main"><p class="scr" style="font-size:30px">Points à la main</p>${grille()}<div class="lig"><div class="seg">${[5,10,20,30].map(p=>`<button data-a="val" data-i="${p}" aria-pressed="${pts0===p}">${p}</button>`).join('')}</div><button class="go" data-a="ajout">Ajouter ${pts0}</button><button data-a="retire">Retirer ${pts0}</button><button data-a="annule" ${S.hist.length?'':'disabled'}>Annuler les derniers points</button><button data-a="tiroir">Fermer</button></div></div>`:'';battre();save()}
let dernier='';
function battre(){const t=now();if(!mi)minuitReel();
if(S.v==='jeu'||R.ph==='go'){ // horloge de la manche
if(R.ph==='lire'&&t>=R.at){ouvrir();dessiner();pousser();return}
if(R.ph==='go'&&t>=R.fin){son(330,.8);if(S.g==='qui'&&R.i<4&&!R.att){R.ph='stop';indice()}else fermer();dessiner();pousser();return}
const c=$('chr'),b=$('bar')?.firstChild;if(c){let l=0,d=1,x='';if(R.ph==='lire'){l=R.at-t;d=R.d0}else if(R.ph==='go'){l=R.fin-t;d=duree();const s=Math.ceil(l/1000);if(s<=5&&s!==dit){dit=s;son(620,.1)}}
else if(R.ph==='cache'||R.ph==='pret'){l=d=duree()}if(l>0)x=Math.ceil(l/1000);c.textContent=x;c.className='chr '+(R.ph==='go'?l<=5000?'vite':'':'att');b.style.transform=`scaleX(${Math.min(1,l/d)})`;$('bar').className='bar '+(R.ph==='go'?'':'att');$('bar').style.visibility=l>0?'':'hidden'}}
const r=Math.ceil((mi-t)/1000);if(!essaiM){const a=r>86400?`Minuit le 31 dans ${Math.floor(r/86400)} j ${Math.floor(r%86400/3600)} h`:r>0?'Minuit dans '+hms(r):'Bonne année !';if(a!==dernier)$('avant').textContent=dernier=a}
const h=$('mh');if(h){if(r>0){const s=r<=60?String(r):hms(r%86400);if(h.dataset.s!==s){h.dataset.s=s;h.innerHTML=[...s].map(x=>`<i class="${x===':'?'s':''}">${x}</i>`).join('');if(r<=10)son(520,.3)}$('mt').textContent=essaiM?'Essai du compte à rebours':(r>86400?`Encore ${Math.floor(r/86400)} jour${r>=172800?'s':''} et`:'Bientôt '+an());$('ma').textContent=$('mv').textContent=''}
else if(h.dataset.s!=='fin'){h.dataset.s='fin';h.innerHTML='';$('mt').textContent='';$('ma').textContent=`Bonne année ${an()} !`;$('mv').textContent='« Elles se renouvellent chaque matin. Oh ! que ta fidélité est grande ! » Lamentations 3.23';accord();Decor.eclat($('cm'),true)}}}

/* ---------- commandes ---------- */
const A={
view:d=>{if(joue()&&S.v==='jeu')return dire('Terminez ou passez d’abord la question en cours.');S.v=d.k;sure=0;saisie=false;essaiM=false;minuitReel()},
jouer:d=>{if(d.k!==S.g||!R.x||R.ph==='fin'||R.ph==='sens'){S.g=d.k;preparer()}S.v='jeu'},retour:()=>{S.v='jeu'},
niv:d=>{S.niv=+d.i;if(S.v==='jeu'||R.ph==='cache')preparer()},main:()=>{const p=R.ph;if(now()-last<450)return;last=now();principal()},suite,rate,passer,autre:piocher,
sel:d=>{const i=+d.i;sel.has(i)?sel.delete(i):sel.add(i)},cartes:()=>{gain(Object.fromEntries([...sel].map(i=>[i,points()])));sel.clear();R.donne=true;accord()},
tiroir:()=>{tir=!tir;if(K()!=='trouve')sel.clear()},val:d=>{pts0=+d.i},ajout:()=>{if(!sel.size)return dire(`Touchez d’abord une ${unite(1)}.`);gain(Object.fromEntries([...sel].map(i=>[i,pts0])));sel.clear();son(1047,.4)},retire:()=>{if(!sel.size)return dire(`Touchez d’abord une ${unite(1)}.`);gain(Object.fromEntries([...sel].map(i=>[i,-pts0])));sel.clear()},
annule:()=>{const h=S.hist.pop();for(const i in h||{})if(S.t[i])S.t[i].s-=h[i];dire('Derniers points annulés.')},
plus:()=>nb(S.t.length+1),moins:()=>nb(S.t.length-1),tel:d=>{const t=d.i==='1';if(t===S.tel)return;if(!t)N?.send('soiree-'+S.code+'-d',{...etat(),m:'off'});S.tel=t;demo=false;R={ph:'rien'};S.t.forEach(t=>t.c=false);parGens()},
ser:async d=>{if(d.k===S.ser)return;if(d.k==='essai'){S.ser='essai';DATA=ESSAI;saisie=false;raz();return}if(S.pw)return A.cle(null,S.pw);saisie=true;setTimeout(()=>$('cle')?.focus(),50)},
cle:async(d,c)=>{const v=c||$('cle')?.value||'';dire('Ouverture…');try{DATA=await ouvrirSoir(v);S.pw=v;S.ser='soir';saisie=false;demo=false;raz();dire('Questions du 31 ouvertes. Les scores repartent à zéro.')}catch(e){S.pw='';dire('Ce code ne correspond pas. Vérifiez-le et réessayez.')}},
demo:()=>{demo=!demo;if(!demo)raz();dire(demo?'Les tables virtuelles répondront toutes seules.':'Essai terminé, points effacés.')},
copier:()=>navigator.clipboard?.writeText(lien()).then(()=>dire('Lien des tables copié.'),()=>dire(lien())),
snd:()=>{S.snd=!S.snd},bonus:()=>{S.bonus=!S.bonus},raz:()=>{if(sure){raz();sure=0;dire('Nouvelle partie prête.')}else sure=1},
plein:()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch?.(()=>{})},
relier:()=>{relier=!relier;if(relier&&!S.rc){S.rc=secret();brancherA()}},autreRc:()=>{S.rc=secret();rcVu=0;brancherA()},copierRc:()=>navigator.clipboard?.writeText(rcLien()).then(()=>dire('Lien de l’animateur copié. Ne le partagez pas aux tables.'),()=>dire('La copie n’a pas marché, scannez le code.')),
essaiM:()=>{essaiM=true;mi=now()+10300;son(1,.01)}};
const agir=async(a,d,loin)=>{await A[a](d);dessiner();if(!loin)document.querySelector(a==='main'?'footer .go':`[data-a="${a}"]${d.i!=null?`[data-i="${d.i}"]`:''}${d.k?`[data-k="${d.k}"]`:''}`)?.focus({preventScroll:true});pousser()};
document.addEventListener('click',e=>{if(e.target===$('tiroir'))return agir(relier?'relier':'tiroir',{});const b=e.target.closest('[data-a]');if(b)agir(b.dataset.a,{...b.dataset})});
document.addEventListener('change',e=>{const t=e.target,v=t.value;if(t.dataset.n!=null){const i=+t.dataset.n;S.t[i].c=!!v.trim();S.t[i].n=v.trim()||defaut(i,S.t.length);t.value=S.t[i].n;save();return pousser()}
if(t.id==='gift')S.gift=v;if(t.id==='goal')S.goal=Math.max(100,+v||0);if(t.id==='ppl'||t.id==='per'){if(t.id==='ppl')S.ppl=Math.min(1000,Math.max(4,Math.round(+v)||225));else S.per=Math.min(30,Math.max(2,Math.round(+v)||10));parGens();const f=document.activeElement?.id;dessiner();$(f)?.focus();pousser()}save()});
/* clavier et télécommande de présentation */
document.addEventListener('keydown',e=>{if(e.target.id==='cle'&&e.key==='Enter')return agir('cle',{});if(!$('ouv').classList.contains('fin')){if([' ','Enter','PageDown','ArrowRight'].includes(e.key)){e.preventDefault();entrer()}return}
if(e.key==='Escape'&&relier)return agir('relier',{});if(e.key==='Escape'&&tir)return agir('tiroir',{});if(S.v!=='jeu'||tir||relier||/INPUT/.test(e.target.tagName)||e.repeat||e.ctrlKey||e.metaKey)return;if(['PageDown','ArrowRight'].includes(e.key)||[' ','Enter'].includes(e.key)&&!e.target.closest('button')){e.preventDefault();if(R.ph!=='vide')agir('main',{})}});
let stopE;const entrer=()=>{const o=$('ouv');if(o.classList.contains('fin'))return;o.classList.add('fin');try{sessionStorage.setItem('entre','1')}catch(e){}setTimeout(()=>{stopE?.();o.querySelector('.txt').remove()},800);navigator.wakeLock?.request('screen').catch(()=>{});pousserA(60)};
$('entrer').addEventListener('click',entrer);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){navigator.wakeLock?.request('screen').catch(()=>{});battre();pousser()}});
let tr;addEventListener('resize',()=>{clearTimeout(tr);tr=setTimeout(()=>{if(S.v==='score')flotte()},150)});
(async()=>{const o=$('ouv');o.insertAdjacentHTML('afterbegin',Decor.drap+Decor.flot);o.querySelector('.txt').insertAdjacentHTML('afterbegin',Decor.logo);let deja=0;try{deja=sessionStorage.getItem('entre')}catch(e){}if(deja){o.classList.add('fin');o.style.transition='none'}else stopE=Decor.eclat(o.querySelector('canvas'));
try{const a=JSON.parse(localStorage.getItem('traversee'));if(a)Object.assign(S,a)}catch(e){}for(const i in S.own)vu[i]=now();if(!S.t.length)parGens();
if(S.ser==='soir')try{DATA=await ouvrirSoir(S.pw)}catch(e){S.ser='essai'}
if(S.g&&S.v==='jeu')preparer();dessiner();brancher();brancherA();setInterval(battre,100);setInterval(()=>{puce();if(now()-envoi>8000)pousser();if(rcOn()&&now()-rcEnvoi>5000)pousserA()},2000)})();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
