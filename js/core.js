/* Outils communs à toutes les matières */
const pyr='<svg viewBox="0 0 220 170" width="220" role="img" aria-label="Pyramide à base carrée et sa hauteur"><path d="M110 15 L30 135 L150 150 L190 115 M110 15 L150 150 M110 15 L190 115"/><path class="d" d="M30 135 L70 100 L190 115 M70 100 L110 15"/><path class="d h" d="M110 15 V125"/><text x="115" y="90">h</text><text x="80" y="166">base</text></svg>';
const cone='<svg viewBox="0 0 220 170" width="220" role="img" aria-label="Cône de révolution, rayon et hauteur"><path d="M40 135 L110 15 L180 135 C180 162 40 162 40 135"/><path class="d" d="M40 135 C40 110 180 110 180 135"/><path class="d h" d="M110 15 V135 H180"/><text x="115" y="85">h</text><text x="142" y="130">r</text></svg>';
/* ---------- Outils ---------- */
const M='−',NB='\u00a0';
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const num=n=>{n=Math.round(n*100)/100;if(n===0)n=0;const neg=n<0;const [ip,dp]=Math.abs(n).toString().split('.');return (neg?M:'')+ip.replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+(dp?','+dp:'')};
const par=n=>n<0?'('+num(n)+')':num(n);
/* polynôme p = [coef de v², coef de v, constante] */
const T=(c,k,v)=>{const a=Math.abs(c);return k===0?String(a):(a===1?'':a)+(k===2?v+'²':v)};
const poly=(p,v='x')=>{let s='';for(const k of [2,1,0]){const c=p[2-k];if(!c)continue;const t=T(c,k,v);s+=s?(c<0?' '+M+' ':' + ')+t:(c<0?M:'')+t}return s||'0'};
const ev=(p,x)=>p[0]*x*x+p[1]*x+p[2];
const sub=(p,x)=>{const sx=par(x);let s='';for(const k of [2,1,0]){const c=p[2-k];if(!c)continue;const a=Math.abs(c);const t=k===0?String(a):(a===1?'':a+' × ')+sx+(k===2?'²':'');s+=s?(c<0?' '+M+' ':' + ')+t:(c<0?M:'')+t}return s};
const ex=(ts,v='x')=>{let s='';ts.forEach(([c,k],i)=>{const t=T(c,k,v);s+=i?(c<0?' '+M+' ':' + ')+t:(c<0?M:'')+t});return s};
const red=ts=>{const p=[0,0,0];ts.forEach(([c,k])=>{p[2-k]+=c});return p};
const U=(n,u)=>num(n)+NB+u, vol=n=>U(n,'cm³'), PI=n=>num(n)+'π'+NB+'cm³';
/* options : la bonne réponse est toujours en première position, mélangée à l'affichage */
/* CURMIS : étiquettes d'erreurs-types du générateur en cours (voir erreurs.js), alignées sur la liste errs */
let CURMIS=null;
const lbl=i=>CURMIS&&CURMIS[i]||null;
const W_SIGNE='Erreur de signe : vérifie la règle des signes et le sens de ton calcul.',W_UNITE='Petite erreur de calcul (à une ou deux unités près) : refais l’opération étape par étape.';
function nOpts(ans,errs,f=num,pos=false){const r=x=>Math.round(x*100)/100;const seen=new Set([r(ans)]);const out=[],tg={};
 const cand=[...errs.map((e,i)=>[e,lbl(i)]),[-ans,W_SIGNE],[ans+1,W_UNITE],[ans-1,W_UNITE],[ans*2,null],[ans+2,W_UNITE],[ans-2,W_UNITE],[ans+10,null],[ans-10,null]];
 for(const [e,w] of cand){const k=r(e);if(!Number.isFinite(k)||seen.has(k)||(pos&&k<=0))continue;seen.add(k);out.push(k);if(w)tg[f(k)]=w;if(out.length===3)break}
 const res=[f(ans),...out.map(f)];res.tags=tg;return res}
