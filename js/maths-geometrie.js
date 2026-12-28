/* Maths 4ème · chapitre 4 : Géométrie (Pythagore, cosinus, inégalité triangulaire, droites du triangle, translations) */
const triR='<svg viewBox="0 0 240 170" width="240" role="img" aria-label="Triangle ABC rectangle en A : deux côtés de l’angle droit et l’hypoténuse"><path d="M30 140 H190 L30 30 Z"/><path class="h" d="M30 120 H50 V140"/><text x="12" y="154">A</text><text x="194" y="154">B</text><text x="12" y="28">C</text><text x="100" y="158">AB</text><text x="4" y="92">AC</text><text x="125" y="78">hypoténuse (BC)</text></svg>';
const triC='<svg viewBox="0 0 240 170" width="240" role="img" aria-label="Triangle ABC rectangle en A : côté adjacent, côté opposé et hypoténuse pour l’angle en B"><path d="M30 140 H190 L30 30 Z"/><path class="h" d="M30 120 H50 V140"/><text x="12" y="154">A</text><text x="194" y="154">B</text><text x="12" y="28">C</text><text x="75" y="158">adjacent (AB)</text><text x="36" y="95">opposé</text><text x="125" y="78">hypoténuse</text><text x="150" y="134">α</text></svg>';

const rad=d=>d*Math.PI/180,r1=x=>Math.round(x*10)/10,degR=x=>Math.round(x*180/Math.PI);
const cmU=n=>U(n,'cm');
const GT=[[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[7,24,25],[12,16,20],[15,20,25]];
const GNAMES=[['A','B','C'],['E','F','G'],['M','N','P'],['R','S','T'],['D','E','F'],['K','L','N']];
/* triangle nommé, rectangle en r ; p et q sont les deux autres sommets (hypoténuse = pq) */
function tri(){const n=pick(GNAMES),k=R(0,2),o=n.filter((x,i)=>i!==k);return{n:n.join(''),r:n[k],p:o[0],q:o[1]}}
const legs=t=>pick([0,1])?[t[0],t[1]]:[t[1],t[0]];
const verdict=(x,y,z,right)=>right?
 sOpts(`Oui, car ${num(z*z)} = ${num(x*x)} + ${num(y*y)}`,[`Non, car ${num(z)} ≠ ${num(x)} + ${num(y)}`,`Oui, car ${num(x)} + ${num(y)} > ${num(z)}`,'On ne peut pas savoir']):
 sOpts(`Non, car ${num(z*z)} ≠ ${num(x*x)} + ${num(y*y)}`,[`Oui, car ${num(x)} + ${num(y)} > ${num(z)}`,`Oui, car ${num(z)} > ${num(x)} et ${num(z)} > ${num(y)}`,'On ne peut pas savoir']);

const GG={
/* ----- Pythagore : hypoténuse ----- */
pyWhich(){const t=tri(),{r,p,q}=t,ans=`${p}${q}² = ${r}${p}² + ${r}${q}²`;
 return{q:`Le triangle ${t.n} est rectangle en ${r}. Quelle égalité est vraie ?`,o:sOpts(ans,[`${r}${p}² = ${p}${q}² + ${r}${q}²`,`${r}${q}² = ${p}${q}² + ${r}${p}²`,`${p}${q} = ${r}${p} + ${r}${q}`]),e:`L’angle droit est en ${r}, donc l’hypoténuse est le côté opposé : [${p}${q}]. Le théorème de Pythagore donne ${ans}.`}},
pyHyp(){const t=tri(),{r,p,q}=t,[a,b,c]=pick(GT.slice(0,6)),[x,y]=legs([a,b]);
 return{q:`Le triangle ${t.n} est rectangle en ${r}, avec ${r}${p} = ${x} cm et ${r}${q} = ${y} cm. Calcule ${p}${q}.`,o:nOpts(c,[x+y,c*c,Math.abs(y-x)],cmU,true),e:`${p}${q}² = ${r}${p}² + ${r}${q}² = ${x}² + ${y}² = ${x*x} + ${y*y} = ${c*c}. Donc ${p}${q} = √${c*c} = ${c} cm.`}},
pyHypSq(){const t=tri(),{r,p,q}=t,x=R(2,12),y=R(2,12);
 return{q:`Le triangle ${t.n} est rectangle en ${r}, avec ${r}${p} = ${x} cm et ${r}${q} = ${y} cm. Quelle est la valeur de ${p}${q}² ?`,o:nOpts(x*x+y*y,[(x+y)**2,x*y,Math.abs(x*x-y*y)],num,true),e:`${p}${q}² = ${r}${p}² + ${r}${q}² = ${x}² + ${y}² = ${x*x} + ${y*y} = ${x*x+y*y}.`}},
pyHypRoot(){let x,y,s;do{x=R(2,9);y=R(2,9);s=x*x+y*y}while(isSq(s));const t=tri(),{r,p,q}=t;
 return{q:`Le triangle ${t.n} est rectangle en ${r}, avec ${r}${p} = ${x} cm et ${r}${q} = ${y} cm. Donne la valeur exacte de ${p}${q}.`,o:sOpts(`√${s}${NB}cm`,[`${s}${NB}cm`,`${x+y}${NB}cm`,`√${Math.abs(x*x-y*y)||1}${NB}cm`]),e:`${p}${q}² = ${x}² + ${y}² = ${x*x} + ${y*y} = ${s}. Comme ${s} n’est pas un carré parfait, la valeur exacte est ${p}${q} = √${s} cm.`}},
pyHypApprox(){let x,y,s;do{x=R(2,12);y=R(2,12);s=x*x+y*y}while(isSq(s));const t=tri(),{r,p,q}=t,ans=r1(Math.sqrt(s));
 return{q:`Le triangle ${t.n} est rectangle en ${r}, avec ${r}${p} = ${x} cm et ${r}${q} = ${y} cm. Calcule ${p}${q} (arrondi au dixième).`,o:nOpts(ans,[ans+0.1,ans-0.1,x+y],cmU,true),e:`${p}${q}² = ${x}² + ${y}² = ${s}. Donc ${p}${q} = √${s} ≈ ${num(ans)} cm.`}},
pyDiag(){const [a,b,c]=pick(GT.slice(0,6)),k=pick([1,2,3]),w=a*k,h=b*k,d=c*k,[x,y]=legs([w,h]);
 return{q:`Un terrain rectangulaire mesure ${x} m sur ${y} m. Quelle est la longueur de sa diagonale ?`,o:nOpts(d,[x+y,Math.abs(y-x),d*d],n=>U(n,'m'),true),e:`La diagonale est l’hypoténuse du triangle rectangle formé par deux côtés : d² = ${x}² + ${y}² = ${x*x} + ${y*y} = ${d*d}. Donc d = √${d*d} = ${d} m.`}},
/* ----- Pythagore : un côté de l'angle droit ----- */
pyLeg(){const t=tri(),{r,p,q}=t,[a,b,c]=pick(GT.slice(0,6)),[x,y]=legs([a,b]);
 return{q:`Le triangle ${t.n} est rectangle en ${r}, avec ${p}${q} = ${c} cm et ${r}${p} = ${x} cm. Calcule ${r}${q}.`,o:nOpts(y,[c-x,c+x,Math.round(Math.sqrt(c*c+x*x))],cmU,true),e:`${p}${q}² = ${r}${p}² + ${r}${q}², donc ${r}${q}² = ${p}${q}² ${M} ${r}${p}² = ${c}² ${M} ${x}² = ${c*c} ${M} ${x*x} = ${y*y}. Donc ${r}${q} = √${y*y} = ${y} cm.`}},
pyLegRoot(){let c,x,t2;do{c=R(5,15);x=R(2,c-1);t2=c*c-x*x}while(t2<=0||isSq(t2));const t=tri(),{r,p,q}=t;
 return{q:`Le triangle ${t.n} est rectangle en ${r}, avec ${p}${q} = ${c} cm et ${r}${p} = ${x} cm. Donne la valeur exacte de ${r}${q}.`,o:sOpts(`√${t2}${NB}cm`,[`√${c*c+x*x}${NB}cm`,`${c-x}${NB}cm`,`√${c-x}${NB}cm`]),e:`${r}${q}² = ${p}${q}² ${M} ${r}${p}² = ${c}² ${M} ${x}² = ${c*c} ${M} ${x*x} = ${t2}. La valeur exacte est ${r}${q} = √${t2} cm.`}},
pyLadder(){const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]]);
 return{q:`Une échelle de ${c} m est posée contre un mur. Son pied est à ${a} m du mur. À quelle hauteur l’échelle touche-t-elle le mur ?`,o:nOpts(b,[c-a,c+a,Math.round(Math.sqrt(c*c+a*a))],n=>U(n,'m'),true),e:`Le mur, le sol et l’échelle forment un triangle rectangle dont l’hypoténuse est l’échelle : h² = ${c}² ${M} ${a}² = ${c*c} ${M} ${a*a} = ${b*b}. Donc h = √${b*b} = ${b} m.`}},
