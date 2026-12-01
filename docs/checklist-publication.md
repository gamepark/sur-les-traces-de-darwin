# Sur les traces de Darwin — avant la mise en ligne

Checklist officielle Game Park (`step-by-step-example/checklist.md`), état au 27 octobre 2026.

## Fait

- **Gagnant** : score complet (Découvertes, Carte, Publications, Théories, jeton Darwin) et départage aux
  Théories ; écran de fin avec le détail des points.
- **En-têtes** : chaque étape, pour soi et pour les autres (« Vert doit étudier un animal… »).
- **Aides** : toutes les pièces (tuiles, Théories, jetons, Beagle, pioches, réserves), les deux plateaux, les
  rappels imprimés du carnet et trois pages de notions (écosystèmes, classes, icônes), liées entre elles avec
  retour à la fenêtre précédente.
- **Sécurité** : la pioche de tuiles et les deux pioches de Théories cachent leurs identifiants ; une tuile
  remise par une Observation ou une Théorie rendue retourne sous une pioche cachée. Aucune main de cartes secrète dans ce jeu.
- **Code** : aucun TODO ni code commenté.
- **Bandeaux joueurs** : cuir de chaque carnet, compteurs, joueur actif, jeton Darwin.
- **Textes** : français complet (368 clés, 69 tuiles, 16 Théories) ; anglais dans `en.json`, sans texte par défaut dans le code.
- **Images publiques** : boîte 3D (rendu de l'éditeur), couverture 1920 × 1080, images des 5 couleurs de joueur.
- **Options** : 2 à 5 joueurs, 5 couleurs, libellés dans les 6 langues.
- **Build de production** : passe.
- **IA des adversaires** : bot léger (`SurLesTracesDeDarwinBot`) : dépense rarement un guide, remplit plutôt ses cases vides,
  rend sa Théorie la moins utile ; 40 parties complètes de 2 à 5 joueurs vont au bout sans boucle (test).
- **Temps** : 45 s ajoutées à chaque tour (une partie dure environ 30 minutes).
- **Sons** : ceux du framework par défaut, son du carton pour toutes les pièces (tuiles, Théories, jetons, Beagle).
- **Favicon** : le D calligraphié du titre, encre sur parchemin (png 96, ico, svg). **Avatar** : le même D, en carré (320, 96, 64).
- **Édition française** : tuiles, Théories, plateaux et dos dessinés depuis les fichiers d'impression français quand on joue en français.
- **Extension Correspondances** (option) : plateau Angleterre collé au plateau Voyage, Enveloppes, Classifications, Publications avancées, 16 Animaux, 5 Personnages ; règles testées (parties aléatoires et bot de 2 à 5 joueurs).
- **Outils de dev** : visionneuse des 69 tuiles dans le DevToolsHub, avec contrôle des textes manquants.

## Reste à faire

| Point | Qui | Remarque |
|---|---|---|
| Tutoriel | dev | codé (4 premiers tours scénarisés, textes revus d’après le livret) : à valider en jeu |
| Textes des 16 animaux de l'extension | éditeur | livret Appendices de Correspondances non fourni |
| Règle anglaise de l'extension | éditeur | textes anglais traduits depuis la règle française |
| Journal de partie | dev | design à revoir (version de travail en place) |
| Règle en français `rules-fr.pdf` | éditeur | seule la règle anglaise a été fournie |
| Traduction de, es, it, ru | dev | l'anglais est fait (368 clés, vocabulaire de rules-en.pdf) |
| Relecture automatique des textes | dev | |
| Test et validation par l'éditeur | éditeur | |
| Réglages côté plateforme (abonnement, classé) | Game Park | base de la plateforme, pas dans le code |