function pOpts(ans,errs,v='x'){const key=p=>p.join();const seen=new Set([key(ans)]);const out=[],tg={};
 const tw=[[0,1,0],[0,0,1],[0,0,-1],[0,-1,0],[1,0,0],[0,2,0],[0,0,2]].map(t=>ans.map((x,i)=>x+t[i]));
 const cand=[...errs.map((p,i)=>[p,lbl(i)]),...tw.map(p=>[p,null]),[ans.map(x=>-x),null]];
 for(const [p,w] of cand){const k=key(p);if(seen.has(k))continue;seen.add(k);out.push(p);if(w)tg[poly(p,v)]=w;if(out.length===3)break}
 const res=[poly(ans,v),...out.map(p=>poly(p,v))];res.tags=tg;return res}
function sOpts(ans,errs){const seen=new Set([ans]);const out=[],tg={};errs.forEach((e,i)=>{if(out.length>=3||seen.has(e))return;seen.add(e);out.push(e);const w=lbl(i);if(w)tg[e]=w});const res=[ans,...out];res.tags=tg;return res}
const LET=['x','x','x','a','n','t'];


/* ---------- Matières et chapitres ---------- */
/* Une matière regroupe des chapitres ; les chapitres sont rangés dans des tableaux communs (DATA, LS, PIEGE, CH, POOLS) */
const SUBJECTS=[{name:'Mathématiques',ch:[]},{name:'SVT',ch:[]},{name:'Physique-chimie',ch:[]}];
function addChapter(si,o){const k=CH.length;CH.push(o.name);DATA.push({cours:o.cours});LS.push(o.lessons);PIEGE.push(o.piege);POOLS.push(o.pool);SUBJECTS[si].ch.push(k);return k}

/* ---------- Outils : exposants, fractions, décimaux ---------- */
const sup=n=>String(n).replace(/-/g,'⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const pw=(b,e)=>b+sup(e);
const lcm=(a,b)=>a/gcd(a,b)*b;
const rr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return[n/g,d/g]};
const radd=(a,b)=>rr(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const rsub=(a,b)=>rr(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const rmul=(a,b)=>rr(a[0]*b[0],a[1]*b[1]);
const rdiv=(a,b)=>rr(a[0]*b[1],a[1]*b[0]);
const fs=a=>a[1]===1?num(a[0]):(a[0]<0?M:'')+Math.abs(a[0])+'/'+a[1];
const feq=(a,b)=>a[0]*b[1]===b[0]*a[1];
/* options pour une réponse fraction : ans et errs sont des [numérateur, dénominateur] ; allowEq autorise une fraction de même valeur (forme non simplifiée) */
function fOpts(ans,errs,allowEq=false){const seen=new Set([fs(ans)]);const out=[],tg={};
 const extra=[[ans[0]+1,ans[1]],[ans[0],ans[1]+1],[ans[0]-1,ans[1]],[ans[0],ans[1]+2],[ans[0]+2,ans[1]],[ans[1],ans[0]],[ans[0]*2,ans[1]+1],[ans[0]+3,ans[1]]];
 for(const [f,w] of [...errs.map((e,i)=>[e,lbl(i)]),...extra.map(e=>[e,null])]){if(!f[1]||f[1]<0||!Number.isInteger(f[0])||!Number.isInteger(f[1]))continue;if(!allowEq&&feq(f,ans))continue;const k=fs(f);if(seen.has(k))continue;seen.add(k);out.push(f);if(w)tg[k]=w;if(out.length===3)break}
 const res=[fs(ans),...out.map(fs)];res.tags=tg;return res}
/* décimal exact : valeur = entier m × 10^s, écrit à la française (virgule, espaces insécables) */
function dstr(m,s){let d=String(m),neg=m<0;if(neg)d=d.slice(1);let ip,fp='';
 if(s>=0){ip=d+'0'.repeat(s)}else{const p=d.length+s;if(p>0){ip=d.slice(0,p);fp=d.slice(p)}else{ip='0';fp='0'.repeat(-p)+d}}
 fp=fp.replace(/0+$/,'');ip=ip.replace(/\B(?=(\d{3})+(?!\d))/g,NB);return(neg?M:'')+ip+(fp?','+fp:'')}
/* notation scientifique : mantisse entière m (1 à 99) lue avec un chiffre avant la virgule, exposant n */
const sci=(m,n)=>(m<10?String(m):Math.floor(m/10)+(m%10?','+m%10:''))+' × 10'+sup(n);
