# Glossaire : ce qui reste à faire

Noté le 2026-12-10. Décision de Perig : le mécanisme est d'abord éprouvé sur la fiche vitamine D ; le reste du site viendra plus tard, sous forme d'entrées du glossaire.

## 1. Tableaux de référence des concentrations, marqueur par marqueur

Règle (voir CLAUDE.md) : chaque valeur de concentration ouvre le tableau de référence de son marqueur.

**Fait le 24 décembre 2026** : ferritine, magnésium, potassium, B12, folate sérique, folate érythrocytaire, homocystéine, testostérone et vitamine E s'ajoutent à la vitamine D. Le choix du marqueur sur les pages mixtes marche et a été vérifié valeur par valeur sur 26 pages.

**Fait le 27 décembre 2026** : carnitine (hors ligne avec la fiche, tant que Perig n'a pas donné son accord).

**Sans tableau**, une page ou deux chacun : acide méthylmalonique (en partie dans le tableau B12), glutathion, coenzyme Q10, sodium, glucose, calcium, LDL, CRP, fT3.

**À savoir** : presque toutes les études des tableaux sont lues au résumé seulement. Pas de comparaison entre laboratoires trouvée pour la vitamine E, ni de taux sanguins pour les Aché et les Tsimane (testostérone).

## 2. Termes difficiles

Faire l'inventaire des termes sur toutes les fiches `_rights/` et les autres collections, puis soumettre à Perig une liste par priorité. Souligner seulement la première occurrence par page. Pour les images, des schémas SVG faits main dans la palette du site, marqués « schematic » quand il le faut ; ne pas reprendre de figures d'articles. Question ouverte : ajouter « Glossary » au menu.

## 3. Tableau vitamine D : paires été/hiver

Le corpus n'a qu'une paire (Vieth 2001). Sources candidates, non lues, à chercher sur accord de Perig : Barger-Lux et Heaney 2002 ; Hyppönen et Power 2007 ; maîtres-nageurs (Haddock 1982) ; cabines UV (Tangpricha 2004) ; résidents d'EHPAD ; femmes voilées et immigrés en Europe du Nord ; Inuits ; mères allaitantes et nourrissons (Hollis et Wagner) ; Thacher 1999 (rachitisme nigérian). Format prêt : point plein pour l'hiver, point creux pour l'été (classe `ls-open`).

## Décisions du 2026-12-10 (entrevue)

- Été/hiver : chercher et vérifier les quatre groupes de sources (Barger-Lux et Heaney 2002 ; Hyppönen et Power 2007 ; haut de l'échelle : maîtres-nageurs, cabines UV ; groupes particuliers : EHPAD, femmes voilées et immigrés, Inuits, mères allaitantes et nourrissons, Thacher 1999).
- Glossaire : lancer l'inventaire des termes difficiles (liste par priorité soumise à Perig, rien d'écrit avant). Menu « Glossary » et tableaux par marqueur : plus tard.
- Chantiers anciens (textes français bloqués, liens avec l'industrie, cofacteurs, nielson-2016, powe-2013) : remis à plus tard.
- COVID : reste reporté.

## Points relevés par les rédacteurs du glossaire (2026-12-10)

- ✅ (corrigé le 24 décembre 2026) **pasricha-2021** : `_rights/iron.md` et `_editorials/the-ferritin-threshold.md` lui attribuent le seuil de 30 µg/L « en l'absence d'inflammation », mais aucune marque de l'extrait ne le contient. À vérifier (ajouter la marque ou reformuler).
- **kcl-riboflavin-biomarkers** : `_rights/riboflavin-b2.md` cite l'extrait `egrac` pour les seuils de l'IOM (< 1,2 / 1,2 à 1,4 / > 1,4) ; la marque ne couvre que la G6PD. Même vérification.
- **Tension, « masking »** : le paragraphe de wald-2018 dit que « masking is now a misleading term » pour l'acide folique et la B12 ; plusieurs pages emploient « masking ». À trancher par Perig.
- **Tension, sarcopénie** : bhasin-2020 et le consensus de 2019 privilégient la force sur la masse maigre ; les pages muscle-mass et sarcopenic-obesity plaident pour la masse. L'entrée body-composition expose le désaccord sans trancher.
- **Sources sans marques** : pauling-1968, lonsdale-2006, zimmermann-kohrle-2002, workinger-2018, wald-2018 (`mask`) n'ont qu'une ancre. Ajouter des marques pour pouvoir les citer pleinement.

## Lot de 53 entrées (2026-12-10) : ce que les rédacteurs ont écarté faute de source

Chiffres présents sur des pages du site mais sans citation, donc laissés hors du glossaire (à sourcer un jour) :
- doses hospitalières de réplétion (B12 1000 µg IM, thiamine dans Wernicke, 4 à 6 g de Mg dans l'éclampsie, fer IV, « 400×/1000× l'AJR ») : pages two-doses-one-molecule et all-medicine-is-preventive ;
- 97 à 98 % de couverture de l'AJR ; état d'équilibre après 4 à 5 demi-vies ; stœchiométrie 3 Na / 2 K ;
- Mg « 99 % intracellulaire » (absent des marques de dinicolantonio-2018) ;
- phosphatidylcholine « 40 à 50 % » des phospholipides membranaires (page choline) ;
- saturation du transporteur de thiamine « vers 5 mg » (page thiamine) ;
- MTHFR 677C>T « 30 à 60 % de la population » (page riboflavine) ;
- affinité du récepteur des folates 6 à 10 fois supérieure pour l'acide folique (extrait maruvada-2020 `folr` sans marques) ;
- effets K2 de Rotterdam (52 % / 57 %) : les marques de geleijnse-2004 ne couvrent que le résultat nul de la K1 ;
- titration à la tolérance intestinale de Cathcart (extrait cathcart-1981 sans marques) ;
- les « sept volontaires » de Levine (dans la note de la spec, pas dans les marques).

Motifs de liage automatique retirés parce que trop larges : « micrograms », « repletion » seul, « vitamin K ». Retirés par les rédacteurs : « SAMe » (attrape « same »). Restent larges mais acceptés : « receptor », « intracellular », « prevalence », « incidence », « subgroup ».