pyHeight(){const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25]]);
 return{q:`Un triangle ABC isocèle en A a pour côtés AB = AC = ${c} cm et BC = ${2*a} cm. Quelle est la longueur de la hauteur issue de A ?`,o:nOpts(b,[c-a,a,Math.round(Math.sqrt(c*c+a*a))],cmU,true),e:`La hauteur issue de A coupe [BC] en son milieu H, donc BH = ${a} cm. Dans le triangle ABH rectangle en H : AH² = AB² ${M} BH² = ${c}² ${M} ${a}² = ${c*c} ${M} ${a*a} = ${b*b}. Donc AH = ${b} cm.`}},
/* ----- Réciproque de Pythagore ----- */
pyRecip(){const right=pick([0,1]);let [x,y,z]=pick(GT.slice(0,6));if(!right){const t=pick([[1,0,0],[0,1,0],[0,0,1],[-1,0,0],[0,0,-1]]);x+=t[0];y+=t[1];z+=t[2];if(x*x+y*y===z*z)z+=1;}
 const s=[x,y,z].sort((u,v)=>u-v);[x,y,z]=s;
 return{q:`Un triangle a pour côtés ${x} cm, ${y} cm et ${z} cm. Est-il rectangle ?`,o:verdict(x,y,z,right),e:right?`Le plus grand côté est ${z} cm. ${z}² = ${z*z} et ${x}² + ${y}² = ${x*x} + ${y*y} = ${x*x+y*y}. Les deux résultats sont égaux : d’après la réciproque du théorème de Pythagore, le triangle est rectangle.`:`Le plus grand côté est ${z} cm. ${z}² = ${z*z} et ${x}² + ${y}² = ${x*x} + ${y*y} = ${x*x+y*y}. Les deux résultats sont différents : le triangle n’est pas rectangle.`}},
pyRecipWhere(){const [a,b,c]=pick(GT.slice(0,6)),n=pick(GNAMES),[A,B,C]=n,sides=shuffle([a,b,c]),L={[A+B]:sides[0],[B+C]:sides[1],[A+C]:sides[2]},key=Object.keys(L).find(k=>L[k]===c),opp=[A,B,C].find(v=>!key.includes(v));
 return{q:`Dans le triangle ${n.join('')}, ${A}${B} = ${L[A+B]} cm, ${B}${C} = ${L[B+C]} cm et ${A}${C} = ${L[A+C]} cm. Ce triangle est rectangle. Où se trouve l’angle droit ?`,o:sOpts(`en ${opp}`,[...[A,B,C].filter(v=>v!==opp).map(v=>`en ${v}`),'on ne peut pas savoir']),e:`Le plus grand côté est [${key}] (${c} cm) : c’est l’hypoténuse. L’angle droit est en face de l’hypoténuse, donc au sommet ${opp}. On vérifie : ${c}² = ${c*c} = ${a*a} + ${b*b}.`}},
