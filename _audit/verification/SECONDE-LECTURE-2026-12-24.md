# Seconde lecture des sources, étape 1 (24 décembre 2026)

Relecture indépendante, de la page vers l'article, commencée par les pages des vidéos du lancement.

## 1. Tout le site, par script

1. 1 223 fiches, 1 658 extraits, 10 570 phrases comparées à PubMed et PMC ; 10 137 retrouvées mot pour mot. Dans ce qui était comparable, aucun écart de sens.
2. Non comparables ainsi : 28 fiches tirées de PDF ou de pages web (428 phrases) et 345 extraits sans texte de comparaison (droit, livres, pages web). Leur exactitude n'est pas confirmée par ce contrôle.
3. Aucune rétractation signalée par PubMed.
4. Vingt-trois articles ont un erratum que les fiches ne signalaient pas. Il est inscrit. L'outil (`scripts/fetch_source.py`) interroge maintenant aussi PubMed.
5. Contenu lu pour quatre de ces errata : Bergh Fahlén 2026 (unité des axes de deux figures), Cruz-Jentoft 2019 (seuil des femmes, 5,5 et non 6,0 kg/m² ; le site ne cite pas ce chiffre), Foster 2019 (une affiliation), McAninch 2016 (un mot). Pour les dix-neuf autres, seule l'existence est connue : à lire en priorité, Sanders 2010, Gumz 2015, Collins 2016 et ALLHAT 2002, dont le site cite des chiffres.
6. Les 2 543 appels de source des pages ont été contrôlés : tous mènent à un extrait existant.

## 2. Pages des vidéos : 253 appels relus

Pages : *Magnesium*, *Vitamin D*, *The Textbook Body*, *Vitamin C* (vignette), *God Does Not Fund Research*, *Rights-Based vs Evidence-Based*. L'article *Where Is the List?* n'a pas encore de fiches : non relu.

Premier tri de *Magnesium* et *Vitamin D* par des agents, contrôle de chaque signalement dans l'extrait, le résumé ou le texte intégral ; les quatre autres pages lues directement. La plupart des sources ne sont connues que par leur résumé.

Aucune citation inventée. Environ cinquante phrases corrigées. Les plus importantes :

1. *Vitamin D*, HAS 2014 : la citation « il n'y a pas d'utilité prouvée à doser » était coupée de sa restriction (hors six situations).
2. *Vitamin D*, HAS 2013 : « the test adds nothing » était en fait une absence de données ; la limite de 250 nmol/L vient de l'Académie nationale de médecine, pas de l'IOM.
3. *Vitamin D*, Martineau 2017 : 0,30 ne vaut que pour la prise quotidienne ou hebdomadaire (0,58 toutes prises confondues).
4. *Vitamin D*, Binkley 2004 : deux groupes de femmes, un par laboratoire, et non le même sang envoyé aux deux. La vidéo H1 repose sur l'autre partie de l'étude (mêmes échantillons, six laboratoires) et reste juste.
5. *Vitamin D*, Endocrine Society : en 2011 le dosage était suggéré, chez les personnes à risque ; en 2024 la recommandation exclut les personnes qui ont une indication établie.
6. *Magnesium*, rachitisme : la source citée ne parlait pas de guérison. Nouvelle source, Deng 2013 (doi:10.1186/1741-7015-11-187), qui le dit. Première description : Reddy et Sivakumar 1974 (doi:10.1016/s0140-6736(74)91265-3), non lue.
7. *Magnesium*, pertes au raffinage (82, 83 et 99 %) : les sources citées ne donnaient pas les chiffres. Ils sont dans DiNicolantonio 2018, qui les tire de Marier 1986.
8. *Magnesium* : 2,4 milliards de personnes sous le besoin moyen, et non sous l'apport recommandé. Corrigé aussi dans la vignette. Corticostéroïdes retirés de la liste des médicaments qui aggravent la carence : aucune source citée ne le dit.
9. *God Does Not Fund Research* : « more than seven hundred products » remplacé par le chiffre de la source, 882 premières approbations de 1983 à 2022.

## 3. Décisions pour Perig

**G1. ✅ Accord de Perig, appliquée le 24 décembre 2026. Vidéo Vitamine C, avant le lancement (rejoint A1).** Elle affiche « It is calibrated to prevent scurvy ». La source de la page dit que l'apport recommandé repose sur les fonctions de la vitamine C dans les globules blancs et dépasse de beaucoup ce qui protège de la carence.
- Proposition pour l'écran : « It was never set to match what the body would produce on its own ». Même changement sur la page et sur la fiche *Vitamin C*.

