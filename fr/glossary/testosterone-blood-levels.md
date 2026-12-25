---
lang: fr
permalink: /fr/glossary/testosterone-blood-levels/
en_url: /glossary/testosterone-blood-levels/
layout: term
slug: testosterone-blood-levels
title: "Taux sanguins de testostérone chez l'homme et chez la femme"
kicker: "Tableau de référence"
units: ["nmol/L", "ng/dL", "nmol per liter", "nmol per litre", "ng per deciliter"]
short: "Le test sanguin habituel de la testostérone mesure la testostérone totale : la part liée aux protéines et la petite part libre, ensemble. Les résultats viennent en nanomoles par litre (nmol/L) ou en nanogrammes par décilitre (ng/dL) ; 10 nmol/L font 288 ng/dL. Cette entrée place la testostérone totale sur une même échelle. Elle ne couvre pas la testostérone libre, qui a ses propres unités."
names: ['total testosterone', 'serum testosterone', 'testosterone', 'testostérone totale', 'testostérone sérique', 'testostérone']
scale: {max: 40, step: 10, dec: 0, unit: "nmol/L", unit2: "ng/dL", per: 0.0347, dec2: 0}
groups:
  - name: "Hommes"
    rows:
      - label: "Hommes en bonne santé de 19 à 39 ans sans obésité, Europe et États-Unis"
        detail: "intervalle normal harmonisé de 264 à 916 ng/dL (9,2 à 31,8 nmol/L)"
        lo: 9.15
        hi: 31.8
        sid: travison-2017
        ex: abstract
      - label: "Hommes, États-Unis, 2021 à 2023"
        detail: "moyenne ajustée 477,6 ng/dL (16,6 nmol/L) ; 432,4 à 451,9 dans les trois enquêtes précédentes, 2011 à 2016"
        v: 16.6
        sid: glover-2026
        ex: abstract
      - label: "Hommes gujaratis qui vivent en Inde"
        detail: "médiane 21,7 nmol/L (625 ng/dL), ajustée pour l'âge"
        v: 21.7
        sid: heald-2007
        ex: abstract
      - label: "Hommes gujaratis des mêmes villages, qui vivent à Birmingham, Royaume-Uni"
        detail: "médiane 17,2 nmol/L (496 ng/dL) ; la testostérone libre ne différait pas"
        v: 17.2
        sid: heald-2007
        ex: abstract
      - label: "Hommes malais et chinois de 40 ans et plus, Malaisie"
        detail: "moyennes 15,1 nmol/L chez les Malais, 17,0 chez les Chinois (435 et 490 ng/dL)"
        v: 15.1
        v2: 17.0
        sid: rajandram-2022
        ex: abstract
      - label: "Hommes après ablation chirurgicale des testicules"
        detail: "environ 15 ng/dL (0,5 nmol/L), par des méthodes récentes"
        v: 0.52
        sid: renzulli-2020
        ex: castrate
  - name: "Femmes"
    rows:
      - label: "Femmes en bonne santé avant la ménopause, milieu du cycle"
        detail: "moyenne 43,6 ng/dL (1,5 nmol/L), le pic du cycle"
        v: 1.51
        sid: huang-2022-cycle
        ex: abstract
      - label: "Femmes après la ménopause, États-Unis"
        detail: "moyenne 25,2 ng/dL (0,87 nmol/L)"
        v: 0.87
        sid: goulian-2026
        ex: abstract
      - label: "Femmes sans et avec syndrome des ovaires polykystiques"
        detail: "0,20 ng/mL sans, 0,40 avec (20 et 40 ng/dL ; 0,7 et 1,4 nmol/L)"
        v: 0.69
        v2: 1.39
        sid: yavuz-2026
        ex: abstract
  - name: "Les mêmes hommes à deux moments"
    rows:
      - label: "Athlètes à la fin d'un marathon et deux jours avant"
        detail: "moyennes 303 ng/dL à la fin, 673 avant (10,5 et 23,3 nmol/L) ; retour au premier taux 20 heures plus tard"
        v: 10.5
        v2: 23.3
        sid: franca-2006
        ex: abstract
      - label: "Hommes qui ont des symptômes, âge médian de 65 ans, après-midi et matin"
        detail: "médianes 373 ng/dL après 14 h, 387 avant 10 h (12,9 et 13,4 nmol/L)"
        v: 12.9
        v2: 13.4
        sid: novaes-2024
        ex: diurnal
  - name: "Un échantillon de sang, beaucoup de laboratoires"
    rows:
      - label: "Un échantillon dont la vraie valeur est de 402 ng/dL"
        detail: "résultats de 24,8 % trop bas à 8,6 % trop hauts : environ 302 à 437 ng/dL (10,5 à 15,1 nmol/L)"
        v: 13.9
        lo: 10.5
        hi: 15.1
        sid: cao-2017
        ex: abstract
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Les points sont des moyennes ou des médianes de groupe, comme le dit chaque ligne ; celui de la dernière ligne est la valeur de référence de l'échantillon. Un trait montre l'intervalle des hommes en bonne santé à la première ligne, et l'éventail des résultats de laboratoire à la dernière. Là où une ligne a deux points, le point creux est la valeur la plus haute, la seconde nommée. Les études diffèrent par la population, l'âge, l'heure du prélèvement et la méthode : les points ne sont donc pas strictement comparables. Les lignes verticales marquent 10, 20 et 30 nmol/L.</figcaption>
</figure>

