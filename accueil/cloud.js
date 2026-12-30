// Version en ligne : relie l'appli à la liste partagée (Supabase). La liste et le code d'accès ne sont jamais dans ce dépôt.
{
const URL_='https://rscyrnckhxuisvasnzwy.supabase.co/rest/v1/rpc/',KEY='sb_publishable_fcL1QBqT1_2yintE7i3gPQ_DOcRIWc_';
const net=c=>String(c||'').toLowerCase().replace(/[^a-z0-9]/g,''),lit=k=>{try{return localStorage.getItem(k)}catch(e){return null}},met=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let code=net(location.hash.slice(1))||net(lit('a31code')),vers=0,docs={},charge=false,encours=null,lie=null;
const ec={},dit=x=>{if(x!==lie){lie=x;dispatchEvent(new CustomEvent('liaison',{detail:x}))}};
async function rpc(f,b){
  let r;try{r=await fetch(URL_+f,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(b),signal:AbortSignal.timeout?.(9000)})}catch(e){throw{code:'unavailable'}}
  if(!r.ok)throw{code:r.status==400?'invalid_argument':'unavailable'};
  const j=await r.json();if(!j.ok)throw{code:'revoked'};return j}
const emet=n=>(ec[n]||[]).forEach(f=>f({metadata:{fromCache:false},docs:Object.keys(docs).filter(p=>p.startsWith(n+'/')).map(p=>({id:p.slice(n.length+1),data:()=>docs[p]}))}));
function relit(){return encours||=(async()=>{
  if(!code)return porte();
  try{const j=await rpc('a31_lire',{p_code:code,p_depuis:vers}),tete=!charge;charge=true;met('a31code',code);
    for(const d of j.docs){docs[d.id]=d.data;vers=Math.max(vers,d.v)}
    ferme();dit(true);if(tete||j.docs.length){if(j.docs.length)met('a31copie',JSON.stringify(docs));emet('invites');emet('attente')}}
  catch(e){if(e.code=='revoked')return porte(code);dit(false);
    // Réseau coupé à l'ouverture : on repart de la dernière liste vue sur cet appareil.
    if(!charge&&lit('a31code')==code){try{const c=JSON.parse(lit('a31copie'));if(c){charge=true;docs=c;emet('invites');emet('attente');dit(true);dit(false)}}catch(x){}}}
})().finally(()=>encours=null)}
setInterval(()=>{if(!document.hidden)relit()},2500);
for(const e of['online','pageshow'])addEventListener(e,relit);document.addEventListener('visibilitychange',()=>{if(!document.hidden){relit();eveil()}});
const doc=p=>{const w=async d=>{await rpc('a31_ecrire',{p_code:code,p_id:p,p_patch:d});if(encours)await encours;await relit()};return{set:w,update:w}};
const db={doc,collection:n=>({onSnapshot(f){(ec[n]||=[]).push(f);if(charge)emet(n);else relit()}})};
const telecharge=async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)};
window.claude={use:async n=>n=='db'?db:n=='downloads'?{save:telecharge}:n=='user'?{can:async()=>true}:null,lien:()=>location.origin+location.pathname+'#'+code};
// Écran d'entrée : demandé seulement si le lien ne contient pas le code.
let pt=null;
function porte(faux){code='';if(pt){if(faux)pt.querySelector('p').textContent='Ce code n’est pas le bon.';return}
  pt=document.createElement('form');pt.id='porte';pt.innerHTML='<h2>Accueil du 31</h2><label for="cd">Code d’accès de l’équipe</label><input id="cd" autocomplete="off" autocapitalize="none" spellcheck="false" required><p role="alert"></p><button class="go">Entrer</button>';
  if(faux)pt.querySelector('p').textContent='Ce code n’est pas le bon.';
  pt.addEventListener('submit',e=>{e.preventDefault();e.stopPropagation();code=net(pt.querySelector('input').value);vers=0;docs={};charge=false;pt.querySelector('p').textContent='Vérification…';relit().then(()=>{if(pt&&code)pt.querySelector('p').textContent='Pas de réseau. Réessayez.'})});
  document.body.append(pt);if(!document.getElementById("ouv"))pt.querySelector("input").focus()}
function ferme(){if(pt){pt.remove();pt=null}}
addEventListener('hashchange',()=>{const c=net(location.hash.slice(1));if(c&&c!=code){code=c;vers=0;docs={};charge=false;relit()}});
// Garde l'écran allumé pendant l'accueil.
let veille=null;async function eveil(){if(document.hidden||veille&&!veille.released||!navigator.wakeLock)return;try{veille=await navigator.wakeLock.request('screen')}catch(e){}}
document.addEventListener('click',eveil);
navigator.serviceWorker?.register('sw.js').catch(()=>{});
// Installation. Sur iPhone, pas de manifeste : l'icône garde ainsi l'adresse complète, code compris.
if(!/iPhone|iPad|iPod/.test(navigator.userAgent)&&!(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)){const l=document.createElement('link');l.rel='manifest';l.href='manifest.json';document.head.append(l)}
addEventListener('beforeinstallprompt',e=>{const b=document.getElementById('entrer');if(!b||document.getElementById('installer'))return;e.preventDefault();
  const i=document.createElement('button');i.id='installer';i.type='button';i.textContent='Installer sur ce téléphone';i.style.cssText='min-height:48px;font-size:18px;padding:6px 22px;margin-top:0;background:#1a3182;animation:none';
  i.addEventListener('click',async()=>{try{await e.prompt()}catch(x){}i.remove()});b.after(i)});
}
