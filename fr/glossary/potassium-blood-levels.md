---
lang: fr
permalink: /fr/glossary/potassium-blood-levels/
en_url: /glossary/potassium-blood-levels/
layout: term
slug: potassium-blood-levels
title: "Taux sanguins de potassium, au repos, à l'effort et dans le tube"
kicker: "Tableau de référence"
units: ["mmol/L", "mEq/L", "mmol per litre", "mmol per liter"]
short: "Le test sanguin habituel du potassium mesure le potassium dissous dans le sérum ou le plasma, la partie liquide du sang. Les résultats viennent en millimoles par litre (mmol/L) ou en milliéquivalents par litre (mEq/L), qui donnent le même nombre. Environ 98 % du potassium du corps est dans les cellules, et ce test ne le mesure pas."
names: ['serum potassium', 'plasma potassium', 'serum K', 'hypokalemia', 'hypokalaemia', 'hyperkalaemia', 'hyperkalemia', 'potassium', 'potassium sérique', 'potassium plasmatique', 'kaliémie', 'hypokaliémie', 'hyperkaliémie']
scale: {max: 6, step: 1, dec: 0, unit: "mmol/L"}
groups:
  - name: "Populations générales"
    rows:
      - label: "Adultes, États-Unis, 2013 à 2014"
        detail: "médiane 4,0 mmol/L (même nombre en mEq/L), sérum"
        v: 4.0
        sid: kong-2025
        ex: abstract
      - label: "Adultes de quatre localités du Kazakhstan"
        detail: "médiane 4,3 mmol/L, sérum à jeun"
        v: 4.3
        sid: bjorklund-2026
        ex: abstract
      - label: "Hommes en bonne santé, Chine"
        detail: "médiane 3,96 mmol/L, 95 % du centre de 3,21 à 4,72, plasma"
        v: 3.96
        lo: 3.21
        hi: 4.72
        sid: mei-2026-potassium
        ex: abstract,medians
      - label: "Femmes en bonne santé, Chine"
        detail: "médiane 3,83 mmol/L, 95 % du centre de 3,21 à 4,51, plasma"
        v: 3.83
        lo: 3.21
        hi: 4.51
        sid: mei-2026-potassium
        ex: abstract,medians
  - name: "Quelques minutes d'effort intense"
    rows:
      - label: "Pendant un effort intense et continu"
        detail: "moyenne 5,94 mmol/L, plasma artériel"
        v: 5.94
        sid: altarawneh-2016
        ex: abstract
      - label: "Participants en bonne santé, point le plus bas après l'effort"
        detail: "moyenne 3,1 mmol/L, plasma"
        v: 3.1
        sid: tran-2022
        ex: abstract
  - name: "Insuffisance rénale et médicaments"
    rows:
      - label: "Patients en hémodialyse, Corée"
        detail: "moyenne 5,08 mmol/L"
        v: 5.08
        sid: kim-2021-seasonal
        ex: abstract
      - label: "Patients en hémodialyse au potassium élevé, avant une séance"
        detail: "moyenne 5,9 mmol/L à l'entrée d'un essai, groupe placebo"
        v: 5.9
        sid: spinowitz-2022
        ex: abstract
      - label: "Patients en dialyse péritonéale au potassium bas"
        detail: "moyenne dans le temps 3,33 mmol/L, à l'entrée d'un essai de suppléments"
        v: 3.33
        sid: pichitporn-2022
        ex: abstract
      - label: "Patients en carence grave en magnésium sous inhibiteur de la pompe à protons"
        detail: "moyenne 2,8 mEq/L (2,8 mmol/L)"
        v: 2.8
        sid: hoorn-2010
        ex: abstract
  - name: "Ce qui arrive à l'échantillon"
    rows:
      - label: "Mêmes donneurs, plasma et sérum, 30 minutes après la prise de sang"
        detail: "moyennes 4,06 mmol/L dans le plasma, 4,40 dans le sérum"
        v: 4.06
        v2: 4.4
        sid: reuter-2024
        ex: baseline
      - label: "Mêmes donneurs, sérum laissé en attente avant que le laboratoire le sépare"
        detail: "moyennes 4,40 mmol/L après 30 minutes, 5,34 après 8 heures"
        v: 4.4
        v2: 5.34
        sid: reuter-2024
        ex: baseline,late
      - label: "Échantillons d'urgence, intacts et aux globules rouges rompus"
        detail: "moyennes 3,99 mmol/L intacts, 4,60 quand des globules rouges se sont rompus au prélèvement"
        v: 3.99
        v2: 4.6
        sid: nigro-2022
        ex: abstract
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Les points sont des moyennes de groupe (des médianes pour les quatre premières lignes). Un trait montre les 95 % d'individus du centre. Là où une ligne a deux points, le point creux est la seconde condition nommée. Les études diffèrent par la population, et certaines ont mesuré le sérum, d'autres le plasma : les points ne sont donc pas strictement comparables. Les lignes verticales marquent 1 à 5 mmol/L.</figcaption>
</figure>

### Ce que représente chaque seuil {#what-each-threshold-stands-for}

| mmol/L (= mEq/L) | Qui l'emploie, et pour quoi |
|---|---|
| 2,5 | En dessous, une revue clinique demande du potassium intraveineux avec surveillance du cœur ; entre 2,5 et 3,5, le potassium par la bouche peut suffire.{% include cite.html id="kardalas-2018" ex="iv" %} |
| 3,0 | En dessous, l'hypokaliémie est dite grave dans les essais de diurétiques thiazidiques.{% include cite.html id="chekka-2022" ex="definitions" %} |
| 3,5 | Limite inférieure de l'intervalle de référence habituel (3,5 à 5,0), et définition de l'hypokaliémie.{% include cite.html id="chekka-2022" ex="definitions" %}{% include cite.html id="alderman-2012" ex="abstract" %} |
| 4,5 à 5,0 | Partie supérieure de l'intervalle normal, employée comme cible de traitement : dans un essai danois chez des porteurs de défibrillateur implanté qui partaient de 4,3 ou moins,{% include cite.html id="jons-2025" ex="abstract" %} et, avec peu de preuves selon ses auteurs, dans une déclaration américaine sur les torsades de pointes, un trouble du rythme dangereux.{% include cite.html id="drew-2010" ex="tdp" %} |
| 5,0 | Limite supérieure de l'intervalle de référence habituel.{% include cite.html id="chekka-2022" ex="definitions" %} |
| 5,4 | Au-dessus, définition de l'hyperkaliémie dans un grand essai américain de médicaments de la tension.{% include cite.html id="alderman-2012" ex="abstract" %} |

Ces seuils concernent le potassium hors des cellules. Le corps en garde environ 98 % à l'intérieur.{% include cite.html id="gumz-2015" ex="distribution" %} Une revue clinique estime qu'une baisse de 1 mEq/L dans le sérum correspond à un déficit d'environ 200 à 400 mEq dans tout le corps, et note que cela peut être faux dans un sens ou dans l'autre.{% include cite.html id="kardalas-2018" ex="iv" %}

### Unités {#units}

- **1 mmol/L = 1 mEq/L** pour le potassium, parce que chaque ion potassium porte une charge.
- Les concentrations dans les cellules, près de 140 mmol/L{% include cite.html id="al-qusairi-2026" ex="gradient" %}, ne sont pas des taux sanguins et n'ont pas leur place sur cette échelle.

Cette entrée décrit des groupes. Elle ne dit pas quel taux une personne donnée devrait viser, ni quelle dose l'y mènerait.