pyRecipDec(){const right=pick([0,1]),f=pick([0.1,0.5]),[a,b,c]=pick([[3,4,5],[5,12,13],[6,8,10],[9,12,15]]);let x=Math.round(a*f*10)/10,y=Math.round(b*f*10)/10,z=Math.round(c*f*10)/10;
 if(!right)z=Math.round((z+0.1)*10)/10;
 const sq=v=>Math.round(v*v*100)/100;
 return{q:`Un triangle a pour côtés ${num(x)} cm, ${num(y)} cm et ${num(z)} cm. Est-il rectangle ?`,o:right?sOpts(`Oui, car ${num(sq(z))} = ${num(sq(x))} + ${num(sq(y))}`,[`Non, car ${num(z)} ≠ ${num(x)} + ${num(y)}`,`Oui, car ${num(x)} + ${num(y)} > ${num(z)}`,'On ne peut pas savoir']):sOpts(`Non, car ${num(sq(z))} ≠ ${num(sq(x))} + ${num(sq(y))}`,[`Oui, car ${num(x)} + ${num(y)} > ${num(z)}`,`Oui, car ${num(z)} > ${num(x)} et ${num(z)} > ${num(y)}`,'On ne peut pas savoir']),e:`Le plus grand côté est ${num(z)} cm. ${num(z)}² = ${num(sq(z))} et ${num(x)}² + ${num(y)}² = ${num(sq(x))} + ${num(sq(y))} = ${num(Math.round((sq(x)+sq(y))*100)/100)}. ${right?'Les deux résultats sont égaux : le triangle est rectangle.':'Les deux résultats sont différents : le triangle n’est pas rectangle.'}`}},
/* ----- Cosinus : longueurs ----- */
cosDef(){const t=tri(),{r,p,q}=t;
 return{q:`Le triangle ${t.n} est rectangle en ${r}. Quel quotient est égal au cosinus de l’angle ${r}${p}${q} ?`,o:sOpts(`${r}${p}/${p}${q}`,[`${r}${q}/${p}${q}`,`${p}${q}/${r}${p}`,`${r}${p}/${r}${q}`]),e:`Dans un triangle rectangle, cosinus = côté adjacent ÷ hypoténuse. Pour l’angle en ${p}, le côté adjacent est [${r}${p}] et l’hypoténuse est [${p}${q}] : cos(${r}${p}${q}) = ${r}${p}/${p}${q}.`}},
cosExpr(){const t=tri(),{r,p,q}=t,a=pick([30,35,40,50,55,65]),what=pick([0,1]),adj=R(3,9),hyp=R(adj+2,adj+9);
 const ok=`cos ${a}° = ${r}${p}/${p}${q}`,bad=[`cos ${a}° = ${p}${q}/${r}${p}`,`cos ${a}° = ${r}${q}/${p}${q}`,`cos ${a}° = ${r}${p}/${r}${q}`];
 return{q:what?`Le triangle ${t.n} est rectangle en ${r}, l’angle ${r}${p}${q} mesure ${a}° et ${r}${p} = ${adj} cm. Quelle égalité permet de calculer ${p}${q} ?`:`Le triangle ${t.n} est rectangle en ${r}, l’angle ${r}${p}${q} mesure ${a}° et ${p}${q} = ${hyp} cm. Quelle égalité permet de calculer ${r}${p} ?`,o:sOpts(ok,bad),e:`L’angle de ${a}° est en ${p}. Le côté adjacent est [${r}${p}], l’hypoténuse est [${p}${q}]. Donc cos ${a}° = côté adjacent ÷ hypoténuse = ${r}${p}/${p}${q}.`}},
cosLen(){const t=tri(),{r,p,q}=t,a=pick([30,35,40,45,50,55,60,65,70]),h=R(4,15),ans=r1(h*Math.cos(rad(a)));
 return{q:`Le triangle ${t.n} est rectangle en ${r}, ${p}${q} = ${h} cm et l’angle ${r}${p}${q} mesure ${a}°. Calcule ${r}${p} (arrondi au dixième).`,o:nOpts(ans,[r1(h/Math.cos(rad(a))),r1(h*Math.sin(rad(a))),r1(h*a/100)],cmU,true),e:`cos ${a}° = ${r}${p}/${p}${q}, donc ${r}${p} = ${p}${q} × cos ${a}° = ${h} × cos ${a}° ≈ ${num(ans)} cm.`}},
cosHyp(){const t=tri(),{r,p,q}=t,a=pick([30,35,40,45,50,55,60,65]),x=R(3,12),ans=r1(x/Math.cos(rad(a)));
 return{q:`Le triangle ${t.n} est rectangle en ${r}, ${r}${p} = ${x} cm et l’angle ${r}${p}${q} mesure ${a}°. Calcule ${p}${q} (arrondi au dixième).`,o:nOpts(ans,[r1(x*Math.cos(rad(a))),r1(x/Math.sin(rad(a))),r1(x*a/100)],cmU,true),e:`cos ${a}° = ${r}${p}/${p}${q}, donc ${p}${q} = ${r}${p} ÷ cos ${a}° = ${x} ÷ cos ${a}° ≈ ${num(ans)} cm.`}},
cosWord(){const a=pick([60,62,65,68,70,72]),h=pick([3,4,5,6]),ans=r1(h*Math.cos(rad(a)));
 return{q:`Une échelle de ${h} m forme un angle de ${a}° avec le sol. À quelle distance du mur son pied se trouve-t-il ? (arrondi au dixième)`,o:nOpts(ans,[r1(h*Math.sin(rad(a))),r1(h/Math.cos(rad(a))),r1(h*a/100)],n=>U(n,'m'),true),e:`Le pied de l’échelle est à une distance d du mur. L’angle avec le sol est en bas, d est le côté adjacent et l’échelle est l’hypoténuse : cos ${a}° = d/${h}. Donc d = ${h} × cos ${a}° ≈ ${num(ans)} m.`}},
