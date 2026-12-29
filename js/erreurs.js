/* Erreurs-types : étiquettes des mauvaises réponses classiques, carnet d'erreurs, appel des générateurs */

/* Pour chaque générateur, une étiquette par réponse fausse « classique », dans l'ordre de la liste errs du générateur.
   null = pas d'explication spécifique pour cette réponse. */
const SGN='Erreur de signe sur le résultat.';
const MIS={
 /* Calcul littéral */
 simpl:['Il y a deux fois la lettre : x × x = x², donc kx² (et pas kx).','x × x n’est pas 2x : on multiplie les lettres, on ne les additionne pas.','Le nombre est multiplié, pas ajouté : k × x² s’écrit kx², pas k + x².','Il n’y a que deux facteurs x : x × x = x², pas x³.'],
 evalLin:['Tu as collé les chiffres : 2x pour x = 4 vaut 2 × 4 = 8, pas 24.','Tu as additionné avant de multiplier : la multiplication est prioritaire.','Tu as remplacé le × caché par un + : 2x signifie 2 × x.'],
 evalQuad:['Tu as calculé x² comme 2 × x : x² = x × x.','Le carré ne porte que sur x, pas sur le coefficient : ax² = a × (x²).','Vérifie le signe du dernier nombre : tu l’as changé.'],
 reduceAdd:['Tu as mélangé les termes en x et les nombres : on ne les additionne pas entre eux.','Les nombres s’additionnent entre eux, on ne les multiplie pas.','Tu as inversé : les x se regroupent avec les x, les nombres avec les nombres.'],
 reduceSub:['Tu as additionné les nombres au lieu de les soustraire.','Tu as additionné les x au lieu de les soustraire.','Tu as mélangé les termes en x et les nombres.'],
 reduceSq:['Tu as tout additionné : x² et x ne se regroupent jamais ensemble.'],
 devNeg:['Tu as appliqué le moins au premier terme seulement : il agit sur tous les termes de la parenthèse.','Tu as oublié de multiplier le second terme.','Tu as ignoré le signe moins devant la parenthèse.','Tu as oublié de changer le signe du premier terme : le moins agit sur tous les termes.'],
 devDouble:['Il faut multiplier chaque terme par chaque terme : il y a 4 produits à calculer.',null,'Tu as oublié les produits « croisés » qui donnent les termes en x du milieu.'],
 /* Nombres */
 relAdd:['Tu as pris l’opposé du bon résultat : vérifie le signe.','Tu as additionné les distances à zéro sans traiter les signes.','Tu as soustrait les distances à zéro sans traiter les signes.'],
 relSub:['Tu as additionné au lieu de soustraire (ou tu n’as pas changé le signe de b : a − (−b) = a + b).',SGN,'Tu as inversé l’ordre : a − b n’est pas b − a.'],
 relPar:['Un moins devant une parenthèse change aussi le signe du second terme dedans.','Tu as mal appliqué le moins devant la parenthèse : il change tous les signes à l’intérieur.'],
 relTemp:['Tu as retranché la hausse au lieu de l’ajouter.','Tu as ajouté la baisse au lieu de la retrancher.','Tu as inversé la hausse et la baisse.'],
 relMul:['Règle des signes inversée : deux signes identiques donnent +, deux signes différents donnent −.','Tu as additionné au lieu de multiplier.','Tu as soustrait au lieu de multiplier.'],
 relDiv:['Règle des signes inversée : même signe → quotient positif, signes différents → négatif.','Tu as soustrait au lieu de diviser.','Tu as additionné au lieu de diviser.'],
 relExpr:['Tu as additionné avant de multiplier : la multiplication est prioritaire.','Tu as additionné au lieu de multiplier.','Tu as mal géré le signe du produit.'],
 fracAddSame:['Tu as aussi additionné les dénominateurs : on les garde tels quels.','La fraction n’est pas simplifiée.'],
 fracAddDiff:['Tu as additionné les numérateurs entre eux et les dénominateurs entre eux : il faut d’abord un dénominateur commun.','Tu as additionné les numérateurs sans mettre les deux fractions au même dénominateur.','Tu as multiplié les dénominateurs au lieu de chercher un dénominateur commun.'],
 fracSubSimp:[null,'Tu as soustrait les dénominateurs : on les garde (après réduction au même dénominateur).'],
 fracMul:['Tu as multiplié par l’inverse : c’est pour une division, pas une multiplication.','La fraction n’est pas simplifiée.','Tu as additionné les numérateurs au lieu de multiplier.'],
 fracDiv:['Tu as multiplié sans prendre l’inverse de la deuxième fraction.','Tu as inversé la première fraction au lieu de la seconde.'],
 fracOf:['Tu as oublié de multiplier par le numérateur.','Tu as oublié de diviser par le dénominateur.','Tu as calculé ce qui reste, pas la fraction demandée.'],
 powNeg:['Attention aux parenthèses : (−3)² = 9 mais −3² = −9.','Tu as multiplié la base par l’exposant : a³ = a × a × a, pas 3 × a.','Tu as multiplié la base par l’exposant : a³ = a × a × a, pas 3 × a.'],
 powInv:['Un exposant négatif ne laisse pas le nombre tel quel : il donne l’inverse.','Tu as multiplié la base par l’exposant au lieu de prendre l’inverse de la puissance.','Un exposant négatif donne l’inverse, pas un nombre négatif.','Un exposant négatif donne l’inverse, pas un nombre négatif.'],
 p10Calc:['Tu t’es trompé d’un rang dans le décalage de la virgule.','Tu t’es trompé d’un rang dans le décalage de la virgule.','Tu as décalé la virgule dans le mauvais sens : exposant positif → vers la droite, négatif → vers la gauche.'],
 sciWrite:['Tu as mal compté le décalage de la virgule (un rang de trop).','Tu as mal compté le décalage de la virgule (un rang de moins).'],
 sciConv:['Tu t’es trompé d’un rang dans le décalage de la virgule.','Tu t’es trompé d’un rang dans le décalage de la virgule.','Tu as décalé la virgule dans le mauvais sens : exposant positif → vers la droite, négatif → vers la gauche.'],
 /* Géométrie */
 pyWhich:['Tu as pris un côté de l’angle droit pour l’hypoténuse : l’hypoténuse est le côté opposé à l’angle droit.','Tu as pris un côté de l’angle droit pour l’hypoténuse : l’hypoténuse est le côté opposé à l’angle droit.','Dans le théorème de Pythagore, ce sont les carrés qu’on additionne, pas les longueurs.'],
 pyHyp:['Tu as additionné les longueurs au lieu de leurs carrés.','Tu as oublié la racine carrée : on a trouvé le carré de la longueur.','Tu as soustrait : pour l’hypoténuse, on additionne les carrés.'],
 pyHypSq:['Le carré d’une somme n’est pas la somme des carrés : calcule x² + y².','Tu as multiplié les longueurs au lieu d’additionner leurs carrés.','Tu as soustrait les carrés : pour l’hypoténuse, on les additionne.'],
 pyHypRoot:['Tu as oublié la racine carrée.','Tu as additionné les longueurs au lieu de leurs carrés.','Tu as soustrait les carrés : pour l’hypoténuse, on les additionne.'],
 pyHypApprox:['Petite erreur d’arrondi : calcule la racine à la calculatrice puis arrondis au dixième.','Petite erreur d’arrondi : calcule la racine à la calculatrice puis arrondis au dixième.','Tu as additionné les longueurs au lieu de leurs carrés.'],
 pyDiag:['Tu as additionné les longueurs au lieu de leurs carrés.','Tu as soustrait les longueurs : la diagonale est l’hypoténuse, on additionne les carrés.','Tu as oublié la racine carrée.'],
 pyLeg:['Tu as soustrait les longueurs au lieu de leurs carrés.','Tu as additionné les longueurs : pour un côté de l’angle droit, on soustrait les carrés.','Tu as additionné les carrés : pour un côté de l’angle droit, on soustrait le carré du côté connu à celui de l’hypoténuse.'],
 pyLegRoot:['Tu as additionné les carrés au lieu de les soustraire.','Tu as soustrait les longueurs et oublié les carrés.','Tu as soustrait les longueurs avant de les élever au carré.'],
 pyLadder:['Tu as soustrait les longueurs au lieu de leurs carrés.','Tu as additionné les longueurs : l’échelle est l’hypoténuse, on soustrait les carrés.','Tu as additionné les carrés : l’échelle est l’hypoténuse, on soustrait les carrés.'],
 pyHeight:['Tu as soustrait les longueurs au lieu de leurs carrés.','Tu as donné la moitié de la base : ce n’est pas la hauteur.','Tu as additionné les carrés : ici on cherche un côté de l’angle droit.'],
 cosDef:['Tu as pris le côté opposé au lieu du côté adjacent.','Tu as inversé le quotient : le cosinus est côté adjacent ÷ hypoténuse.','Tu as divisé par l’autre côté de l’angle droit au lieu de l’hypoténuse.'],
 cosAngExpr:['Tu as pris le côté opposé au lieu du côté adjacent.','Tu as inversé le quotient : le cosinus est côté adjacent ÷ hypoténuse.','Tu as divisé par l’autre côté de l’angle droit au lieu de l’hypoténuse.'],
 cosLen:['Tu as divisé par le cosinus : côté adjacent = hypoténuse × cos.','Tu as utilisé le sinus à la place du cosinus.','Le cosinus n’est pas proportionnel à l’angle : utilise la touche cos de la calculatrice.'],
 cosHyp:['Tu as multiplié par le cosinus : hypoténuse = côté adjacent ÷ cos.','Tu as utilisé le sinus à la place du cosinus.','Le cosinus n’est pas proportionnel à l’angle : utilise la touche cos de la calculatrice.'],
 cosWord:['Tu as utilisé le sinus à la place du cosinus.','Tu as divisé par le cosinus : côté adjacent = hypoténuse × cos.','Le cosinus n’est pas proportionnel à l’angle : utilise la touche cos de la calculatrice.'],
 cosAng:['Tu as utilisé arcsin (le sinus) au lieu de arccos.','Tu as utilisé arctan (la tangente) au lieu de arccos.'],
 cosAngTr:['Tu as utilisé arcsin (le sinus) au lieu de arccos.','Tu as utilisé arctan (la tangente) au lieu de arccos.'],
 cosAngWord:['Tu as utilisé arcsin (le sinus) au lieu de arccos.','Tu as utilisé arctan (la tangente) au lieu de arccos.']
};

