# Murdoku

Jeu de déduction qui mélange sudoku et enquête policière, dans une seule page HTML sans dépendance.

## Principe

- Placez les suspects et la victime (Victor) sur le plan d'une maison : **une personne par ligne et par colonne**.
- On ne peut pas se tenir sur une plante 🪴, une table 🍽️ ou une étagère 📚. On peut se tenir sur une chaise 🪑, un lit 🛏️ ou un tapis.
- Servez-vous des indices du dossier (pièce, meuble, voisinage, position relative…) : ils sont tous vrais.
- Le **meurtrier** est le seul suspect qui se trouve dans la même pièce que la victime.
- Chaque affaire a une solution unique.

## Niveaux

| Niveau    | Plan | Génération                          |
|-----------|------|-------------------------------------|
| Facile    | 6×6  | ~0,01 s                             |
| Moyen     | 7×7  | ~0,6 s en moyenne (jusqu'à ~4 s)    |
| Difficile | 8×8  | ~9 s en médiane (jusqu'à ~40 s)     |

Les parties sont illimitées pour les trois niveaux. Le générateur crée un plan de pièces, une solution, des meubles, puis ajoute des indices jusqu'à ce qu'il ne reste qu'une solution, et retire enfin ceux qui ne servent à rien.

Pour ne pas faire attendre, le jeu prépare la partie suivante en arrière-plan (dans un Web Worker) pendant qu'on joue : une d'avance par niveau, le niveau en cours en priorité. « Nouvelle affaire » lance l'affaire prête et reste grisé (« Préparation… ») le temps que la suivante soit générée ; on continue à jouer pendant ce temps. Elles sont gardées dans le navigateur (`localStorage`) et survivent à un rechargement. Si aucune affaire 8×8 n'est encore prête, le jeu pioche dans une banque de 44 affaires vérifiées, en évitant celles déjà jouées.

## Tests

`node tests/check.js [n]` vérifie la banque et `n` affaires générées par niveau : solution unique, indices vrais, un seul coupable.

## Fonctions

Indices rayés (avec une coche) dès qu'ils sont respectés par le placement en cours, minuteur, mode « ✕ Marquer » pour éliminer des cases, bouton Indice, annuler, tout effacer, conflits ligne/colonne surlignés, thème clair ou sombre selon le système, jouable au clavier.

## Jouer

Ouvrez `index.html` dans un navigateur, ou activez GitHub Pages sur la branche `main` (Settings → Pages).
