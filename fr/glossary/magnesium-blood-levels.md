---
lang: fr
permalink: /fr/glossary/magnesium-blood-levels/
en_url: /glossary/magnesium-blood-levels/
layout: term
slug: magnesium-blood-levels
title: "Taux sanguins de magnésium, et les limites que fixent les laboratoires"
kicker: "Tableau de référence"
units: ["mmol/L", "mg/dL", "mEq/L", "mmol per litre"]
short: "Le test sanguin habituel du magnésium mesure le magnésium total du sérum, la partie liquide du sang. Les résultats viennent en millimoles par litre (mmol/L), en milligrammes par décilitre (mg/dL) ou en milliéquivalents par litre (mEq/L) ; 1 mmol/L fait 2,43 mg/dL ou 2 mEq/L. Cette entrée place les taux sériques sur une même échelle. Elle ne mesure pas le magnésium contenu dans l'os et les cellules."
names: ['serum magnesium', 'plasma magnesium', 'hypomagnesemia', 'hypomagnesaemia', 'magnesium', 'magnésium sérique', 'magnésium plasmatique', 'hypomagnésémie', 'magnésium']
scale: {max: 1.0, step: 0.2, dec: 1, unit: "mmol/L", unit2: "mg/dL", per: 0.4114, dec2: 1}
groups:
  - name: "Populations générales"
    rows:
      - label: "Garçons de 12 à 18 ans, États-Unis, 2021 à 2023"
        detail: "95 % du centre, de 0,70 à 0,90 mmol/L (1,70 à 2,19 mg/dL)"
        lo: 0.7
        hi: 0.9
        sid: jiao-2026
        ex: abstract
      - label: "Filles de 12 à 18 ans, même enquête"
        detail: "95 % du centre, de 0,68 à 0,90 mmol/L (1,64 à 2,18 mg/dL)"
        lo: 0.68
        hi: 0.9
        sid: jiao-2026
        ex: abstract
      - label: "Adultes de la Framingham Offspring Study"
        detail: "moyenne 1,88 mg/dL (0,77 mmol/L), âge moyen de 44 ans"
        v: 0.773
        sid: khan-2013-framingham
        ex: abstract
  - name: "Santé et grossesse"
    rows:
      - label: "Adultes de la Qatar Biobank, avec et sans syndrome métabolique"
        detail: "moyennes 0,81 mmol/L avec, 0,83 sans (1,97 et 2,02 mg/dL)"
        v: 0.81
        v2: 0.83
        sid: alsheikh-2025
        ex: abstract
      - label: "Adultes asiatiques, atteints de maladie rénale chronique et en bonne santé"
        detail: "moyennes 0,86 mmol/L avec la maladie, 0,90 sans (2,09 et 2,19 mg/dL)"
        v: 0.86
        v2: 0.9
        sid: khan-2026-ckd
        ex: abstract
      - label: "Femmes du Bangladesh, dans les trois derniers mois de grossesse et hors grossesse"
        detail: "moyennes 1,64 mg/dL enceintes, 1,94 non enceintes (0,67 et 0,80 mmol/L)"
        v: 0.675
        v2: 0.798
        sid: farzana-2026
        ex: abstract
  - name: "Médicaments contre l'acidité (inhibiteurs de la pompe à protons)"
    rows:
      - label: "Patients âgés en consultation externe à Kyoto, avec et sans le médicament"
        detail: "moyennes 2,1 mg/dL avec le médicament, 2,2 sans (0,86 et 0,91 mmol/L)"
        v: 0.864
        v2: 0.905
        sid: nakamura-2022
        ex: abstract
      - label: "Patients dont le magnésium a baissé sous le médicament, avant et après une fibre fermentescible (inuline)"
        detail: "0,60 mmol/L avant, 0,68 après (1,46 et 1,65 mg/dL), médicament poursuivi"
        v: 0.6
        v2: 0.68
        sid: hess-2016
        ex: abstract
      - label: "Témoins à qui l'on a donné la même fibre"
        detail: "0,84 mmol/L avant, 0,93 après (2,04 et 2,26 mg/dL)"
        v: 0.84
        v2: 0.93
        sid: hess-2016
        ex: abstract
      - label: "Patients en carence grave sous le médicament"
        detail: "moyenne 0,30 mEq/L (0,15 mmol/L, 0,36 mg/dL)"
        v: 0.15
        sid: hoorn-2010
        ex: abstract
  - name: "Laboratoires"
    rows:
      - label: "Les mêmes 221 échantillons, trois méthodes de mesure"
        detail: "moyennes 1,84, 1,85 et 1,86 mg/dL (0,76 à 0,77 mmol/L)"
        v: 0.757
        v2: 0.765
        sid: harahap-2025
        ex: abstract
      - label: "Limite inférieure de la normale employée par 41 établissements sur 43, 16 pays"
        detail: "de 0,58 à 0,78 mmol/L (1,41 à 1,90 mg/dL) ; les deux autres employaient 0,85"
        lo: 0.58
        hi: 0.78
        sid: rosanoff-2022
        ex: survey
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Les points sont des moyennes de groupe. Là où une ligne a deux points, le point creux est le plus haut des deux groupes nommés, ou le taux après la fibre ; pour les trois méthodes de mesure, les deux points sont la moyenne la plus basse et la plus haute. Un trait seul montre les 95 % d'individus du centre ou, à la dernière ligne, l'éventail des limites choisies par les établissements. Les études diffèrent par la population et la méthode : les points ne sont donc pas strictement comparables. Les lignes verticales marquent 0,2, 0,4, 0,6 et 0,8 mmol/L.</figcaption>
</figure>

