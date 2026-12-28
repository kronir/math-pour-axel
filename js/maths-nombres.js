/* Maths 4ème · chapitre 3 : Nombres (relatifs, fractions, puissances, notation scientifique, racine carrée) */
const ssp=n=>{let p=2;while(p*p<=n){if(n%p===0)return p;p++}return n}; /* plus petit facteur premier */
const isSq=n=>Number.isInteger(Math.sqrt(n));
const mant=m=>m<10?String(m):Math.floor(m/10)+(m%10?','+m%10:'');
const mnt=()=>{let m;do{m=pick([R(11,99),R(2,9)])}while(m>=10&&m%10===0);return m};

const GN={
/* ----- relatifs ----- */
relAdd(){let a,b;do{a=pick([-1,1])*R(1,15);b=pick([-1,1])*R(1,15)}while(a>0&&b>0);
 const ans=a+b,A=Math.abs(a),B=Math.abs(b),same=(a<0)===(b<0);
 return{q:`Calcule : ${num(a)} + ${par(b)}`,o:nOpts(ans,[-ans,A+B,Math.abs(A-B)]),
  e:same?`Les deux nombres sont négatifs : on additionne les distances à zéro (${A} + ${B} = ${A+B}) et on garde le signe moins. Résultat : ${num(ans)}.`:`Les signes sont différents : on soustrait les distances à zéro (${Math.max(A,B)} ${M} ${Math.min(A,B)} = ${Math.abs(ans)}) et on garde le signe du nombre le plus éloigné de zéro. Résultat : ${num(ans)}.`}},
relSub(){const a=pick([-1,1])*R(1,12),b=pick([-1,-1,1])*R(1,12),ans=a-b;
 return{q:`Calcule : ${num(a)} ${M} ${par(b)}`,o:nOpts(ans,[a+b,-ans,b-a]),e:`Soustraire un nombre, c’est ajouter son opposé : ${num(a)} ${M} ${par(b)} = ${num(a)} + ${par(-b)} = ${num(ans)}.`}},
relPar(){let a;do{a=R(-9,12)}while(!a);const b=R(2,12),c=R(2,12),ans=a-b+c;
 return{q:`Calcule : ${num(a)} ${M} (${b} ${M} ${c})`,o:nOpts(ans,[a-b-c,a+b-c,a-(b+c)+2*c]),e:`Un signe moins devant une parenthèse change les signes à l’intérieur : ${num(a)} ${M} (${b} ${M} ${c}) = ${num(a)} ${M} ${b} + ${c} = ${num(ans)}.`}},
relTemp(){const t0=-R(2,12),up=R(5,15),down=R(5,20),mid=t0+up,ans=mid-down;
 return{q:`À 6 h, il fait ${U(t0,'°C')}. À midi, la température a augmenté de ${up}${NB}°C, puis, à 18 h, elle a baissé de ${down}${NB}°C. Quelle est la température à 18 h ?`,o:nOpts(ans,[t0-up-down,t0+up+down,t0-up+down],n=>U(n,'°C')),e:`Après la hausse : ${num(t0)} + ${up} = ${num(mid)}. Après la baisse : ${num(mid)} ${M} ${down} = ${num(ans)}. La température à 18 h est ${num(ans)}${NB}°C.`}},
relMul(){let a,b;do{a=pick([-1,1])*R(2,9);b=pick([-1,1])*R(2,9)}while(a>0&&b>0);const ans=a*b;
 return{q:`Calcule : ${par(a)} × ${par(b)}`,o:nOpts(ans,[-ans,a+b,a-b]),e:`${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(ans)}. ${(a<0)===(b<0)?'Deux nombres négatifs ont un produit positif.':'Deux nombres de signes différents ont un produit négatif.'} Résultat : ${num(ans)}.`}},
relDiv(){const b=pick([-1,1])*R(2,9),k=pick([-1,1])*R(2,9),a=b*k;
 return{q:`Calcule : ${num(a)} ÷ ${par(b)}`,o:nOpts(k,[-k,a-b,a+b]),e:`${Math.abs(a)} ÷ ${Math.abs(b)} = ${Math.abs(k)}. ${(a<0)===(b<0)?'Le quotient de deux nombres de même signe est positif.':'Le quotient de deux nombres de signes différents est négatif.'} Résultat : ${num(k)}.`}},
relSign(){const n=R(3,5),neg=R(1,n),f=shuffle([...Array(neg).fill(-1),...Array(n-neg).fill(1)]).map(s=>s*R(1,9)),ans=neg%2?'négatif':'positif';
 return{q:`Sans le calculer, quel est le signe du produit ${f.map(par).join(' × ')} ?`,o:sOpts(ans,['positif','négatif','nul','on ne peut pas savoir']),e:`Il y a ${neg} facteur${neg>1?'s':''} négatif${neg>1?'s':''}. Un nombre ${neg%2?'impair':'pair'} de facteurs négatifs donne un produit ${ans}.`}},
relExpr(){let a;do{a=R(-9,9)}while(!a);const b=R(2,6),c=-R(2,6),ans=a+b*c;
 return{q:`Calcule : ${num(a)} + ${b} × ${par(c)}`,o:nOpts(ans,[(a+b)*c,a+b+c,a-b*c]),e:`La multiplication est prioritaire : ${b} × ${par(c)} = ${num(b*c)}. Puis ${num(a)} + ${par(b*c)} = ${num(ans)}.`}},
/* ----- fractions : simplifier, comparer ----- */
fracSimp(){let p,q;do{q=R(2,9);p=R(1,q-1)}while(gcd(p,q)!==1);const k=R(2,6),n=p*k,d=q*k,g=ssp(k);
 const errs=[];if(g<k)errs.push([n/g,d/g]);errs.push([n,d]);
 return{q:`Simplifie au maximum la fraction ${n}/${d}.`,o:fOpts([p,q],errs,true),e:`${n} et ${d} sont divisibles par ${k} : ${n} ÷ ${k} = ${p} et ${d} ÷ ${k} = ${q}. Donc ${n}/${d} = ${p}/${q}.`}},
fracEq(){const b=R(2,9),a=R(1,b-1),k=R(2,9),ans=a*k;
 return{q:`Quel nombre complète l’égalité ${a}/${b} = …/${b*k} ?`,o:nOpts(ans,[a+b*k-b,a+k,a*b],num,true),e:`Le dénominateur a été multiplié par ${k} (${b} × ${k} = ${b*k}). Il faut multiplier aussi le numérateur par ${k} : ${a} × ${k} = ${ans}.`}},
fracIrr(){let p,q,k;do{q=R(2,13);p=R(1,q-1);k=pick([6,7,8,9,12,14,15,18])}while(gcd(p,q)!==1);const n=p*k,d=q*k,g=ssp(k),errs=[];if(g<k)errs.push([n/g,d/g]);
 return{q:`Rends irréductible la fraction ${n}/${d}.`,o:fOpts([p,q],errs,true),e:`Le plus grand diviseur commun de ${n} et ${d} est ${k}. On divise le numérateur et le dénominateur par ${k} : ${n} ÷ ${k} = ${p} et ${d} ÷ ${k} = ${q}. Donc ${n}/${d} = ${p}/${q}.`}},
fracCmp(){let q,s,a,c;do{q=pick([2,3,4,5,6,8,10,12]);s=pick([2,3,4,5,6,8,10,12]);a=R(1,q-1);c=R(1,s-1)}while(q===s||a*s===c*q);
 const L=lcm(q,s),A=a*L/q,C=c*L/s,big=A>C?`${a}/${q}`:`${c}/${s}`,small=A>C?`${c}/${s}`:`${a}/${q}`;
 return{q:`Quelle est la plus grande des deux fractions ${a}/${q} et ${c}/${s} ?`,o:sOpts(big,[small,'elles sont égales','on ne peut pas savoir']),e:`On les écrit avec le même dénominateur ${L} : ${a}/${q} = ${A}/${L} et ${c}/${s} = ${C}/${L}. Comme ${Math.max(A,C)} > ${Math.min(A,C)}, la plus grande est ${big}.`}},
/* ----- fractions : additionner, soustraire ----- */
fracAddSame(){const d=R(3,12),a=R(1,d-1),b=R(1,d-1),ans=rr(a+b,d),red=!feq(ans,[a+b,d])||ans[1]!==d;
 return{q:`Calcule et simplifie si possible : ${a}/${d} + ${b}/${d}`,o:fOpts(ans,[[a+b,2*d],[a+b,d]],true),e:`Même dénominateur : on additionne les numérateurs et on garde le dénominateur. ${a}/${d} + ${b}/${d} = ${a+b}/${d}${red?` = ${fs(ans)}`:''}.`}},
fracAddDiff(){const b=pick([2,3,4,5,6]),k=R(2,4),d=b*k,a=R(1,b-1),c=R(1,d-1),A=a*k,ans=radd([a,b],[c,d]);
 return{q:`Calcule et simplifie si possible : ${a}/${b} + ${c}/${d}`,o:fOpts(ans,[[a+c,b+d],[a+c,d],[a+c,b*d]],true),e:`Dénominateur commun : ${d} (car ${b} × ${k} = ${d}). ${a}/${b} = ${A}/${d}. Donc ${A}/${d} + ${c}/${d} = ${A+c}/${d}${(A+c)/d===ans[0]/ans[1]&&ans[1]===d?'':` = ${fs(ans)}`}.`}},
fracSubSimp(){let b,d,x,u,r;do{[b,d]=pick([[2,3],[3,4],[2,5],[3,5],[4,5],[5,6],[6,4],[6,8],[10,4],[3,2]]);x=R(1,b+1);u=R(1,d+1);r=rsub([x,b],[u,d])}while(r[0]===0);
 let f1=[x,b],f2=[u,d];if(r[0]<0){[f1,f2]=[f2,f1];r=rsub(f1,f2)}
 const L=lcm(f1[1],f2[1]),N1=f1[0]*L/f1[1],N2=f2[0]*L/f2[1];
 return{q:`Calcule et simplifie si possible : ${f1[0]}/${f1[1]} ${M} ${f2[0]}/${f2[1]}`,o:fOpts(r,[[f1[0]-f2[0],L],[f1[0]-f2[0],Math.abs(f1[1]-f2[1])||1],[N1-N2,L]],true),e:`Dénominateur commun : ${L}. ${f1[0]}/${f1[1]} = ${N1}/${L} et ${f2[0]}/${f2[1]} = ${N2}/${L}. Donc ${N1}/${L} ${M} ${N2}/${L} = ${N1-N2}/${L}${rr(N1-N2,L)[1]===L?'':` = ${fs(r)}`}.`}},
fracWord(){let a,b,c,d,eat;do{b=pick([3,4,5,6,8,10]);d=pick([3,4,5,6,8,10]);a=R(1,b-1);c=R(1,d-1);eat=radd([a,b],[c,d])}while(eat[0]>=eat[1]||eat[1]===1);
 const rem=rsub([1,1],eat);
 return{q:`Léa mange ${a}/${b} d’une pizza et Tom en mange ${c}/${d}. Quelle fraction de la pizza reste-t-il ?`,o:fOpts(rem,[eat,[a+c,b+d],[1,eat[1]]]),e:`Ensemble, ils mangent ${a}/${b} + ${c}/${d} = ${fs(eat)} de la pizza. Il reste donc 1 ${M} ${fs(eat)} = ${fs(rem)}.`}},
/* ----- fractions : multiplier, diviser ----- */
fracMul(){const b=R(2,8),a=R(1,b-1),d=R(2,8),c=R(1,d-1),ans=rmul([a,b],[c,d]);
 return{q:`Calcule et simplifie si possible : ${a}/${b} × ${c}/${d}`,o:fOpts(ans,[[a*d,b*c],[a*c,b*d],[a+c,b*d]],true),e:`On multiplie les numérateurs entre eux et les dénominateurs entre eux : ${a}/${b} × ${c}/${d} = ${a*c}/${b*d}${rr(a*c,b*d)[1]===b*d?'':` = ${fs(ans)}`}.`}},
fracDiv(){const b=R(2,8),a=R(1,b-1),d=R(2,8),c=R(1,d-1),ans=rdiv([a,b],[c,d]);
 return{q:`Calcule et simplifie si possible : ${a}/${b} ÷ ${c}/${d}`,o:fOpts(ans,[[a*c,b*d],[b*c,a*d],[a*d,b*d]],true),e:`Diviser par ${c}/${d}, c’est multiplier par son inverse ${d}/${c} : ${a}/${b} × ${d}/${c} = ${a*d}/${b*c}${rr(a*d,b*c)[1]===b*c?'':` = ${fs(ans)}`}.`}},
fracOf(){const d=pick([3,4,5,6,8,10]),a=R(1,d-1),t=d*R(2,9),ans=t/d*a;
 return{q:`Calcule ${a}/${d} de ${t}.`,o:nOpts(ans,[t/d,a*t,t-ans],num,true),e:`${a}/${d} de ${t} = ${a}/${d} × ${t} = ${t} ÷ ${d} × ${a} = ${t/d} × ${a} = ${ans}.`}},
fracPrio(){const b=R(2,6),a=R(1,b-1),d=R(2,6),c=R(1,d-1),f=R(2,6),e=R(1,f-1),pr=rmul([c,d],[e,f]),ans=radd([a,b],pr);
 return{q:`Calcule : ${a}/${b} + ${c}/${d} × ${e}/${f}`,o:fOpts(ans,[rmul(radd([a,b],[c,d]),[e,f]),[a+c*e,b+d*f],radd([a,b],[c*e,d*f+1])],true),e:`La multiplication est prioritaire : ${c}/${d} × ${e}/${f} = ${fs(pr)}. Puis ${a}/${b} + ${fs(pr)} = ${fs(ans)}.`}},
/* ----- puissances ----- */
powEval(){if(pick([0,0,1])){const B=R(2,5),e=pick([2,3]),ans=(-B)**e;
  return{q:`Calcule : (${M}${B})${sup(e)}`,o:nOpts(ans,[-ans,B*e,-B*e]),e:`(${M}${B})${sup(e)} = ${Array(e).fill(`(${M}${B})`).join(' × ')} = ${num(ans)}. ${e%2?'Un nombre impair de facteurs négatifs donne un résultat négatif.':'Un nombre pair de facteurs négatifs donne un résultat positif.'}`}}
 const b=R(2,6),e=b>4?R(2,3):R(2,4),ans=b**e;
 return{q:`Calcule : ${pw(b,e)}`,o:nOpts(ans,[b*e,b**(e-1),b+e],num,true),e:`${pw(b,e)} = ${Array(e).fill(b).join(' × ')} = ${ans}.`}},
powNeg(){const B=R(2,6),e=B>4?2:pick([2,4]),br=pick([0,1]),v=B**e;
 return br?{q:`Calcule : (${M}${B})${sup(e)}`,o:nOpts(v,[-v,-B*e,B*e]),e:`Le signe moins est dans la parenthèse : (${M}${B})${sup(e)} = ${Array(e).fill(`(${M}${B})`).join(' × ')} = ${v}. Exposant pair : le résultat est positif.`}
  :{q:`Calcule : ${M}${B}${sup(e)}`,o:nOpts(-v,[v,-B*e,B*e]),e:`Sans parenthèses, l’exposant ne concerne que ${B} : ${M}${B}${sup(e)} = ${M}(${Array(e).fill(B).join(' × ')}) = ${M}${v}.`}},
powInv(){const B=R(2,5),n=R(1,B>3?2:3),v=B**n;
 return{q:`Écris sous la forme d’une fraction : ${pw(B,-n)}`,o:fOpts([1,v],[[v,1],[1,B*n],[-1,v],[-v,1]]),e:`Un exposant négatif donne l’inverse : ${pw(B,-n)} = 1/${pw(B,n)} = 1/${v}.`}},
powMul(){let b,e1,e2,mul,ans;do{b=R(2,9);e1=R(-3,8);e2=R(-3,8);mul=pick([0,1]);ans=mul?e1+e2:e1-e2}while(!e1||!e2||!ans||ans===e1||ans===e2);
 const errs=mul?[pw(b,e1*e2),pw(b*b,e1+e2),pw(b,e1-e2)]:[pw(b,e1+e2),pw(b,e2-e1),pw(b,e1*e2)];
 return{q:`Écris sous la forme d’une seule puissance : ${pw(b,e1)} ${mul?'×':'÷'} ${pw(b,e2)}`,o:sOpts(pw(b,ans),[...errs,pw(b,ans+1),pw(b,ans-1)]),e:mul?`Même base : on additionne les exposants : ${num(e1)} + ${par(e2)} = ${num(ans)}. Donc ${pw(b,e1)} × ${pw(b,e2)} = ${pw(b,ans)}.`:`Même base : on soustrait les exposants : ${num(e1)} ${M} ${par(e2)} = ${num(ans)}. Donc ${pw(b,e1)} ÷ ${pw(b,e2)} = ${pw(b,ans)}.`}},
powCalc(){const A=R(2,3),B=R(2,4),C=R(2,5),ans=-(A**3)+B*B*C;
 return{q:`Calcule : (${M}${A})³ + ${B}² × ${C}`,o:nOpts(ans,[(-(A**3)+B*B)*C,-(A**3)+(B*C)**2,A**3+B*B*C]),e:`Les puissances d’abord : (${M}${A})³ = ${num(-(A**3))} et ${B}² = ${B*B}. Puis la multiplication : ${B*B} × ${C} = ${B*B*C}. Enfin : ${num(-(A**3))} + ${B*B*C} = ${num(ans)}.`}},
/* ----- puissances de 10 ----- */
p10Dec(){const n=pick([-6,-5,-4,-3,-2,3,4,5,6]),p10=k=>k>=0?num(10**k):'0,'+'0'.repeat(-k-1)+'1';
 return pick([0,1])?{q:`Écris ${pw(10,n)} sous forme décimale.`,o:sOpts(p10(n),[p10(n+1),p10(n-1),p10(-n)]),e:n>0?`10${sup(n)} est un 1 suivi de ${n} zéros : ${p10(n)}.`:`10${sup(n)} s’écrit avec ${-n} chiffres après la virgule, le dernier étant un 1 : ${p10(n)}.`}
  :{q:`Quelle puissance de 10 est égale à ${p10(n)} ?`,o:sOpts(pw(10,n),[pw(10,-n),pw(10,n+1),pw(10,n-1)]),e:`${p10(n)} = ${pw(10,n)}. ${n>0?`Il y a ${n} zéros après le 1.`:`Le 1 est au rang ${-n} après la virgule.`}`}},
p10Mul(){let e1,e2,ans,mul;do{e1=R(-5,8);e2=R(-5,8);mul=pick([0,1]);ans=mul?e1+e2:e1-e2}while(!e1||!e2||!ans);
 return{q:`Écris sous la forme d’une seule puissance de 10 : ${pw(10,e1)} ${mul?'×':'÷'} ${pw(10,e2)}`,o:sOpts(pw(10,ans),[mul?pw(10,e1*e2):pw(10,e1+e2),mul?pw(10,e1-e2):pw(10,e2-e1),pw(100,ans),pw(10,ans+1),pw(10,ans-1)]),e:mul?`On additionne les exposants : ${num(e1)} + ${par(e2)} = ${num(ans)}. Donc ${pw(10,e1)} × ${pw(10,e2)} = ${pw(10,ans)}.`:`On soustrait les exposants : ${num(e1)} ${M} ${par(e2)} = ${num(ans)}. Donc ${pw(10,e1)} ÷ ${pw(10,e2)} = ${pw(10,ans)}.`}},
p10Calc(){const m=pick([R(2,9),R(11,99)]),dm=m<10?0:1,mm=m<10?m:m/10,e=pick([-4,-3,-2,-1,1,2,3,4,5]);
 const ans=dstr(m,e-dm);
 return{q:`Écris sous forme décimale : ${num(mm)} × 10${sup(e)}`,o:sOpts(ans,[dstr(m,e-dm+1),dstr(m,e-dm-1),dstr(m,-e-dm)]),e:e>0?`Multiplier par 10${sup(e)} décale la virgule de ${e} rang${e>1?'s':''} vers la droite : ${num(mm)} × 10${sup(e)} = ${ans}.`:`Multiplier par 10${sup(e)} décale la virgule de ${-e} rang${-e>1?'s':''} vers la gauche : ${num(mm)} × 10${sup(e)} = ${ans}.`}},
/* ----- notation scientifique ----- */
sciRead(){const m=mnt(),big=m<10?m*10:m,n=pick([-6,-5,-4,-3,-2,3,4,5,6,7,8]),ok=sci(m,n);
 return{q:'Quelle écriture est une notation scientifique ?',o:sOpts(ok,[`${big} × 10${sup(n-1)}`,`0,${big} × 10${sup(n+1)}`,`${big*10} × 10${sup(n-2)}`]),e:`Une notation scientifique s’écrit a × 10ⁿ avec a ayant un seul chiffre non nul avant la virgule (1 ≤ a < 10). Seule ${ok} convient.`}},
sciWrite(){const m=mnt(),len=String(m).length,s=pick([-6,-5,-4,-3,-2,2,3,4,5,6]),n=s+len-1,val=dstr(m,s);
 return{q:`Écris en notation scientifique : ${val}`,o:sOpts(sci(m,n),[sci(m,n+1),sci(m,n-1),`${m} × 10${sup(s)}`,sci(m,n+2),sci(m,n-2)]),e:`On place la virgule après le premier chiffre non nul : ${mant(m)}. On compte le décalage de la virgule : ${n>0?`${n} rang${n>1?'s':''} vers la droite`:`${-n} rang${-n>1?'s':''} vers la gauche`}. Donc ${val} = ${sci(m,n)}.`}},
sciConv(){const m=mnt(),len=String(m).length,s=pick([-6,-5,-4,-3,-2,2,3,4,5,6]),n=s+len-1,val=dstr(m,s);
 return{q:`Écris en notation décimale : ${sci(m,n)}`,o:sOpts(val,[dstr(m,s+1),dstr(m,s-1),dstr(m,-s),dstr(m,s+2)]),e:`Multiplier par 10${sup(n)} décale la virgule de ${Math.abs(n)} rang${Math.abs(n)>1?'s':''} vers la ${n>0?'droite':'gauche'} : ${sci(m,n)} = ${val}.`}},
sciMul(){let a,b;do{a=R(2,9);b=R(2,9)}while(a*b<10);const m=pick([-6,-4,-3,-2,2,3,5,6]),n=pick([-5,-3,-2,2,3,4,7]),p=a*b,ans=sci(p,m+n+1);
 return{q:`Calcule (${a} × 10${sup(m)}) × (${b} × 10${sup(n)}) et donne le résultat en notation scientifique.`,o:sOpts(ans,[`${p} × 10${sup(m+n)}`,`${mant(p)} × 10${sup(m+n)}`,`${mant(p)} × 10${sup(m+n+2)}`,`${mant(p)} × 10${sup(m*n)}`]),e:`${a} × ${b} = ${p} et 10${sup(m)} × 10${sup(n)} = 10${sup(m+n)}. Donc le produit vaut ${p} × 10${sup(m+n)}. Comme ${p} n’est pas compris entre 1 et 10, on écrit ${p} = ${mant(p)} × 10 : le résultat est ${ans}.`}},
/* ----- racine carrée ----- */
sqPerfect(){const n=R(2,15);
 return{q:`Calcule : √${n*n}`,o:nOpts(n,[2*n,n*n,n+2],num,true),e:`√${n*n} = ${n} car ${n}² = ${n*n}.`}},
sqSquare(){if(pick([0,1])){const a=R(2,30);return{q:`Calcule : (√${a})²`,o:nOpts(a,[2*a,a*a,a/2],num,true),e:`Le carré de la racine carrée de ${a} est ${a} : (√${a})² = ${a}.`}}
 const b=R(2,12);return{q:`Calcule : √(${b}²)`,o:nOpts(b,[b*b,2*b,b/2],num,true),e:`√(${b}²) = √${b*b} = ${b}, car ${b} est positif.`}},
sqFrame(){let n;do{n=R(5,99)}while(isSq(n));const k=Math.floor(Math.sqrt(n));
 return{q:`Entre quels entiers consécutifs se trouve √${n} ?`,o:sOpts(`entre ${k} et ${k+1}`,[`entre ${k-1} et ${k}`,`entre ${k+1} et ${k+2}`,`entre ${Math.floor(n/2)} et ${Math.floor(n/2)+1}`,`entre ${k+2} et ${k+3}`]),e:`${k}² = ${k*k} et ${k+1}² = ${(k+1)**2}. Comme ${k*k} < ${n} < ${(k+1)**2}, on a ${k} < √${n} < ${k+1}.`}},
sqCalc(){let p,q;do{p=R(2,9);q=R(2,9)}while(p===q);const s=p*p+q*q;
 return pick([0,1])?{q:`Calcule : √${p*p} + √${q*q}`,o:nOpts(p+q,[p*q,p*p+q*q,Math.abs(p-q)],num,true),e:`√${p*p} = ${p} et √${q*q} = ${q}. Donc √${p*p} + √${q*q} = ${p} + ${q} = ${p+q}. Attention : √${p*p} + √${q*q} n’est pas égal à √(${p*p} + ${q*q}).`}
  :{q:`Quelle est la valeur de √${p*p} × √${q*q} ?`,o:nOpts(p*q,[p+q,p*p*q*q,p*q*2],num,true),e:`√${p*p} × √${q*q} = ${p} × ${q} = ${p*q}.`}},
sqSolve(){if(pick([0,0,1])){const k=R(2,9);return{q:`Résous l’équation x² = ${M}${k*k}.`,o:sOpts('aucune solution',[`x = ${k} ou x = ${M}${k}`,`x = ${k}`,`x = ${M}${k}`]),e:`Un carré n’est jamais négatif : x² = ${M}${k*k} n’a aucune solution.`}}
 const r=R(3,12);return{q:`Résous l’équation x² = ${r*r}.`,o:sOpts(`x = ${r} ou x = ${M}${r}`,[`x = ${r}`,`x = ${num(r*r/2)}`,'aucune solution']),e:`Il y a deux nombres dont le carré vaut ${r*r} : ${r} et ${M}${r}. Les solutions sont x = ${r} et x = ${M}${r}.`}},
sqApprox(){let n;do{n=R(2,99)}while(isSq(n));const ans=Math.round(Math.sqrt(n)*10)/10;
 return{q:`Donne la valeur arrondie au dixième de √${n} (à la calculatrice).`,o:nOpts(ans,[ans+0.1,ans-0.1,n/2],num,true),e:`À la calculatrice, √${n} ≈ ${num(Math.round(Math.sqrt(n)*1000)/1000)}. Arrondi au dixième : ${num(ans)}.`}},
sqArea(){const s=R(3,15),A=s*s;
 return{q:`Un carré a pour aire ${A}${NB}cm². Quel est son périmètre ?`,o:nOpts(4*s,[s,2*s,A],n=>U(n,'cm'),true),e:`Le côté est √${A} = ${s} cm. Le périmètre est 4 × ${s} = ${4*s} cm.`}}
};

