/* Défi du jour : révision espacée (boîtes de Leitner), difficulté adaptative, questions mélangées, seconde chance, carnet d'erreurs */
const DAY=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5);
const INTV=[1,1,3,7,14,30];   /* jours avant la prochaine révision, selon la boîte (0 à 5) */
const DEFI_N=10;
let prog={};try{prog=JSON.parse(localStorage.getItem('rev4e_prog')||'{}')}catch(e){}
const saveProg=()=>{try{localStorage.setItem('rev4e_prog',JSON.stringify(prog))}catch(e){}};
let days=[];try{days=JSON.parse(localStorage.getItem('rev4e_days')||'[]')}catch(e){}
const saveSeen=()=>{try{localStorage.setItem('rev4e',JSON.stringify([...seen].slice(-400)))}catch(e){}};
const pk=(ch,n)=>ch+'-'+n;
const allNotions=()=>{const o=[];LS.forEach((les,ch)=>les.forEach((l,n)=>o.push([ch,n])));return o};
const entry=(ch,n)=>prog[pk(ch,n)]||(prog[pk(ch,n)]={b:stars[pk(ch,n)]?1:0,d:DAY(),l:stars[pk(ch,n)]?3:2,s:0,f:0,seen:0});
const nName=(ch,n)=>CH[ch]+' · '+LS[ch][n].t;
let dz={v:'home'};

/* série de jours consécutifs (la série reste vivante si le défi d'hier est fait mais pas encore celui d'aujourd'hui) */
function streak(){const t=DAY();let d=days.includes(t)?t:t-1,n=0;while(days.includes(d)){n++;d--}return n}

/* choix des notions : d'abord celles à réviser (les plus en retard et les plus fragiles), puis quelques nouvelles, puis les plus proches */
function planDefi(size=DEFI_N){const t=DAY(),due=[],fresh=[],later=[];
 allNotions().forEach(([ch,n])=>{const p=prog[pk(ch,n)];
  if(!p)fresh.push([ch,n]);
  else if(p.d<=t)due.push([ch,n,(t-p.d)+(5-p.b)*1.5+Math.random()]);
  else later.push([ch,n,p.d-t+Math.random()])});
 due.sort((a,b)=>b[2]-a[2]);later.sort((a,b)=>a[2]-b[2]);
 const out=due.slice(0,size).map(x=>[x[0],x[1]]),quota=Math.max(3,size-due.length),fr=shuffle(fresh);
 for(const f of fr){if(out.length>=size||out.length>=Math.min(due.length,size)+quota)break;out.push(f)}
 for(const l of later){if(out.length>=size)break;out.push([l[0],l[1]])}
 for(const f of fr){if(out.length>=size)break;if(!out.some(x=>x[0]===f[0]&&x[1]===f[1]))out.push(f)}
 return shuffle(out)}
const defiStats=()=>{const t=DAY();let due=0,fresh=0;allNotions().forEach(([ch,n])=>{const p=prog[pk(ch,n)];if(!p)fresh++;else if(p.d<=t)due++});return{due,fresh}};

/* une question pour une notion, au niveau courant de l'élève (ou au niveau forcé pour la seconde chance) */
function makeQ(ch,n,force){
 const p=prog[pk(ch,n)],lvl=force||(p?p.l:(stars[pk(ch,n)]?3:2)),cand=[];
 POOLS[ch].forEach((pool,li)=>pool.forEach(g=>{if(NOT.get(g)===n)cand.push([g,li+1])}));
 const dmin=Math.min(...cand.map(x=>Math.abs(x[1]-lvl))),gs=cand.filter(x=>Math.abs(x[1]-lvl)===dmin);
 let q;for(let t=0;t<30;t++){const [g,lv]=pick(gs);q=gen(g);q.lvl=lv;if(!seen.has(q.q))break}
 seen.add(q.q);saveSeen();q.nt=n;q.ch=ch;return q}
function loadQ(){const [ch,n,r]=dz.plan[dz.i];dz.q=makeQ(ch,n,r);dz.opts=shuffle(dz.q.o);dz.picked=null;dz.peek=false}
function startDefi(){dz={v:'play',plan:planDefi(),i:0,log:[],retry:0,done:false};loadQ();draw(true);window.scrollTo(0,0)}

