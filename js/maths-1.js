/* Maths 4ème · chapitres 1 et 2 : Calcul littéral, Solides */
const DATA=[{cours:[
['Écrire une expression','<p>Une lettre remplace un nombre. On peut retirer le signe × devant une lettre ou une parenthèse.</p><p class="ex">3 × x = 3x<br>a × a = a²<br>1 × x = x</p>'],
['Traduire une phrase','<p>Attention aux parenthèses quand on parle d’une somme ou d’une différence.</p><p class="ex">Le double de x, augmenté de 5 : 2x + 5<br>Le double de la somme de x et de 5 : 2(x + 5)</p>'],
['Calculer pour une valeur','<p>On remplace la lettre par le nombre, avec des parenthèses s’il est négatif.</p><p class="ex">Pour x = −2 :<br>x² + 3x = (−2)² + 3 × (−2) = 4 − 6 = −2</p>'],
['Réduire','<p>On regroupe les termes de même famille : les x² ensemble, les x ensemble, les nombres ensemble.</p><p class="ex">5x + 2 − 3x + 6 = 2x + 8</p><p>Attention : 2x + 3 ne fait pas 5x.</p>'],
['Développer','<p>On transforme un produit en somme. Le nombre devant multiplie <b>chaque</b> terme.</p><p class="ex">k(a + b) = ka + kb<br>k(a − b) = ka − kb<br>3(x + 4) = 3x + 12<br>−2(x − 5) = −2x + 10</p>'],
['Double distributivité','<p>Chaque terme de la première parenthèse multiplie chaque terme de la seconde.</p><p class="ex">(a + b)(c + d) = ac + ad + bc + bd<br>(x + 3)(x + 5) = x² + 5x + 3x + 15 = x² + 8x + 15</p>'],
['Factoriser','<p>C’est le contraire : on cherche le facteur commun, le plus grand possible.</p><p class="ex">5x + 20 = 5 × x + 5 × 4 = 5(x + 4)<br>6x² + 9x = 3x × 2x + 3x × 3 = 3x(2x + 3)</p>'],
['Tester une égalité','<p>On remplace la lettre par la valeur proposée et on calcule chaque membre. Si les deux résultats sont égaux, la valeur est solution.</p><p class="ex">3x + 5 = 20 pour x = 5 :<br>3 × 5 + 5 = 20 ✓</p>'],
['Programmes de calcul','<p>On écrit chaque étape avec la lettre, en mettant des parenthèses quand on multiplie un résultat entier.</p><p class="ex">Choisir x, ajouter 3, multiplier par 2 :<br>(x + 3) × 2 = 2x + 6</p>']]},
{cours:[
['La pyramide','<p>Une base qui est un polygone, des faces latérales triangulaires qui se rejoignent au sommet. La hauteur part du sommet et est perpendiculaire à la base.</p>'+pyr],
['Le cône de révolution','<p>Sa base est un disque. On l’obtient en faisant tourner un triangle rectangle autour d’un côté de l’angle droit. Son patron : un disque et un secteur de disque.</p>'+cone],
['Les volumes','<p>Pavé droit : L × l × h<br>Prisme droit et cylindre : aire de la base × h<br>Pyramide et cône : <b>aire de la base × h ÷ 3</b></p><p>Aire d’un disque : π × r²<br>Aire d’un triangle : base × hauteur ÷ 2</p><p class="ex">Pyramide, base carrée de côté 3 cm, h = 5 cm :<br>V = (3 × 3) × 5 ÷ 3 = 15 cm³</p>'],
['Valeur exacte ou arrondie','<p>Valeur exacte : on garde π dans le résultat. Valeur approchée : on remplace π par la touche π de la calculatrice, puis on arrondit.</p><p class="ex">Cône, r = 3 cm, h = 4 cm :<br>V = π × 3² × 4 ÷ 3 = 12π cm³ ≈ 37,7 cm³</p>'],
['Le cône et Pythagore','<p>Le rayon r, la hauteur h et la génératrice g (le côté oblique) forment un triangle rectangle : g² = r² + h².</p><p class="ex">r = 3 cm et g = 5 cm :<br>h² = 5² − 3² = 16, donc h = 4 cm</p>'],
['Les solides composés','<p>On calcule le volume de chaque partie, puis on additionne (ou on soustrait si on creuse).</p><p class="ex">Pavé + pyramide de même base :<br>V = L × l × h₁ + L × l × h₂ ÷ 3</p>'],
['Les unités','<p class="ex">1 L = 1 dm³ = 1 000 cm³<br>1 m³ = 1 000 L<br>1 cm = 10 mm</p><p>Toutes les longueurs doivent être dans la même unité avant de calculer.</p>']]}];