const CN=[
 [GN.relAdd,GN.relMul,GN.fracSimp,GN.powEval,GN.sqPerfect],
 [GN.relSub,GN.relDiv,GN.fracEq,GN.fracAddSame,GN.powNeg,GN.p10Dec,GN.sqSquare,GN.sqFrame],
 [GN.relPar,GN.relSign,GN.fracIrr,GN.fracAddDiff,GN.fracMul,GN.powInv,GN.p10Mul,GN.sciRead,GN.sqCalc,GN.sqSolve],
 [GN.relExpr,GN.relTemp,GN.fracCmp,GN.fracSubSimp,GN.fracDiv,GN.fracOf,GN.powMul,GN.p10Calc,GN.sciWrite,GN.sciConv,GN.sqApprox],
 [GN.fracWord,GN.fracPrio,GN.powCalc,GN.sciMul,GN.sqArea]];

const COURS_N=[
['Additionner et soustraire des relatifs','<p>Même signe : on additionne les distances à zéro et on garde le signe. Signes différents : on soustrait la plus petite distance à la plus grande et on garde le signe du nombre le plus éloigné de zéro.</p><p class="ex">−3 + (−5) = −8<br>−7 + 4 = −3<br>6 + (−9) = −3</p><p>Soustraire, c’est ajouter l’opposé : <b>a − b = a + (−b)</b>.</p><p class="ex">5 − (−3) = 5 + 3 = 8<br>−2 − 6 = −2 + (−6) = −8</p><p>Un signe moins devant une parenthèse change tous les signes à l’intérieur.</p><p class="ex">4 − (7 − 2) = 4 − 7 + 2 = −1</p>'],
['Multiplier et diviser des relatifs','<p>Deux nombres de même signe : le résultat est positif. Deux nombres de signes différents : le résultat est négatif. On calcule d’abord sans les signes.</p><p class="ex">(−4) × (−3) = 12<br>(−4) × 3 = −12<br>(−20) ÷ (−5) = 4<br>20 ÷ (−5) = −4</p><p>Dans un produit de plusieurs facteurs, on compte les facteurs négatifs : un nombre pair donne un produit positif, un nombre impair un produit négatif.</p>'],
['Simplifier et comparer des fractions','<p>On ne change pas la valeur d’une fraction en multipliant ou en divisant son numérateur et son dénominateur par le même nombre non nul. Pour simplifier, on divise par un diviseur commun, le plus grand possible.</p><p class="ex">18/24 = 3/4 (on divise par 6)</p><p>Pour comparer deux fractions, on les écrit avec le même dénominateur.</p><p class="ex">3/4 = 9/12 et 5/6 = 10/12, donc 5/6 est la plus grande.</p>'],
['Additionner et soustraire des fractions','<p>Avec le même dénominateur : on additionne (ou on soustrait) les numérateurs et on garde le dénominateur. Sinon, on met d’abord les fractions au même dénominateur.</p><p class="ex">2/9 + 5/9 = 7/9<br>1/4 + 2/3 = 3/12 + 8/12 = 11/12<br>5/6 − 1/4 = 10/12 − 3/12 = 7/12</p><p>On simplifie le résultat quand c’est possible.</p>'],
['Multiplier et diviser des fractions','<p>Multiplication : numérateurs entre eux, dénominateurs entre eux. Division : on multiplie par l’inverse de la deuxième fraction.</p><p class="ex">2/3 × 5/7 = 10/21<br>3/4 ÷ 2/5 = 3/4 × 5/2 = 15/8<br>Les 3/4 de 20 : 3/4 × 20 = 15</p><p>La multiplication est prioritaire sur l’addition : 1/2 + 1/3 × 3/4 = 1/2 + 1/4 = 3/4.</p>'],
['Les puissances','<p>aⁿ est le produit de n facteurs égaux à a. Par convention a⁰ = 1, et a⁻ⁿ est l’inverse de aⁿ.</p><p class="ex">2⁴ = 2 × 2 × 2 × 2 = 16<br>2⁻³ = 1/2³ = 1/8<br>(−2)³ = −8 et (−3)² = 9<br>−3² = −9 (l’exposant ne porte que sur 3)</p><p>Même base : 2⁵ × 2³ = 2⁸ (on additionne les exposants) et 7⁶ ÷ 7⁴ = 7² (on les soustrait).</p>'],
['Puissances de 10','<p>10³ = 1 000 et 10⁻³ = 0,001. Multiplier par 10ⁿ décale la virgule de n rangs vers la droite ; multiplier par 10⁻ⁿ la décale vers la gauche.</p><p class="ex">3,5 × 10² = 350<br>8 × 10⁻³ = 0,008</p><p>10ᵐ × 10ⁿ = 10ᵐ⁺ⁿ et 10ᵐ ÷ 10ⁿ = 10ᵐ⁻ⁿ.</p><p class="ex">10⁵ × 10⁻² = 10³</p>'],
['Notation scientifique','<p>Un nombre est en notation scientifique s’il s’écrit <b>a × 10ⁿ</b> avec 1 ≤ a &lt; 10 et n un nombre entier relatif.</p><p class="ex">45 000 = 4,5 × 10⁴<br>0,0032 = 3,2 × 10⁻³</p><p>Grand nombre : exposant positif. Petit nombre (inférieur à 1) : exposant négatif.</p>'],
['Racine carrée','<p>La racine carrée d’un nombre positif a est le nombre positif dont le carré vaut a. On la note √a.</p><p class="ex">√49 = 7 car 7² = 49<br>(√7)² = 7<br>x² = 49 a deux solutions : 7 et −7<br>x² = −4 n’a aucune solution</p><p>Attention : √9 + √16 = 7 mais √(9 + 16) = √25 = 5.</p>']];

