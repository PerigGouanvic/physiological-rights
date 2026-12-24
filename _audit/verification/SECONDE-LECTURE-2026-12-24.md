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

**G6. *Magnesium*, « a tap whose flow has been halved ».** Les chiffres de la page donnent 24 % de perte dans les légumes. Proposition : « a tap whose flow keeps shrinking ».

**G7. *Vitamin D*, « the dosing finding held ».** La mise à jour de 2021 garde l'effet avec la prise quotidienne, mais ne trouve pas d'interaction significative avec la fréquence des prises. Proposition : « daily dosing still showed protection, although the update found no significant interaction with dosing frequency ».

## 4. Sources manquantes, sans urgence

- *Magnesium* : maladies rénales et immunitaires chez Seelig ; l'ADN polymérase ; le prix d'une supplémentation (« a few cents per day »).
- *God Does Not Fund Research*, l. 43 : canneberge, resvératrol, Cordoue, Tromsø, Kyoto, Séoul. Seul le bleuet est sourcé.
- *The Hunger We Don't See*, l. 81 (hors de cette étape) : l'extrait de Wortsman 2000 parle de vitamine D3 retenue par la graisse, avec un 25(OH)D sanguin bas ; la page dit que le dosage peut paraître normal.

## 5. Suite

1. Pages des quatorze vidéos hebdomadaires (*Potassium*, *Diuretics*, *One Missing Letter*, *Water*, *Insulin*, *Glutathione*, etc.) et sécurité.
2. Puis les autres fiches de droits, `_critique/`, `_glossary/`.
3. Les dix-neuf errata au contenu inconnu.