/* ----- Cosinus : angles ----- */
cosAngExpr(){const t=tri(),{r,p,q}=t,[a,b,c]=pick(GT.slice(0,4)),[x,y]=legs([a,b]);
 return{q:`Le triangle ${t.n} est rectangle en ${r}, ${r}${p} = ${x} cm, ${r}${q} = ${y} cm et ${p}${q} = ${c} cm. Quelle égalité permet de calculer l’angle ${r}${p}${q} ?`,o:sOpts(`cos(${r}${p}${q}) = ${x}/${c}`,[`cos(${r}${p}${q}) = ${y}/${c}`,`cos(${r}${p}${q}) = ${c}/${x}`,`cos(${r}${p}${q}) = ${x}/${y}`]),e:`Pour l’angle en ${p}, le côté adjacent est [${r}${p}] (${x} cm) et l’hypoténuse est [${p}${q}] (${c} cm). Donc cos(${r}${p}${q}) = ${x}/${c}.`}},
cosAng(){let x,h;h=R(5,12);x=R(2,h-1);const t=tri(),{r,p,q}=t,ans=degR(Math.acos(x/h));
 return{q:`Le triangle ${t.n} est rectangle en ${r}, ${r}${p} = ${x} cm et ${p}${q} = ${h} cm. Calcule l’angle ${r}${p}${q} (arrondi au degré).`,o:nOpts(ans,[degR(Math.asin(x/h)),degR(Math.atan(x/h)),90-ans+1],n=>n+'°',true),e:`cos(${r}${p}${q}) = ${r}${p}/${p}${q} = ${x}/${h} ≈ ${num(Math.round(x/h*1000)/1000)}. Donc ${r}${p}${q} = cos⁻¹(${x}/${h}) ≈ ${ans}°.`}},
cosAngTr(){const t=tri(),{r,p,q}=t,[a,b,c]=pick(GT.slice(0,4)),[x,y]=legs([a,b]),ans=degR(Math.acos(x/c));
 return{q:`Le triangle ${t.n} est rectangle en ${r}, ${r}${p} = ${x} cm, ${r}${q} = ${y} cm et ${p}${q} = ${c} cm. Calcule l’angle ${r}${p}${q} (arrondi au degré).`,o:nOpts(ans,[degR(Math.asin(x/c)),degR(Math.atan(x/c)),degR(Math.atan(y/x))],n=>n+'°',true),e:`cos(${r}${p}${q}) = ${r}${p}/${p}${q} = ${x}/${c}. Donc ${r}${p}${q} = cos⁻¹(${x}/${c}) ≈ ${ans}°.`}},
cosAngWord(){const h=pick([3,4,5,6,8]),adj=Math.round(h*pick([0.82,0.86,0.9,0.94])*10)/10,ans=degR(Math.acos(adj/h));
 return{q:`Une rampe de ${h} m de long monte jusqu’à une plateforme. Sa projection horizontale mesure ${num(adj)} m. Quel angle fait la rampe avec l’horizontale ? (arrondi au degré)`,o:nOpts(ans,[degR(Math.asin(adj/h)),degR(Math.atan(adj/h)),90-ans+2],n=>n+'°',true),e:`La projection horizontale est le côté adjacent à l’angle, la rampe est l’hypoténuse : cos(α) = ${num(adj)}/${h} ≈ ${num(Math.round(adj/h*1000)/1000)}. Donc α = cos⁻¹(${num(adj)}/${h}) ≈ ${ans}°.`}},
/* ----- Inégalité triangulaire ----- */
triIneq(){const ok=pick([0,1]);let x,y,z;do{x=R(2,9);y=R(2,9);z=ok?R(Math.abs(x-y)+1,x+y-1):R(x+y+1,x+y+6)}while(z<=0||(ok&&z>=x+y));
 const s=[x,y,z].sort((u,v)=>u-v),big=s[2],sm=s[0]+s[1],ans=ok?'Oui':'Non';
 return{q:`Peut-on construire un triangle dont les côtés mesurent ${s[0]} cm, ${s[1]} cm et ${s[2]} cm ?`,o:sOpts(ans,[ok?'Non':'Oui','Oui, mais seulement s’il est rectangle','On ne peut pas savoir']),e:`Le plus grand côté mesure ${big} cm et la somme des deux autres est ${s[0]} + ${s[1]} = ${sm} cm. ${ok?`Comme ${big} < ${sm}, le triangle existe.`:`Comme ${big} > ${sm}, le triangle est impossible : les deux petits côtés ne peuvent pas se rejoindre.`}`}},
triRange(){const a=R(3,7),b=R(a,a+6),lo=b-a,hi=a+b,valid=[];for(let v=lo+1;v<hi;v++)valid.push(v);
 const bad=pick([hi,hi+R(1,3),...(lo>0?[lo]:[])]),opts=shuffle(valid).slice(0,3);
 return{q:`Deux côtés d’un triangle mesurent ${a} cm et ${b} cm. Parmi ces longueurs, laquelle ne peut pas être celle du troisième côté ?`,o:[cmU(bad),...opts.map(cmU)],e:`Le troisième côté doit être plus grand que ${b} ${M} ${a} = ${lo} cm et plus petit que ${a} + ${b} = ${hi} cm. ${cmU(bad)} ne vérifie pas cette condition.`}},