/* ---------- Calcul littéral ---------- */
const WORD={2:'double',3:'triple',4:'quadruple'};
const GL={
simpl(){const v=pick(['x','a','n','t']),k=R(2,9),ans=k+v+'²';
 return{q:`Écris plus simplement : ${k} × ${v} × ${v}`,o:sOpts(ans,[k+v,2*k+v,`${k} + ${v}²`,`${k}${v}³`]),e:`${v} × ${v} = ${v}², donc ${k} × ${v} × ${v} = ${ans}.`}},
evalLin(){const v=pick(LET),a=R(2,6),b=R(1,9),x=R(2,6),ans=a*x+b;
 return{q:`Combien vaut ${poly([0,a,b],v)} pour ${v} = ${x} ?`,o:nOpts(ans,[Number(''+a+x)+b,(a+b)*x,a+x+b]),e:`On remplace ${v} par ${x} : ${a} × ${x} + ${b} = ${a*x} + ${b} = ${ans}. La multiplication se fait avant l’addition.`}},
translate(){const v=pick(LET),k=R(2,4),w=WORD[k],c=R(5,9),s=pick([1,-1]),op=s>0?'+':M,ans=`${k}${v} ${op} ${c}`;
 return{q:`Quelle expression correspond à « le ${w} d’un nombre ${v}, ${s>0?'augmenté':'diminué'} de ${c} » ?`,o:sOpts(ans,[`${k}(${v} ${op} ${c})`,`${v}² ${op} ${c}`,`${k+c}${v}`,`${k} ${op} ${c}${v}`]),e:`Le ${w} de ${v} s’écrit ${k}${v}. On ${s>0?'ajoute':'retire'} ensuite ${c} : ${ans}.`}},
evalQuad(){const v=pick(LET),a=R(1,3),b=R(1,9),x=R(2,5),s=pick([1,-1]),ans=a*x*x+s*b;
 return{q:`Combien vaut ${poly([a,0,s*b],v)} pour ${v} = ${x} ?`,o:nOpts(ans,[a*2*x+s*b,(a*x)**2+s*b,a*x*x-s*b]),e:`${v}² vaut ${x} × ${x} = ${x*x}. Donc ${a===1?'':a+' × '}${x*x} ${s>0?'+':M} ${b} = ${ans}.`}},
reduceAdd(){const v=pick(LET),a=R(2,9),b=R(1,9),c=R(2,9),d=R(1,9),ts=[[a,1],[b,0],[c,1],[d,0]],ans=red(ts);
 return{q:`Réduis : ${ex(ts,v)}`,o:pOpts(ans,[[0,a+b+c+d,0],[0,a+c,b*d],[0,b+d,a+c]],v),e:`On regroupe les ${v} : ${a}${v} + ${c}${v} = ${a+c}${v}, puis les nombres : ${b} + ${d} = ${b+d}. Résultat : ${poly(ans,v)}.`}},
dev(signed){const v=pick(LET),k=R(2,9),b=signed?pick([1,1,2,3]):1,a=R(2,9),s=signed?pick([1,-1]):1,ans=[0,k*b,k*s*a],ins=[0,b,s*a];
 return{q:`Développe : ${k}(${poly(ins,v)})`,o:pOpts(ans,[[0,k*b,s*a],[0,k*b,-k*s*a],[0,k*b,k+s*a]],v),e:`${k} multiplie chaque terme de la parenthèse : ${k} × ${poly([0,b,0],v)} = ${poly([0,k*b,0],v)} et ${k} × ${par(s*a)} = ${num(k*s*a)}. Résultat : ${poly(ans,v)}.`}},
evalNeg(){const v=pick(LET),a=pick([0,1,1,2]),b=pick([-5,-4,-3,-2,2,3,4,5]),c=pick([-6,-3,0,2,4,7]),x=-R(1,4),p=[a,b,c],ans=ev(p,x);
 return{q:`Combien vaut ${poly(p,v)} pour ${v} = ${num(x)} ?`,o:nOpts(ans,[-a*x*x+b*x+c,a*x*x-b*x+c,a*x*x+b*x-c]),e:`On remplace ${v} par ${num(x)} : ${sub(p,x)} = ${num(ans)}.${a?` Le carré d’un nombre négatif est positif : (${num(x)})² = ${x*x}.`:''}`}},
reduceSub(){let a,b,c,d;do{a=R(2,9);b=R(1,9);c=R(1,9);d=R(1,9)}while(a===c||b===d);const v=pick(LET),ts=[[a,1],[b,0],[-c,1],[-d,0]],ans=red(ts);
 return{q:`Réduis : ${ex(ts,v)}`,o:pOpts(ans,[[0,a-c,b+d],[0,a+c,b-d],[0,a-c+b-d,0]],v),e:`${a}${v} ${M} ${c}${v} = ${poly([0,a-c,0],v)} et ${b} ${M} ${d} = ${num(b-d)}. Résultat : ${poly(ans,v)}.`}},
translate2(){const v=pick(LET),k=R(2,4),w=WORD[k],c=R(2,9),s=pick([1,-1]),op=s>0?'+':M,ans=`${k}(${v} ${op} ${c})`;
 return{q:`Quelle expression correspond à « le ${w} de la ${s>0?'somme':'différence'} d’un nombre ${v} et de ${c} » ?`,o:sOpts(ans,[`${k}${v} ${op} ${c}`,`${v}(${k} ${op} ${c})`,`${k} ${op} ${c}${v}`]),e:`${v} ${op} ${c} se calcule en premier : on le met entre parenthèses, puis on multiplie par ${k} : ${ans}.`}},
devNeg(){const v=pick(LET),k=R(2,6),b=pick([1,2,3]),a=R(1,9),s=pick([1,-1]),ins=[0,b,s*a],ans=[0,-k*b,-k*s*a];
 return{q:`Développe : ${M}${k}(${poly(ins,v)})`,o:pOpts(ans,[[0,-k*b,k*s*a],[0,-k*b,s*a],[0,k*b,k*s*a],[0,k*b,-k*s*a]],v),e:`On multiplie chaque terme par ${M}${k} : ${M}${k} × ${poly([0,b,0],v)} = ${poly([0,-k*b,0],v)} et ${M}${k} × ${par(s*a)} = ${num(-k*s*a)}. Résultat : ${poly(ans,v)}.`}},
factorNum(){let k,b,a;do{k=R(2,9);b=R(1,4);a=pick([-1,1])*R(1,9)}while(gcd(b,Math.abs(a))!==1);const v=pick(LET),op=a<0?M:'+',A=Math.abs(a),ans=`${k}(${poly([0,b,a],v)})`;
 return{q:`Factorise en utilisant le plus grand facteur commun : ${poly([0,k*b,k*a],v)}`,o:sOpts(ans,[`${k}(${poly([0,b,k*a],v)})`,`${k}(${poly([0,b,-a],v)})`,`${k*b}(${v} ${op} ${A})`,`${k}${v}(${b} ${op} ${A})`]),e:`${k} est le plus grand facteur commun de ${k*b} et ${k*A} : ${poly([0,k*b,k*a],v)} = ${k} × ${poly([0,b,0],v)} ${op} ${k} × ${A} = ${ans}.`}},
reduceSq(){let a,c;do{a=R(2,9);c=R(1,9)}while(a===c);const b=R(1,9),d=pick([-1,1])*R(1,9),v=pick(LET),ts=[[a,2],[b,1],[-c,2],[d,1]],ans=red(ts);
 return{q:`Réduis : ${ex(ts,v)}`,o:pOpts(ans,[[a-c+b+d,0,0],[a+c,b+d,0],[a-c,b-d,0],[0,a-c,b+d]],v),e:`On regroupe les ${v}² : ${poly([a-c,0,0],v)}, puis les ${v} : ${poly([0,b+d,0],v)}. Résultat : ${poly(ans,v)}. On ne mélange jamais les ${v}² et les ${v}.`}},
testEq(){const v=pick(LET),a=R(2,6),b=pick([-1,1])*R(1,9);let s;do{s=R(-4,8)}while(!s);const c=a*s+b;
 return{q:`Parmi ces valeurs, laquelle est solution de l’équation ${poly([0,a,b],v)} = ${num(c)} ?`,o:nOpts(s,[(c+b)/a,c-b,s+1].filter(Number.isInteger),n=>`${v} = ${num(n)}`),e:`On teste ${v} = ${num(s)} : ${sub([0,a,b],s)} = ${num(c)}. L’égalité est vraie, donc ${v} = ${num(s)} est solution.`}},
perim(){const b=pick([1,2]),a=R(2,9),lp=[0,b,a],ans=[0,2*(b+1),2*a];
 return{q:`Un rectangle a pour longueur ${poly(lp)} cm et pour largeur x cm. Exprime son périmètre.`,o:pOpts(ans,[[0,b+1,a],[0,2*(b+1),a],[0,b+1,2*a]]),e:`Périmètre = 2 × (longueur + largeur) = 2 × (${poly(lp)} + x) = 2 × (${poly([0,b+1,a])}) = ${poly(ans)}.`}},
devDouble(){let a,c;do{a=pick([-1,1])*R(1,9);c=pick([-1,1])*R(1,9)}while(a+c===0);const e=pick([1,1,2,3]),E=e===1?'':e,ans=[e,e*c+a,a*c];
 return{q:`Développe et réduis : (${poly([0,e,a])})(${poly([0,1,c])})`,o:pOpts(ans,[[e,a+c,a*c],[e,e*c+a,-a*c],[e,0,a*c],[1,e*c+a,a*c]]),e:`Chaque terme de la première parenthèse multiplie chaque terme de la seconde : ${E}x × x + ${E}x × ${par(c)} + ${par(a)} × x + ${par(a)} × ${par(c)}. On réduit ensuite : ${poly(ans)}.`}},
devReduce(){let k,m;do{k=R(2,6);m=R(2,6)}while(k===m);const a=R(1,8),b=R(1,8),ans=[0,k-m,k*a+m*b];
 return{q:`Développe et réduis : ${k}(x + ${a}) ${M} ${m}(x ${M} ${b})`,o:pOpts(ans,[[0,k-m,k*a-m*b],[0,k+m,k*a+m*b],[0,k-m,k*a+b]]),e:`${k}(x + ${a}) = ${k}x + ${k*a} et ${M}${m}(x ${M} ${b}) = ${M}${m}x + ${m*b}. On additionne : ${poly(ans)}.`}},
factorX(){let k,b,a;do{k=R(2,6);b=R(1,4);a=pick([-1,1])*R(1,9)}while(gcd(b,Math.abs(a))!==1);const ans=`${k}x(${poly([0,b,a])})`;
 return{q:`Factorise le plus possible : ${poly([k*b,k*a,0])}`,o:sOpts(ans,[`${k}x(${poly([0,b,k*a])})`,`${k}(${poly([0,b,a])})`,`x(${poly([0,k*b,a])})`,`${k}x(${poly([0,b,-a])})`]),e:`${k}x est un facteur commun : ${poly([k*b,k*a,0])} = ${k}x × ${poly([0,b,0])} ${a<0?M:'+'} ${k}x × ${Math.abs(a)} = ${ans}.`}},
prog(){if(pick([0,1])){const k=R(2,5),a=R(2,6),m=R(2,4),ans=[0,m*k,m*a];
  return{q:`Programme de calcul : choisir un nombre x, le multiplier par ${k}, ajouter ${a}, puis multiplier le résultat par ${m}. Quelle expression obtient-on, développée et réduite ?`,o:pOpts(ans,[[0,m*k,a],[0,m+k,m*a],[0,m*k,m+a]]),e:`Après les deux premières étapes on a ${poly([0,k,a])}. On multiplie ce résultat entier par ${m} : ${m}(${poly([0,k,a])}) = ${poly(ans)}.`}}
 const k=R(2,5),a=R(2,6),n=pick([k*a,k*a,R(1,12)]),ans=[0,k,k*a-n];
 return{q:`Programme de calcul : choisir un nombre x, lui ajouter ${a}, multiplier le résultat par ${k}, puis soustraire ${n}. Quelle expression obtient-on, développée et réduite ?`,o:pOpts(ans,[[0,k,k*a+n],[0,k,a-n],[0,k,k+a-n]]),e:`(x + ${a}) × ${k} = ${poly([0,k,k*a])}. On soustrait ${n} : ${poly(ans)}.`}},
testEq2(){let a,b,c,d,s;do{a=R(3,8);c=R(1,a-1);s=R(-4,8);b=pick([-1,1])*R(1,9);d=(a-c)*s+b}while(!s||!d);const v=pick(LET);
 return{q:`Parmi ces valeurs, laquelle est solution de l’équation ${poly([0,a,b],v)} = ${poly([0,c,d],v)} ?`,o:nOpts(s,[d-b,(d-b)/(a+c)].filter(Number.isInteger),n=>`${v} = ${num(n)}`),e:`Avec ${v} = ${num(s)} : à gauche ${sub([0,a,b],s)} = ${num(a*s+b)}, à droite ${sub([0,c,d],s)} = ${num(c*s+d)}. Les deux côtés sont égaux, donc ${v} = ${num(s)} est solution.`}}
};
GL.devA=()=>GL.dev(false);GL.devB=()=>GL.dev(true);
const CL=[[GL.simpl,GL.evalLin,GL.translate],[GL.evalQuad,GL.reduceAdd,GL.devA],[GL.evalNeg,GL.reduceSub,GL.devB,GL.translate2],[GL.devNeg,GL.factorNum,GL.reduceSq,GL.testEq,GL.perim],[GL.devDouble,GL.devReduce,GL.factorX,GL.prog,GL.testEq2]];

