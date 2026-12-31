# Fabriquer une vidéo : mode d'emploi

Pour toute session de Claude qui doit fabriquer des vidéos. La file de production (scripts, sources, état) est dans `notes/lancement/HEBDOMADAIRES.md`. Ce fichier-ci dit comment faire.

## 1. Démarrer

1. Environnement cloud conseillé : « physiological-rights » (il ouvre PubMed, PMC, doi.org, archive.org). La fabrique elle-même n'a besoin d'aucun réseau et de rien à installer.
2. Vérifier que tout marche, une minute au plus :

```bash
cd notes/exploration/video-style && node outils/fab.mjs images modele /tmp/essai 0
```

3. Ouvrir `/tmp/essai/planche.jpg` avec l'outil Read : des images de papier crème, un tube, un bulletin, deux courbes.

## 2. Les commandes

Depuis `notes/exploration/video-style/`. Les images et les MP4 vont dans le scratchpad, jamais dans le dépôt.

- `node outils/fab.mjs durees <film>` : début et durée de chaque scène.
- `node outils/fab.mjs images <film> <dossier> 1.5,4,12` : images de contrôle en pleine taille, et `planche.jpg` qui les réunit. Avec `0` à la place des temps : quatre images par scène.
- `node outils/fab.mjs film <film> <sortie.mp4>` : le film entier, muet. Environ 40 ms par image, soit un peu plus d'une minute pour une minute de film.
- `node outils/fab.mjs film <film> <sortie.mp4> <musique.m4a>` : le même, avec la musique.
- `python3 outils/musique.py ecoute <morceau>` : tempo, durée d'une mesure, énergie toutes les quatre mesures.
- `python3 outils/musique.py coupe <morceau> <départ> <durée> <sortie.m4a> [fondu]` : un passage continu, au niveau sonore des sept premières vidéos.
- Mettre une musique sur un film déjà rendu, sans le redessiner :

```bash
ffmpeg -i film.mp4 -i musique.m4a -map 0:v -map 1:a -c copy -movflags +faststart film-musique.mp4
```

## 3. Un film, c'est un dossier

1. `cp -r modele <nouveau-film>`, puis supprimer `scene-slip.js` et `scene-trace.js`.
2. `modules/scenes.json` : la liste des scènes, dans l'ordre, avec `id`, `dur` (secondes) et `enter: "fade"` (fondu de 0,6 s ; sans lui, coupe franche).
3. `modules/scene-<id>.js` : `kit.scene('<id>', { init(kit) {…}, render(t, kit) {…} })`. `init` dessine une fois. `render(t)` place tout pour l'instant `t` de la scène, dans n'importe quel ordre : ni minuterie, ni animation CSS, ni `Math.random` (utiliser `kit.rng(graine)`).
4. `assets/` : les quatre polices, et les images éventuelles, appelées par `kit.assets.url('nom.jpg')`. Les `.jpg` sont ignorés par git, exprès.
5. Un nom de classe SVG doit être unique dans tout le film : préfixer par l'identifiant de la scène.

`kit` donne : `stage`, `start`, `dur`, `h(html)`, `rng(graine)`, `assets.url`, `seg(t, a, b)` (0 à 1 entre a et b), `lerp`, `ei`, `eo`, `eio` (accélérations), `clamp01`.

## 4. La bibliothèque de dessins (`modele/modules/shared-*.js`)