triAlign(){const n=pick(GNAMES),[A,B,C]=n,x=R(2,9),y=R(2,9);
 return{q:`On a ${A}${B} = ${x} cm, ${B}${C} = ${y} cm et ${A}${C} = ${x+y} cm. Que peut-on dire des points ${A}, ${B} et ${C} ?`,o:sOpts(`Ils sont alignés (${B} est entre ${A} et ${C})`,[`${A}${B}${C} est un triangle rectangle`,`${A}${B}${C} est un triangle isocèle`,`${A}${B}${C} est un vrai triangle`]),e:`${A}${B} + ${B}${C} = ${x} + ${y} = ${x+y} = ${A}${C}. Quand le plus grand côté est égal à la somme des deux autres, le triangle est aplati : ${A}, ${B} et ${C} sont alignés, avec ${B} entre ${A} et ${C}.`}},
triIsoc(){const a=R(2,8),b=R(2*a+1,2*a+8),ans=a+2*b;
 return{q:`Un triangle isocèle a un côté de ${a} cm et un côté de ${b} cm. Quel est son périmètre ?`,o:nOpts(ans,[2*a+b,a+b,2*(a+b)],cmU,true),e:`Un triangle isocèle a deux côtés égaux. Avec deux côtés de ${a} cm et un de ${b} cm, on aurait ${a} + ${a} = ${2*a} < ${b} : impossible. Les côtés sont donc ${b}, ${b} et ${a} : périmètre = ${b} + ${b} + ${a} = ${ans} cm.`}},
/* ----- Droites du triangle ----- */
triLines(){const [q,ok,bad,e]=pick(NAMES6);return{q,o:[ok,...bad],e}},
midPar(){const t=pick(GNAMES),[A,B,C]=t,ok=`(IJ) et (${B}${C}) sont parallèles`;
 return{q:`Dans le triangle ${t.join('')}, I est le milieu de [${A}${B}] et J est le milieu de [${A}${C}]. Que peut-on dire des droites (IJ) et (${B}${C}) ?`,o:[ok,`(IJ) et (${B}${C}) sont perpendiculaires`,`(IJ) et (${B}${C}) sont confondues`,`On ne peut rien dire`],e:`D’après le théorème de la droite des milieux, la droite qui passe par les milieux de deux côtés d’un triangle est parallèle au troisième côté : (IJ) // (${B}${C}).`}},
midLine(){const t=pick(GNAMES),[A,B,C]=t,k=R(3,15)*2,half=k/2;
 return{q:`Dans le triangle ${t.join('')}, I est le milieu de [${A}${B}] et J est le milieu de [${A}${C}]. On sait que ${B}${C} = ${k} cm. Calcule IJ.`,o:nOpts(half,[k*2,k,k-2],cmU,true),e:`D’après le théorème de la droite des milieux, IJ = ${B}${C} ÷ 2 = ${k} ÷ 2 = ${half} cm.`}},
midLineRev(){const t=pick(GNAMES),[A,B,C]=t,ij=R(3,14);
 return{q:`Dans le triangle ${t.join('')}, I est le milieu de [${A}${B}] et J est le milieu de [${A}${C}]. On sait que IJ = ${ij} cm. Calcule ${B}${C}.`,o:nOpts(2*ij,[ij/2,ij,ij+2],cmU,true),e:`Le segment qui joint les milieux de deux côtés mesure la moitié du troisième côté : IJ = ${B}${C} ÷ 2. Donc ${B}${C} = 2 × IJ = 2 × ${ij} = ${2*ij} cm.`}},
midPerim(){const [a,b,c]=pick([[6,8,10],[8,10,12],[10,14,16],[12,16,20],[14,18,22],[9,12,15],[10,12,14]]),s=(a+b+c)/2;
 return{q:`Un triangle a pour côtés ${a} cm, ${b} cm et ${c} cm. On joint les milieux de ses trois côtés. Quel est le périmètre du petit triangle obtenu ?`,o:nOpts(s,[a+b+c,(a+b+c)/4,(a+b+c)*2],cmU,true),e:`Chaque côté du petit triangle est la moitié du côté parallèle du grand triangle (droite des milieux). Son périmètre est donc la moitié de celui du grand : (${a} + ${b} + ${c}) ÷ 2 = ${a+b+c} ÷ 2 = ${s} cm.`}},
/* ----- Translations ----- */
transDef(){const [q,ok,bad,e]=pick(NAMES7);return{q,o:[ok,...bad],e}},
transPar(){const t=pick([['A','B','D','C'],['A','D','B','C'],['B','A','C','D'],['D','A','C','B']]),[x,y,z,w]=t;
 return{q:`ABCD est un parallélogramme. La translation qui transforme ${x} en ${y} transforme ${z} en quel point ?`,o:sOpts(w,['A','B','C','D'].filter(v=>v!==w)),e:`Dans un parallélogramme, les côtés opposés sont parallèles et de même longueur. [${x}${y}] et [${z}${w}] sont deux côtés opposés (même direction, même sens, même longueur). La translation qui transforme ${x} en ${y} transforme donc ${z} en ${w}.`}},
transLen(){const v=pick([0,1,2,3]),X=R(3,15),it=[
  {q:`Un segment mesure ${X} cm. Quelle est la longueur de son image par une translation ?`,f:n=>U(n,'cm'),w:'Une translation conserve les longueurs.'},
  {q:`Un angle mesure ${X*3}°. Quelle est la mesure de son image par une translation ?`,f:n=>num(n)+'°',w:'Une translation conserve les angles.',X:X*3},
  {q:`Un triangle a une aire de ${X*2} cm². Quelle est l’aire de son image par une translation ?`,f:n=>U(n,'cm²'),w:'Une translation conserve les aires.',X:X*2},
  {q:`Un rectangle a un périmètre de ${X*4} cm. Quel est le périmètre de son image par une translation ?`,f:n=>U(n,'cm'),w:'Une translation conserve les longueurs, donc les périmètres.',X:X*4}][v],V=it.X||X;
 return{q:it.q,o:nOpts(V,[V*2,V/2,V+10],it.f,true),e:`${it.w} La mesure ne change pas : ${it.f(V)}.`}},
