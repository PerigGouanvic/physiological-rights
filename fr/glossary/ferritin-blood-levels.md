---
lang: fr
permalink: /fr/glossary/ferritin-blood-levels/
en_url: /glossary/ferritin-blood-levels/
layout: term
slug: ferritin-blood-levels
title: "Taux sanguins de ferritine, des adolescentes aux chasseurs inuits"
kicker: "Tableau de référence"
units: ["µg/L", "ng/mL", "ug/L", "mcg/L", "micrograms/l", "microg/l", "nanograms per milliliter"]
short: "Le test sanguin de la ferritine mesure la petite quantité de cette protéine de réserve du fer qui circule dans le sang. Les résultats viennent en microgrammes par litre (µg/L) ou en nanogrammes par millilitre (ng/mL), qui donnent le même nombre. Cette entrée met sur une même échelle les taux mesurés dans différents groupes, puis dit ce que représente chaque seuil."
names: ['serum ferritin', 'ferritin', 'ferritine sérique', 'ferritine']
scale: {max: 250, step: 50, dec: 0, unit: "µg/L"}
groups:
  - name: "Hommes et femmes de la population générale"
    rows:
      - label: "Hommes, Corée"
        detail: "médiane 98,8 µg/L (même nombre en ng/mL), de 16 à 80 ans, enquête nationale"
        v: 98.82
        sid: shim-2017-ferritin
        ex: abstract
      - label: "Femmes, Corée"
        detail: "médiane 38,60 µg/L, même enquête"
        v: 38.6
        sid: shim-2017-ferritin
        ex: abstract
      - label: "Femmes avant la ménopause, Danemark"
        detail: "médianes 37 et 40 µg/L, avec et sans anticorps contre Helicobacter pylori"
        v: 37
        v2: 40
        sid: milman-2000
        ex: abstract
      - label: "Femmes après la ménopause, Danemark"
        detail: "médianes 63 et 77 µg/L, avec et sans les mêmes anticorps"
        v: 63
        v2: 77
        sid: milman-2000
        ex: abstract
      - label: "Femmes de 70 ans, Danemark"
        detail: "médiane 81 µg/L ; 5 % étaient sous 20 et 5 % au-dessus de 273"
        v: 81
        sid: milman-1994
        ex: abstract
      - label: "Hommes de 70 ans, Danemark"
        detail: "médiane 114 µg/L ; 5 % étaient sous 28 et 5 % au-dessus de 373"
        v: 114
        sid: milman-1994
        ex: abstract
  - name: "Alimentation et mode de vie"
    rows:
      - label: "Adolescentes qui ne mangent ni viande ni poisson, Suède"
        detail: "moyenne estimée 10,9 µg/L (végétariennes et véganes)"
        v: 10.9
        sid: stubbendorff-2025
        ex: abstract
      - label: "Adolescentes qui mangent de tout, Suède"
        detail: "moyenne estimée 19,6 µg/L, même étude"
        v: 19.6
        sid: stubbendorff-2025
        ex: abstract
      - label: "Femmes d'un district de chasse inuit, Groenland"
        detail: "médiane 87 µg/L ; individus de 33 à 794"
        v: 87
        sid: milman-1992-inuit
        ex: abstract
      - label: "Hommes du même district"
        detail: "médiane 211 µg/L ; individus de 30 à 1 040"
        v: 211
        sid: milman-1992-inuit
        ex: abstract
  - name: "Fer donné, ou absorbé en excès"
    rows:
      - label: "Patients anémiques qui absorbent mal le fer, avant et quatre semaines après du fer intraveineux"
        detail: "moyennes 28,5 µg/L avant et 188,2 après"
        v: 28.5
        v2: 188.2
        sid: scalamonti-2026
        ex: abstract
      - label: "Femmes atteintes de surcharge en fer héréditaire (HFE C282Y, deux copies), avant la ménopause"
        detail: "médiane 165 µg/L ; individus de 8 à 1 894"
        v: 165
        sid: barton-2025-hfe
        ex: abstract
  - name: "Un échantillon de sang, trois méthodes de laboratoire"
    rows:
      - label: "Un échantillon lu à 20 µg/L par la méthode Beckman"
        detail: "16 µg/L par la méthode Ortho ; 6 µg/L de plus que Beckman par la méthode Roche"
        v: 20
        lo: 16
        hi: 26
        sid: choy-2022
        ex: abstract
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Les points sont des médianes, sauf pour les Suédoises et les patients à qui l'on a donné du fer, où ce sont des moyennes. Là où une ligne a deux points, le point creux est le groupe sans anticorps, ou le taux après traitement. Le trait de la dernière ligne est la dispersion entre méthodes de laboratoire ; celle des individus est donnée en mots, parce que dans plusieurs groupes elle sort de l'échelle. Chaque groupe vient d'une étude, d'une population et d'un dosage différents : les points ne sont donc pas strictement comparables. Les lignes verticales marquent 50, 100, 150 et 200 µg/L.</figcaption>
</figure>

