---
lang: fr
permalink: /fr/glossary/b12-blood-levels/
en_url: /glossary/b12-blood-levels/
layout: term
slug: b12-blood-levels
title: "Taux sanguins de vitamine B12, et ce que veut dire une valeur basse"
kicker: "Tableau de référence"
short: "Le test sanguin habituel mesure la vitamine B12 (cobalamine) totale dans le sérum ou le plasma. Les résultats viennent en picomoles par litre (pmol/L) ou en picogrammes par millilitre (pg/mL) ; multipliez les pg/mL par 0,738 pour avoir des pmol/L. Cette entrée place sur une même échelle les taux mesurés dans différents groupes et dit ce que représente chaque seuil. Une même valeur peut se lire autrement une fois l'acide méthylmalonique mesuré, comme on le montre plus bas."
units: ["pmol/L", "pg/mL"]
names: ['vitamin B12', 'vitamin B-12', 'serum B12', 'B12', 'B-12', 'cobalamin', 'vitamine B12', 'vitamine B-12', 'B12 sérique', 'cobalamine']
scale: {max: 800, step: 200, dec: 0, unit: "pmol/L", unit2: "pg/mL", per: 0.738, dec2: 0}
groups:
  - name: "Alimentation"
    rows:
      - label: "Hommes britanniques qui mangent de la viande"
        detail: "moyenne 281 pmol/L (381 pg/mL)"
        v: 281
        sid: gilsing-2010
        ex: abstract
      - label: "Hommes britanniques végétariens"
        detail: "moyenne 182 pmol/L (247 pg/mL)"
        v: 182
        sid: gilsing-2010
        ex: abstract
      - label: "Hommes britanniques véganes"
        detail: "moyenne 122 pmol/L (165 pg/mL)"
        v: 122
        sid: gilsing-2010
        ex: abstract
      - label: "Crudivores véganes de longue date"
        detail: "moyenne 193 pmol/L (262 pg/mL), individus de 35 à 408"
        v: 193
        lo: 35
        hi: 408
        sid: rauma-1995
        ex: abstract
      - label: "Omnivores appariés"
        detail: "moyenne 311 pmol/L (421 pg/mL), individus de 131 à 482"
        v: 311
        lo: 131
        hi: 482
        sid: rauma-1995
        ex: abstract
      - label: "Véganes et végétariens norvégiens"
        detail: "médiane 357 pmol/L (484 pg/mL) ; l'enquête a aussi relevé leurs suppléments de B12"
        v: 357
        sid: henjum-2023
        ex: abstract
  - name: "Populations"
    rows:
      - label: "Adultes norvégiens"
        detail: "moyenne 328 pmol/L (444 pg/mL) ; 95 % des gens entre 133 et 595"
        v: 328
        lo: 133
        hi: 595
        sid: schwettmann-2015
        ex: abstract
      - label: "Femmes de Shanghai qui préparent une grossesse"
        detail: "moyenne géométrique 353 pmol/L (478 pg/mL)"
        v: 353
        sid: li-2022-shanghai
        ex: abstract
      - label: "Leurs partenaires"
        detail: "moyenne géométrique 277 pmol/L (375 pg/mL)"
        v: 277
        sid: li-2022-shanghai
        ex: abstract
      - label: "Adultes du Bangladesh"
        detail: "moyennes 256 pmol/L chez les femmes, 281 chez les hommes (347 et 381 pg/mL)"
        v: 256
        v2: 281
        sid: gamble-2005
        ex: abstract
      - label: "Écoliers du Kenya rural"
        detail: "moyenne 193,6 pmol/L (262 pg/mL)"
        v: 193.6
        sid: mclean-2007
        ex: abstract
      - label: "Adolescents nigérians en bonne santé"
        detail: "moyenne 615 pmol/L (833 pg/mL), publiée en 1986"
        v: 615
        sid: osifo-1986
        ex: abstract
  - name: "Avant et après la vitamine B12"
    rows:
      - label: "Femmes végétariennes en Inde, 500 µg par la bouche un jour sur deux"
        detail: "125 pmol/L avant, 215 après deux semaines (169 et 291 pg/mL)"
        v: 125
        v2: 215
        sid: yajnik-2007
        ex: abstract
      - label: "Patients carencés en B12, traités par la bouche"
        detail: "93 pg/mL avant, 1 005 après quatre mois (69 et 742 pmol/L)"
        v: 68.6
        v2: 741.7
        sid: kuzminski-1998
        ex: abstract
      - label: "Patients carencés en B12, traités par injection"
        detail: "95 pg/mL avant, 325 après quatre mois (70 et 240 pmol/L)"
        v: 70.1
        v2: 239.9
        sid: kuzminski-1998
        ex: abstract
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Les points sont des moyennes de groupe : moyennes, moyennes géométriques ou médianes, comme le dit chaque ligne. Là où une ligne a deux points, le point creux est la valeur la plus haute : après traitement, ou les hommes à la ligne du Bangladesh. Un trait sans second point montre la dispersion des individus, ou les 95 % du centre pour les adultes norvégiens. Les études, les populations et les dosages diffèrent : les points ne sont donc pas strictement comparables entre eux. Les lignes verticales marquent 200, 400 et 600 pmol/L.</figcaption>
</figure>

### Ce que représente chaque seuil {#what-each-threshold-stands-for}