**G2. ✅ Accord de Perig, appliquée le 24 décembre 2026. *The Textbook Body*, la B12.** La page dit « about one in ten ». L'étude citée (Mineva 2021) donne 6 % par l'acide méthylmalonique, 8,4 % par l'homocystéine, 2,7 % par l'indice combiné, et ne trouve pas de lien entre cet indice et l'âge.
- Proposition : « about one in seventeen by methylmalonic acid », en refaisant l'histogramme. Il bouge à peine : cinq manques restent le cas le plus fréquent (43,0 % au lieu de 42,3), un seul manque passe d'environ un adulte sur 5 000 à un sur 4 600.

**G3. ✅ Accord de Perig, appliquée le 24 décembre 2026. *The Textbook Body*, le fer.** La page dit « about a third » des femmes réglées. La source donne 38 % sans anémie, et 13 % avec anémie.
- Proposition : « nearly four in ten, before counting those already anaemic ». Une femme sur huit, et non une sur dix, aurait alors sept ou huit manques sur huit.

**G4. *Magnesium*, le magnésium des globules rouges.** La page le range parmi les « more reliable tools ». La source citée (Workinger 2018) dit qu'il n'est pas assez validé pour être jugé fiable. D'autres pages le recommandent.
- Proposition : « Other tools may reflect the body's stores better », avec une phrase sur la limite du test des globules rouges.

**G5. *Magnesium*, « Level I evidence ».** Le résumé de Schwalfenberg et Genuis le dit pour huit maladies, mais le corps de l'article classe l'asthme, les lipides et le syndrome prémenstruel en B, et plusieurs autres en A et B. La page dit maintenant « concludes » au lieu de « demonstrates ».
- Proposition : ajouter cette nuance en une phrase.

**G6. ✅ Appliquée le 24 décembre 2026, avec l'accord de Perig. *Magnesium*, « a tap whose flow has been halved ».** Les chiffres de la page donnent 24 % de perte dans les légumes. Proposition : « a tap whose flow keeps shrinking ».

**G7. *Vitamin D*, « the dosing finding held ».** La mise à jour de 2021 garde l'effet avec la prise quotidienne, mais ne trouve pas d'interaction significative avec la fréquence des prises. Proposition : « daily dosing still showed protection, although the update found no significant interaction with dosing frequency ».

## 4. Sources manquantes, sans urgence

- *Magnesium* : maladies rénales et immunitaires chez Seelig ; l'ADN polymérase ; le prix d'une supplémentation (« a few cents per day »).
- *God Does Not Fund Research*, l. 43 : canneberge, resvératrol, Cordoue, Tromsø, Kyoto, Séoul. Seul le bleuet est sourcé.
- *The Hunger We Don't See*, l. 81 (hors de cette étape) : l'extrait de Wortsman 2000 parle de vitamine D3 retenue par la graisse, avec un 25(OH)D sanguin bas ; la page dit que le dosage peut paraître normal.

## 5. Pages des vidéos hebdomadaires : 416 appels relus

Pages : *Potassium* (69 appels), *Diuretics* (67), *One Missing Letter* (47), *AI as the Mirror* (14), *Behind Every Test* (43), *Glutathione* (27), *Water* (93), *Insulin* (43), *The Fall of Hygiene* (6), *Researchers Have Discovered Again* (4), *An Invisible Medical Emergency* (3, rien à corriger).

Méthode : premier tri par six agents, un script vérifie que leurs citations existent dans la source, puis contrôle des signalements dans l'extrait, le résumé ou le texte intégral avant correction. Les appels jugés conformes par les agents n'ont pas été relus une seconde fois. La plupart des sources ne sont connues que par leur résumé.

135 passages corrigés, au plus près du texte. Aucune citation inventée. Les plus importants :

1. *Potassium*, Gan 2024 : 4 % de mortalité en moins chez les hommes, et non 6 %.
2. *Potassium*, Aburto 2013 : 5,3 mmHg chez les hypertendus. Les 7 mmHg venaient d'un sous-groupe de dose, sans relation dose-réponse. La phrase « Seven millimetres of mercury » devient « Five ».
3. *Potassium* et *Diuretics*, magnésium et potassium : la fuite passe par les canaux ROMK du rein, pas par la pompe sodium-potassium.
4. *Diuretics*, cohorte de Stockholm : 79 540 personnes sous thiazide, appariées à autant sous inhibiteurs calciques. Le chiffre de 159 080 était le total.
5. *Diuretics*, thiamine : dans l'étude de Hanninen, les pertes urinaires allaient avec un meilleur statut, l'inverse de ce que disait la page.
6. *Diuretics*, 1985 : la référence est Whang 1985 (doi:10.1001/archinte.1985.00360090162024), dont seul le titre est accessible.
7. *Water*, hyponatrémie sous thiazide : 30 % sur dix ans au plus, 1,6 fois le taux des patients sans thiazide.
8. *Behind Every Test*, dosages de vitamine D : +15 % et -14 % selon l'appareil, avec un classement le plus souvent identique, et non « 10 nmol/L or more ».
9. *One Missing Letter*, carnosine : elle est absorbée, puis découpée dans le sang humain, ce qui n'arrive pas chez le rat (Wu 2020).
10. *The Fall of Hygiene* : la liste de la vidéo H7, passions de l'âme comprises, n'avait pas de source. Nouvelle fiche, Minou 2017.