### Ce que représente chaque seuil {#what-each-threshold-stands-for}

| µg/L (= ng/mL) | Qui l'emploie, et pour quoi |
|---|---|
| 10 | Dans l'une des premières études du test, en 1972, les moyennes des sujets normaux étaient de 69 chez les hommes et de 35 chez les femmes ; sous 10, le fer manquait déjà pour fabriquer les globules rouges.{% include cite.html id="jacobs-1972" ex="abstract" %} |
| 12 | Seuil de l'OMS pour la carence en fer chez l'enfant, tiré de l'opinion d'experts.{% include cite.html id="mei-2021" ex="abstract" %} |
| 15 | Seuil de l'OMS pour la carence en fer chez la femme, tiré de l'opinion d'experts.{% include cite.html id="mei-2021" ex="abstract" %} Dans un essai de fer intraveineux contre la fatigue chez des femmes sans anémie, le bénéfice se limitait à celles qui étaient à ce taux ou en dessous.{% include cite.html id="krayenbuehl-2011" ex="abstract" %} |
| 25 | Taux auquel l'hémoglobine commence à baisser chez les Américaines qui ne sont pas enceintes (25,2), un seuil fonctionnel ; environ 20 chez les jeunes enfants.{% include cite.html id="mei-2021" ex="abstract" %} |
| 30 | American Society of Hematology, 2026 : seuil proposé pour diagnostiquer la carence en fer chez l'adulte, menstrué ou non, à la place de 15 (recommandation conditionnelle, preuves de faible certitude).{% include cite.html id="ash-2026-iron" ex="rec2,rec3" %} Seuil de diagnostic usuel chez les gens sans inflammation.{% include cite.html id="auerbach-2025" ex="abstract" %} |
| 50 | Limite supérieure pour entrer dans les essais de fer contre la fatigue inexpliquée chez des femmes sans anémie.{% include cite.html id="vaucher-2012" ex="abstract" %}{% include cite.html id="krayenbuehl-2011" ex="abstract" %} Comme test de la carence en fer, il manque moins de cas que 30 (sensibilité 0,89 contre 0,67) et donne plus de fausses alertes (spécificité 0,86 contre 0,96).{% include cite.html id="ash-2026-iron" ex="accuracy" %} |
| 70 | Recommandé par un auteur aux femmes qui perdent plus leurs cheveux ; il ajoute que ce taux n'est pas établi de façon définitive.{% include cite.html id="rushton-2002" ex="abstract" %} |
| 75 | Syndrome des jambes sans repos : fer oral peut-être efficace à ce taux ou en dessous.{% include cite.html id="allen-rls-2018" ex="abstract" %} |
| 100 | Insuffisance cardiaque chronique : définition de la carence en fer dans un essai de fer intraveineux, étendue à 299 quand la saturation de la transferrine est sous 20 %.{% include cite.html id="anker-2009" ex="abstract" %} |
| 300 | Syndrome des jambes sans repos : sous ce taux, le carboxymaltose ferrique intraveineux est jugé efficace dans les cas modérés à graves.{% include cite.html id="allen-rls-2018" ex="abstract" %} |
| 1 000 | Les hommes porteurs de deux copies de HFE C282Y, à ce taux ou au-dessus, rapportaient plus de fatigue et plus de maladies du foie.{% include cite.html id="allen-2008-hfe" ex="abstract" %} |

La limite inférieure imprimée sur un compte rendu est choisie par chaque laboratoire. Quand on a appliqué les limites de 52 laboratoires néerlandais à un même grand ensemble de résultats, entre 11 et 53 % des femmes d'avant la ménopause étaient classées basses, selon le laboratoire.{% include cite.html id="kurstjens-2025" ex="abstract" %} La ferritine monte aussi avec l'inflammation, quelles que soient les réserves de fer.{% include cite.html id="dignass-2018" ex="acutephase" %}

### Unités {#units}

- **1 µg/L = 1 ng/mL.** Les deux unités donnent le même nombre, parce qu'un litre vaut mille millilitres et un microgramme, mille nanogrammes.

Cette entrée décrit des groupes. Elle ne dit pas quel taux une personne donnée devrait viser, ni quelle dose l'y mènerait.
