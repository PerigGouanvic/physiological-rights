# Vue d'ensemble : ce qui est fait, ce qui reste (18 décembre 2026)

Trois chantiers tournent en parallèle. Ils se sont entremêlés, d'où l'impression d'être perdu. Ce fichier les sépare. À relire en début de séance, à mettre à jour en fin de séance.

| Chantier | Quoi | Où sont les questions | État |
|---|---|---|---|
| **1. Révision du site** | Architecture des pages, fusions, déclarations, style | `notes/revision/QUESTIONNAIRE.md` | Blocs A, B, C tranchés et presque tous appliqués. Blocs D à I à ouvrir. |
| **2. Vérification des sources** | Chaque affirmation ouvre sa source ; erreurs corrigées | `_audit/verification/` (un dossier par page) | Toutes les pages ont leurs sources depuis le 23 décembre. **22 décisions t'attendent, plus une liste de documents : `_audit/verification/DECISIONS-2026-12-23.md`.** |
| **3. Chantiers annexes** | Glossaire des concentrations, KB, dossiers juridiques | divers, voir plus bas | En attente, pas urgents. |

---

## Chantier 1. Révision du site (le questionnaire)

### Fait (16 au 18 décembre)
- **Cadre (A)** : mode chaîne avec trois points au plus par page ; version française page par page depuis le 25 décembre (`notes/traduction/PROTOCOLE.md`) ; page RBM après le lot 1 ; une page transversale sur la sécurité ; pas de règle générale sur la prudence des sources ; ta présentation dans À propos (troisième personne).
- **Architecture (B)** :
  - *Limits of Healthy Eating* fondue dans *No Universal Good Food* ; *Practical Illustrations* retirée.
  - *The False Negative of Serum Potassium* fondue dans la fiche Potassium (session fille).
  - *You Are Not the Exception* fondue dans *The Textbook Body* (session fille).
- **Révision (F2)** : *This Resource IS Indeed Intended to Diagnose* révisée (session fille, 18 décembre) : disclaimer situé dans le droit américain, réplétion surveillée là où le risque est réel, renvoi à *The Textbook Body*, « Medicine we leave to physicians ».
  - Les trois rapports de cas de 2025 retirés ; `/reports/` présente John et Jane.
  - *AI as the Mirror* : inchangée, question close.
- **Publications (D)** : *Deficiency as a Rights Violation* révisée publiée (anglais seul) ; PR #11 fermée.
- **Déclaration sur l'IA (C)** : réponse de la FAQ réécrite (pour qui parle le site, le dispositif de sources et ses chiffres, l'erreur du fer, l'audit inachevé).

### Décidé, pas encore fait
1. *Inadequacy of the Right to Health* : la développer autour de l'obligation de moyens (médecin) contre l'obligation de résultat (État).
2. *Balanced Diet Ambiguities* : l'étoffer.
3. *The Invisible Medical Emergency* : révision, avec renvoi à Deficiency.
4. *Beyond the Right to Food* : révision de fond (le supplément comme aliment, directive 2002/46/CE).
5. Page transversale sur la réplétion sûre (sécurité).
6. Pages d'annonce à remplir : textes juridiques vers Currents, bibliographie générée depuis `_sources/`, recommandations internationales.
7. Page fondatrice de la médecine fondée sur les droits (après le lot 1 des éditoriaux).
8. *Statines* (Perig, 26 décembre 2026, « à regarder plus tard ») : la page concède probablement plus d'efficacité que la science n'en reconnaît aujourd'hui, et les effets indésirables restent sous-signalés. À reprendre : « le compte est réel et grand, et cette page ne le conteste pas », appuyé sur la seule revue d'Oxford (Collins 2016). Première piste : Byrne 2022, 21 essais, réductions absolues de 0,8 % pour la mortalité, 1,3 % pour l'infarctus, 0,4 % pour l'AVC, jugées « modest » (doi:10.1001/jamainternmed.2022.0134, résumé lu). Garder le renvoi au prescripteur.