const LESSONS_N=[
{t:'Additionner et soustraire des relatifs',say:'<p>Sur une droite graduée, ajouter un nombre positif fait avancer vers la droite, ajouter un nombre négatif fait reculer. Soustraire un nombre, c’est ajouter son opposé.</p>',
 st:['−4 + 7 : on part de −4 et on avance de 7, on arrive à <b>3</b>.','−5 + (−2) : on recule de 2 de plus, on arrive à <b>−7</b>.','6 − (−3) = 6 + 3 = <b>9</b> : soustraire −3, c’est ajouter son opposé 3.','10 − (4 − 9) : le signe moins change les signes dans la parenthèse, donc 10 − 4 + 9 = <b>15</b>.'],
 alt:'<p>Pense à une température ou à un compte en banque : −8 °C qui monte de 11 °C donne 3 °C. Enlever une dette (soustraire un nombre négatif), c’est comme gagner de l’argent.</p>',g:[GN.relAdd,GN.relSub,GN.relPar,GN.relTemp]},
{t:'Multiplier et diviser des relatifs',say:'<p>On calcule d’abord comme si les nombres n’avaient pas de signe, puis on décide du signe : deux signes identiques donnent un résultat positif, deux signes différents donnent un résultat négatif. La règle est la même pour la division.</p>',
 st:['(−4) × (−3) : même signe, donc positif : <b>12</b>.','(−4) × 3 : signes différents, donc négatif : <b>−12</b>.','(−20) ÷ (−5) = <b>4</b> et 20 ÷ (−5) = <b>−4</b>.','Dans (−2) × 3 × (−1) × (−5), il y a 3 facteurs négatifs (nombre impair) : le produit est <b>négatif</b>.'],
 alt:'<p>Astuce : « l’ennemi de mon ennemi est mon ami » : deux signes moins donnent un plus. Attention, cette règle vaut pour la multiplication et la division, pas pour l’addition : (−3) + (−5) = −8.</p>',g:[GN.relMul,GN.relDiv,GN.relSign,GN.relExpr]},
{t:'Simplifier et comparer des fractions',say:'<p>Une fraction ne change pas de valeur si on multiplie ou on divise son numérateur et son dénominateur par le même nombre. Pour simplifier, on divise par un diviseur commun. Une fraction est irréductible quand on ne peut plus la simplifier.</p>',
 st:['18/24 : 6 divise 18 et 24 (18 ÷ 6 = 3 et 24 ÷ 6 = 4).','Donc 18/24 = <b>3/4</b>, qui est irréductible.','Pour comparer 3/4 et 5/6, on cherche un dénominateur commun : 12.','3/4 = 9/12 et 5/6 = 10/12. Comme 10 &gt; 9, <b>5/6 est la plus grande</b>.'],
 alt:'<p>Si tu ne vois pas le plus grand diviseur commun, simplifie en plusieurs étapes (par 2, par 3…) jusqu’à ce que ce ne soit plus possible. Couper les parts d’un gâteau en deux et en prendre deux fois plus ne change pas la quantité.</p>',g:[GN.fracSimp,GN.fracEq,GN.fracIrr,GN.fracCmp]},
{t:'Additionner et soustraire des fractions',say:'<p>On ne peut additionner ou soustraire que des fractions qui ont le même dénominateur : on additionne (ou on soustrait) les numérateurs et on garde le dénominateur. Sinon, on commence par les mettre au même dénominateur.</p>',
 st:['2/9 + 5/9 = 7/9 (même dénominateur : on garde 9).','1/4 + 2/3 : dénominateur commun 12.','1/4 = 3/12 et 2/3 = 8/12.','3/12 + 8/12 = <b>11/12</b>.','On simplifie le résultat si c’est possible.'],
 alt:'<p>On n’additionne jamais les dénominateurs : si on mange 1/4 d’une pizza puis encore 1/4, on mange 2/4 = 1/2 de la pizza, pas 2/8.</p>',g:[GN.fracAddSame,GN.fracAddDiff,GN.fracSubSimp,GN.fracWord]},
{t:'Multiplier et diviser des fractions',say:'<p>Pour multiplier deux fractions, on multiplie les numérateurs entre eux et les dénominateurs entre eux. Diviser par une fraction, c’est multiplier par son inverse.</p>',
 st:['2/3 × 5/7 = (2 × 5)/(3 × 7) = <b>10/21</b>.','3/4 ÷ 2/5 = 3/4 × 5/2 = <b>15/8</b>.','Les 3/4 de 20 : 3/4 × 20 = 20 ÷ 4 × 3 = <b>15</b>.','1/2 + 1/3 × 3/4 : la multiplication d’abord, 1/3 × 3/4 = 3/12 = 1/4, puis 1/2 + 1/4 = <b>3/4</b>.'],
 alt:'<p>L’inverse de 2/5 est 5/2 : on retourne la fraction. Pour simplifier avant de calculer, on peut simplifier un numérateur avec un dénominateur : dans 3/4 × 8/9, on simplifie 3 avec 9 (÷ 3) et 8 avec 4 (÷ 4), il reste (1 × 2)/(1 × 3) = 2/3.</p>',g:[GN.fracMul,GN.fracDiv,GN.fracOf,GN.fracPrio]},
{t:'Les puissances',say:'<p>aⁿ est le produit de n facteurs égaux à a : 2⁴ = 2 × 2 × 2 × 2 = 16. Par convention a⁰ = 1, et a⁻ⁿ est l’inverse de aⁿ : 2⁻³ = 1/2³ = 1/8. Pour multiplier deux puissances d’une même base, on additionne les exposants ; pour diviser, on les soustrait.</p>',
 st:['(−2)³ = (−2) × (−2) × (−2) = <b>−8</b>.','(−3)² = 9, mais −3² = −(3 × 3) = <b>−9</b> : sans parenthèses, l’exposant ne concerne que 3.','5⁻² = 1/5² = <b>1/25</b>.','2⁵ × 2³ = 2⁸ et 7⁶ ÷ 7⁴ = <b>7²</b>.','2 + 3² × 4 : les puissances d’abord (9), puis × 4 (36), puis + 2 : <b>38</b>.'],
 alt:'<p>Exposant négatif ne veut pas dire nombre négatif : 2⁻³ n’est pas −8 mais 1/8. Un exposant pair donne un résultat positif même si la base est négative : (−2)⁴ = 16.</p>',g:[GN.powEval,GN.powNeg,GN.powInv,GN.powMul,GN.powCalc]},
{t:'Puissances de 10',say:'<p>10ⁿ avec n positif est un 1 suivi de n zéros (10³ = 1 000). 10⁻ⁿ s’écrit avec n chiffres après la virgule, le dernier étant un 1 (10⁻³ = 0,001). Multiplier par 10ⁿ décale la virgule de n rangs vers la droite, multiplier par 10⁻ⁿ la décale vers la gauche.</p>',
 st:['10⁴ = 10 000 et 10⁻² = 0,01.','3,5 × 10² : on décale la virgule de 2 rangs vers la droite, <b>350</b>.','8 × 10⁻³ : on décale la virgule de 3 rangs vers la gauche, <b>0,008</b>.','10⁵ × 10⁻² = 10⁵⁻² = <b>10³</b>.'],
 alt:'<p>Regarde le signe de l’exposant : positif, le nombre devient plus grand ; négatif, il devient plus petit. 10⁻³ est un millième : trois chiffres après la virgule.</p>',g:[GN.p10Dec,GN.p10Mul,GN.p10Calc]},
{t:'Notation scientifique',say:'<p>Un nombre est en notation scientifique quand il s’écrit a × 10ⁿ, avec un seul chiffre non nul avant la virgule pour a (1 ≤ a &lt; 10) et n un nombre entier relatif.</p>',
 st:['45 000 : on place la virgule après le premier chiffre, 4,5, et on compte le décalage : 4 rangs. Donc 45 000 = <b>4,5 × 10⁴</b>.','0,0032 : 3,2 avec un décalage de 3 rangs vers la droite. Donc 0,0032 = <b>3,2 × 10⁻³</b>.','(4 × 10⁵) × (3 × 10⁻²) = 12 × 10³. Comme 12 n’est pas compris entre 1 et 10, on écrit 12 = 1,2 × 10, d’où <b>1,2 × 10⁴</b>.'],
 alt:'<p>Grand nombre : exposant positif. Petit nombre (inférieur à 1) : exposant négatif. Quand le produit des mantisses dépasse 10, on le réécrit puis on ajoute 1 à l’exposant.</p>',g:[GN.sciRead,GN.sciWrite,GN.sciConv,GN.sciMul]},
{t:'Racine carrée',say:'<p>La racine carrée d’un nombre positif a est le nombre positif dont le carré vaut a. On la note √a : par exemple √49 = 7 car 7² = 49. Pour tout nombre a positif, (√a)² = a. Attention : √a + √b n’est pas égal à √(a + b).</p>',
 st:['√81 = 9 car 9² = 81.','√50 n’est pas un entier : 7² = 49 et 8² = 64, donc 7 &lt; √50 &lt; 8.','x² = 49 a deux solutions : x = 7 ou x = −7. Mais x² = −4 n’a aucune solution : un carré n’est jamais négatif.','√9 + √16 = 3 + 4 = 7, alors que √25 = 5.','À la calculatrice : √50 ≈ 7,1 (arrondi au dixième).'],
 alt:'<p>Un carré de côté c a pour aire c². Si l’aire est 36 cm², le côté est √36 = 6 cm. Apprends les carrés de 1 à 12 : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.</p>',g:[GN.sqPerfect,GN.sqSquare,GN.sqFrame,GN.sqCalc,GN.sqSolve,GN.sqApprox,GN.sqArea]}];

