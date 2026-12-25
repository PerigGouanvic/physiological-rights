---
lang: fr
permalink: /fr/glossary/folate-blood-levels/
en_url: /glossary/folate-blood-levels/
layout: term
slug: folate-blood-levels
title: "Taux de folate sérique, avant et après l'enrichissement"
kicker: "Tableau de référence"
short: "Le folate sérique (ou plasmatique) mesure le folate qui circule dans la partie liquide du sang. Les résultats viennent en nanomoles par litre (nmol/L) ou en nanogrammes par millilitre (ng/mL) ; multipliez les ng/mL par 2,266 pour avoir des nmol/L. Cette entrée place sur une même échelle les taux mesurés dans différents groupes et dit ce que représente chaque seuil. Le folate contenu dans les globules rouges est un autre test, aux valeurs bien des fois plus hautes, qui a son propre tableau."
units: ["nmol/L", "ng/mL"]
names: ['serum folate', 'plasma folate', 'serum total folate', 'total serum folate', 'high folate', 'folate deficiency', 'folate sérique', 'folates sériques', 'folate plasmatique', 'folate élevé', 'carence en folate']
scale: {max: 60, step: 10, dec: 0, unit: "nmol/L", unit2: "ng/mL", per: 2.266, dec2: 0}
groups:
  - name: "Acide folique ajouté aux aliments"
    rows:
      - label: "Population des États-Unis, avant et après l'enrichissement obligatoire"
        detail: "moyennes géométriques 16,7 et environ 43 nmol/L (7,4 et 19 ng/mL), ramenées à une seule méthode"
        v: 16.7
        v2: 43
        sid: pfeiffer-2012-assay
        ex: abstract
      - label: "Adultes de Framingham qui ne prenaient pas de supplément, avant et après"
        detail: "moyennes 4,6 et 10,0 ng/mL (11 et 23 nmol/L)"
        v: 11
        v2: 23
        sid: jacques-1999
        ex: abstract
      - label: "Population des États-Unis de 1 an et plus, 2011 à 2016"
        detail: "moyenne géométrique 40,6 nmol/L (17,9 ng/mL)"
        v: 40.6
        sid: pfeiffer-2019
        ex: abstract
      - label: "Nouvelle-Zélande, 15 ans et plus, 2008 à 2009"
        detail: "médiane 23 nmol/L (10 ng/mL), enrichissement volontaire"
        v: 23
        sid: bradbury-2014
        ex: abstract
      - label: "Néo-Zélandaises en âge d'avoir des enfants, 2011"
        detail: "moyenne géométrique 30 nmol/L (13 ng/mL), après l'ajout d'acide folique à certains pains"
        v: 30
        sid: bradbury-2016
        ex: abstract
  - name: "Autres populations"
    rows:
      - label: "Adultes norvégiens"
        detail: "moyenne 11,9 nmol/L (5,3 ng/mL) ; 95 % des gens entre 5,2 et 29,2"
        v: 11.9
        lo: 5.2
        hi: 29.2
        sid: schwettmann-2015
        ex: abstract
      - label: "Adultes du nord de la Chine"
        detail: "moyenne géométrique 8,4 nmol/L (3,7 ng/mL)"
        v: 8.4
        sid: hao-2003
        ex: abstract
      - label: "Adultes du sud de la Chine"
        detail: "moyenne géométrique 16,7 nmol/L (7,4 ng/mL)"
        v: 16.7
        sid: hao-2003
        ex: abstract
      - label: "Femmes de Shanghai qui préparent une grossesse"
        detail: "moyenne géométrique 20,1 nmol/L (8,9 ng/mL)"
        v: 20.1
        sid: li-2022-shanghai
        ex: abstract
      - label: "Leurs partenaires"
        detail: "moyenne géométrique 13,5 nmol/L (6,0 ng/mL)"
        v: 13.5
        sid: li-2022-shanghai
        ex: abstract
      - label: "Adultes du Bangladesh"
        detail: "moyennes 9,8 nmol/L chez les hommes, 12,3 chez les femmes (4,3 et 5,4 ng/mL)"
        v: 9.8
        v2: 12.3
        sid: gamble-2005
        ex: abstract
      - label: "Femmes d'Éthiopie"
        detail: "médiane 12,3 nmol/L (5,4 ng/mL)"
        v: 12.3
        sid: sisay-2022
        ex: abstract
      - label: "Adolescents nigérians en bonne santé"
        detail: "moyenne 2,8 nmol/L (1,2 ng/mL), publiée en 1986"
        v: 2.8
        sid: osifo-1986
        ex: abstract
  - name: "Alimentation et grossesse"
    rows:
      - label: "Véganes norvégiens"
        detail: "25,8 nmol/L (11,4 ng/mL)"
        v: 25.8
        sid: henjum-2023
        ex: abstract
      - label: "Végétariens norvégiens"
        detail: "21,6 nmol/L (9,5 ng/mL)"
        v: 21.6
        sid: henjum-2023
        ex: abstract
      - label: "Danoises, de la 18e semaine de grossesse à l'après-accouchement"
        detail: "médianes qui baissent de 14,4 à 8,9 nmol/L (6,4 à 3,9 ng/mL)"
        v: 8.9
        v2: 14.4
        sid: milman-2006
        ex: abstract
  - name: "Même enquête, deux méthodes"
    rows:
      - label: "Enquête américaine d'avant l'enrichissement"
        detail: "13,0 nmol/L par radiodosage, 16,7 une fois converti au dosage microbiologique (5,7 et 7,4 ng/mL)"
        v: 13.0
        v2: 16.7
        sid: pfeiffer-2012-assay
        ex: abstract
      - label: "Enquête américaine d'après l'enrichissement"
        detail: "environ 30 nmol/L par radiodosage, environ 43 une fois converti (13 et 19 ng/mL)"
        v: 30
        v2: 43
        sid: pfeiffer-2012-assay
        ex: abstract
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Les points sont des moyennes de groupe : moyennes, moyennes géométriques ou médianes, comme le dit chaque ligne. Là où une ligne a deux points, le point creux est la valeur la plus haute, et la ligne dit à quel groupe, à quelle date ou à quelle méthode elle appartient. Le trait de la ligne des adultes norvégiens couvre les 95 % du centre. Les études, les populations et les dosages diffèrent : les points ne sont donc pas strictement comparables entre eux ; le dernier groupe montre combien la méthode seule peut changer. Les lignes verticales marquent chaque tranche de 10 nmol/L.</figcaption>
</figure>