### À confirmer par Perig : corrigé, mais le ton ou la portée change

**H1. *The Fall of Hygiene*, l'étymologie.** La page disait que *Hygeia* veut dire « well-alive ». La source citée donne deux lectures, dont une que des spécialistes préfèrent : « long life ». La page dit maintenant : « goes back to a root that means living, joined to another read either as *long* or as *well* », et « the state of being fully alive ». Même changement dans *All Medicine Is Preventive*.

**H2. *Diuretics*, la dose de thiazide.** « The dose that empties potassium fastest is the dose that kills most » devient « The higher dose carried the higher risk ». L'étude (Siscovick 1994) porte sur l'arrêt cardiaque, et c'est une association.

**H3. *Diuretics*, la thiamine et le cœur.** La page concluait à un effet réel chez les patients carencés. L'analyse de 2024 ne trouve pas d'effet sur le cœur. La page dit maintenant que la thiamine corrige la carence, et que le gain cardiaque vu dans de petits essais anciens n'a pas été retrouvé.

**H4. *AI as the Mirror*, le zinc plasmatique (rejoint A7).** La page faisait dire au panel BOND qu'aucun bon marqueur n'existe. Il recommande le zinc plasmatique et en donne les limites. La page dit maintenant les deux.

### Sans source, laissé en place

- *One Missing Letter* : 1,5 g de cystéine par jour pour le glutathion, le rôle de l'inflammation et de la kératine (l. 54), et des chiffres aux l. 52, 56 et 62.
- *AI as the Mirror* : chiffres aux l. 41, 59, 61 et 73.
- *Behind Every Test* : chiffres aux l. 51, 72, 105 et 113.
- *Potassium* : globules rouges et neurones (l. 68), présidences de comités (l. 180). *Insulin* : Lingo (l. 155).

## 6. Le reste du site : 1 815 appels relus

1. **Tout le site est relu** : fiches de droits, médicaments, critiques, éditoriaux, définitions, vignettes, glossaire. Seule exception : `_glossary/vitamin-d-blood-levels.md`, dont les appels passent par une autre écriture.
2. **538 corrections sur 100 pages, dont 60 graves**, toutes en ligne : `CORRECTIONS-2026-12-24.md`, avant, après et raison.
3. **Deux citations n'existaient pas telles quelles.** Celle de Steven Zeisel sur la choline est introuvable ; elle est remplacée par une phrase de son résumé de 2006. La seconde moitié de celle d'Irwin Rosenberg sur le muscle est retirée. Une troisième, d'Elliot Overton, est ramenée à la partie vérifiée.
4. **Toutes les citations entre guillemets** de plus de 45 caractères (538) ont ensuite été comparées aux fiches par script. Celles qui ne s'y trouvaient pas ont été vérifiées ou corrigées, sauf une : *Life Extension*, sur la vitamine E.
5. **Limites.** Beaucoup de fiches ne contiennent que le résumé : une affirmation absente du résumé peut se trouver dans l'article. Les sites de PMC, de Legifrance et d'EUR-Lex refusent les séances ; les API officielles ont servi quand elles donnaient le texte. Les figures n'ont pas été contrôlées.
6. **Sans source, laissé en place** : `SANS-SOURCE-2026-12-24.md`.
7. **Ce qui touche au sens** attend Perig : `notes/revision/A-DECIDER.md`.

## 7. Suite

1. Vingt-cinq errata dont le contenu reste illisible d'ici ; dix ont été lus.
2. L'article *Where Is the List?*, sans fiches.

## 8. Pages « Currents » : erreurs corrigées

Sans relecture complète de leurs sources, qui sont surtout des pages web.

1. *Emily Ho* : doctorat à Ohio State, postdoctorat à Berkeley, direction de l'Institut depuis 2020 et non 2017 (résultats de recherche sur les pages d'Oregon State, non ouvertes).
2. *Christiane Druml* et *Vienna Declaration* : elle est première auteure du guide ESPEN de 2016, dernière auteure de celui de 2026 (PubMed 26923519, 41895152).
3. *ResAP(2003)3* : les trois textes comptés par l'article de 2021 ne peuvent pas inclure Vienne 2022. Le deuxième est Cancún 2008 (texte de la déclaration de Vienne, en extrait) ; Cartagena 2019 est déduit, pas lu.
4. *Vienna Declaration* : de 2008 à 2022, quatorze ans et non onze.
5. *Tlaleng Mofokeng* : la liste des rapports n'était pas complète ; la taxe sud-africaine sur les boissons sucrées n'est pas la première d'Afrique, Maurice en avait une (document du Trésor sud-africain, 2016).
