---
lang: fr
permalink: /fr/glossary/carnitine-blood-levels/
en_url: /glossary/carnitine-blood-levels/
layout: term
slug: carnitine-blood-levels
title: "Taux sanguins de carnitine, du sang ordinaire à la déplétion"
kicker: "Tableau de référence"
short: "Le test sanguin de la carnitine donne d'ordinaire la carnitine libre, dans le sérum ou le plasma, en micromoles par litre (µmol/L). Cette entrée place sur une même échelle les taux mesurés dans différents groupes et dit ce que représente chaque seuil. Environ 95 % de la carnitine du corps se trouve dans les muscles : un taux décrit donc ce qui passe dans le sang, et il peut rester normal quand la réserve est basse."
units: ["µmol/L"]
names: ["free carnitine", "carnitine"]
scale: {max: 70, step: 10, dec: 0, unit: "µmol/L", unit2: "mg/L", per: 6.2, dec2: 1}
groups:
  - name: "Sans traitement, ou avec de la carnitine par la bouche"
    rows:
      - label: "Adultes en Suède, avant une cure d'un antibiotique sans rapport"
        detail: "carnitine libre 40,0 µmol/L dans le sérum"
        v: 40.0
        sid: abrahamsson-1995b
        ex: abstract
      - label: "Adultes intolérants au glucose, avant et après 36 jours à 2 g par jour"
        detail: "carnitine libre 40,8 et 50,5 µmol/L dans le plasma"
        v: 40.8
        v2: 50.5
        sid: bruls-2019
        ex: plasma
      - label: "Volontaires d'une étude d'exercice, avant et après une ou deux semaines à 6 g par jour"
        detail: "carnitine libre 44,1 et 66,1 µmol/L dans le sérum"
        v: 44.1
        v2: 66.1
        sid: vukovich-1994
        ex: abstract
      - label: "Enfants et adolescents diabétiques de type 1"
        detail: "carnitine libre 20,0 µmol/L dans le plasma, plus basse que dans le groupe témoin"
        v: 20.0
        sid: mamoulakis-2004
        ex: abstract
  - name: "Sous un antibiotique qui libère de l'acide pivalique"
    rows:
      - label: "Adultes, avant et après 7 jours de pivmécillinam"
        detail: "carnitine libre 44,6 et 12,9 µmol/L dans le sérum"
        v: 12.9
        v2: 44.6
        sid: abrahamsson-1995b
        ex: abstract
      - label: "Volontaires en bonne santé, avant et après 54 jours"
        detail: "35,0 et 3,5 µmol/L dans le sérum"
        v: 3.5
        v2: 35.0
        sid: abrahamsson-1996
        ex: abstract
      - label: "Une fillette de six ans atteinte de dystrophie musculaire, avant et après 3 jours"
        detail: "carnitine libre 29,0 et 6,2 µmol/L dans le sérum"
        v: 6.2
        v2: 29.0
        sid: ito-2017
        ex: abstract
      - label: "Six enfants traités plus d'un an, qui ne pouvaient plus jeûner normalement"
        detail: "carnitine libre de 0,7 à 2,6 µmol/L dans le sérum"
        lo: 0.7
        hi: 2.6
        sid: holme-1992
        ex: abstract
  - name: "Sans le transporteur de la carnitine"
    rows:
      - label: "Le garçon qui a reçu plus tard une greffe de cœur, à trois semaines"
        detail: "carnitine libre 12 µmol/L dans le sérum, intervalle de référence de 12 à 46"
        v: 12
        sid: grunert-2020
        ex: table
      - label: "Sa sœur, à un mois"
        detail: "carnitine libre 3,76 µmol/L dans le sérum, intervalle de référence de 15 à 68"
        v: 3.76
        sid: grunert-2020
        ex: table
      - label: "Patients des îles Féroé, traités par la carnitine"
        detail: "carnitine libre, moyenne 18,6 µmol/L chez les hommes, 18,8 chez les femmes"
        v: 18.7
        sid: abrahamsen-2023
        ex: abstract
published: false
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Les points sont des moyennes de groupe, sauf la fillette de six ans et les deux enfants sans transporteur, qui sont des patients seuls. Là où une ligne a deux points, le point creux est la valeur avec carnitine dans le premier groupe, et la valeur avant l'antibiotique dans le deuxième. L'étude de 54 jours ne précise pas si la carnitine de ses volontaires est libre ou totale. Le trait des six enfants montre l'éventail entre eux. Les lignes verticales marquent chaque tranche de 10 µmol/L.</figcaption>
</figure>

### Ce que représente chaque seuil {#what-each-threshold-stands-for}

| µmol/L | mg/L | Qui l'emploie, et pour quoi |
|---|---|---|
| Environ 10 | 1,6 | Carnitine libre autour de laquelle, pour une équipe de Göteborg, la production de corps cétoniques pendant un jeûne peut commencer à faiblir.{% include cite.html id="abrahamsson-1995b" ex="abstract" %} C'est le seul seuil de ce tableau lié à une fonction qui défaille. |
| 12 à 46 | 1,9 à 7,4 | Intervalle de référence d'un hôpital allemand pour un nourrisson de trois semaines. Un garçon sans transporteur se trouvait à 12.{% include cite.html id="grunert-2020" ex="table" %} |
| 15 à 68 | 2,4 à 11 | Intervalle de référence donné dans le même article pour sa sœur, à un mois.{% include cite.html id="grunert-2020" ex="table" %} |
| 20 | 3,2 | En dessous, carence dans certains hôpitaux, comme le note une étude faite en Utah.{% include cite.html id="gordon-2026" ex="range" %} |
| 36 à 74 | 5,8 à 11,9 | Intervalle de référence employé dans cette étude. Chez 41,7 % des patients de soins intensifs mesurés, la carnitine libre était en dessous.{% include cite.html id="gordon-2026" ex="cutoff" %} |
| 40 à 60 | 6,5 à 9,7 | Taux au-dessus duquel le rein commence à laisser filer la carnitine, proche du taux habituel du plasma.{% include cite.html id="evans-fornasini-2003" ex="abstract" %} |

### Libre, totale et liée {#free-total-and-bound}

- **La carnitine libre** est disponible pour porter un acide. **La carnitine totale** y ajoute les acylcarnitines, qui en portent déjà un. Une totale peut paraître normale quand la part libre est basse, comme chez un patient en dialyse dont la confusion s'est dissipée après une injection de carnitine.{% include cite.html id="davanzo-2002" ex="abstract" %}
- **µmol/L = mg/L × 6,2**, d'après la masse molaire de la carnitine (161,2 g/mol). µmol/L et nmol/mL sont la même unité.

Cette entrée décrit des groupes. Elle ne dit pas quel taux une personne donnée devrait viser, ni quelle dose l'y mènerait.