transDist(){const n=R(3,12),pts=pick([['M','M′'],['N','N′'],['P','P′']]),[X,Y]=pts;
 return{q:`La translation qui transforme A en B, avec AB = ${n} cm, transforme ${X} en ${Y}. Quelle est la longueur de [${X}${Y}] ?`,o:nOpts(n,[2*n,n/2,n+2],cmU,true),e:`Une translation déplace tous les points de la même longueur, dans la même direction et le même sens. ${X}${Y} = AB = ${n} cm.`}}
};

const NAMES6=[
['La hauteur issue d’un sommet d’un triangle est…','la droite qui passe par ce sommet et qui est perpendiculaire au côté opposé',['la droite qui passe par ce sommet et par le milieu du côté opposé','la droite perpendiculaire à un côté en son milieu','la droite qui partage l’angle en deux angles égaux'],'La hauteur est perpendiculaire au côté opposé et passe par le sommet.'],
['La médiane issue d’un sommet d’un triangle est…','la droite qui passe par ce sommet et par le milieu du côté opposé',['la droite qui passe par ce sommet et qui est perpendiculaire au côté opposé','la droite perpendiculaire à un côté en son milieu','la droite qui partage l’angle en deux angles égaux'],'La médiane relie un sommet au milieu du côté opposé.'],
['La médiatrice d’un côté d’un triangle est…','la droite perpendiculaire à ce côté en son milieu',['la droite qui passe par le sommet opposé et par le milieu de ce côté','la droite qui passe par le sommet opposé et qui est perpendiculaire à ce côté','la droite qui partage un angle en deux angles égaux'],'La médiatrice est perpendiculaire au segment et passe par son milieu.'],
['La bissectrice d’un angle est…','la droite qui partage cet angle en deux angles de même mesure',['la droite perpendiculaire au côté opposé','la droite qui passe par le milieu du côté opposé','la droite perpendiculaire à un côté en son milieu'],'La bissectrice coupe l’angle en deux angles égaux.'],
['Les trois médiatrices d’un triangle se coupent en un point qui est…','le centre du cercle qui passe par les trois sommets',['le centre du cercle tangent aux trois côtés','le milieu d’un des côtés','toujours un sommet du triangle'],'Ce point est à égale distance des trois sommets : c’est le centre du cercle circonscrit au triangle.'],
['Les trois bissectrices d’un triangle se coupent en un point qui est…','le centre du cercle tangent aux trois côtés',['le centre du cercle qui passe par les trois sommets','le milieu d’un des côtés','toujours un sommet du triangle'],'Ce point est à égale distance des trois côtés : c’est le centre du cercle inscrit dans le triangle.']];
const NAMES7=[
['Une translation est définie par…','une direction, un sens et une longueur',['un centre et un angle','un axe de symétrie','un point fixe et un rapport'],'Pour définir une translation, on précise de combien, dans quelle direction et dans quel sens on déplace les points.'],
['Quelle propriété n’est pas conservée par une translation ?','la position de la figure',['les longueurs','les angles','les aires'],'Une translation déplace la figure, donc sa position change. Les longueurs, les angles et les aires restent les mêmes.'],
['L’image d’une droite par une translation est…','une droite parallèle à la première',['une droite perpendiculaire à la première','une demi-droite','un segment'],'Une translation conserve le parallélisme : l’image d’une droite est une droite parallèle (ou la même droite).'],
['L’image d’un cercle par une translation est…','un cercle de même rayon',['un cercle de rayon double','une ellipse','un disque de même centre'],'Une translation conserve les longueurs, donc le rayon ne change pas : seul le centre est déplacé.']];

const CG=[
 [GG.pyWhich,GG.pyHyp,GG.cosDef,GG.triLines,GG.transDef],
 [GG.pyHypSq,GG.pyLeg,GG.pyRecip,GG.cosExpr,GG.cosAngExpr,GG.triIneq,GG.midPar,GG.transPar,GG.transLen],
 [GG.pyHypRoot,GG.pyLegRoot,GG.cosLen,GG.cosAng,GG.triRange,GG.midLine],
 [GG.pyHypApprox,GG.pyLadder,GG.pyRecipWhere,GG.cosHyp,GG.cosAngTr,GG.triAlign,GG.midLineRev],
 [GG.pyDiag,GG.pyHeight,GG.pyRecipDec,GG.cosWord,GG.cosAngWord,GG.triIsoc,GG.midPerim,GG.transDist]];