### Ce que représente chaque seuil {#what-each-threshold-stands-for}

| nmol/L | ng/mL | Qui l'emploie, et pour quoi |
|---|---|---|
| 3,4 | 1,5 | Limite inférieure de l'intervalle de référence (1,5 à 16,9 ng/mL) dans une cohorte coréenne de personnes âgées.{% include cite.html id="jang-2019" ex="range" %} |
| 6,8 à 7 | 3 | Carence, fixée sur l'anémie mégaloblastique.{% include cite.html id="pfeiffer-2016-cutoffs" ex="abstract" %} Employé aussi dans des enquêtes en Nouvelle-Zélande{% include cite.html id="bradbury-2014" ex="abstract" %} et en Chine.{% include cite.html id="hao-2003" ex="abstract" %} |
| 8,2 | 3,6 | Carence, dans une étude de patients atteints de troubles cognitifs.{% include cite.html id="hama-2020" ex="abstract" %} |
| 10 | 4,4 | « Carence possible », fixée au point où l'homocystéine commence à monter, avec un radiodosage ancien.{% include cite.html id="pfeiffer-2016-cutoffs" ex="abstract" %} |
| 13,4 | 5,9 | Haut du quart inférieur de la cohorte coréenne. Les troubles cognitifs étaient plus fréquents dans ce quart que dans le quart supérieur, quoique toutes les valeurs fussent dans l'intervalle de référence.{% include cite.html id="jang-2019" ex="results,range" %} |
| 20 | 9 | Chez les adultes américains pauvres en vitamine B12, l'homocystéine et l'acide méthylmalonique montaient avec le folate sérique à partir d'environ ce taux.{% include cite.html id="selhub-2007" ex="abstract" %} |
| 24 à 26 | 11 | Valeur sérique estimée correspondre au folate érythrocytaire lié au moins d'anomalies du tube neural, chez des gens qui ont assez de vitamine B12.{% include cite.html id="fothergill-2023" ex="abstract" %} |
| 45,3 | 20 | Au-dessus, « élevé », dans un essai d'acide folique chez des enfants atteints de drépanocytose.{% include cite.html id="williams-scd-2021" ex="abstract" %} |
| 59 | 26 | Le cinquième supérieur des Américains âgés. Avec une vitamine B12 basse, les valeurs au-dessus allaient avec plus d'anémie.{% include cite.html id="morris-2007" ex="abstract" %} |

Un seuil appartient au dosage avec lequel on l'a fixé. Appliqués à l'enquête américaine de 1988 à 1994, des seuils accordés au dosage donnaient 5,6 % de gens à risque de carence, et des seuils mal accordés, 16 %.{% include cite.html id="pfeiffer-2016-cutoffs" ex="abstract" %} À l'intérieur même du dosage microbiologique, le choix de l'étalon changeait les résultats sériques de 12 %.{% include cite.html id="zhang-2018-folate" ex="abstract" %}

Le folate mesuré dans les globules rouges a [son propre tableau](/glossary/red-cell-folate-levels/).

### Unités {#units}

- **nmol/L = ng/mL × 2,266**, d'après la masse molaire de l'acide folique (441 g/mol). 3 ng/mL font 6,8 nmol/L. L'étude de Framingham donne la même conversion : 10,0 ng/mL font 23 nmol/L.{% include cite.html id="jacques-1999" ex="abstract" %}
- ng/mL et µg/L sont la même unité.

Cette entrée décrit des groupes. Elle ne dit pas quel taux une personne donnée devrait viser, ni quelle dose l'y mènerait.
