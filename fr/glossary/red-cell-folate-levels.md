---
lang: fr
permalink: /fr/glossary/red-cell-folate-levels/
en_url: /glossary/red-cell-folate-levels/
layout: term
slug: red-cell-folate-levels
title: "Taux de folate érythrocytaire, et le seuil du tube neural"
kicker: "Tableau de référence"
short: "Le folate érythrocytaire mesure le folate contenu dans les globules rouges. Les résultats viennent en nanomoles par litre de globules (nmol/L) ou en nanogrammes par millilitre (ng/mL) ; multipliez les ng/mL par 2,266 pour avoir des nmol/L. Cette entrée place sur une même échelle les taux mesurés dans différents groupes et dit ce que représente chaque seuil. Le folate du sérum est un autre test, aux valeurs bien plus basses, qui a son propre tableau."
units: ["nmol/L", "ng/mL"]
names: ['red-cell folate', 'red cell folate', 'red blood cell folate', 'red-blood-cell folate', 'RBC folate', 'erythrocyte folate', 'folate érythrocytaire', 'folates érythrocytaires', 'folate des globules rouges']
scale: {max: 2000, step: 500, dec: 0, unit: "nmol/L", unit2: "ng/mL", per: 2.266, dec2: 0}
groups:
  - name: "Acide folique ajouté aux aliments"
    rows:
      - label: "Population des États-Unis, avant et après l'enrichissement obligatoire"
        detail: "moyennes géométriques 747 et environ 1 100 nmol/L (330 et 485 ng/mL), ramenées à une seule méthode"
        v: 747
        v2: 1100
        sid: pfeiffer-2012-assay
        ex: abstract
      - label: "Population canadienne"
        detail: "médiane 988 nmol/L (436 ng/mL), ramenée à la méthode américaine"
        v: 988
        sid: colapinto-2014
        ex: abstract
      - label: "Nouvelle-Zélande, 15 ans et plus, 2008 à 2009"
        detail: "médiane 809 nmol/L (357 ng/mL), enrichissement volontaire"
        v: 809
        sid: bradbury-2014
        ex: abstract
      - label: "Néo-Zélandaises en âge d'avoir des enfants, 2011"
        detail: "moyenne géométrique 996 nmol/L (440 ng/mL), après l'ajout d'acide folique à certains pains"
        v: 996
        sid: bradbury-2016
        ex: abstract
  - name: "Autres populations"
    rows:
      - label: "Adultes du nord de la Chine"
        detail: "moyenne géométrique 502 nmol/L (222 ng/mL)"
        v: 502
        sid: hao-2003
        ex: abstract
      - label: "Adultes du sud de la Chine"
        detail: "moyenne géométrique 811 nmol/L (358 ng/mL)"
        v: 811
        sid: hao-2003
        ex: abstract
      - label: "Femmes de Shanghai qui préparent une grossesse"
        detail: "moyenne géométrique 490 nmol/L (216 ng/mL)"
        v: 490
        sid: li-2022-shanghai
        ex: abstract
      - label: "Leurs partenaires"
        detail: "moyenne géométrique 405 nmol/L (179 ng/mL)"
        v: 405
        sid: li-2022-shanghai
        ex: abstract
      - label: "Femmes d'Éthiopie"
        detail: "médiane 567,3 nmol/L (250 ng/mL) ; de 387 à 1 036 selon le système agricole local"
        v: 567.3
        sid: sisay-2022
        ex: abstract
      - label: "Écoliers de Taïwan"
        detail: "moyennes 700 nmol/L chez les garçons, 751 chez les filles (308 et 331 ng/mL)"
        v: 700
        v2: 751
        sid: chen-2007-folate
        ex: abstract
      - label: "Adolescents nigérians en bonne santé"
        detail: "moyenne 369 nmol/L (163 ng/mL), publiée en 1986"
        v: 369
        sid: osifo-1986
        ex: abstract
  - name: "Grossesse et suppléments"
    rows:
      - label: "Danoises, de la 18e semaine de grossesse à l'après-accouchement"
        detail: "médianes qui baissent de 0,84 à 0,55 µmol/L, soit 840 à 550 nmol/L (371 à 243 ng/mL)"
        v: 550
        v2: 840
        sid: milman-2006
        ex: abstract
      - label: "Femmes qui prennent 400 µg de folate par jour"
        detail: "moyennes 632 nmol/L avant, 1021 après huit semaines (279 et 451 ng/mL)"
        v: 632
        v2: 1021
        sid: obeid-2018
        ex: abstract
      - label: "Femmes qui prennent 800 µg de folate par jour"
        detail: "moyennes 652 nmol/L avant, 1218 après huit semaines (288 et 538 ng/mL)"
        v: 652
        v2: 1218
        sid: obeid-2018
        ex: abstract
  - name: "Même sang, méthodes différentes"
    rows:
      - label: "Un seul groupe de femmes, quatre dosages"
        detail: "moyennes de 1155 à 1727 nmol/L (510 à 762 ng/mL) selon le dosage"
        lo: 1155
        hi: 1727
        sid: clifford-2005
        ex: abstract
      - label: "Enquête américaine d'avant l'enrichissement"
        detail: "403 nmol/L par radiodosage, 747 une fois converti au dosage microbiologique (178 et 330 ng/mL)"
        v: 403
        v2: 747
        sid: pfeiffer-2012-assay
        ex: abstract
      - label: "Enquête canadienne"
        detail: "médiane 1250 nmol/L telle que mesurée, 988 une fois ramenée à la méthode américaine (552 et 436 ng/mL)"
        v: 988
        v2: 1250
        sid: colapinto-2014
        ex: abstract
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Les points sont des moyennes de groupe : moyennes, moyennes géométriques ou médianes, comme le dit chaque ligne. Là où une ligne a deux points, le point creux est la valeur la plus haute, et la ligne dit à quel groupe, à quelle date ou à quelle méthode elle appartient. Le trait de la ligne aux quatre dosages va de la moyenne la plus basse à la plus haute ; il ne montre pas la dispersion entre les femmes. Les études, les populations et les dosages diffèrent : les points ne sont donc pas strictement comparables entre eux. Les lignes verticales marquent 500, 1 000 et 1 500 nmol/L.</figcaption>
</figure>