const COURS_G=[
['Pythagore : l’hypoténuse','<p>Dans un triangle rectangle, le côté opposé à l’angle droit est l’<b>hypoténuse</b> : c’est le plus long côté. <b>Théorème de Pythagore</b> : le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés.</p>'+triR+'<p class="ex">ABC rectangle en A :<br>BC² = AB² + AC²<br>Si AB = 3 et AC = 4 : BC² = 9 + 16 = 25, donc BC = √25 = 5.</p>'],
['Pythagore : un côté de l’angle droit','<p>Si on connaît l’hypoténuse et un autre côté, on soustrait : AB² = BC² − AC².</p><p class="ex">BC = 13 et AC = 12 :<br>AB² = 13² − 12² = 169 − 144 = 25, donc AB = 5.</p><p>Si le résultat n’est pas un carré parfait, on donne la valeur exacte (√13) ou une valeur arrondie.</p>'],
['Réciproque de Pythagore','<p>Si, dans un triangle, le carré du plus grand côté est égal à la somme des carrés des deux autres, alors ce triangle est rectangle (l’angle droit est opposé au plus grand côté). Si l’égalité est fausse, le triangle n’est pas rectangle.</p><p class="ex">Côtés 5, 12 et 13 : 13² = 169 et 5² + 12² = 25 + 144 = 169. Égalité vraie : le triangle est rectangle.<br>Côtés 4, 6 et 8 : 8² = 64 et 4² + 6² = 52. Égalité fausse : il n’est pas rectangle.</p>'],
['Le cosinus : calculer une longueur','<p>Dans un triangle rectangle, pour un angle aigu : <b>cosinus = côté adjacent ÷ hypoténuse</b>.</p>'+triC+'<p class="ex">cos(α) = AB / BC<br>BC = 8 cm et α = 40° : AB = 8 × cos 40° ≈ 6,1 cm.</p>'],
['Le cosinus : calculer un angle','<p>Quand on connaît les longueurs du côté adjacent et de l’hypoténuse, on calcule le quotient, puis on utilise la touche cos⁻¹ (ou arccos) de la calculatrice.</p><p class="ex">AB = 4 cm et BC = 5 cm : cos(α) = 4/5 = 0,8, donc α = cos⁻¹(0,8) ≈ 37°.</p><p>La calculatrice doit être en mode degrés.</p>'],
['L’inégalité triangulaire','<p>Dans un triangle, chaque côté est plus petit que la somme des deux autres. Il suffit de vérifier avec le plus grand côté. Si le plus grand côté est égal à la somme des deux autres, les trois points sont alignés.</p><p class="ex">3, 4 et 8 : 8 &gt; 3 + 4, impossible.<br>3, 4 et 7 : 7 = 3 + 4, points alignés.<br>3, 4 et 6 : 6 &lt; 3 + 4, le triangle existe.</p>'],
['Droites dans le triangle','<p><b>Hauteur</b> : droite passant par un sommet et perpendiculaire au côté opposé. <b>Médiane</b> : droite passant par un sommet et par le milieu du côté opposé. <b>Médiatrice</b> : droite perpendiculaire à un côté en son milieu. <b>Bissectrice</b> : droite qui partage un angle en deux angles égaux.</p><p>Les trois médiatrices se coupent au centre du cercle circonscrit, les trois bissectrices au centre du cercle inscrit.</p><p><b>Théorème de la droite des milieux</b> : dans un triangle, la droite qui passe par les milieux de deux côtés est parallèle au troisième côté, et le segment qui joint ces milieux mesure la moitié de ce troisième côté.</p><p class="ex">I milieu de [AB], J milieu de [AC], BC = 10 cm :<br>(IJ) // (BC) et IJ = 5 cm.</p>'],
['Les translations','<p>Une translation fait « glisser » une figure : elle est définie par une direction, un sens et une longueur. Tous les points sont déplacés de la même façon. Elle conserve les longueurs, les angles, les aires et le parallélisme : l’image d’une figure a la même forme et la même taille.</p><p class="ex">ABCD parallélogramme : la translation qui transforme A en B transforme D en C.</p>']];