/* réponse : on adapte le niveau de la notion, on alimente le carnet, et on programme une seconde chance si besoin */
function answerDefi(k){
 const q=dz.q,ch=q.ch,txt=dz.opts[k],ok=txt===q.o[0],isR=dz.plan[dz.i].length>2;
 dz.picked=k;dz.log.push({ch,n:q.nt,ok,q,ans:txt,r:isR});
 const p=entry(ch,q.nt),firstTime=p.seen===0;p.seen++;
 /* première rencontre : calibrage immédiat ; ensuite 2 réussites de suite font monter, 2 erreurs de suite font redescendre */
 if(firstTime){p.l=ok?Math.min(5,p.l+1):Math.max(1,p.l-1);p.s=p.f=0}
 else if(ok){p.s++;p.f=0;if(p.s>=2&&p.l<5){p.l++;p.s=0}}else{p.f++;p.s=0;if(p.f>=2&&p.l>1){p.l--;p.f=0}}
 saveProg();
 if(ok)recOk(q,ch);else{recErr(q,ch,txt);
  if(!isR&&dz.retry<3&&!dz.plan.some(x=>x.length>2&&x[0]===ch&&x[1]===q.nt)){dz.retry++;dz.plan.push([ch,q.nt,Math.max(1,q.lvl-1)]);dz.again=true}}
 draw()}
/* fin de séance : une notion réussie du premier coup monte d'une boîte, une notion ratée redescend et revient dès demain */
function finishDefi(){
 if(dz.done)return;dz.done=true;const t=DAY();
 dz.log.filter(x=>!x.r).forEach(x=>{const p=entry(x.ch,x.n);
  if(x.ok){p.b=Math.min(5,p.b+1);p.d=t+INTV[p.b]}else{p.b=Math.max(0,p.b-1);p.d=t+1}});
 saveProg();if(!days.includes(t)){days.push(t);days=days.slice(-60);try{localStorage.setItem('rev4e_days',JSON.stringify(days))}catch(e){}}}
function rapportDefi(nom,compact){
 const first=dz.log.filter(x=>!x.r),sc=first.filter(x=>x.ok).length,L=[];
 L.push('Révisions 4ème · défi du jour','Élève : '+(nom||'non précisé'),'Date : '+new Date().toLocaleDateString('fr-FR'),'Résultat : '+sc+' / '+first.length,'','Par notion :');
 first.forEach(x=>L.push((x.ok?'★ ':'☆ ')+nName(x.ch,x.n)+' (niveau '+x.q.lvl+' sur 5)'));
 const weak=first.filter(x=>!x.ok);
 L.push('',weak.length?'Notions à revoir : '+weak.map(x=>LS[x.ch][x.n].t).join(', '):'Aucune notion à revoir.','','Questions posées :');
 dz.log.forEach((x,k)=>{L.push((k+1)+'. '+(x.ok?'✓ ':'✗ ')+(x.r?'(seconde chance) ':'')+x.q.q);
  if(!compact||!x.ok)L.push('   Réponse de l’élève : '+x.ans);
  if(!x.ok){L.push('   Bonne réponse : '+x.q.o[0]);const w=qWhy(x.q,x.ans);if(w)L.push('   Piège probable : '+w);if(!compact)L.push('   Explication : '+x.q.e)}});
 return L.join('\n')}

/* ouvrir une fiche ou une leçon à partir du carnet ou du bilan */
function goNotion(type,ch,n){
 subj=Math.max(0,SUBJECTS.findIndex(s=>s.ch.includes(ch)));c=ch;buildNav();
 if(type==='c'){m='cours';sec=n;draw()}else{m='appr';ap=n;at=0;newQ();draw()}
 window.scrollTo(0,0)}

function errCard(x,k){const w=x.w?`<p class="why"><b>Piège probable :</b> ${x.w}</p>`:'';
 return `<section class="card"><div class="notion">${nName(x.ch,x.n)}</div><p><b>${x.q}</b></p><p>Ta réponse : <span class="bad-t">${x.a}</span><br>Bonne réponse : <span class="ok-t">${x.g}</span></p>${w}<p class="ex">${x.e}</p><div class="chips"><button data-go="c${x.ch}:${x.n}">Relire la fiche</button><button data-go="a${x.ch}:${x.n}">S’entraîner</button><button data-del="${k}">Compris, je retire</button></div></section>`}

