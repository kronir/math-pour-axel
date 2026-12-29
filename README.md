# Révisions 4ème (Math pour Axel)

Application de révision pour la 4ème : fiches d'explication, leçons guidées et tests QCM corrigés, en mode nuit.

- **Mathématiques** : Calcul littéral, Solides, Nombres, Géométrie
- **SVT** et **Physique-chimie** : à venir

Application web statique, sans dépendance ni serveur. La progression (étoiles) est enregistrée dans le navigateur.

Hébergée avec GitHub Pages : https://kronir.github.io/math-pour-axel/

## Organisation

- `index.html` : page et styles
- `js/core.js` : outils communs (nombres, fractions, matières)
- `js/maths-1.js` : Calcul littéral et Solides
- `js/maths-nombres.js` : Nombres
- `js/maths-geometrie.js` : Géométrie
- `js/erreurs.js` : erreurs-types (pièges étiquetés), carnet d'erreurs
- `js/defi.js` : Défi du jour (révision espacée, niveau adaptatif)
- `js/app.js` : affichage, tests, rapport

## Défi du jour

Mode 4 de l'application : 10 questions mélangées sur tous les chapitres.

- **Révision espacée** (boîtes de Leitner) : une notion réussie revient après 1, 3, 7, 14 puis 30 jours ; une notion ratée revient dès le lendemain.
- **Niveau adaptatif** par notion : calibrage à la première rencontre, puis 2 réussites de suite font monter d'un niveau, 2 erreurs de suite font redescendre.
- **Seconde chance** : une notion ratée est reposée en fin de défi à un niveau plus facile (3 maximum).
- **Erreurs-types** : chaque piège classique d'un QCM est expliqué (« Tu as additionné au lieu de multiplier… »). Les erreurs sont rangées dans un **carnet d'erreurs** et disparaissent quand une question du même type est réussie.

Données conservées dans le navigateur (`localStorage`) : progression, carnet d'erreurs, série de jours.