- **Texte** : `W.say(kit, [[phrase, début, fin], …])`, phrases qui se remplacent en haut ; appeler le résultat dans `render`. `W.lab` pose une étiquette. `W.src(kit, 'Auteur, année', y)` pose la source encadrée.
- **Scène** : `W.draw(kit, id, mots, svg, html)` pose papier, dessin et étiquettes ; `.q('classe')` retrouve les éléments. `W.floor` : le sol gravé. `W.at(élément, x, y, angle, échelle)` déplace. `W.show(élément, p)` fait apparaître. `W.ink(tracé, p)` dessine un trait (il faut `pathLength="1"`).
- **Laboratoire** : `W.tube`, `W.slip` (bulletin d'analyse), `W.trace` (courbe qui se dessine), `W.axes`, `W.curve` (courbe en S), `W.lens` (loupe), `W.pill`.
- **Réserves** : `W.pool` (la piscine et le robinet du magnésium, voir `magnesium/`), `W.glass`, `W.stream`, `W.drop`.
- **Vivants** : `W.beast(kit, id, nom, …)` avec goat, rabbit, cat, dog, rat, squirrel, gorilla, monkey, person, liver, leaf, branch, remplis d'eau verte jusqu'à un niveau. `W.plant`. `W.crowd` : cent personnes.
- **Machines et lieux** : `W.gear` et `W.token` (enzyme et cofacteur), `W.book`, `W.door`, `W.lamp`, `W.cloud`, `W.rays`, `W.chain`, `W.bubble`.
- **Page d'article sous une caméra, avec surligneur** : `W.sheet`. Les repères se calculent avec `rbm/pages.py`, à partir du PDF. Modèle : `rbm/modules/scene-heaney.js`.

Les sept films déjà faits sont des exemples complets. Les plus proches d'une vidéo courte : `magnesium/` et `textbook-body/`. Un dessin nouveau qui peut resservir va dans `modele/modules/shared-9-outils.js`.

## 5. L'apparence

1. Vertical, 1080 × 1920, 30 images par seconde. Anglais. Pas de voix.
2. Gravure à l'encre sur papier crème, police Cormorant Garamond, un seul vert (l'eau, la vie, ce qui est rempli). L'or (`--light`) sert à la lumière, et seulement à elle.
3. Une phrase à la fois, en haut (`.line`, 92 px), deux ou trois lignes au plus. Le dessin est au milieu. Rien d'important sous y = 1560 ni à droite de x = 960 : les réseaux y posent leurs boutons.
4. Temps de lecture : au moins 0,35 seconde par mot, et jamais moins de 2,5 secondes. Une idée par scène.
5. Le dessin bouge pour montrer l'idée. Il ne décore pas la phrase.
6. La source est à l'écran pour chaque chiffre et chaque citation. « A diagram, not data » sur toute courbe qui n'est pas une donnée.
7. Dernière scène : `physiological-rights.org`, trois à quatre secondes.

## 6. Le texte

1. Lire `notes/revision/guide-revision.md` avant de toucher à une phrase.
2. Ni point-virgule, ni tiret long, ni deux-points en série, ni « It's not X, it's Y » gratuit, ni intensifs, ni séries de trois par réflexe. Peu de chutes.
3. Jamais « subclinical », « insufficiency » ou « optimal » en voix propre. Ne pas opposer « prévenir les carences » à « apport optimal ».
4. Ne jamais dire que le droit à l'alimentation se réduit à des calories et des protéines.
5. Partir du site : chaque phrase vient d'une page ou d'une source. Les objections de Claude vont dans la note à Perig, pas dans le film.
6. Ton : grand public, chaleureux, calme. Ni sceptique professionnel, ni accusateur.
7. Un changement de sens dans un script se signale à Perig. Un ajustement de longueur est libre.

## 7. La musique

1. Perig choisit la musique, toujours. Un même morceau peut servir à plusieurs vidéos.
2. Sans musique, livrer le film muet et demander. Ne pas composer, ne pas chercher à la place de Perig.
3. Avec un morceau : `ecoute`, puis choisir le départ pour que son moment fort tombe sur celui du film. Arrondir les durées des scènes à un nombre entier de mesures dans `scenes.json`, et caler les apparitions sur les temps. Modèle : `where-is-the-list/`.
4. **Ne jamais recoller deux passages d'un morceau.** Un seul extrait, qui se termine en fondu.
5. Pas de guitare. Le violon est la deuxième option.

