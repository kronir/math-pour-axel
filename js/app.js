/* chaque générateur de test est rattaché à une notion (indice dans LS[chapitre]) */
const NOT=new Map();
LS.forEach((les,ch)=>les.forEach((l,n)=>l.g.forEach(g=>NOT.set(g,n))));
EXTRA.forEach(([g,n])=>NOT.set(g,n));
const groupBy=()=>{const by={};quiz.forEach((q,k)=>{if(q.nt!=null)(by[q.nt]=by[q.nt]||[]).push(res[k])});return by};
function rapport(nom,compact){const by=groupBy(),L=[],solo=typeof tn==='number',ctrl=tn==='ctrl';
 L.push('Révisions 4ème · compte rendu','Matière : '+SUBJECTS[subj].name,'Élève : '+(nom||'non précisé'),'Date : '+new Date().toLocaleDateString('fr-FR'),'Chapitre : '+CH[c],'Test : '+(tn===null?'test complet du chapitre':ctrl?'contrôle du chapitre':'test sur la notion « '+LS[c][tn].t+' »')+' ('+quiz.length+' questions)');
 L.push('Résultat : '+score+' / '+quiz.length+(ctrl?' · note '+num(Math.round(score/quiz.length*40)/2)+' / 20':''),'','Par notion :');
 const ks=Object.keys(by).map(Number).sort((x,y)=>x-y);
 ks.forEach(n=>L.push((by[n].every(Boolean)?'★ ':'☆ ')+LS[c][n].t+' : '+by[n].filter(Boolean).length+' / '+by[n].length));
 const weak=ks.filter(n=>!by[n].every(Boolean));
 L.push('',weak.length?'Notions à revoir : '+weak.map(n=>LS[c][n].t).join(', '):'Aucune notion à revoir.','','Questions posées :');
 quiz.forEach((q,k)=>{L.push((k+1)+'. '+(res[k]?'✓ ':'✗ ')+q.q);
  if(!compact||!res[k])L.push('   Réponse de l’élève : '+ans[k]);
  if(!res[k]){L.push('   Bonne réponse : '+q.o[0]);const w=qWhy(q,ans[k]);if(w)L.push('   Piège probable : '+w);if(!compact)L.push('   Explication : '+q.e)}});
 return L.join('\n')}
let ap=0,at=0,aq=null,ao=[],apk=null;
function newQ(){aq=gen(pick(LS[c][ap].g));ao=shuffle(aq.o);apk=null}

/* ---------- Test : 5 niveaux x 2 questions, jamais deux fois les mêmes ---------- */
let stars={};try{stars=JSON.parse(localStorage.getItem('rev4e_notions')||'{}')}catch(e){}
const st=(ch,n)=>stars[ch+'-'+n]?' <span class="star" role="img" aria-label="notion acquise">★</span>':'';
const LV=['Découverte','Application','Maîtrise','Approfondissement','Défi'];
let seen=new Set();try{seen=new Set(JSON.parse(localStorage.getItem('rev4e')||'[]'))}catch(e){}
function buildOne(ch,n,cnt=5){const out=[],gens=[];
 POOLS[ch].forEach((pool,li)=>pool.forEach(g=>{if(NOT.get(g)===n)gens.push([g,li+1])}));
 gens.sort((a,b)=>a[1]-b[1]);
 for(let k=0;k<cnt;k++){const [g,lv]=gens[Math.floor(k*gens.length/cnt)];let q;
  for(let t=0;t<40;t++){q=gen(g);if(!seen.has(q.q)&&!out.some(o=>o.q===q.q))break}
  seen.add(q.q);out.push({...q,lvl:lv,nt:n})}
 try{localStorage.setItem('rev4e',JSON.stringify([...seen].slice(-400)))}catch(e){}
 return out}
const buildCtrl=ch=>LS[ch].flatMap((l,n)=>buildOne(ch,n,2));
function build(ch){const out=[];
 POOLS[ch].forEach((pool,li)=>{const gens=shuffle(pool);
  for(let n=0;n<2;n++){const g=gens[n%gens.length];let q;
   for(let t=0;t<25;t++){q=gen(g);if(!seen.has(q.q)&&!out.some(o=>o.q===q.q))break}
   seen.add(q.q);out.push({...q,lvl:li+1,nt:NOT.get(g)})}});
 try{localStorage.setItem('rev4e',JSON.stringify([...seen].slice(-400)))}catch(e){}
 return out}