/* ---------- Solides ---------- */
const NM={3:'triangulaire',4:'carrée',5:'pentagonale',6:'hexagonale',7:'heptagonale',8:'octogonale'};
const NAMES=[
['Quel solide a pour patron un disque et un secteur de disque ?','un cône',['un cylindre','une pyramide','un prisme droit'],'La surface latérale d’un cône se déroule en un secteur de disque, et sa base est un disque.'],
['Quel solide a pour patron deux disques et un rectangle ?','un cylindre',['un cône','une pyramide','un prisme droit'],'Le rectangle s’enroule autour des deux disques, qui sont les bases.'],
['Les faces latérales d’une pyramide sont…','des triangles',['des rectangles','des disques','des carrés'],'Elles se rejoignent au sommet, ce sont donc des triangles.'],
['Les faces latérales d’un prisme droit sont…','des rectangles',['des triangles','des disques','des trapèzes'],'Les arêtes latérales sont perpendiculaires aux bases, donc les faces sont des rectangles.'],
['Dans une pyramide, la hauteur est…','le segment issu du sommet et perpendiculaire à la base',['une arête latérale','un côté de la base','la médiane d’une face latérale'],'La hauteur mesure la distance entre le sommet et la base, à angle droit.'],
['Un cône de révolution s’obtient en faisant tourner…','un triangle rectangle autour d’un côté de l’angle droit',['un rectangle autour d’un côté','un disque autour de son centre','un triangle isocèle autour de sa base'],'Le côté de l’angle droit qui sert d’axe devient la hauteur du cône.']];
const TR=[[3,5,4],[4,5,3],[6,10,8],[5,13,12],[9,15,12],[8,17,15],[12,13,5],[12,20,16]];
const hmul=n=>n%3?pick([3,6,9,12]):R(2,12);
const GS={
pyrCount(){const n=R(3,8),kd=R(0,3),ask=['faces latérales','arêtes','sommets','faces au total (base comprise)'][kd],ans=[n,2*n,n+1,n+1][kd];
 return{q:`Combien de ${ask} possède une pyramide à base ${NM[n]} (${n} côtés) ?`,fig:n===4?pyr:'',o:nOpts(ans,[n,n+1,2*n,3*n],num,true),e:[`Une face triangulaire part de chaque côté de la base : ${n}.`,`${n} arêtes dans la base et ${n} qui montent au sommet : ${2*n}.`,`${n} sommets dans la base et 1 au sommet : ${n+1}.`,`${n} faces latérales et 1 base : ${n+1}.`][kd]}},
pave(){const a=R(2,9),b=R(2,9),c=R(2,6),ans=a*b*c;
 return{q:`Quel est le volume d’un pavé droit de ${a} cm × ${b} cm × ${c} cm ?`,o:nOpts(ans,[a+b+c,2*(a*b+b*c+a*c),a*b],vol,true),e:`V = L × l × h = ${a} × ${b} × ${c} = ${ans} cm³.`}},
nameSolid(){const [q,ok,bad,e]=pick(NAMES);return{q,o:[ok,...bad],e}},
cube(){const a=R(2,9),ans=a**3;
 return{q:`Un cube a pour arête ${a} cm. Quel est son volume ?`,o:nOpts(ans,[3*a,a*a,6*a*a],vol,true),e:`V = ${a} × ${a} × ${a} = ${ans} cm³.`}},
prisme(){const p=R(3,9),q=2*R(2,5),h=R(2,10),ans=p*q*h/2;
 return{q:`Un prisme droit a pour base un triangle rectangle dont les côtés de l’angle droit mesurent ${p} cm et ${q} cm. Sa hauteur est ${h} cm. Quel est son volume ?`,o:nOpts(ans,[p*q*h,p*q*h/3,(p+q)*h],vol,true),e:`Aire de la base : ${p} × ${q} ÷ 2 = ${p*q/2} cm². V = aire de la base × h = ${p*q/2} × ${h} = ${ans} cm³.`}},
cyl(){const r=R(2,6),h=R(2,10),ans=r*r*h;
 return{q:`Un cylindre a pour rayon ${r} cm et pour hauteur ${h} cm. Quel est son volume exact ?`,o:nOpts(ans,[2*r*h,r*h,4*r*r*h],PI,true),e:`V = π × r² × h = π × ${r}² × ${h} = ${ans}π cm³.`}},
litres(){if(pick([0,1])){const x=pick([0.5,1.5,2.5,3.2,0.75,4.5]),ans=x*1000;
  return{q:`Combien de cm³ font ${num(x)} L ?`,o:nOpts(ans,[x*100,x*10,x*10000],n=>U(n,'cm³'),true),e:`1 L = 1 dm³ = 1 000 cm³. Donc ${num(x)} L = ${num(x)} × 1 000 = ${num(ans)} cm³.`}}
 const k=R(2,9);return{q:`Combien de litres font ${k} m³ ?`,o:nOpts(k*1000,[k*100,k*10,k],n=>U(n,'L'),true),e:`1 m³ = 1 000 dm³ = 1 000 L. Donc ${k} m³ = ${num(k*1000)} L.`}},
pyrSq(){const c=R(2,9),h=hmul(c),ans=c*c*h/3;
 return{q:`Une pyramide a pour base un carré de côté ${c} cm. Sa hauteur est ${h} cm. Quel est son volume ?`,fig:pyr,o:nOpts(ans,[c*c*h,c*c*h/2,c*h/3],vol,true),e:`Aire de la base : ${c} × ${c} = ${c*c} cm². V = aire de la base × h ÷ 3 = ${c*c} × ${h} ÷ 3 = ${ans} cm³.`}},
pyrRect(){const L=R(2,9),l=R(2,9),h=hmul(L*l),ans=L*l*h/3;
 return{q:`Une pyramide a pour base un rectangle de ${L} cm sur ${l} cm. Sa hauteur est ${h} cm. Quel est son volume ?`,o:nOpts(ans,[L*l*h,L*l*h/2,(L+l)*h/3],vol,true),e:`Aire de la base : ${L} × ${l} = ${L*l} cm². V = ${L*l} × ${h} ÷ 3 = ${ans} cm³.`}},
coneEx(){const r=R(2,6),h=hmul(r),ans=r*r*h/3;
 return{q:`Un cône de révolution a pour rayon ${r} cm et pour hauteur ${h} cm. Quel est son volume exact ?`,fig:cone,o:nOpts(ans,[r*r*h,r*h/3,4*r*r*h/3],PI,true),e:`V = π × r² × h ÷ 3 = π × ${r}² × ${h} ÷ 3 = ${ans}π cm³.`}},
ratio(){if(pick([0,1])){const t=R(10,80)*3;
  return{q:`Un cylindre et un cône ont la même base et la même hauteur. Le cylindre a un volume de ${t} cm³. Quel est le volume du cône ?`,o:nOpts(t/3,[t/2,3*t,t-3],vol,true),e:`Le cône vaut le tiers du cylindre de même base et de même hauteur : ${t} ÷ 3 = ${t/3} cm³.`}}
 const w=R(10,60);return{q:`Un cône et un cylindre ont la même base et la même hauteur. Le cône a un volume de ${w} cm³. Quel est le volume du cylindre ?`,o:nOpts(3*w,[w/3,2*w,w+3],vol,true),e:`Le cylindre vaut trois fois le cône : ${w} × 3 = ${3*w} cm³.`}},
coneApp(){const r=R(2,9),h=R(2,12),D=2*r,ans=Math.round(Math.PI*r*r*h/3);
 return{q:`Un cône a pour diamètre de base ${D} cm et pour hauteur ${h} cm. Quel est son volume, arrondi au cm³ ?`,fig:cone,o:nOpts(ans,[Math.round(Math.PI*D*D*h/3),Math.round(Math.PI*r*r*h),Math.round(Math.PI*r*h/3)],vol,true),e:`Le rayon est ${D} ÷ 2 = ${r} cm. V = π × ${r}² × ${h} ÷ 3 ≈ ${num(ans)} cm³.`}},
pyrUn(){const c=R(3,9),h=hmul(c),H=h*10,ans=c*c*h/3;
 return{q:`Une pyramide a pour base un carré de côté ${c} cm et pour hauteur ${H} mm. Quel est son volume en cm³ ?`,fig:pyr,o:nOpts(ans,[c*c*H/3,c*c*h,c*c*h/30],vol,true),e:`Il faut d’abord convertir : ${H} mm = ${h} cm. V = ${c} × ${c} × ${h} ÷ 3 = ${ans} cm³.`}},
aqua(){const L=pick([40,50,60,80,100]),l=pick([20,25,30,40]),h=pick([20,30,40,50]),ans=L*l*h/1000;
 return{q:`Un aquarium a la forme d’un pavé droit de ${L} cm de long, ${l} cm de large et ${h} cm de haut. Combien de litres d’eau contient-il quand il est plein ?`,o:nOpts(ans,[ans*10,ans/10,ans*1000],n=>U(n,'L'),true),e:`V = ${L} × ${l} × ${h} = ${num(L*l*h)} cm³. Comme 1 L = 1 000 cm³, on divise par 1 000 : ${num(ans)} L.`}},
pyrH(){let B,h;do{B=pick([6,9,12,15,18,20,24,25,30,36]);h=R(2,12)}while((B*h)%3);const V=B*h/3;
 return{q:`Une pyramide a un volume de ${V} cm³ et sa base a une aire de ${B} cm². Quelle est sa hauteur ?`,o:nOpts(h,[V/B,3*V,3*B/V],n=>U(n,'cm'),true),e:`V = B × h ÷ 3, donc h = 3 × V ÷ B = 3 × ${V} ÷ ${B} = ${h} cm.`}},
pyrTri(){const p=R(3,9),q=2*R(2,5),h=pick([3,6,9,12]),ans=p*q*h/6;
 return{q:`Une pyramide a pour base un triangle rectangle dont les côtés de l’angle droit mesurent ${p} cm et ${q} cm. Sa hauteur est ${h} cm. Quel est son volume ?`,o:nOpts(ans,[p*q*h/2,p*q*h/3,p*q*h],vol,true),e:`Aire de la base : ${p} × ${q} ÷ 2 = ${p*q/2} cm². V = ${p*q/2} × ${h} ÷ 3 = ${ans} cm³.`}},
compo(){const L=R(3,8),l=R(3,8),h1=R(2,6),h2=hmul(L*l),ans=L*l*h1+L*l*h2/3;
 return{q:`Un solide est formé d’un pavé droit de ${L} cm sur ${l} cm, haut de ${h1} cm, surmonté d’une pyramide de même base et de ${h2} cm de hauteur. Quel est son volume total ?`,o:nOpts(ans,[L*l*h1+L*l*h2,L*l*h1,L*l*(h1+h2)/3],vol,true),e:`Pavé : ${L} × ${l} × ${h1} = ${L*l*h1} cm³. Pyramide : ${L} × ${l} × ${h2} ÷ 3 = ${L*l*h2/3} cm³. Total : ${ans} cm³.`}},
cylCone(){const r=R(2,6),h=hmul(r),ans=2*r*r*h/3;
 return{q:`On creuse dans un cylindre de rayon ${r} cm et de hauteur ${h} cm un cône de même base et de même hauteur. Quel est le volume exact de la matière restante ?`,o:nOpts(ans,[r*r*h/3,r*r*h,2*r*r*h],PI,true),e:`Cylindre : π × ${r}² × ${h} = ${r*r*h}π cm³. Cône : ${r*r*h}π ÷ 3 = ${r*r*h/3}π cm³. Reste : ${r*r*h}π ${M} ${r*r*h/3}π = ${ans}π cm³.`}},
coneGen(){const [r,g,h]=pick(TR),ans=r*r*h/3;
 return{q:`Un cône de révolution a pour rayon de base ${r} cm et pour génératrice (côté oblique) ${g} cm. Quel est son volume exact ?`,o:nOpts(ans,[r*r*g/3,r*r*h,r*h/3],PI,true),e:`Le rayon, la hauteur et la génératrice forment un triangle rectangle : h² = ${g}² ${M} ${r}² = ${g*g-r*r}, donc h = ${h} cm. V = π × ${r}² × ${h} ÷ 3 = ${ans}π cm³.`}},
coneL(){const r=pick([10,20,30]),h=pick([15,30,45,60]),V=Math.PI*r*r*h/3,ans=Math.round(V/100)/10;
 return{q:`Un tas de sable a la forme d’un cône de rayon ${r} cm et de hauteur ${h} cm. Quel est son volume en litres, arrondi au dixième ?`,fig:cone,o:nOpts(ans,[Math.round(3*V/100)/10,Math.round(V/10)/10,Math.round(V)],n=>U(n,'L'),true),e:`V = π × ${r}² × ${h} ÷ 3 ≈ ${num(Math.round(V))} cm³. Comme 1 L = 1 000 cm³ : V ≈ ${num(ans)} L.`}}
};
const CS=[[GS.pyrCount,GS.pave,GS.nameSolid],[GS.cube,GS.prisme,GS.cyl,GS.litres],[GS.pyrSq,GS.pyrRect,GS.coneEx,GS.ratio],[GS.coneApp,GS.pyrUn,GS.aqua,GS.pyrH,GS.pyrTri],[GS.compo,GS.cylCone,GS.coneGen,GS.coneL]];