### Ce que représente chaque seuil {#what-each-threshold-stands-for}

| nmol/L | ng/dL | Qui l'emploie, et pour quoi |
|---|---|---|
| 0,7 et 1,7 | 20 et 50 | Cancer de la prostate : cibles des médicaments qui suppriment la testostérone. Moins de 50 ng/dL est la définition historique du taux de castration ; les lignes directrices européennes ont depuis fixé 20 ng/dL.{% include cite.html id="renzulli-2020" ex="castrate" %} |
| 1,7 | 49 | Femmes : excès de testostérone, dans une étude de femmes infertiles atteintes du syndrome des ovaires polykystiques, mesurées par spectrométrie de masse.{% include cite.html id="li-2026-hyperandrogenism" ex="abstract" %} |
| 8 à 13 | 230 à 370 | European Male Ageing Study : zone où trois symptômes sexuels et la baisse de vigueur deviennent plus fréquents à mesure que la testostérone baisse.{% include cite.html id="wu-2010" ex="abstract" %} |
| 9,2 | 264 | Extrémité inférieure de l'intervalle harmonisé chez des hommes en bonne santé de 19 à 39 ans sans obésité : une limite statistique.{% include cite.html id="travison-2017" ex="abstract" %} |
| 10,4 | 300 | Limite d'entrée d'un grand essai américain de gel de testostérone, sur deux échantillons à jeun, chez des hommes qui avaient aussi des symptômes.{% include cite.html id="lincoff-2023" ex="abstract" %} |
| 11 | 320 | European Male Ageing Study : définition proposée de l'hypogonadisme d'apparition tardive, avec au moins trois symptômes sexuels et une testostérone libre basse.{% include cite.html id="wu-2010" ex="abstract" %} |
| 12,1 à 26 | 350 à 750 | Zone que visait le même essai américain pendant le traitement.{% include cite.html id="lincoff-2023" ex="abstract" %} |
| 31,8 | 916 | Extrémité supérieure de l'intervalle harmonisé chez de jeunes hommes en bonne santé.{% include cite.html id="travison-2017" ex="abstract" %} |
| 34,7 | 1 000 | Au-dessus, dit supraphysiologique dans une étude d'hommes sous gel de testostérone.{% include cite.html id="pichilingue-2023" ex="abstract" %} |

C'est aux taux bas des femmes que les laboratoires diffèrent le plus : pour un échantillon dont la vraie valeur était de 15,5 ng/dL, les résultats allaient de 17,8 % trop bas à 73,1 % trop hauts.{% include cite.html id="cao-2017" ex="abstract" %}

### Unités {#units}

- **nmol/L = ng/dL × 0,0347.** 300 ng/dL font 10,4 nmol/L ; 1 000 ng/dL font 34,7 nmol/L.{% include cite.html id="pichilingue-2023" ex="abstract" %}
- **1 ng/mL = 100 ng/dL.** 3,2 ng/mL font 320 ng/dL, ou 11 nmol/L.{% include cite.html id="wu-2010" ex="abstract" %}
- La testostérone libre est donnée en pmol/L ou en pg/mL, et ne peut pas se lire sur cette échelle.

Cette entrée décrit des groupes. Elle ne dit pas quel taux une personne donnée devrait viser, ni quelle dose l'y mènerait.
