# Méthode de publication : articles théoriques d'un non-spécialiste

Tirée de l'expérience du premier article (ceinture sacro-iliaque, décembre 2026). Elle couvre tout le trajet : de la conversation brute avec une IA jusqu'au dépôt sur Zenodo.

## Ce que le premier article a appris

1. **Une conversation avec une IA est un réservoir de pistes, pas une source.** Celle de Kagi contenait les bonnes idées et les bonnes intuitions, mais aussi des citations attribuées à la mauvaise étude, un « consensus de 27 sociétés » qui n'existait pas et un critère d'inclusion d'étude présenté comme critère diagnostique. Il faut tout revérifier.
2. **Une IA qui vous donne raison après avoir été contredite perd souvent ses meilleures objections.** On garde la liste de ses réserves initiales et on les réexamine une par une.
3. **Chercher d'abord la recommandation officielle.** Le guide européen de 2008 (« short periods ») n'était même pas cité, alors que c'était la vraie cible de l'article. Commencer par les guides de pratique, les consensus et les revues Cochrane.
4. **Le meilleur argument était caché dans les méthodes.** Les mesures de laxité avaient été faites en décubitus ventral, au repos. Aucun résumé ne le met en avant. Il faut lire au moins la section Méthodes des études clés.
5. **Noter qui finance.** Les deux études cliniques de Leipzig étaient financées par un fabricant de ceintures.
6. **Le genre « analyse de cohérence » protège.** On ne raconte pas son cas, on confronte les sources entre elles. L'expérience personnelle tient en une ligne de déclaration.
7. **Le gabarit Kagi strict fonctionne.** Une question par conversation, des citations exactes, des URL et « non trouvé » si rien n'est trouvé : les réponses obtenues ainsi étaient presque toutes exactes. Elles doivent quand même être recontrôlées à la source.
8. **Certains sites refusent les accès automatisés** (Physiopedia, NHS Fife) : la vérification se fait à l'écran. Pour un livre, une photo de la page suffit, et elle peut révéler mieux que la source secondaire (Olson, p. 117).
9. **Une analogie doit être présentée comme telle**, dans une section à part. Si elle peut dire l'inverse de ce qu'on veut (le fluage chez le chat : le repos y est une phase de récupération), on la retire.
10. **On écrit en anglais, avec les citations dans leur langue d'origine**, dans un style sobre.
11. **Un résumé graphique avec de l'humour est un atout**, à condition d'annoncer « hypothesis, not a finding ». On dessine les personnages plutôt que d'utiliser des photos d'agences (droits).
12. **Dormir avant un geste irréversible.** Un dépôt Zenodo ne se supprime pas.

## Les étapes

| # | Étape | Qui | Production |
|---|---|---|---|
| 0 | **Fiche de départ** : la thèse en une phrase, ce qui la réfuterait, les idées reçues visées | Vous, puis discussion | `00-fiche.md` |
| 1 | **Matériau brut** : vos notes, conversations IA, anciens travaux, versés tels quels | Vous | `brut/` |
| 2 | **Inventaire des affirmations** : chaque affirmation factuelle du matériau, numérotée, avec sa source supposée | Claude | `01-verification.md` (colonne « à vérifier ») |
| 3 | **Cartographie** : recommandations officielles, puis études primaires, puis littérature grise (étiquetée comme telle) | Claude et Kagi | `01-verification.md` complété |
| 4 | **Extraction ciblée** : blocs Kagi pour ce que je ne peux pas atteindre ; contrôle à la source | Vous, puis Claude | Citations exactes, URL |
| 5 | **Vérifications manuelles** : sites bloqués, livres, PDF payants | Vous | Captures, citations |
| 6 | **Rédaction en anglais** à partir du tableau uniquement | Claude | `article-en.md` |
| 7 | **Relecture** : style (voir plus bas), contradictions internes, unités, correspondance notes-sources | Claude, puis vous | Version corrigée |
| 8 | **Résumé graphique** | Ensemble | `figure/` |
| 9 | **Export** : PDF, Word, zip | Claude | Fichiers |
| 10 | **Une nuit de sommeil, puis dépôt Zenodo** | Vous | DOI |

## Règles d'écriture

- Le titre énonce le constat, il n'aguiche pas.
- Proscrire la tournure « ce n'est pas X, c'est Y », les phrases de chute, le gras décoratif et les adjectifs de valeur.
- Chaque chiffre est suivi de sa population et de sa source.
- Distinguer explicitement ce qui est établi, ce qui est inféré et ce qui est proposé.
- Inclure une section « What would settle the question » : les études qui réfuteraient la thèse.
- Inclure une section « Limitations » honnête.
- Ni « I » ni « we » : « This article examines… ».

## Contrôles avant dépôt

- [ ] Aucun `[À COMPLÉTER]` restant
- [ ] Chaque référence a été ouverte au moins jusqu'au résumé
- [ ] Les données clés ont été lues dans les Méthodes (population, position, durée, financement)
- [ ] Les intervalles de confiance sont donnés pour les estimations centrales
- [ ] Les sources de littérature grise sont étiquetées comme telles
- [ ] La déclaration (financement, intérêts, situation personnelle) est rédigée
- [ ] Le résumé en anglais fait 250 mots au plus
- [ ] Le PDF a été relu en entier
- [ ] Une nuit de sommeil a passé