### Suspendu
- *The Ferritin Threshold* (B2) : ne pas fondre avant d'avoir revu son rôle dans la réorganisation Jane/John du 15 décembre.

### Questions encore ouvertes dans le questionnaire
- Sous B3, B4 et F2 : tous les points de la session fille ont reçu réponse le 18 décembre ; ceux qui demandent une source sont dans le chantier 2 (« Sources à trouver »).
- Bloc E : clos le 18 décembre (Tragedy of Diagnosis et Ethical Limits publiées ; Practicing the Right mise de côté dans `_inbox/mis-de-cote/`). Leur version française reste en réserve (A2).
- Bloc F : F1 et F2 faits. Lot 1 des éditoriaux (F3, neuf pages, ordre confirmé) : rien de commencé ; prochaine page *Proposed Reforms*, en session fille, une page à la fois.
- Bloc G : petites contradictions (vitamine E, choline, « eugenic subject », encadré fiction, « codified », intentions prêtées, Barrie Tan).
- Bloc H : suites de la conversation Kagi (erreur diagnostique, Rapporteuse spéciale, No One Is Coming, documents pour juristes).
- Bloc I : ménage des branches.

---

## Chantier 2. Vérification des sources

### Ce qui est fait (19 novembre au 2 décembre, par Claude)
- Toutes les fiches Rights, les 25 *Did you know*, les recopies et les pages de critique ont leurs sources en pop-up : 713 fiches de sources, 893 extraits, 1 727 appels de citation. Le 23 décembre au soir : 1 223 fiches, 1 647 extraits, environ 2 570 appels, et plus aucune page de fond sans source.
- Erreurs corrigées directement dans chaque page, listées dans la section « Corrigé directement » de chaque dossier. **Elles sont en ligne mais tu ne les as pas validées.**
- Contrôle de tous les liens PubMed du site (fer : 10 sur 15 faux, corrigés).

### Ce qui t'attend
La liste à jour est `_audit/verification/DECISIONS-2026-12-23.md`. Le tableau ci-dessous est l'ancien ordre des 82 décisions, gardé pour retrouver les dossiers.

### Ancien ordre : 82 décisions
Ordre proposé par le brief du 10 décembre (`_audit/verification/BRIEF-VALIDATION.md`), un dossier par séance :