| pmol/L | pg/mL | Qui l'emploie, et pour quoi |
|---|---|---|
| 118 | 160 | Carence, dans l'étude britannique sur des hommes végétariens et véganes.{% include cite.html id="gilsing-2010" ex="abstract" %} |
| 126 | 171 | En dessous, l'acide méthylmalonique était au plus haut chez les adultes américains : une cassure statistique dans la courbe qui relie les deux mesures.{% include cite.html id="bailey-2013-b12" ex="abstract" %} |
| 148 à 150 | 200 à 203 | La définition de la carence la plus courante dans les enquêtes et les essais.{% include cite.html id="allen-2009-b12" ex="abstract" %}{% include cite.html id="macfarlane-2011" ex="abstract" %}{% include cite.html id="de-jager-2010" ex="abstract" %}{% include cite.html id="aroda-2016" ex="abstract" %} C'est aussi la limite inférieure d'un intervalle de laboratoire de 200 à 900 pg/mL.{% include cite.html id="kuzminski-1998" ex="abstract" %} |
| 220 à 221 | 298 à 300 | Limite supérieure de la zone « marginale » ou « basse » qui commence à 148 ou 150.{% include cite.html id="allen-2009-b12" ex="abstract" %}{% include cite.html id="de-jager-2010" ex="abstract" %}{% include cite.html id="aroda-2016" ex="abstract" %} |
| 258 | 350 | Limite de dépistage dans l'étude de Framingham sur des personnes âgées.{% include cite.html id="lindenbaum-1994" ex="abstract" %} Un autre groupe, qui étudiait des personnes âgées de plusieurs origines ethniques, a trouvé qu'étendre le soupçon de carence à la zone de 140 à 258 avait plus d'inconvénients que d'avantages.{% include cite.html id="carmel-1999" ex="abstract" %} |
| 287 | 389 | Au-dessus, les adultes américains « avaient probablement un statut suffisant en vitamine B-12 », d'après l'acide méthylmalonique.{% include cite.html id="bailey-2013-b12" ex="abstract" %} |
| 308 | 417 | Les personnes âgées du tiers le plus bas, sous cette valeur, perdaient plus vite du volume cérébral dans une étude observationnelle.{% include cite.html id="vogiatzoglou-2008" ex="abstract" %} |

Une limite de laboratoire, un seuil de carence et un taux relié à une fonction répondent à des questions différentes. Le laboratoire compte aussi : sur les mêmes 69 échantillons, un appareil lisait en moyenne 122 pg/mL (90 pmol/L) de moins que l'appareil de comparaison.{% include cite.html id="ispir-2015" ex="abstract" %} Dans une autre comparaison de quatre plateformes, appliquer 148 pmol/L à toutes classait les gens différemment selon la méthode.{% include cite.html id="madenci-2026" ex="abstract" %}

### La même valeur, lue avec l'acide méthylmalonique {#the-same-value-read-with-methylmalonic-acid}

L'acide méthylmalonique (MMA) s'accumule quand ralentit une réaction qui dépend de la vitamine B12. La B12 sérique dit combien de vitamine il y a dans le sang ; le MMA dit quelque chose de la capacité des cellules à s'en servir. Les deux ne concordent pas toujours.

- **Entre 126 et 287 pmol/L** (171 à 389 pg/mL), où se trouvait un tiers des adultes américains, le statut en B12 « était difficile à interpréter » d'après la seule B12 sérique.{% include cite.html id="bailey-2013-b12" ex="abstract" %} Une valeur de 200 pmol/L avec un MMA normal et la même valeur avec un MMA élevé sont deux résultats différents.
- **Sous 258 pmol/L**, 40,5 % des personnes âgées de Framingham avaient une B12 sérique basse, mais seulement 11,3 % du groupe entier y joignaient un MMA nettement élevé.{% include cite.html id="lindenbaum-1994" ex="abstract" %}
- **Sous 118 pmol/L**, 32 % de 22 hommes britanniques avaient à la fois un MMA au-dessus de 750 nmol/L et une homocystéine au-dessus de 15 µmol/L.{% include cite.html id="gilsing-2010" ex="mma" %}
- **Sous traitement**, le MMA est tombé de 3 850 à 169 nmol/L chez les patients carencés traités par la bouche.{% include cite.html id="kuzminski-1998" ex="abstract" %}

La limite d'un MMA élevé varie aussi : au-dessus de 210 nmol/L dans une enquête américaine, fixée chez des gens qui avaient assez de B12 et une créatinine normale,{% include cite.html id="morris-2007" ex="abstract" %} 260 nmol/L dans un essai de recherche de dose,{% include cite.html id="eussen-2005" ex="abstract" %} 271 nmol/L dans un essai de traitement.{% include cite.html id="kuzminski-1998" ex="abstract" %} Voir aussi [tests fonctionnels](/glossary/functional-tests/).

### Unités {#units}

- **pmol/L = pg/mL × 0,738**, d'après la masse molaire de la cyanocobalamine (1 355 g/mol). 200 pg/mL font 148 pmol/L. Un essai donne la même conversion : 100 à 300 pmol/L font 135 à 406 pg/mL.{% include cite.html id="eussen-2005" ex="abstract" %}
- pg/mL et ng/L sont la même unité.
- L'acide méthylmalonique est rapporté en nmol/L ou en µmol/L : 0,27 µmol/L font 270 nmol/L.

Cette entrée décrit des groupes. Elle ne dit pas quel taux une personne donnée devrait viser, ni quelle dose l'y mènerait.