/* appelle un générateur de question avec ses étiquettes d'erreurs-types */
/* identifiant stable d'un générateur : son nom, ou une empreinte de son code s'il est anonyme (ex. GL.devA) */
const gid=g=>{if(g.name)return g.name;let h=0;const t=String(g);for(let k=0;k<t.length;k++)h=(h*31+t.charCodeAt(k))|0;return 'f'+(h>>>0).toString(36)};
function gen(g){CURMIS=MIS[g.name]||null;let q;try{q=g()}finally{CURMIS=null}q.gn=gid(g);return q}
const qWhy=(q,txt)=>(q.o&&q.o.tags&&q.o.tags[txt])||'';
const whyHTML=(q,txt)=>{const w=qWhy(q,txt);return w?`<p class="why"><b>Piège probable :</b> ${w}</p>`:''};

/* ---------- Carnet d'erreurs (conservé sur l'appareil) ---------- */
let errBook=[];try{errBook=JSON.parse(localStorage.getItem('rev4e_err')||'[]')}catch(e){}
const saveErr=()=>{try{localStorage.setItem('rev4e_err',JSON.stringify(errBook.slice(-80)))}catch(e){}};
/* une erreur : on mémorise la question, la mauvaise réponse et le piège probable */
function recErr(q,ch,wrongTxt){
 if(!q||q.nt==null)return;
 errBook=errBook.filter(x=>x.q!==q.q);
 errBook.push({k:ch+'-'+q.nt,ch,n:q.nt,gn:q.gn||'',q:q.q,a:wrongTxt,g:q.o[0],w:qWhy(q,wrongTxt),e:q.e,t:Date.now()});
 errBook=errBook.slice(-80);saveErr()}
/* une réussite sur le même type de question efface l'erreur correspondante : elle est corrigée */
function recOk(q,ch){
 if(!q||q.nt==null||!q.gn)return;
 const k=ch+'-'+q.nt,n0=errBook.length;
 errBook=errBook.filter(x=>!(x.k===k&&x.gn===q.gn));
 if(errBook.length!==n0)saveErr()}