| Ordre | Dossier | Page | Décisions |
|---|---|---|---|
| 1 | `reserve-5-securite.md` | sécurité de toutes les fiches (potassium et *Interventions That Show Themselves* d'abord) | une priorité, puis une par fiche |
| 2 | `vitamin-c.md` | Vitamin C (en brouillon ; Hasselholt cité à l'envers) | 8 |
| 3 | `folate.md` | Folate | 9 |
| 4 | `optimal-hormonal-levels.md` | Optimal Hormonal Levels | 8 |
| 5 | `insulin.md` | Insulin | 7 |
| 6 | `coenzyme-q10.md` | Coenzyme Q10 | 7 |
| 7 | `glutathione.md` | Glutathione | 6 |
| 8 | `muscle-mass.md` | Muscle Mass | 6 |
| 9 | `recopies.md` | trois pages de critique | 5 |
| 10 | `did-you-know.md` | *Did you know* | 10 |
| 11 | `critique.md` | Critique | 7 |
| 12 | `editorials-definitions.md` | Éditoriaux et définitions | 9 |
| 13 | `reserve-1-2`, `reserve-3`, `reserve-4` | tout le site | listes à passer en revue |

Recoupement avec le chantier 1 : la page transversale sur la sécurité (A5) et le dossier sécurité (n° 1) traitent du même sujet. Faire le dossier d'abord, la page ensuite.

### Pages qui n'ouvrent pas encore leurs sources (27)
- 10 éditoriaux : Deficiency as a Rights Violation, Ethical Limits of RCTs, God Does Not Fund Research, Interventions That Show Themselves, No One Is Coming, The Invisible Medical Emergency, The Physiological Rights Dispensary, The Store That Sells the Right, The Tragedy of Diagnosis, This Resource IS Indeed Intended to Diagnose.
- 8 définitions : All Medicine Is Preventive, Beyond the Right to Food, Care of Self as Ground, Inadequacy of the Right to Health, Physiological Rights, Rights-Based vs Evidence-Based, Self-Medication as a Codified Right, The Instruments Already Exist.
- 8 critiques : Balanced Diet Ambiguities, If You Trust the Matrix, No Universal Good Food, Otherwise Healthy, The Fall of Hygiene, The Voluntary Famines, The Workup They Do Not Order, Two Doses One Molecule.

Plusieurs sont déjà dans la liste « décidé, pas encore fait » du chantier 1 : y poser les sources pendant leur révision.

### Sources à trouver (affirmations retirées ou suspendues faute de source)
| Affirmation | Page | D'où |
|---|---|---|
| Ratio sodium/potassium ancestral chiffré (6 000/500 ou 11 000/500 ; Eaton et Konner 1985 ?) | Potassium, *Did you know* | B3, point 1 |
| Caféine, nicotine, tonus sympathique comme causes de perte rénale de potassium | Potassium | B3, point 2 |
| Méta-analyses de cohortes : ratio sodium/potassium lié linéairement à l'AVC | Potassium | B3, point 2 |
| « 95 % de l'ATP » produit par les mitochondries | The Textbook Body | B4, point 1 |
| « 20 à 40 % » de baisse des minéraux liée aux engrais NPK | Magnesium | dossier magnésium |
| Préface de Seelig, vidéo de Rosanoff | Magnesium | dossier magnésium |
| « Près d'un tiers des adultes américains » sous le seuil de ferritine (dépêche AP) | non repris | audit Jane |
| Poser en pop-up les références lues pendant la révision (Allen 2008, Hustad 2007, Bagley 1998, VitaK-CAC 2026, AVADEC 2024, Smith 2010, Douaud 2013, Bredesen 2014, VITAL 2022, Marcellin 2013, Vilar-Gomez 2015, Lichodziejewska 1997) ; DOI de VitaK-CAC et AVADEC à relever | The Tragedy of Diagnosis | E2, journal |
| Formules « tout est beau » à vérifier dans le corpus Reddit | FAQ | C2, quand la KB reviendra |

---

## Chantier 3. Chantiers annexes (pas urgents)
- **Glossaire des concentrations** (`_audit/glossaire-a-faire.md`) : seule la vitamine D a son tableau de référence ; ferritine, magnésium, potassium, folates, B12, homocystéine, testostérone, etc. restent à faire.
- **KB** : hors ligne. Le corpus Reddit, lui, est de nouveau consultable (posts et commentaires), dans le dépôt privé `physiological-rights-reddit` (`kb/README.md`).
- **Dossiers juridiques** : brief Jane/John, documents prêts à l'emploi pour juristes (bloc H).
- **Trouver des appuis** (idée de Perig, 26 décembre 2026) : des universitaires passionnés, pas forcément des sommités du droit. Chercher par les écrits plutôt que par les titres : qui a déjà signé, seul ou à peu de monde, un texte sur le contenu du droit à l'alimentation, l'apport de référence, le besoin individuel, ou les limites de l'essai randomisé en nutrition. Les noms ne vont pas dans ce dépôt public : la liste ira dans `florilege-lab`. Pas commencé.
- **Demandes de correction** (Inserm, Agence Science-Presse) : reportées par Perig jusqu'à ce que le site et lui soient prêts, si possible avec ces appuis. Matière prête dans `notes/exploration/2026-12-26-demystificateurs-vedettes.md`, 3.3 et 10b.
- **Lab** (`_lab/`) : articles en préparation, hors révision.

---

## Proposition pour la suite
Une seule chose par séance :
1. Finir les questions ouvertes du chantier 1 (blocs D à I), en fiches.
2. Puis le chantier 2, dossier par dossier, en commençant par la sécurité.
3. Les révisions décidées peuvent avancer en sessions filles pendant ce temps, une page à la fois.
