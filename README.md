# Murdoku

Jeu de déduction qui mélange sudoku et enquête policière, dans une seule page HTML sans dépendance.

## Principe

- Placez les suspects et la victime (Victor) sur le plan d'une maison : **une personne par ligne et par colonne**.
- On ne peut pas se tenir sur une plante 🪴, une table 🍽️ ou une étagère 📚. On peut se tenir sur une chaise 🪑, un lit 🛏️ ou un tapis.
- Servez-vous des indices du dossier (pièce, meuble, voisinage, position relative…) : ils sont tous vrais.
- Le **meurtrier** est le seul suspect qui se trouve dans la même pièce que la victime.
- Chaque affaire a une solution unique.

## Niveaux

| Niveau    | Plan | Source                                                   |
|-----------|------|----------------------------------------------------------|
| Facile    | 6×6  | générée à la volée                                       |
| Moyen     | 7×7  | générée à la volée                                       |
| Difficile | 8×8  | tirée d'une banque de 44 affaires vérifiées à l'avance   |

Le générateur crée un plan de pièces, une solution, des meubles, puis ajoute des indices jusqu'à ce qu'il ne reste qu'une solution, et retire enfin ceux qui ne servent à rien. Il tourne dans un Web Worker pour ne pas figer la page.

## Fonctions

Minuteur, mode « ✕ Marquer » pour éliminer des cases, bouton Indice, annuler, tout effacer, conflits ligne/colonne surlignés, thème clair ou sombre selon le système, jouable au clavier.

## Jouer

Ouvrez `index.html` dans un navigateur, ou activez GitHub Pages sur la branche `main` (Settings → Pages).