/* ---------- Apprentissage : leçon simple + exemple + question + « Est-ce clair ? » ---------- */
const ol=a=>'<ol class="steps">'+a.map(t=>'<li>'+t+'</li>').join('')+'</ol>';
const LS=[[
{t:'Écrire une expression',say:'<p>Une lettre, c’est un nombre qu’on ne connaît pas encore. Comme on écrit souvent des multiplications, on a le droit de cacher le signe ×.</p>',
 st:['On repère les facteurs : <b>4 × x × x</b>.','x × x s’écrit x² (« x au carré »).','Le nombre se place devant : <b>4x²</b>.'],
 alt:'<p>Pense à « 3x » comme à « 3 paquets de x ». Et x² n’est pas « 2 fois x » mais « x fois x ». Si x = 5 : 2x = 10, alors que x² = 25.</p>',g:[GL.simpl]},
{t:'Traduire une phrase',say:'<p>On lit la phrase morceau par morceau. « Le double de x » donne 2x, puis on ajoute ou on retire ce que dit la phrase. Quand on lit « de la somme » ou « de la différence », il faut des parenthèses.</p>',
 st:['« Le triple de x, augmenté de 4 » : le triple de x est 3x, augmenté de 4 donne <b>3x + 4</b>.','« Le triple de la somme de x et de 4 » : on additionne d’abord x et 4, donc (x + 4), puis on prend le triple : <b>3(x + 4)</b>.'],
 alt:'<p>Pour savoir s’il faut des parenthèses, demande-toi : qu’est-ce qui est calculé en premier ? Si c’est une addition ou une soustraction, elle va entre parenthèses.</p>',g:[GL.translate,GL.translate2]},
{t:'Calculer pour une valeur',say:'<p>On remplace la lettre par le nombre, partout où elle apparaît, puis on calcule. Les multiplications se font avant les additions. Si le nombre est négatif, on le met entre parenthèses.</p>',
 st:['2x + 5 pour x = 4 : on remplace, <b>2 × 4 + 5</b>.','On multiplie d’abord : 8 + 5, puis on additionne : <b>13</b>.','x² + 1 pour x = −3 : (−3)² + 1 = 9 + 1 = <b>10</b>. Un carré est toujours positif.'],
 alt:'<p>Imagine que la lettre est une case vide à remplir avec le nombre. Le signe × caché revient : 2x devient 2 × 4, et non pas 24 !</p>',g:[GL.evalLin,GL.evalQuad,GL.evalNeg]},
{t:'Réduire',say:'<p>On regroupe ce qui se ressemble : les x avec les x, les nombres avec les nombres, les x² avec les x². On ne mélange jamais deux familles.</p>',
 st:['5x + 2 + 3x + 6','Les x : 5x + 3x = 8x.','Les nombres : 2 + 6 = 8.','Résultat : <b>8x + 8</b>. Le signe devant un terme voyage avec lui : dans 7x − 2 − 3x, le terme −3x garde son −.'],
 alt:'<p>Imagine que les x sont des pommes et les nombres des euros : 5 pommes + 2 € + 3 pommes = 8 pommes + 2 €. On ne peut pas transformer des pommes en euros !</p>',g:[GL.reduceAdd,GL.reduceSub,GL.reduceSq]},
{t:'Développer',say:'<p>Développer, c’est enlever la parenthèse. Le nombre devant multiplie <b>chaque</b> terme de la parenthèse, pas seulement le premier.</p>',
 st:['3(x + 4) : 3 × x = 3x et 3 × 4 = 12. Résultat : <b>3x + 12</b>.','−2(x − 5) : −2 × x = −2x et −2 × (−5) = +10. Résultat : <b>−2x + 10</b>.'],
 alt:'<p>Le nombre devant distribue un « cadeau » à chaque terme : si tu en oublies un, c’est faux. Et un signe moins devant change tous les signes à l’intérieur.</p>',g:[GL.devA,GL.devB,GL.devNeg]},
{t:'Double distributivité',say:'<p>Même idée avec deux parenthèses : chaque terme de la première multiplie chaque terme de la seconde. Avec 2 termes dans chaque parenthèse, il y a 4 produits, puis on réduit.</p>',
 st:['(x + 2)(x + 3)','x × x = x², x × 3 = 3x, 2 × x = 2x, 2 × 3 = 6.','On additionne : x² + 3x + 2x + 6.','On réduit : <b>x² + 5x + 6</b>.'],
 alt:'<p>Trace des flèches : le premier terme de la première parenthèse va vers les deux termes de la seconde, puis le deuxième terme fait de même. Compte tes produits : il en faut 4. Fais attention aux signes.</p>',g:[GL.devDouble]},
{t:'Factoriser',say:'<p>Factoriser est le chemin inverse : on repère ce qui est présent dans tous les termes (le facteur commun), on le sort devant, et on met le reste dans une parenthèse.</p>',
 st:['6x + 15 : 6 = 3 × 2 et 15 = 3 × 5, donc le facteur commun est 3.','6x + 15 = 3 × 2x + 3 × 5 = <b>3(2x + 5)</b>.','On vérifie en redéveloppant : 3(2x + 5) = 6x + 15 ✓'],
 alt:'<p>Cherche le plus grand nombre qui divise tous les nombres de l’expression. Si la lettre est dans chaque terme, elle fait aussi partie du facteur commun. Pour vérifier, redéveloppe : tu dois retomber sur l’expression de départ.</p>',g:[GL.factorNum,GL.factorX]},
{t:'Tester une égalité',say:'<p>Pour savoir si une valeur est solution, on la remplace dans chaque membre (à gauche et à droite du signe =). Si on trouve le même nombre des deux côtés, la valeur est solution.</p>',
 st:['2x + 1 = 9 pour x = 4 : à gauche 2 × 4 + 1 = 9, à droite 9. Les deux sont égaux, donc <b>4 est solution</b>.','Pour x = 3 : 2 × 3 + 1 = 7, qui n’est pas égal à 9. Donc 3 n’est pas solution.'],
 alt:'<p>Teste les propositions une par une. Il suffit que les deux côtés soient différents pour éliminer une valeur. Pas besoin de résoudre l’équation.</p>',g:[GL.testEq,GL.testEq2]},
{t:'Programmes de calcul',say:'<p>On suit le programme étape par étape en écrivant ce qu’on obtient avec x. Quand on multiplie tout le résultat précédent, on le met entre parenthèses.</p>',
 st:['Choisir x, ajouter 2, multiplier par 5.','Après « ajouter 2 » : x + 2.','Après « multiplier par 5 » : (x + 2) × 5 = <b>5x + 10</b>.'],
 alt:'<p>Teste d’abord avec un nombre simple, par exemple x = 1 : 1 + 2 = 3, puis 3 × 5 = 15. Ta formule doit donner la même chose : 5 × 1 + 10 = 15 ✓</p>',g:[GL.prog]}
],[
{t:'La pyramide',say:'<p>Une pyramide a une base (un polygone) et des faces latérales triangulaires qui se rejoignent au sommet. Si la base a n côtés, il y a n faces latérales.</p>',
 st:['Base carrée (4 côtés) : <b>4</b> faces latérales.','Sommets : 4 dans la base + 1 au sommet = <b>5</b>.','Arêtes : 4 dans la base + 4 qui montent au sommet = <b>8</b>.','Faces au total : 4 + la base = <b>5</b>.'],
 alt:'<p>Imagine une pyramide d’Égypte : le sol est un carré, les côtés sont des triangles. Il y a autant d’arêtes sur le sol que d’arêtes qui montent vers la pointe.</p>',g:[GS.pyrCount]},
{t:'Le cône et les patrons',say:'<p>Le cône de révolution a pour base un disque. Une fois déplié, il donne un disque et un secteur de disque (une part de camembert). La hauteur part du sommet et arrive au centre de la base, à angle droit.</p>',
 st:['Cône : un disque + un secteur de disque.','Cylindre : deux disques + un rectangle.','Pyramide : une base + des triangles. Prisme droit : deux bases + des rectangles.'],
 alt:'<p>Pense à un cornet de glace : en le dépliant, tu obtiens une part de camembert, et le dessous est un disque. Les faces rectangulaires vont avec les prismes et les cylindres, les triangles avec les pyramides.</p>',g:[GS.nameSolid]},
{t:'Les volumes',say:'<p>Pour un solide « droit » (pavé, prisme, cylindre) : aire de la base × hauteur. Pour un solide « pointu » (pyramide, cône) : c’est le tiers de cela, donc aire de la base × hauteur ÷ 3.</p>',
 st:['Pyramide, base carrée de côté 3 cm, h = 6 cm.','Aire de la base : 3 × 3 = 9 cm².','V = 9 × 6 ÷ 3 = <b>18 cm³</b>.','Cylindre r = 2 cm, h = 5 cm : V = π × 2² × 5 = <b>20π cm³</b>.'],
 alt:'<p>Trois pyramides identiques remplissent exactement le prisme qui a la même base et la même hauteur. C’est pour cela qu’on divise par 3. L’oubli du ÷ 3 est l’erreur la plus fréquente.</p>',g:[GS.pyrSq,GS.pave,GS.prisme,GS.cyl]},
{t:'Valeur exacte ou arrondie',say:'<p>Valeur exacte : on garde π dans la réponse (comme 12π). Valeur arrondie : on calcule avec la touche π de la calculatrice et on arrondit comme demandé.</p>',
 st:['Cône, r = 3 cm, h = 4 cm.','V = π × 3² × 4 ÷ 3 = π × 12.','Valeur exacte : <b>12π cm³</b>.','Valeur arrondie au dixième : <b>≈ 37,7 cm³</b>.'],
 alt:'<p>Dans une valeur exacte, on calcule tout sauf π, qu’on écrit à la fin derrière le nombre. On ne remplace jamais π par 3,14 quand on demande la valeur exacte.</p>',g:[GS.coneEx,GS.coneApp]},
{t:'Le cône et Pythagore',say:'<p>Dans un cône, le rayon r, la hauteur h et la génératrice g forment un triangle rectangle, avec g pour hypoténuse. Donc g² = r² + h², et h² = g² − r².</p>',
 st:['r = 3 cm et g = 5 cm : h² = 5² − 3² = 25 − 9 = 16.','Donc h = 4 cm.','V = π × 3² × 4 ÷ 3 = <b>12π cm³</b>.'],
 alt:'<p>Dessine le triangle rectangle à l’intérieur du cône : l’angle droit est au centre de la base, et le côté le plus long (l’hypoténuse) est la génératrice. Attention : la génératrice n’est pas la hauteur.</p>',g:[GS.coneGen]},
{t:'Les solides composés',say:'<p>On découpe le solide en morceaux simples, on calcule le volume de chaque morceau, puis on additionne. Si on creuse un morceau, on soustrait.</p>',
 st:['Pavé 4 × 3, haut de 2 cm, surmonté d’une pyramide de même base et de 6 cm de haut.','Pavé : 4 × 3 × 2 = 24 cm³.','Pyramide : 4 × 3 × 6 ÷ 3 = 24 cm³.','Total : 24 + 24 = <b>48 cm³</b>.'],
 alt:'<p>Fais une liste : morceau 1, morceau 2… et écris la formule de chacun. Seule la pyramide ou le cône reçoit le ÷ 3, pas le pavé ni le cylindre.</p>',g:[GS.compo,GS.cylCone]},
{t:'Les unités',say:'<p>Avant de calculer, mets toutes les longueurs dans la même unité. Pour les volumes : 1 L = 1 dm³ = 1 000 cm³ et 1 m³ = 1 000 L.</p>',
 st:['2,5 L = 2,5 × 1 000 = <b>2 500 cm³</b>.','Pyramide de côté 3 cm et de hauteur 30 mm : on convertit d’abord 30 mm = 3 cm, puis on calcule.'],
 alt:'<p>Un litre, c’est une boîte de 10 cm sur 10 cm sur 10 cm : 10 × 10 × 10 = 1 000 cm³. Pour passer des cm³ aux litres, on divise donc par 1 000.</p>',g:[GS.litres,GS.pyrUn,GS.aqua]}
]];
const EXTRA=[[GL.devReduce,4],[GL.perim,1],[GS.cube,2],[GS.pyrRect,2],[GS.ratio,2],[GS.pyrTri,2],[GS.pyrH,2],[GS.coneL,6]];
const CH=['Calcul littéral','Solides'];
const PIEGE=[[
'Ne pas confondre 2x (x + x) et x² (x × x) : le carré multiplie la lettre par elle-même.',
'Une somme ou une différence qu’on multiplie (« le double de la somme… ») se met entre parenthèses : 2(x + 5) n’est pas 2x + 5.',
'La multiplication se fait avant l’addition, on met un nombre négatif entre parenthèses, et un carré n’est jamais négatif : (−3)² = 9.',
'On ne regroupe que les termes de même famille (x avec x, x² avec x², nombres avec nombres), et chaque terme garde son signe.',
'Le nombre devant multiplie chaque terme de la parenthèse, et un signe moins devant change tous les signes à l’intérieur.',
'Il faut 4 produits (chaque terme de la première parenthèse par chaque terme de la seconde), puis on réduit. Attention aux signes.',
'Chercher le plus grand facteur commun (le nombre et la lettre), puis vérifier en redéveloppant : on doit retrouver l’expression de départ.',
'Remplacer la lettre par la valeur dans chaque membre et comparer les deux résultats, sans résoudre l’équation.',
'Écrire chaque étape avec x, et mettre le résultat entre parenthèses quand on le multiplie en entier. Vérifier avec x = 1.'],[
'Pour une base à n côtés : n faces latérales, n + 1 sommets, 2n arêtes, et n + 1 faces au total (la base compte).',
'Cône = disque + secteur de disque, cylindre = deux disques + rectangle. Les triangles vont avec les pyramides, les rectangles avec les prismes.',
'Solide pointu (pyramide, cône) : aire de la base × h ÷ 3. L’oubli du ÷ 3 est l’erreur la plus fréquente.',
'Valeur exacte : on garde π dans le résultat. Valeur arrondie : touche π de la calculatrice. Et le rayon vaut la moitié du diamètre.',
'Dans un cône, g² = r² + h², avec g l’hypoténuse : la génératrice n’est pas la hauteur.',
'Calculer chaque morceau séparément (÷ 3 seulement pour la pyramide ou le cône), puis additionner, ou soustraire si on creuse.',
'Même unité pour toutes les longueurs avant de calculer. 1 L = 1 dm³ = 1 000 cm³ et 1 m³ = 1 000 L.']];

const POOLS=[CL,CS];
SUBJECTS[0].ch.push(0,1);
