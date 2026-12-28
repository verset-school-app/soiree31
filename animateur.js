{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),now=()=>Date.now();
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}},NIV=['Progressif','Facile','Moyen','Difficile'];
let cle=location.hash.slice(1).replace(/[^a-z0-9]/g,'');if(cle)LS.set('s31rc',cle);else cle=LS.get('s31rc')||'';
let st=null,at=0,line=false,pts=false,sel=new Set(),val=10,att=0,avisN=0,tt,sf='';
const up=p=>Net.send('traversee-'+cle+'-u',p),dire=m=>{$('toast').textContent=m;clearTimeout(tt);tt=setTimeout(()=>$('toast').textContent='',3200)};
function ordre(a,x={}){navigator.vibrate?.(30);const c=Math.random().toString(36).slice(2,11);att=now();dessiner();up({k:'cmd',c,a,p:st.cle,...x}).then(ok=>{if(!ok){att=0;dire('Pas envoyé : vérifiez le réseau.');dessiner()}})}
function recu(s){if(!s||!Array.isArray(s.t)||st&&s.n<=st.n)return;const neuf=!st,ch=st&&(st.cle!==s.cle||st.v!==s.v);if(neuf||ch||s.n-att>1200)att=0;if(st&&!ch&&JSON.stringify(s.b)!==JSON.stringify(st.b))att=0;st=s;at=now();
if(s.avis?.m&&s.avis.n>avisN){if(!neuf)dire(s.avis.m);avisN=s.avis.n}dessiner()}
const classe=()=>st.t.map(([n,s],i)=>({n,s,i})).sort((a,b)=>b.s-a.s);
const grille=(a,on)=>`<div class="tab ${st.t.length<9?'gd':''}">${st.t.map(([n,s],i)=>`<button data-a="${a}" data-i="${i}" aria-pressed="${on.has(i)}" aria-label="${esc(n)}">${st.t.length<9?esc(n):i+1}<small>${s}</small></button>`).join('')}</div>`;
function jeu(){const s=st,p=s.ph;if(p==='vide'||!s.g)return '<p class="q">Toutes les questions de ce niveau ont été jouées.</p><p class="doux">Choisissez un autre jeu ou un autre niveau.</p>'+jeux();
let h=`<div class="inf"><span>${esc(s.g)}, ${NIV[s.lv].toLowerCase()}, ${s.pt} points</span><b id="chr"></b></div>`;
if(p==='premier')h+=`<div class="gros"><b>${esc(s.f)}</b>au micro${s.file.length?`<br>Ensuite : ${s.file.map(esc).join(', ')}`:''}</div>`;
if(s.pick&&s.k==='defi')h+=`<div class="gros"><b>${esc(s.pick)}</b></div>`;
if(s.q)h+=`<p class="${s.gk==='emo'?'emo':'q'}">${esc(s.q)}</p>`;
const x=p==='fin'||p==='sens'?s.ex:null;if(s.i&&p!=='sens')h+=`<div class="ch">${s.i.map(([t,v],i)=>`<p class="${v?'oui':''}">${i+1}. ${esc(t)}</p>`).join('')}</div>`;
if(s.o&&p!=='sens')h+=`<div class="ch">${s.o.map(([o,k],i)=>`<p class="${k?'oui':''}">${'ABCD'[i]}. ${esc(o)}</p>`).join('')}</div>`;
if(s.rep)h+=`<div class="rep"><small>${p==='sens'?'Affiché au grand écran':'Réponse, visible par vous seul'}</small><b>${esc(s.rep)}</b>${x?`<p>${esc(x[0])}</p><p class="v">« ${esc(x[1])} » <b>${esc(x[2])}</b></p>`:s.nt&&!s.ex||s.r?`<br>${esc([s.ex?'':s.nt,s.r].filter(Boolean).join(' '))}`:''}</div>`;
const n=s.nb,m=p==='cache'?'Pas encore affiché au grand écran':p==='lire'?'Les tables lisent, réponses bloquées':p==='fin'&&s.ok!=null?`${s.ok} bonne${s.ok>1?'s':''} réponse${s.ok>1?'s':''} sur ${n}`:s.tel&&(p==='go'||p==='stop')&&s.k==='qcm'?`${n} sur ${s.on} ${n>1?'ont':'a'} répondu`:s.tel&&(p==='go'||p==='stop')&&s.k==='trouve'?`${n} sur ${s.on} ${n>1?'ont':'a'} trouvé`:p==='go'&&s.k==='buzz'?(s.tel?'Buzzer ouvert':'Les tables lèvent la main'):'';
if(m)h+=`<p class="etat">${m}</p>`;if(s.sel)h+=`<p class="etat">Qui a la bonne réponse ?</p>${grille('sel',new Set(s.sel))}`;return h}
const jeux=()=>`<div class="seg" role="group" aria-label="Difficulté">${NIV.map((n,i)=>`<button data-a="niv" data-i="${i}" aria-pressed="${st.niv===i}">${n}</button>`).join('')}</div><div class="jx">${st.j.map(([k,n,c])=>`<button data-a="jouer" data-k="${k}"><span class="scr">${esc(n)}</span><small>${c} à jouer</small></button>`).join('')}</div>`;
const score=()=>{const c=classe();return `<p class="scr" style="font-size:30px">Classement</p><ol>${c.map(x=>`<li>${1+c.filter(y=>y.s>x.s).length}. <b>${esc(x.n)}</b><i>${x.s}</i></li>`).join('')}</ol>`};
const points=()=>`<p class="scr" style="font-size:28px">Points à la main</p><p class="doux">Touchez une ou plusieurs ${esc(st.un)}s, puis ajoutez ou retirez.</p>${grille('choix',sel)}<div class="seg">${[5,10,20,30].map(p=>`<button data-a="val" data-i="${p}" aria-pressed="${val===p}">${p}</button>`).join('')}</div>`;
const hms=d=>{d=Math.max(0,d);const p=n=>String(n).padStart(2,'0'),j=Math.floor(d/86400);return (j?j+' j ':'')+p(Math.floor(d%86400/3600))+':'+p(Math.floor(d/60)%60)+':'+p(d%60)};
function corps(){if(!cle)return '<p class="scr" style="font-size:36px">Télécommande</p><p>Sur le grand écran, ouvrez l’accueil du jeu, touchez « Piloter avec mon téléphone », puis scannez le code.</p>';
if(!st)return '<p class="scr" style="font-size:36px">Connexion au grand écran…</p><p class="doux">Le jeu doit être ouvert sur l’ordinateur. Si rien ne se passe, rescannez le code depuis l’accueil du jeu.</p>';
if(pts)return points();if(st.v==='ouverture')return '<p class="scr" style="font-size:36px">L’ouverture est à l’écran</p><p class="doux">Touchez « Entrer » quand tout le monde est prêt.</p>';
if(st.v==='jeu')return jeu();if(st.v==='score')return score();if(st.v==='minuit')return '<p class="scr" style="font-size:30px">Minuit dans</p><p class="q" id="mn" style="font-size:44px"></p><p class="doux">Le grand écran affiche le compte à rebours.</p>';return `<p class="scr" style="font-size:30px">Choisissez un jeu</p>${jeux()}`}
function bas(){if(!st)return '';const w=att&&now()-att<2500?'disabled':'',b=st.b||{};
if(pts)return `<div class="main"><button class="go" data-a="plus" ${sel.size?'':'disabled'}>Ajouter ${val}</button><button class="non" data-a="moins" ${sel.size?'':'disabled'}>Retirer ${val}</button></div><div class="sec"><button data-a="annule" ${st.h?'':'disabled'}>Annuler les derniers</button><button data-a="fermer">Fermer</button></div>`;
if(st.v==='ouverture')return `<div class="main"><button class="go" data-a="entrer" ${w}>Entrer</button></div>`;
if(st.v==='jeu'&&b.m)return `<div class="main"><button class="go" data-a="${b.a}" ${w}>${esc(b.m)}</button>${b.f?`<button class="non" data-a="rate" ${w}>${esc(b.f)}</button>`:''}</div><div class="sec">${b.autre?`<button data-a="autre" ${w}>Autre ${esc(st.un)}</button>`:''}${b.passer?`<button data-a="passer" ${w}>Passer</button>`:''}${b.suite?`<button data-a="suite" ${w}>Question suivante</button>`:''}<button data-a="points">Points</button></div>`;
if((st.v==='score'||st.v==='minuit')&&st.g)return `<div class="main"><button class="go" data-a="retour" ${w}>Continuer le jeu</button></div><div class="sec"><button data-a="points">Points</button></div>`;return ''}
let hm='',hf='',ht='';
function dessiner(){const t=`<div class="l1"><span class="scr">${st?'Animateur':'La Traversée'}</span><span>${st?`${st.tel?`${st.demo?st.t.length:st.on+' sur '+st.t.length} tables${st.demo?' virtuelles':''}`:`${st.t.length} équipes`}${st.ser==='soir'?', soirée du 31':', questions d’essai'}`:''}</span></div>${st&&st.v!=='ouverture'?`<nav>${[['jeux','Jeux'],['score','Classement'],['minuit','Minuit']].map(([k,n])=>`<button data-a="view" data-k="${k}" aria-pressed="${!pts&&(st.v===k||k==='jeux'&&['jeu','accueil'].includes(st.v))}">${n}</button>`).join('')}<button data-a="points" aria-pressed="${pts}">Points</button></nav>`:''}`;
if(t!==ht)$('top').innerHTML=ht=t;const h=corps(),f=bas();if(h!==hm){const y=$('m').scrollTop,k=st?(pts?'pts':st.v+st.id+(st.ph==='cache')+(st.ph==='sens')):'';$('m').innerHTML=hm=h;$('m').scrollTop=k===sf?y:0;sf=k}if(f!==hf)$('f').innerHTML=hf=f;
const net=!cle||!st&&line?'':!line?'Reconnexion en cours…':now()-at>14000?'Le grand écran ne répond pas. L’ordinateur est-il allumé ?':'';if($('net').textContent!==net)$('net').textContent=net;horloge()}
function horloge(){const c=$('chr');if(c){const l=st&&st.l!=null&&['lire','go'].includes(st.ph)?Math.max(0,Math.ceil((st.l-(now()-at))/1000)):'';if(c.textContent!==String(l))c.textContent=l}const m=$('mn');if(m)m.textContent=hms(Math.ceil((st.mi-now())/1000))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||!st)return;const a=b.dataset.a,i=b.dataset.i!=null?+b.dataset.i:null,k=b.dataset.k;navigator.wakeLock?.request('screen').catch(()=>{});
if(a==='points'){pts=!pts;sel.clear();return dessiner()}if(a==='fermer'){pts=false;return dessiner()}if(a==='val'){val=i;return dessiner()}if(a==='choix'){sel.has(i)?sel.delete(i):sel.add(i);return dessiner()}
if(a==='plus'||a==='moins'){ordre('pts',{t:[...sel],p:a==='plus'?val:-val});sel.clear();return dessiner()}
if(a==='view')pts=false;ordre(a,{...(k?{dk:k}:{}),...(i!=null?{di:i}:{})})});
const salut=()=>up({k:'hi'});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&cle){salut();navigator.wakeLock?.request('screen').catch(()=>{})}});
addEventListener('hashchange',()=>location.reload());
if(cle){if(location.hash)history.replaceState(null,'',location.pathname);Net.listen('traversee-'+cle+'-d',recu,s=>{line=s;if(s)salut();dessiner()});setInterval(()=>{if(line&&!document.hidden)salut()},9000);setInterval(()=>{if(st)dessiner()},250)}
dessiner();if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