### Ce que représente chaque seuil {#what-each-threshold-stands-for}

| mmol/L | mg/dL | Qui l'emploie, et pour quoi |
|---|---|---|
| 0,58 à 0,78 | 1,41 à 1,90 | Limites inférieures de l'intervalle de référence dans 41 des 43 établissements interrogés.{% include cite.html id="rosanoff-2022" ex="survey" %} |
| 0,70 | 1,7 | Définition habituelle de l'hypomagnésémie dans les études sur les inhibiteurs de la pompe à protons,{% include cite.html id="gommers-2022" ex="abstract" %} le diabète{% include cite.html id="peters-2013" ex="abstract" %} et la metformine.{% include cite.html id="xu-2025" ex="abstract" %} |
| 0,74 | 1,80 | Définition de l'hypomagnésémie dans une étude de 1990 sur des échantillons d'hôpital, qui comptait comme hautes les valeurs au-dessus de 0,99 mmol/L (2,41 mg/dL).{% include cite.html id="whang-1990" ex="abstract" %} |
| 0,75 à 0,95 | 1,82 à 2,31 | Intervalle de référence en usage selon une revue de 2016, dont les auteurs soutiennent qu'on peut manquer de magnésium à l'intérieur.{% include cite.html id="costello-2016" ex="abstract" %} |
| 0,85 | 2,07 | Limite inférieure proposée par le groupe MaGNet, parce que des valeurs plus basses sont associées à un risque plus élevé de plusieurs maladies.{% include cite.html id="rosanoff-2022" ex="conclusion,clmd" %} Aux États-Unis, en 2021 à 2023, 67,8 % des adultes étaient en dessous.{% include cite.html id="jiao-2026" ex="abstract" %} |
| 2,0 | 4,9 | Un taux de médicament, non de nutrition : atteint par 63 % des femmes après 11,5 heures de sulfate de magnésium injecté contre la prééclampsie.{% include cite.html id="brookfield-2021" ex="abstract" %} |

Le magnésium sérique bouge peu quand l'apport change. Dans un essai chez des adultes en surpoids ou obèses, 24 semaines de supplémentation l'ont relevé de 0,02 mmol/L par rapport au placebo, une différence qui n'atteignait pas la signification statistique, alors que le magnésium des urines montait nettement.{% include cite.html id="joris-2016" ex="abstract" %}

### Unités {#units}

- **mmol/L = mg/dL × 0,411.** Une millimole de magnésium pèse 24,3 mg. 1,7 mg/dL font 0,70 mmol/L.
- **1 mmol/L = 2 mEq/L**, parce que chaque ion magnésium porte deux charges. Le groupe MaGNet donne sa limite dans les trois unités : 0,85 mmol/L, 2,07 mg/dL, 1,7 mEq/L.{% include cite.html id="rosanoff-2022" ex="clmd" %}

Cette entrée décrit des groupes. Elle ne dit pas quel taux une personne donnée devrait viser, ni quelle dose l'y mènerait.
