# Puzzle

Puzzle est un projet JavaScript : reconstituer une image découpée en pièces par glisser-déposer.

## Pourquoi ce projet ?

En tant que développeur junior, je voulais comprendre comment réaliser un
drag and drop sans recourir à une bibliothèque d'interface. Déplacer des blocs
est un bon exercice pour s'entraîner, d'où l'idée de ce puzzle.

## Pourquoi JavaScript natif ?

Rien n'est plus formateur que de s'attaquer directement au langage pour mieux
le comprendre. Ce projet m'a permis de cibler des éléments HTML et de leur
associer les comportements souhaités (événements `dragstart`, `dragover`, `drop`).

## Fonctionnalités

- Glisser-déposer des pièces de la pioche vers la zone de jeu
- Vérification de la position des pièces
- Animation et confettis à la victoire
- Bouton pour rejouer

## Technologies

- HTML, CSS (`clip-path`, animations)
- JavaScript (sans framework)
- [Vite](https://vite.dev) pour le rechargement instantané
- [pnpm](https://pnpm.io) comme gestionnaire de paquets

Pour la forme des pièces (`clip-path`), que je ne maîtrise pas encore, je me suis
fait aider par l'IA. La logique de jeu est de mon côté.

## Lancer le projet

    pnpm install
    pnpm dev

Le projet n'a ni backend ni base de données.