const PIEGE_N=[
'Soustraire un nombre, c’est ajouter son opposé : a − (−b) = a + b. Un signe moins devant une parenthèse change tous les signes à l’intérieur.',
'Deux signes identiques donnent un produit positif, deux signes différents un produit négatif. Cette règle ne s’applique pas à l’addition : (−3) + (−5) = −8.',
'Pour simplifier, on divise le numérateur et le dénominateur par le même nombre (on ne les soustrait pas). Pour comparer, on met les fractions au même dénominateur.',
'On n’additionne jamais les dénominateurs : 1/4 + 1/4 = 2/4 et non 2/8. Il faut un dénominateur commun avant d’additionner ou de soustraire.',
'Multiplication : numérateurs entre eux, dénominateurs entre eux. Division : on multiplie par l’inverse de la deuxième fraction. La multiplication passe avant l’addition.',
'(−3)² = 9 mais −3² = −9. Un exposant négatif donne l’inverse (2⁻³ = 1/8, pas −8). Même base : on additionne les exposants pour un produit, on les soustrait pour un quotient.',
'Le signe de l’exposant indique dans quel sens on décale la virgule : exposant positif vers la droite (nombre plus grand), exposant négatif vers la gauche (nombre plus petit).',
'En notation scientifique, le nombre devant la puissance de 10 est compris entre 1 (inclus) et 10 (exclu). Après un produit, on réécrit le résultat si besoin et on corrige l’exposant.',
'Les carrés parfaits : √1 = 1, √4 = 2, √9 = 3… Et √a + √b n’est pas égal à √(a + b). L’équation x² = a (avec a positif) a deux solutions : √a et −√a.'];

addChapter(0,{name:'Nombres',cours:COURS_N,lessons:LESSONS_N,piege:PIEGE_N,pool:CN});