## 8. Contrôler avant de montrer

1. Planche avec `0`, puis agrandir les images douteuses. Chercher : texte coupé, texte sur un dessin, étiquette hors cadre, phrase qui part trop vite.
2. Regarder aussi les images de part et d'autre de chaque changement de scène.
3. `ffprobe` sur le MP4 (durée, 1080 × 1920), et le son avec `volumedetect` : environ −17 dB en moyenne.
4. Relire chaque chiffre à l'écran contre le script, et le script contre la fiche `_sources/`.

## 9. Livrer

1. Envoyer le MP4 à Perig avec SendUserFile, une vidéo à la fois, dès qu'elle est prête. Il est le premier spectateur : montrer plutôt que décrire.
2. Ajouter deux ou trois lignes, numérotées : ce qui vient de Claude et non du site, et ce qui reste incertain. Pas de tableau.
3. Nom du fichier : `h<numéro>-<titre>.mp4`, le numéro venant de la file.
4. Pousser dans `main` le dossier du film (modules et polices) et l'état dans la file. Le MP4 n'y va pas : la session disparaît, seul l'exemplaire téléchargé par Perig dure. Le lui rappeler.

## 10. Ce qui ne va jamais dans le dépôt

Il est public. Ni musique, ni MP4, ni page d'article sous droits, ni PDF fourni par Perig. Rien n'est publié avant le lancement.

## 11. Crédits à garder

- Silhouettes : game-icons.net, CC BY 3.0. Crédit obligatoire dans la description : « Animal silhouettes: game-icons.net, CC BY 3.0 ».
- Police : Cormorant Garamond, licence SIL OFL.

## 12. Notes sur les anciens outils

`stills.mjs` et `export-mp4.mjs`, dans les dossiers des films, demandaient un lecteur qui n'est pas dans le dépôt. Ils ne marchent plus seuls. `outils/fab.mjs` les remplace et redessine les sept films à l'identique (comparés image par image le 23 décembre 2026). Pour ceux qui montrent des pages d'articles ou des guides alimentaires, il faut les images, absentes du dépôt.

## 13. La version française

Ajoutée le 30 décembre 2026. Un film garde un seul dossier et un seul dessin. Sa version française est un fichier de textes, `<film>/fr.json`, et toutes les commandes acceptent `<film>:fr` :

```bash
node outils/fab.mjs textes h1-same-blood:fr
node outils/fab.mjs images h1-same-blood:fr /tmp/essai 0
node outils/fab.mjs film h1-same-blood:fr h1-vf.mp4
```

1. `fr.json` est une liste de paires, le texte anglais tel qu'il est dans le code, puis le français. Un mot court qui sert aussi d'identifiant se donne avec un peu de code autour. Une paire peut aussi régler une taille ou une position.
2. Si un texte anglais change, la fabrique s'arrête et dit lequel : la version française se met à jour dans la même séance, comme pour les pages.
3. Une scène dure plus longtemps quand il y a plus à lire (0,35 s par mot). Tout le dessin ralentit d'autant. Les durées françaises : `durees-fr`. **La musique se coupe donc sur la durée de chaque version**, pas une fois pour les deux. Avec `"cale": true` dans `fr.json`, le film garde au contraire les durées anglaises, et la musique anglaise se pose telle quelle ; `durees-fr` signale alors par `RAPIDE` les phrases trop longues pour leur temps, à raccourcir.
4. `textes` donne tout ce qui est écrit à l'écran et signale ce qui sort du cadre. Regarder quand même la planche : il ne voit pas un mot trop long pour son étiquette.
5. Les citations reprennent la traduction des pages `fr/`. Le film finit sur `physiological-rights.org/fr`.
6. Faits : H1 à H15 et *The Textbook Body*. Les six autres grands films attendent les images des articles et des guides, absentes du dépôt.
