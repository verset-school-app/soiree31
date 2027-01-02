// Le jeu acheté : ses questions arrivent de la base, puis restent sur l'ordinateur pour tenir sans Internet.
const JB={max:40,p:null,t:null,S:null,dit:new Set()};let ESSAI={};
JB.rpc=async(f,a)=>{const r=await fetch('https://rscyrnckhxuisvasnzwy.supabase.co/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:'sb_publishable_fcL1QBqT1_2yintE7i3gPQ_DOcRIWc_','Content-Type':'application/json'},body:JSON.stringify(a),signal:AbortSignal.timeout?.(10000)});const t=await r.text(),d=t?JSON.parse(t):null;if(!r.ok)throw Object.assign(Error(d?.message||'erreur'),{code:d?.code==='P0001'?d.message:''});return d};
JB.cle=()=>'jbj-'+JB.p.id;
JB.union=(l,g)=>{const S=JB.S,d=new Set(S.done.essai),non=new Set(S.refait||[]);const jeu={};for(const k in ESSAI)for(const x of ESSAI[k])jeu[x.k]=k;l.forEach(k=>{if(jeu[k]&&!non.has(jeu[k]))d.add(k)});S.done.essai=[...d]};
JB.init=(S,FAM,PLUS,nb,neuf)=>{JB.S=S;const p=JB.p;S.egl=p.nom;if(S.eq0!==p.equipes){S.eq0=p.equipes;nb(p.equipes)}PLUS.length=0;
if(p.formule==='petite'){FAM[0][1]=['quiz','vf','emo','verset','qui','micro'];FAM[1][1]=['mime','defi']}
if(p.perso.length)FAM.unshift(['Votre fête',['perso']]);JB.union(p.joues);if(neuf)JB.union(p.ici);p.ici.forEach(k=>JB.dit.add(k));
let va=false;setInterval(async()=>{const l=S.done.essai.filter(k=>!JB.dit.has(k)&&!k.startsWith('perso')&&!p.joues.includes(k));if(!l.length||va||!navigator.onLine)return;va=true;try{await JB.rpc('jb_joue',{t:JB.t,ks:l});l.forEach(k=>JB.dit.add(k))}catch(e){}va=false},4000)};
JB.raz=()=>{JB.dit.clear();JB.S.refait=[];JB.rpc('jb_rejouer',{t:JB.t}).catch(()=>{});return [...JB.p.joues]};
(async()=>{const g=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){return null}};
const m=/^#([0-9a-f]{32})$/.exec(location.hash);JB.t=m?m[1]:g('jbjeu');if(m)history.replaceState(null,'',location.pathname);
const dit=(h,b)=>{document.getElementById('etat').innerHTML=h;document.getElementById('etat').className='etat non';if(b)document.getElementById('etat').insertAdjacentHTML('beforeend',b)};
let garde=null;try{const x=JSON.parse(g('jbpack'));if(x&&x.t===JB.t)garde=x.p}catch(e){}
if(!JB.t)return dit('Ce jeu s’ouvre avec votre code.','<a class="go" href="../ouvrir/">Taper mon code</a>');
for(let i=0;i<2&&!JB.p;i++)try{JB.p=await JB.rpc('jb_jeu',{t:JB.t})}catch(e){if(e.code)return dit(e.code==='terminee'?'L’accès à ce jeu est terminé. Merci d’avoir joué !':'Ce lien n’est pas reconnu.','<a class="go" href="../ouvrir/">Taper mon code</a>');if(garde)break}
if(!JB.p)JB.p=garde;if(!JB.p)return dit('Pas de connexion. Vérifiez Internet.','<button class="go" onclick="location.reload()">Réessayer</button>');
g('jbjeu',JB.t);g('jbpack',JSON.stringify({t:JB.t,p:JB.p}));
ESSAI={...JB.p.contenu};if(JB.p.perso.length)ESSAI.perso=JB.p.perso.map(x=>({...x,r:x.par?`Question de ${x.par}`:''}));if(JB.p.formule==='petite')JB.max=8;
const s=document.createElement('script');s.src='app.js?v=0102210145';s.onload=()=>{document.getElementById('etat').remove();document.getElementById('entrer').hidden=false};document.body.append(s)})();