### Ce que représente chaque seuil {#what-each-threshold-stands-for}

| nmol/L | ng/mL | Qui l'emploie, et pour quoi |
|---|---|---|
| 305 | 135 | Carence, fixée sur l'anémie mégaloblastique.{% include cite.html id="pfeiffer-2016-cutoffs" ex="abstract" %} Employé aussi dans l'enquête nationale canadienne.{% include cite.html id="colapinto-2011" ex="abstract" %} |
| 320 | 141 | Carence, dans une autre analyse de l'enquête canadienne.{% include cite.html id="macfarlane-2011" ex="abstract" %} |
| 340 | 150 | « Carence possible », fixée sur la montée de l'homocystéine, avec un radiodosage ancien.{% include cite.html id="pfeiffer-2016-cutoffs" ex="abstract" %} Dans une étude irlandaise, le risque d'anomalies du tube neural était le plus haut sous ce taux, à 66 pour 10 000 naissances.{% include cite.html id="crider-2014" ex="daly" %} |
| 748 | 330 | Seuil du risque d'anomalies du tube neural quand on mesure le folate par le dosage microbiologique des Centers for Disease Control and Prevention des États-Unis.{% include cite.html id="tesfaye-2025" ex="abstract" %} Employé pour les Américaines.{% include cite.html id="pfeiffer-2019" ex="abstract" %} |
| 906 | 400 | Taux au-dessus duquel le risque d'anomalies du tube neural était le plus bas dans l'étude irlandaise, à 8 pour 10 000 naissances.{% include cite.html id="crider-2014" ex="daly" %} Employé pour les Canadiennes.{% include cite.html id="colapinto-2011" ex="abstract" %} |
| 1000 | 441 | Seuil approximatif pour une population, tiré d'un modèle fondé sur des données chinoises.{% include cite.html id="crider-2014" ex="abstract" %} |
| 1090 | 481 | Au-dessus, « statut élevé en folate » dans l'enquête canadienne.{% include cite.html id="macfarlane-2011" ex="abstract" %} |
| 1360 | 600 | Au-dessus, concentrations « hautes » dans l'autre analyse de la même enquête.{% include cite.html id="colapinto-2011" ex="abstract" %} |
| 1800 | 794 | Environ un Américain sur dix de 60 ans et plus qui ne prend pas de supplément est au-dessus.{% include cite.html id="pfeiffer-2019" ex="abstract" %} |

Les seuils de carence décrivent l'anémie ; 748, 906 et 1000 décrivent un risque de la grossesse. On peut être au-dessus des premiers et sous les seconds. Le dosage compte aussi : dans l'enquête américaine de 1988 à 1994, des seuils accordés au dosage donnaient 7,4 % de gens à risque de carence, et des seuils mal accordés, 28 %.{% include cite.html id="pfeiffer-2016-cutoffs" ex="abstract" %}

Le folate mesuré dans le sérum a [son propre tableau](/glossary/folate-blood-levels/).

### Unités {#units}

- **nmol/L = ng/mL × 2,266**, d'après la masse molaire de l'acide folique (441 g/mol). 400 ng/mL font 906 nmol/L, la conversion imprimée dans une étude de femmes qui cherchent à concevoir.{% include cite.html id="brown-1997" ex="abstract" %}
- Certains articles emploient µmol/L : 0,84 µmol/L font 840 nmol/L.

Cette entrée décrit des groupes. Elle ne dit pas quel taux une personne donnée devrait viser, ni quelle dose l'y mènerait.