const LESSONS_G=[
{t:'Pythagore : l’hypoténuse',say:'<p>Dans un triangle rectangle, le côté le plus long s’appelle l’hypoténuse : il est en face de l’angle droit. Le théorème de Pythagore relie les trois côtés : si l’angle droit est en A, alors BC² = AB² + AC².</p>',
 st:['ABC est rectangle en A, avec AB = 6 cm et AC = 8 cm. On cherche BC, l’hypoténuse (en face de A).','BC² = AB² + AC² = 6² + 8² = 36 + 64 = 100.','BC = √100 = <b>10 cm</b>.','Si le résultat n’est pas un carré parfait, on garde la racine (valeur exacte) ou on arrondit : par exemple √13 ≈ 3,6.'],
 alt:'<p>Commence toujours par repérer l’angle droit : l’hypoténuse est le côté d’en face. On additionne les carrés des deux petits côtés, jamais les longueurs elles-mêmes : 6 + 8 = 14, mais l’hypoténuse vaut 10.</p>',g:[GG.pyWhich,GG.pyHyp,GG.pyHypSq,GG.pyHypRoot,GG.pyHypApprox,GG.pyDiag]},
{t:'Pythagore : un côté de l’angle droit',say:'<p>Quand on connaît l’hypoténuse, on soustrait : le carré de l’hypoténuse moins le carré de l’autre côté donne le carré du côté cherché.</p>',
 st:['ABC est rectangle en A, BC = 13 cm et AB = 5 cm. On cherche AC.','BC² = AB² + AC², donc AC² = BC² − AB² = 13² − 5² = 169 − 25 = 144.','AC = √144 = <b>12 cm</b>.'],
 alt:'<p>L’hypoténuse est toujours le plus grand côté : si ton résultat pour un côté de l’angle droit est plus grand que l’hypoténuse, tu as additionné au lieu de soustraire.</p>',g:[GG.pyLeg,GG.pyLegRoot,GG.pyLadder,GG.pyHeight]},
{t:'Réciproque de Pythagore',say:'<p>On connaît les trois côtés d’un triangle et on veut savoir s’il est rectangle. On compare le carré du plus grand côté avec la somme des carrés des deux autres. Si c’est égal, le triangle est rectangle ; sinon, il ne l’est pas.</p>',
 st:['Triangle de côtés 6, 8 et 10 : le plus grand côté est 10.','10² = 100 et 6² + 8² = 36 + 64 = 100.','Égalité vraie : le triangle est <b>rectangle</b>, l’angle droit est en face du côté de 10 cm.','Côtés 5, 6 et 8 : 8² = 64 mais 5² + 6² = 61. Égalité fausse : <b>pas rectangle</b>.'],
 alt:'<p>On calcule les deux membres séparément, puis on compare : on n’écrit pas l’égalité à l’avance. Le plus grand côté est celui qui est en face de l’angle droit éventuel.</p>',g:[GG.pyRecip,GG.pyRecipWhere,GG.pyRecipDec]},
{t:'Le cosinus : calculer une longueur',say:'<p>Pour un angle aigu d’un triangle rectangle : cosinus = côté adjacent ÷ hypoténuse. Le côté adjacent est celui qui touche l’angle sans être l’hypoténuse.</p>',
 st:['ABC est rectangle en A, l’angle ABC mesure 40° et BC = 8 cm. On cherche AB.','AB touche l’angle en B et BC est l’hypoténuse : cos 40° = AB / BC.','AB = BC × cos 40° = 8 × cos 40° ≈ <b>6,1 cm</b> (calculatrice en degrés).','Si on cherche l’hypoténuse, on divise : BC = AB ÷ cos 40°.'],
 alt:'<p>Pour retenir : « adjacent sur hypoténuse ». Le côté adjacent est « collé » à l’angle. Le cosinus d’un angle aigu est compris entre 0 et 1, donc le côté adjacent est plus court que l’hypoténuse.</p>',g:[GG.cosDef,GG.cosExpr,GG.cosLen,GG.cosHyp,GG.cosWord]},
{t:'Le cosinus : calculer un angle',say:'<p>Quand on connaît le côté adjacent et l’hypoténuse, on calcule d’abord le quotient, puis on trouve l’angle avec la touche cos⁻¹ (ou arccos) de la calculatrice, en mode degrés.</p>',
 st:['ABC est rectangle en A, AB = 4 cm et BC = 5 cm. On cherche l’angle ABC.','cos(ABC) = AB / BC = 4 / 5 = 0,8.','ABC = cos⁻¹(0,8) ≈ <b>37°</b>.'],
 alt:'<p>Vérifie que ton angle est entre 0° et 90° et que la calculatrice est bien en degrés. Plus le quotient est proche de 1, plus l’angle est petit.</p>',g:[GG.cosAngExpr,GG.cosAng,GG.cosAngTr,GG.cosAngWord]},
{t:'L’inégalité triangulaire',say:'<p>Pour construire un triangle, il faut que le plus grand côté soit plus petit que la somme des deux autres. S’il est égal à cette somme, le triangle est aplati : les trois points sont alignés.</p>',
 st:['Côtés 4, 5 et 8 : le plus grand est 8, et 4 + 5 = 9.','8 &lt; 9 : le triangle existe.','Côtés 3, 4 et 8 : 3 + 4 = 7 &lt; 8, c’est <b>impossible</b>.','Côtés 3, 4 et 7 : 3 + 4 = 7, les points sont <b>alignés</b>.'],
 alt:'<p>Imagine deux bâtons de 3 cm et 4 cm articulés : l’écart entre leurs extrémités ne peut pas dépasser 7 cm (bâtons alignés) ni être plus petit que 1 cm. Le troisième côté est donc strictement compris entre 1 et 7.</p>',g:[GG.triIneq,GG.triRange,GG.triAlign,GG.triIsoc]},
{t:'Droites dans le triangle',say:'<p>Hauteur, médiane, médiatrice et bissectrice sont quatre droites différentes. Le théorème de la droite des milieux est très utile : si I et J sont les milieux de [AB] et [AC], alors (IJ) est parallèle à (BC) et IJ = BC ÷ 2.</p>',
 st:['I est le milieu de [AB] et J le milieu de [AC]. BC = 14 cm.','D’après le théorème de la droite des milieux, (IJ) // (BC).','IJ = BC ÷ 2 = 14 ÷ 2 = <b>7 cm</b>.','Si IJ = 6 cm, alors BC = 2 × 6 = <b>12 cm</b>.'],
 alt:'<p>Le segment qui relie deux milieux est deux fois plus court que le côté parallèle. Médiane = « milieu », hauteur = « perpendiculaire », médiatrice = « perpendiculaire en son milieu ».</p>',g:[GG.triLines,GG.midPar,GG.midLine,GG.midLineRev,GG.midPerim]},
{t:'Les translations',say:'<p>Une translation fait glisser une figure sans la tourner ni la déformer. L’image d’un segment est un segment de même longueur, parallèle au premier. Les angles, les aires et les périmètres ne changent pas.</p>',
 st:['La translation qui transforme A en B déplace chaque point de la longueur AB, dans la direction et le sens de A vers B.','ABCD est un parallélogramme : [AB] et [DC] sont parallèles et de même longueur. La translation qui transforme A en B transforme D en C.','Un triangle d’aire 18 cm² a pour image un triangle d’aire <b>18 cm²</b>.'],
 alt:'<p>Pense à un meuble qu’on pousse sans le tourner : il se déplace entièrement, mais sa forme et sa taille restent identiques. Tous les points se déplacent de la même longueur dans la même direction.</p>',g:[GG.transDef,GG.transPar,GG.transLen,GG.transDist]}];

const PIEGE_G=[
'Repérer d’abord l’angle droit : l’hypoténuse est le côté opposé. On additionne les carrés des deux petits côtés (jamais les longueurs), puis on prend la racine carrée.',
'Pour un côté de l’angle droit, on soustrait : AC² = BC² − AB². L’hypoténuse est toujours le plus grand côté.',
'On calcule séparément le carré du plus grand côté et la somme des carrés des deux autres, puis on compare. Si les nombres sont différents, le triangle n’est pas rectangle.',
'Cosinus = côté adjacent ÷ hypoténuse. Pour trouver l’hypoténuse, on divise par le cosinus ; pour trouver le côté adjacent, on multiplie. Calculatrice en degrés.',
'On calcule d’abord le quotient adjacent ÷ hypoténuse, puis on utilise cos⁻¹. Le résultat est un angle compris entre 0° et 90°.',
'On compare le plus grand côté à la somme des deux autres : plus petit, le triangle existe ; égal, les points sont alignés ; plus grand, c’est impossible.',
'Ne pas confondre hauteur (perpendiculaire), médiane (milieu) et médiatrice (perpendiculaire en son milieu). Droite des milieux : IJ = BC ÷ 2 et (IJ) // (BC).',
'Une translation conserve les longueurs, les angles, les aires et le parallélisme, mais elle déplace la figure. Dans un parallélogramme ABCD, A→B donne D→C.'];

addChapter(0,{name:'Géométrie',cours:COURS_G,lessons:LESSONS_G,piege:PIEGE_G,pool:CG});
