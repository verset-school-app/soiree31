{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),now=()=>Date.now();
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
let id=LS.get('jbid');if(!id)LS.set('jbid',id=Math.random().toString(36).slice(2,10));
const code=(new URLSearchParams(location.search).get('c')||'').toUpperCase().replace(/[^A-Z]/g,'').slice(0,4),NIV=['','facile','moyen','difficile'];
let i=null,st=null,line=false,at=0,env={},msg='',force=null,dem=0,key='',H={};
const up=p=>Net.send('joubams-'+code+'-u',{id,i,...p}),hi=(f,w)=>{dem=now();return up({k:'hi',f,w})},moi=()=>st&&i!=null&&st.own[i]===id;
/* Horloge locale : les réponses s'ouvrent à l'heure annoncée d'avance, donc au même moment sur tous les téléphones. */
function phase(){if(!st)return '';if(st.m==='lire'&&H.r===st.r&&now()>=H.o)return 'go';if(st.m==='go'&&H.f&&now()>=H.f+400)return 'stop';return st.m}
function recu(s){if(!s||!Array.isArray(s.t)||st&&s.n<=st.n)return;const av=phase(),r0=st?.r;st=s;at=now();
if(s.m==='lire'&&(H.r!==s.r||!H.ouvert))H={r:s.r,o:at+s.lo,f:s.d?at+s.lo+s.d:0,d0:Math.max(s.lo,H.r===s.r?H.d0:0),b:0};
if(s.m==='go'&&!(H.r===s.r&&av==='go'&&r0===s.r&&H.ouvert))H={r:s.r,o:at,b:s.e,f:s.l?at+s.l:0,ouvert:1};
if(i!=null&&!s.t[i])i=null;
if(i!=null&&s.own[i]&&s.own[i]!==id&&now()-dem<9000&&dem){msg=`${s.t[i]} a déjà un téléphone.`;force=i;i=null;dem=0}
else if(i!=null&&s.own[i]!==id&&now()-dem>3000)hi();dessiner()}
function entrer(){const k=LS.get('jbt'+code);i=k===null?null:+k;Net.listen('joubams-'+code+'-d',recu,x=>{line=x;if(x)i!=null?hi(0,1):up({k:'hi',i:-1});dessiner()})}
function repondre(a){if(!moi()||phase()!=='go'||env.r===st.r)return;H.ouvert=1;const p={k:'ans',r:st.r,a,dt:Math.round((H.b||0)+now()-H.o)};env={r:st.r,a};navigator.vibrate?.(40);up(p);
for(const ms of[1800,4500])setTimeout(()=>{if(env.r===p.r&&st.r===p.r&&['go','lire'].includes(st.m))up(p)},ms);dessiner()}
const gn=()=>st.es?'':' +'+st.res[i];
function corps(){
if(!code)return ['<h1 class="scr">Bienvenue !</h1><p class="doux">Tapez les 4 lettres affichées sur le grand écran.</p><input id="c" maxlength="4" autocomplete="off" autocapitalize="characters" aria-label="Code"><button class="go" data-a="code">Entrer</button>','code'];
if(!st)return [`<h1>Connexion à la soirée…</h1><p class="doux">Code ${code}. Le grand écran doit être ouvert.</p><button data-a="autre">Changer de code</button>`,'att'];
if(st.m==='vieux')return ['<h1 class="scr">Nouveau départ !</h1><p class="q">Scannez le nouveau code du grand écran.</p><button class="go" data-a="autre">Taper le code</button>','vx'];
if(st.m==='off')return ['<h1>On joue avec les cartons</h1><p class="doux">Posez le téléphone et regardez le grand écran.</p>','off'];
if(i==null)return [`<h1 class="scr">Quelle est votre table ?</h1>${msg?`<p class="or">${esc(msg)}</p><button class="go" data-a="force">Utiliser quand même ce téléphone</button>`:`<p class="doux">${st.eg?esc(st.eg)+'. ':''}Un seul téléphone par table.</p>`}<div class="grid">${st.t.map((n,k)=>`<button data-a="table" data-i="${k}" class="${st.own[k]?'pris':''}">${esc(n)}</button>`).join('')}</div>`,'ch'+st.t.join()+Object.keys(st.own)+msg];
if(!moi())return ['<h1>Un instant…</h1><p class="doux">Votre table se relie.</p>','in'];
const p=phase(),fait=env.r===st.r;
if(p==='wait')return ['<h1 class="scr">Vous êtes prêts !</h1><p class="doux">Regardez le grand écran. Les questions arriveront ici toutes seules.</p>','w'];
if(p==='regle')return [`<h1 class="scr">${esc(st.g)}</h1><ol class="suite">${st.rg.map(t=>`<li>${esc(t)}</li>`).join('')}</ol><p class="doux">La règle est aussi au grand écran.</p>`,'rg'+st.r];
if(p==='voir')return st.res?.[i]?[`<h1 class="or">BAM !${gn()}</h1>`,'vb'+st.r]:[`<h1 class="scr">${esc(st.ti||st.g)}</h1><p class="doux">${esc(st.ru||'Tout se passe dans la salle !')}</p>`,'v'+st.ti];
if(p==='cache')return [`<h1 class="scr">${esc(st.g)}</h1>${st.enf?'<p class="enf"><b>Aux enfants de jouer !</b>Le plus jeune de la table tient le téléphone. Les adultes ne soufflent pas.</p>':''}<p class="or">${st.es?'Essai, sans points':(st.neu||st.enf?'':`Niveau ${NIV[st.lv]}, `)+`${st.pt} point${st.pt>1?'s':''}`}</p><p class="doux">${st.k==='trouve'?'Le joueur tourne le dos à l’écran. Les autres se préparent à mimer.':st.k==='buzz'&&st.neu?'Tenez-vous prêts, le buzzer va s’ouvrir.':'Tenez-vous prêts, la question arrive.'}</p>`,'c'+st.r];
if(p==='sens'){const[a,e,v,r]=st.ex;return [`<div class="sens">${a?`<h1 class="or">${esc(a)}</h1>`:''}<p>${esc(e)}</p>${v?`<blockquote><p>« ${esc(v)} »</p><cite>${esc(r)}</cite></blockquote>`:''}</div>`,'s'+st.r]}
const bar=!st.d?'':`<div class="bar ${p==='lire'?'att':''}"><div id="bar"></div></div>`,ti=st.g==='Emojis'?`<p class="emo">${Decor.emo(st.q)}</p>`:st.q?`<p class="q">${esc(st.q)}</p>`:'';
if(st.k==='qcm'){const f=p==='fin',vf=st.g==='Vrai ou faux',mj=st.neu,ok=k=>k===st.ok||st.ok===9,g=f&&st.res[i];
return [`${f?`<h1 class="or">${g?`BAM !${gn()}`:fait?'Pas cette fois':'Pas de réponse'}</h1>`:bar}${f?'':ti}<div class="o ${vf?'vf':''} ${p==='lire'?'att':''}">${st.o.map((o,k)=>`<button data-a="rep" data-i="${k}" class="c${vf?[3,0][k]:k} ${f?ok(k)?'moi':'':fait&&env.a===k?'moi':''}" ${fait||p!=='go'?'disabled':''}>${vf?'':`<b>${'ABCD'[k]}</b>`}${esc(o)}</button>`).join('')}</div><p class="doux">${f?mj?'Le choix de la majorité est entouré.':g?'Belle réponse !':'La bonne réponse est entourée.':p==='lire'?'Lisez bien, les réponses s’ouvrent dans un instant…':fait&&mj?'Choix envoyé. Suspense…':fait?'Réponse envoyée !':p==='go'?'Votre première réponse compte.':'Terminé, regardez l’écran.'}</p>`,'q'+st.r+p+fait]}
if(st.k==='ord'){const f=p==='fin',c=ordre();if(f)return [`<h1 class="or">${st.res[i]?`BAM !${gn()}`:fait?'Pas cette fois':'Pas de réponse'}</h1><ol class="suite">${st.bon.map(o=>`<li>${esc(o)}</li>`).join('')}</ol>`,'of'+st.r];
const a=fait?env.a:c;return [`${bar}${ti}<div class="o ${p==='lire'?'att':''}">${st.o.map((o,k)=>`<button data-a="ord" data-i="${k}" class="c${k} ${a.includes(k)?'moi':''}" ${fait||p!=='go'?'disabled':''}><b>${a.includes(k)?a.indexOf(k)+1:''}</b>${esc(o)}</button>`).join('')}</div>${p==='go'&&!fait?`<button class="go" data-a="envoi" ${c.length<4?'disabled':''}>Envoyer l’ordre</button>`:''}<p class="doux">${p==='lire'?'Lisez bien, la réponse s’ouvre dans un instant…':fait?'Réponse envoyée !':p==='go'?'Touchez les étapes dans l’ordre. Touchez encore pour enlever.':'Terminé, regardez l’écran.'}</p>`,'o'+st.r+p+fait+a]}
if(st.k==='num'&&p!=='fin')return [`${bar}${ti}<input id="num" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="7" autocomplete="off" aria-label="Votre nombre" value="${fait?env.a:''}" ${fait||p!=='go'?'disabled':''}><button class="go" data-a="envoi" ${fait||p!=='go'?'disabled':''}>${fait?'Envoyé !':'Envoyer'}</button><p class="doux">${p==='lire'?'Lisez bien, la réponse s’ouvre dans un instant…':fait?'Réponse envoyée !':p==='go'?`Votre estimation, en ${esc(st.u)}.`:'Terminé, regardez l’écran.'}</p>`,'n'+st.r+p+fait];
if(p==='fin')return [`<h1 class="or">${st.res[i]?`BAM !${gn()}`:st.rep?'La réponse':'Regardez le grand écran'}</h1>${st.rep?`<p class="q">${esc(st.rep)}</p>`:''}`,'f'+st.r];
if(st.k==='buzz'){if(p==='premier'&&st.f===i)return ['<h1 class="scr">À vous !</h1><p class="q">Répondez au micro.</p>','m'+st.r];
if(st.out.includes(i))return ['<h1>Pas cette fois</h1><p class="doux">Les autres tables tentent leur chance.</p>','o'+st.r];
if(p==='premier')return [`<h1>${esc(st.t[st.f])} a buzzé en premier</h1><p class="doux">Restez prêts : si c’est faux, le buzzer peut se rouvrir.</p>`,'p'+st.r+st.f]}
return [`${bar}${ti}<button class="buzz" data-a="rep" data-i="0" ${fait||p!=='go'?'disabled':''}>${p==='lire'?st.neu?'Prêts ?':'Lisez…':p!=='go'?'Terminé':fait?'Envoyé !':st.k==='trouve'?'Trouvé !':'Buzz !'}</button>${st.k==='trouve'?'<p class="doux">Ce mot ne s’affiche qu’au grand écran.</p>':''}`,'z'+st.r+p+fait]}
/* Dans l'ordre : étapes déjà touchées ; Le juste nombre : ce qui est tapé part tout seul à la fin du temps */
let ord={r:'',l:[]};const ordre=()=>{if(ord.r!==st.r)ord={r:st.r,l:[]};return ord.l};
const nombre=()=>{const v=($('num')?.value||'').replace(/\D/g,'');return v===''?null:+v};
function dessiner(){const[h,k]=corps();if(k!==key){const f=document.activeElement?.id==='c';key=k;$('m').innerHTML=h;$('m').scrollTop=0;if(f)$('c')?.focus()}
const net=code&&!line&&st?'Reconnexion en cours…':st&&now()-at>26000?'Le grand écran ne répond pas pour l’instant.':'';if($('net').textContent!==net)$('net').textContent=net;
const s=moi()?st.sc[i]:0,rg=moi()?1+st.sc.filter(x=>x>s).length:0,t=moi()?`<span><b>${esc(st.t[i])}</b><span>${s} point${s>1?'s':''}${s>0?`, ${rg}${rg>1?'e':'re'} place`:''}</span></span><button data-a="partir">Changer</button>`:'<span class="scr" style="font-size:26px">Joubam</span>';if($('top').dataset.h!==t){$('top').dataset.h=t;$('top').innerHTML=t}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,n=+b.dataset.i;
if(a==='code'){const v=$('c').value.toUpperCase().replace(/[^A-Z]/g,'');if(v.length===4)location.search='?c='+v;return}
if(a==='autre'){location.search='';return}if(a==='rep')return repondre(n);if(a==='ord'){const l=ordre();l.includes(n)?l.splice(l.indexOf(n),1):l.push(n);return dessiner()}if(a==='envoi'){if(st.k==='num'){const v=nombre();return v==null?$('num').focus():repondre(v)}return ordre().length===4&&repondre([...ordre()])}
if(a==='table'||a==='force'){const f=a==='force'?1:0;i=f?force:n;msg='';LS.set('jbt'+code,i);hi(f,1);Net.eveil();const j=i;setTimeout(()=>{if(i===j&&!moi())hi(f,1)},2500)}
if(a==='partir'){i=null;msg=''}dessiner()});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='c')document.querySelector('[data-a=code]').click();if(e.key==='Enter'&&e.target.id==='num')document.querySelector('[data-a=envoi]').click()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&code){if(i!=null)hi(0,1);Net.eveil()}});
setInterval(()=>{if(!st)return;const p=phase();if(p==='go'&&st.k==='num'&&env.r!==st.r&&H.f&&H.f-now()<250&&moi()){const v=nombre();if(v!=null)repondre(v)}if(p!=='wait')dessiner();const b=$('bar');if(b){const t=now(),v=p==='lire'?(H.o-t)/(H.d0||1):p==='go'?H.f?(H.f-t)/st.d:0:0;b.style.transform=`scaleX(${Math.max(0,Math.min(1,v))})`}},80);
setInterval(()=>{if(i!=null&&line)hi();dessiner()},20000);
const o=$('ouv');o.insertAdjacentHTML('afterbegin',Decor.drap+Decor.flot);o.querySelector('.txt').insertAdjacentHTML('afterbegin',Decor.logo);const s=Decor.eclat(o.querySelector('canvas'));const ferme=()=>{o.classList.add('fin');setTimeout(()=>{s();o.remove()},750)};o.addEventListener('click',ferme);setTimeout(ferme,LS.get('jbt'+code)===null?3000:1200);
if(code)entrer();dessiner();if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