function drawDefi(){
 const v=dz.v;
 if(v==='home'){
  const {due,fresh}=defiStats(),sk=streak(),eb=errBook.length;
  const rows=SUBJECTS.flatMap(s=>s.ch).map(ch=>{const ns=LS[ch].map((l,n)=>prog[pk(ch,n)]);const tot=ns.reduce((a,p)=>a+(p?p.b+1:0),0);
   return `<div class="sg"><b>${CH[ch]}</b> <span class="paused">${ns.filter(Boolean).length} / ${ns.length} notions travaillées</span><progress max="${ns.length*6}" value="${tot}" aria-label="Solidité du chapitre ${CH[ch]}"></progress></div>`}).join('');
  view.innerHTML=`<section class="card"><h2>Défi du jour</h2><p>${DEFI_N} questions mélangées, choisies pour toi. Les notions ratées reviennent vite, les notions réussies reviennent de plus en plus espacées : c’est comme ça qu’on retient longtemps. Le niveau monte quand tu réussis et redescend si c’est trop dur.</p>
   <p class="paused">${due?`${due} notion${due>1?'s':''} à réviser aujourd’hui`:'Rien d’urgent à réviser'}${fresh?` · ${fresh} nouvelle${fresh>1?'s':''} à découvrir`:''}${sk?` · série en cours : ${sk} jour${sk>1?'s':''} de suite`:''}</p>
   <div class="pn"><button class="go" id="dgo">Commencer le défi</button></div>
   <div class="pn"><button id="dcar">Mon carnet d’erreurs (${eb})</button></div></section>
   <section class="card"><h2>Solidité de tes notions</h2><p class="paused">La barre se remplit à chaque fois qu’une notion est réussie après un temps de pause.</p>${rows}</section>`;
  document.getElementById('dgo').onclick=startDefi;
  document.getElementById('dcar').onclick=()=>{dz={v:'carnet'};draw();window.scrollTo(0,0)};
  return}
 if(v==='carnet'){
  const cnt={};errBook.forEach(x=>{if(x.w)cnt[x.w]=(cnt[x.w]||0)+1});
  const rec=Object.entries(cnt).filter(([w,k])=>k>1).sort((a,b)=>b[1]-a[1]);
  const list=errBook.map((x,k)=>[x,k]).reverse();
  view.innerHTML=`<div class="pn"><button id="dback">← Retour au défi</button></div><section class="card"><h2>Mon carnet d’erreurs</h2><p>${errBook.length?'Ici, les erreurs à comprendre. Une erreur disparaît toute seule quand tu réussis une question du même type, ou si tu la retires.':'Le carnet est vide : aucune erreur à revoir pour l’instant. Les erreurs que tu feras ensuite viendront s’y ranger.'}</p>${rec.length?`<h3>Les erreurs qui reviennent</h3><ul class="lv">${rec.map(([w,k])=>`<li>${w} <b>(×${k})</b></li>`).join('')}</ul>`:''}</section>${list.map(([x,k])=>errCard(x,k)).join('')}`;
  document.getElementById('dback').onclick=()=>{dz={v:'home'};draw();window.scrollTo(0,0)};
  view.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{errBook.splice(+b.dataset.del,1);saveErr();draw()});
  view.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const [ch,n]=b.dataset.go.slice(1).split(':').map(Number);goNotion(b.dataset.go[0],ch,n)});
  return}
 if(v==='play'){
  if(dz.i>=dz.plan.length){finishDefi();dz.v='end';return drawDefi()}
  const q=dz.q,ch=q.ch,done=dz.picked!==null,tot=dz.plan.length;
  if(dz.peek){const s=DATA[ch].cours;
   view.innerHTML=`<div class="meta"><span class="paused">Défi en pause · question ${dz.i+1} / ${tot}</span><button class="go back">← Retour à la question ${dz.i+1}</button></div><div class="chips" role="group" aria-label="Notions du cours">${s.map((x,k)=>`<button data-s="${k}" aria-pressed="${k===dz.peekS}">${x[0]}${st(ch,k)}</button>`).join('')}</div><section class="card"><h2>${s[dz.peekS][0]}</h2>${s[dz.peekS][1]}<div class="pn"><button class="go back">← Retour à la question ${dz.i+1}</button></div></section>`;
   view.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{dz.peekS=+b.dataset.s;draw()});
   view.querySelectorAll('.back').forEach(b=>b.onclick=()=>{dz.peek=false;draw();window.scrollTo(0,0)});
   window.scrollTo(0,0);return}
  const ok=done&&dz.opts[dz.picked]===q.o[0],isR=dz.plan[dz.i].length>2;
  view.innerHTML=`<div class="meta"><span>Question ${dz.i+1} / ${tot}${isR?' · seconde chance':''} · Niveau ${q.lvl} sur 5 (${LV[q.lvl-1]})</span><span>Score : ${dz.log.filter(x=>!x.r&&x.ok).length}</span></div><progress max="${tot}" value="${dz.i+(done?1:0)}"></progress><section class="card"><div class="nrow"><div class="notion">${nName(ch,q.nt)}${st(ch,q.nt)}</div><button class="peek" id="peek">📖 Revoir le cours</button></div><p><b>${q.q}</b></p>${q.fig||''}<div class="opts">${dz.opts.map((t,k)=>`<button data-k="${k}" ${done?'disabled':''} class="${done&&t===q.o[0]?'good':done&&k===dz.picked?'bad':''}">${done&&t===q.o[0]?'✓ ':done&&k===dz.picked?'✗ ':''}${t}</button>`).join('')}</div>${done?`<div class="fb" role="status"><p><b>${ok?'Bravo !':'Pas tout à fait.'}</b></p>${ok?'':whyHTML(q,dz.opts[dz.picked])}<p class="ex">${q.e}</p>${!ok&&dz.again&&!isR?'<p class="paused">Une question proche te sera reposée à la fin du défi.</p>':''}<button class="go" id="next">${dz.i+1<tot?'Question suivante':'Voir mon bilan'}</button></div>`:''}</section>`;
  view.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>answerDefi(+b.dataset.k));
  document.getElementById('peek').onclick=()=>{dz.peek=true;dz.peekS=q.nt;draw()};
  const nx=document.getElementById('next');if(nx){nx.onclick=()=>{dz.again=false;dz.i++;if(dz.i<dz.plan.length){loadQ();draw()}else{finishDefi();dz.v='end';draw()}window.scrollTo(0,0)};nx.focus()}
  return}
 /* bilan */
 const first=dz.log.filter(x=>!x.r),sc=first.filter(x=>x.ok).length,pct=sc/Math.max(1,first.length),sec2=dz.log.filter(x=>x.r),ok2=sec2.filter(x=>x.ok).length;
 const msg=pct>=.9?'Excellent travail, les notions du jour sont solides.':pct>=.7?'Très bien : quelques points à consolider, ils reviendront bientôt.':pct>=.5?'C’est en bonne voie. Relis les corrections ci-dessous : les notions ratées reviennent dès demain.':'Pas de panique : c’est le but du défi de repérer ce qui est fragile. Relis les fiches ci-dessous, les notions ratées reviennent dès demain.';
 const lines=first.map(x=>`<li>${x.ok?'<span class="star" aria-hidden="true">★</span>':'☆'} ${nName(x.ch,x.n)} <span class="paused">· niveau ${x.q.lvl}</span></li>`).join('');
 const wrong=first.filter(x=>!x.ok);
 const analyse=wrong.length?'<h2 class="rec">Analyse des erreurs</h2>'+wrong.map(x=>`<section class="card"><div class="notion">${nName(x.ch,x.n)}</div><p><b>${x.q.q}</b></p><p>Ta réponse : <span class="bad-t">${x.ans}</span><br>Bonne réponse : <span class="ok-t">${x.q.o[0]}</span></p>${whyHTML(x.q,x.ans)}<p class="ex">${x.q.e}</p><div class="tip"><p><b>Point d’attention</b></p><p>${PIEGE[x.ch][x.n]}</p></div><div class="chips"><button data-go="c${x.ch}:${x.n}">Relire la fiche</button><button data-go="a${x.ch}:${x.n}">S’entraîner</button></div></section>`).join(''):'';
 const sk=streak();
 view.innerHTML=`<section class="card"><h2>Bilan : ${sc} / ${first.length}</h2><p>${msg}</p>${sec2.length?`<p class="paused">Seconde chance : ${ok2} / ${sec2.length} réussie${ok2>1?'s':''}.</p>`:''}${sk>1?`<p class="paused">Série en cours : ${sk} jours de suite.</p>`:''}<h3>Par notion</h3><ul class="lv" style="list-style:none;padding:0">${lines}</ul><p class="meta">Une notion réussie revient plus tard, une notion ratée revient demain.</p><div class="pn"><button id="dhome">Retour à l’accueil</button><button class="go" id="dagain">Refaire un défi</button></div><div class="pn"><button id="dcar2">Mon carnet d’erreurs (${errBook.length})</button></div></section>${analyse}${envoiHTML}`;
 document.getElementById('dhome').onclick=()=>{dz={v:'home'};draw();window.scrollTo(0,0)};
 document.getElementById('dagain').onclick=startDefi;
 document.getElementById('dcar2').onclick=()=>{dz={v:'carnet'};draw();window.scrollTo(0,0)};
 view.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const [ch,n]=b.dataset.go.slice(1).split(':').map(Number);goNotion(b.dataset.go[0],ch,n)});
 bindEnvoi(nom=>rapportDefi(nom,false),nom=>rapportDefi(nom,true),nom=>'Révisions 4ème · défi du jour · '+(nom||'élève')+' · '+sc+' / '+first.length,'Révisions 4ème · défi du jour');
}