const envoiHTML=`<section class="card"><h2>Envoyer les résultats</h2><p>Le compte rendu contient le score, le détail par notion et toutes les questions posées avec les réponses.</p><div class="frm"><label>Prénom de l’élève<input id="rnom" autocomplete="off"></label><label>Adresse e-mail du destinataire<input id="rmail" type="email" autocomplete="off" placeholder="parent@exemple.fr"></label></div><div class="pn"><a class="btn go" id="rsend" href="#">Envoyer par e-mail</a><button id="rcopy">Copier le rapport complet</button></div><div class="pn" id="rshr" hidden><button id="rshare">Partager…</button></div><p class="paused" id="rmsg" role="status">L’e-mail contient le résumé et les erreurs. Si ton application de messagerie ne s’ouvre pas, copie le rapport et colle-le dans un message. L’adresse est mémorisée sur cet appareil.</p><details><summary>Voir le rapport complet</summary><textarea id="rtxt" readonly rows="12"></textarea></details></section>`;
function bindEnvoi(full,compact,subject,shareTitle){
    const nomI=document.getElementById('rnom'),mailI=document.getElementById('rmail'),snd=document.getElementById('rsend'),txt=document.getElementById('rtxt'),msgEl=document.getElementById('rmsg');
    let sv={};try{sv={nom:localStorage.getItem('rev4e_nom'),mail:localStorage.getItem('rev4e_mail')}}catch(e){}
    nomI.value=sv.nom==null?'Axel':sv.nom;mailI.value=sv.mail||'';
    const enc=encodeURIComponent;
    const refresh=()=>{const nom=nomI.value.trim(),mail=mailI.value.trim();
      try{localStorage.setItem('rev4e_nom',nom);localStorage.setItem('rev4e_mail',mail)}catch(e){}
      txt.value=full(nom);
      let body=compact(nom);while(enc(body).length>3500)body=body.slice(0,Math.floor(body.length*.9))+'\n[…] Rapport tronqué : utilise « Copier le rapport complet » pour tout avoir.';
      snd.href='mailto:'+mail+'?subject='+enc(subject(nom))+'&body='+enc(body)};
    nomI.oninput=mailI.oninput=refresh;refresh();
    document.getElementById('rcopy').onclick=async()=>{try{await navigator.clipboard.writeText(txt.value);msgEl.textContent='Rapport copié. Tu peux le coller dans un message.'}catch(e){txt.parentElement.open=true;txt.select();msgEl.textContent='Copie automatique impossible ici : le rapport est affiché ci-dessous, sélectionne-le et copie-le.'}};
    if(navigator.share){document.getElementById('rshr').hidden=false;document.getElementById('rshare').onclick=()=>navigator.share({title:shareTitle,text:txt.value}).catch(()=>{})}
}
/* ---------- Affichage ---------- */
let ans=[],peek=false,peekS=0,tn=null,sec=0,c=0,subj=0,m='cours',i=0,score=0,quiz=[],res=[],opts=[],picked=null;
const view=document.getElementById('view');
function restart(){if(m==='defi')dz={v:'home'};sec=0;i=0;score=0;res=[];picked=null;ap=0;at=0;tn=null;peek=false;ans=[];if(m==='test')quiz=[];if(m==='appr')newQ();draw(true)}
function startTest(n){tn=n;peek=false;ans=[];i=0;score=0;res=[];picked=null;quiz=n===null?build(c):n==='ctrl'?buildCtrl(c):buildOne(c,n);draw(true);window.scrollTo(0,0)}
function draw(fresh){
  document.getElementById('subj').hidden=document.getElementById('chap').hidden=m==='defi';
  document.querySelectorAll('[data-sub]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.sub===subj));
  document.querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.c===c));
  document.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
  if(m==='defi')return drawDefi();
  if(m==='cours'){const s=DATA[c].cours,[t,h]=s[sec];
    view.innerHTML=`<div class="chips" role="group" aria-label="Sous-parties">${s.map((x,k)=>`<button data-s="${k}" aria-pressed="${k===sec}">${x[0]}${st(c,k)}</button>`).join('')}</div><section class="card"><h2>${t}${st(c,sec)}</h2>${h}<div class="pn"><button id="prev" ${sec?'':'disabled'}>← Précédent</button><button id="nxt" ${sec<s.length-1?'':'disabled'}>Suivant →</button></div></section>`;
    view.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sec=+b.dataset.s;draw()});
    document.getElementById('prev').onclick=()=>{sec--;draw()};
    document.getElementById('nxt').onclick=()=>{sec++;draw()};
    return}
  if(m==='appr'){const s=LS[c];
    if(ap>=s.length){
      view.innerHTML='<section class="card"><h2>Bien joué !</h2><p>Tu as parcouru toutes les leçons de ce chapitre. Tu peux maintenant tester tes connaissances.</p><div class="pn"><button id="rev">Revoir les leçons</button><button class="go" id="tst">Passer au test</button></div></section>';
      document.getElementById('rev').onclick=()=>{ap=0;at=0;newQ();draw()};
      document.getElementById('tst').onclick=()=>{m='test';restart()};
      return}
    const L=s[ap],done=apk!==null,ok=done&&ao[apk]===aq.o[0];
    view.innerHTML=`<div class="chips" role="group" aria-label="Leçons">${s.map((x,k)=>`<button data-l="${k}" aria-pressed="${k===ap}">${x.t}${st(c,k)}</button>`).join('')}</div><section class="card"><h2>Leçon ${ap+1} sur ${s.length} · ${L.t}${st(c,ap)}</h2><div class="say">${L.say}</div><h3>Un exemple pas à pas</h3>${ol(L.st)}${at?`<div class="tip"><b>Autrement dit…</b>${L.alt}${at>1?'<p>Si c’est encore flou, relis la fiche dans « 1. Explications », puis reviens ici.</p>':''}</div>`:''}<h3>À toi de jouer</h3><p><b>${aq.q}</b></p>${aq.fig||''}<div class="opts">${ao.map((t,k)=>`<button data-k="${k}" ${done?'disabled':''} class="${done&&t===aq.o[0]?'good':done&&k===apk?'bad':''}">${done&&t===aq.o[0]?'✓ ':done&&k===apk?'✗ ':''}${t}</button>`).join('')}</div>${done?`<div class="fb" role="status"><p><b>${ok?'Bravo !':'Pas tout à fait.'}</b></p>${ok?'':whyHTML(aq,ao[apk])}<p class="ex">${aq.e}</p><p><b>Est-ce clair ?</b></p><div class="pn"><button id="no">Pas encore, réexplique-moi</button><button class="go" id="yes">Oui, c’est clair</button></div></div>`:''}</section>`;
    view.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{ap=+b.dataset.l;at=0;newQ();draw()});
    view.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{apk=+b.dataset.k;if(ao[apk]===aq.o[0])recOk({...aq,nt:ap},c);else recErr({...aq,nt:ap},c,ao[apk]);draw()});
    const y=document.getElementById('yes'),n=document.getElementById('no');
    if(y){y.onclick=()=>{ap++;at=0;if(ap<s.length)newQ();draw();window.scrollTo(0,0)};
      n.onclick=()=>{at++;newQ();draw();window.scrollTo(0,0)};y.focus()}
    return}
  if(!quiz.length){
    view.innerHTML=`<section class="card"><h2>Choisis ton test</h2><p>Teste une notion précise (5 questions, étoile si tout est juste), fais un test rapide sur tout le chapitre (10 questions), ou un contrôle complet qui reprend chaque notion et donne une note sur 20.</p><div class="opts">${LS[c].map((l,k)=>`<button data-n="${k}">${l.t}${st(c,k)}</button>`).join('')}<button data-n="all">Test complet du chapitre (10 questions)</button><button class="go" data-n="ctrl">Contrôle du chapitre : ${LS[c].length*2} questions sur toutes les notions, note sur 20</button></div></section>`;
    view.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>startTest(b.dataset.n==='all'?null:b.dataset.n==='ctrl'?'ctrl':+b.dataset.n));
    return}
  if(i>=quiz.length){
    const per=[1,2,3,4,5].map(l=>`<li>Niveau ${l} · ${LV[l-1]} : <b>${quiz.filter((q,k)=>q.lvl===l&&res[k]).length} / 2</b></li>`).join('');
    const by=groupBy();
    const newS=[];
    const lines=Object.keys(by).map(Number).sort((x,y)=>x-y).map(n=>{const good=by[n].every(Boolean);if(good&&!stars[c+'-'+n]){stars[c+'-'+n]=1;newS.push(n)}return `<li>${good||stars[c+'-'+n]?'<span class="star" aria-hidden="true">★</span>':'☆'} ${LS[c][n].t} : <b>${by[n].filter(Boolean).length} / ${by[n].length}</b>${good?' · acquise':''}</li>`}).join('');
    if(newS.length)try{localStorage.setItem('rev4e_notions',JSON.stringify(stars))}catch(e){}
    const acq=newS.length?`<div class="acq" role="status"><span class="big" aria-hidden="true">★</span><div><b>${newS.length>1?'Nouvelles notions acquises':'Notion acquise'} !</b><br>${newS.map(n=>LS[c][n].t).join(', ')}</div></div>`:'';
    const solo=typeof tn==='number',ctrl=tn==='ctrl',note=Math.round(score/quiz.length*40)/2,pct=score/quiz.length;
    const msg=ctrl?(pct>=.9?'Excellent, le chapitre est très bien maîtrisé.':pct>=.7?'Très bien, il reste quelques points à consolider.':pct>=.5?'C’est en bonne voie. Reprends les notions marquées ☆ ci-dessous.':'Reprends les fiches des notions marquées ☆, puis refais un contrôle.'):solo?(score===quiz.length?'Parfait, la notion est acquise.':'Relis la fiche de cette notion et les corrections ci-dessous, puis refais le test. Il faut tout juste pour l’étoile.'):score>=9?'Excellent, même les questions du niveau Défi sont réussies.':score>=7?'Très bien, le chapitre est bien maîtrisé.':score>=5?'C’est en bonne voie. Relis les corrections ci-dessous.':'Relis les explications puis fais un nouveau test.';
    /* analyse des erreurs : notions regroupées, de la plus fragile à la moins fragile */
    const ws={};quiz.forEach((q,k)=>{if(!res[k])(ws[q.nt]=ws[q.nt]||[]).push(k)});
    const prio=Object.keys(ws).map(Number).sort((a,b)=>ws[b].length/by[b].length-ws[a].length/by[a].length||ws[b].length-ws[a].length||a-b);
    const analyse=prio.length?'<h2 class="rec">Analyse des erreurs</h2>'+prio.map(n=>`<section class="card"><div class="notion">Notion : <b>${LS[c][n].t}</b> · ${by[n].filter(Boolean).length} / ${by[n].length}</div>${ws[n].map(k=>`<p><b>${quiz[k].q}</b></p><p>Ta réponse : <span class="bad-t">${ans[k]}</span><br>Bonne réponse : <span class="ok-t">${quiz[k].o[0]}</span></p>${whyHTML(quiz[k],ans[k])}<p class="ex">${quiz[k].e}</p>`).join('')}<div class="tip"><p><b>Point d’attention</b></p><p>${PIEGE[c][n]}</p></div></section>`).join(''):'';
    const sugg=prio.length?`<section class="card"><h2>À revoir (suggestion)</h2><p>Voici par où commencer, de la notion la plus fragile à la moins fragile.</p>${prio.map((n,r)=>`<div class="sg"><b>${r+1}. ${LS[c][n].t}</b> <span class="paused">${by[n].filter(Boolean).length} / ${by[n].length}</span><div class="chips"><button data-go="c${n}">Relire la fiche</button><button data-go="a${n}">S’entraîner</button><button data-go="t${n}">Refaire un test</button></div></div>`).join('')}</section>`:'<section class="card"><h2>Rien à revoir</h2><p>Toutes les réponses sont justes, bravo !</p></section>';
    const envoi=envoiHTML;
    view.innerHTML=`<section class="card"><h2>${ctrl?`Note : ${num(note)} / 20`:`Résultat : ${score} / ${quiz.length}`}</h2>${ctrl?`<p>${score} bonnes réponses sur ${quiz.length}.</p>`:''}${acq}<p>${msg}</p>${solo?'':`${ctrl?'':`<ul class="lv">${per}</ul>`}<h3>Par notion</h3><ul class="lv" style="list-style:none;padding:0">${lines}</ul><p class="meta">Une notion est acquise quand toutes ses questions du test sont justes.</p>`}<div class="pn"><button id="other">Choisir un autre test</button><button class="go" id="again">${solo?'Refaire cette notion':ctrl?'Nouveau contrôle':'Nouveau test complet'}</button></div></section>`+analyse+sugg+envoi;
    document.getElementById('again').onclick=()=>startTest(tn);document.getElementById('other').onclick=restart;
    view.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const t=b.dataset.go[0],n=+b.dataset.go.slice(1);
      if(t==='t'){startTest(n);return}
      if(t==='c'){m='cours';sec=n;draw()}else{m='appr';ap=n;at=0;newQ();draw()}
      window.scrollTo(0,0)});
    bindEnvoi(nom=>rapport(nom,false),nom=>rapport(nom,true),nom=>'Révisions 4ème · '+SUBJECTS[subj].name+' · '+(nom||'élève')+' · '+(ctrl?'note '+num(note)+' / 20':score+' / '+quiz.length),'Révisions 4ème · '+SUBJECTS[subj].name);
    return}
  if(peek){const s=DATA[c].cours;
    view.innerHTML=`<div class="meta"><span class="paused">Test en pause · question ${i+1} / ${quiz.length}</span><button class="go back">← Retour à la question ${i+1}</button></div><div class="chips" role="group" aria-label="Notions du cours">${s.map((x,k)=>`<button data-s="${k}" aria-pressed="${k===peekS}">${x[0]}${st(c,k)}</button>`).join('')}</div><section class="card"><h2>${s[peekS][0]}</h2>${s[peekS][1]}<div class="pn"><button class="go back">← Retour à la question ${i+1}</button></div></section>`;
    view.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{peekS=+b.dataset.s;draw()});
    view.querySelectorAll('.back').forEach(b=>b.onclick=()=>{peek=false;draw();window.scrollTo(0,0)});
    window.scrollTo(0,0);return}
  const it=quiz[i];
  if(fresh){opts=shuffle(it.o);picked=null}
  const done=picked!==null;
  view.innerHTML=`<div class="meta"><span>Question ${i+1} / ${quiz.length} · Niveau ${it.lvl} sur 5 (${LV[it.lvl-1]})</span><span>Score : ${score}</span></div><progress max="${quiz.length}" value="${i+(done?1:0)}"></progress><section class="card"><div class="nrow"><div class="notion">Notion évaluée : <b>${LS[c][it.nt].t}</b>${st(c,it.nt)}</div><button class="peek" id="peek">📖 Revoir le cours</button></div><p><b>${it.q}</b></p>${it.fig||''}<div class="opts">${opts.map((t,k)=>`<button data-k="${k}" ${done?'disabled':''} class="${done&&t===it.o[0]?'good':done&&k===picked?'bad':''}">${done&&t===it.o[0]?'✓ ':done&&k===picked?'✗ ':''}${t}</button>`).join('')}</div>${done?`<div class="fb" role="status"><p><b>${opts[picked]===it.o[0]?'Bravo !':'Pas tout à fait.'}</b></p>${opts[picked]===it.o[0]?'':whyHTML(it,opts[picked])}<p class="ex">${it.e}</p><button class="go" id="next">${i+1<quiz.length?'Question suivante':'Voir mon résultat'}</button></div>`:''}</section>`;
  view.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{picked=+b.dataset.k;const ok=opts[picked]===it.o[0];res[i]=ok;ans[i]=opts[picked];if(ok){score++;recOk(it,c)}else recErr(it,c,opts[picked]);draw()});
  document.getElementById('peek').onclick=()=>{peek=true;peekS=it.nt;draw()};
  const n=document.getElementById('next');if(n){n.onclick=()=>{i++;draw(true)};n.focus()}
}
/* sélecteurs : matière (en haut), puis chapitre de cette matière */
function buildNav(){
  document.getElementById('subj').innerHTML=SUBJECTS.map((s,k)=>`<button data-sub="${k}" ${s.ch.length?'':'disabled'}>${s.name}${s.ch.length?'':' (bientôt)'}</button>`).join('');
  document.getElementById('chap').innerHTML=SUBJECTS[subj].ch.map(k=>`<button data-c="${k}">${CH[k]}</button>`).join('');
  document.querySelectorAll('[data-sub]').forEach(b=>b.onclick=()=>{subj=+b.dataset.sub;c=SUBJECTS[subj].ch[0];buildNav();restart()});
  document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{c=+b.dataset.c;restart()});
}
buildNav();
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{m=b.dataset.m;restart()});
draw(true);
