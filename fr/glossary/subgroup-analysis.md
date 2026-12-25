---
lang: fr
permalink: /fr/glossary/subgroup-analysis/
en_url: /glossary/subgroup-analysis/
layout: term
slug: subgroup-analysis
title: "Analyse de sous-groupes, analyse a posteriori"
short: "Un regard sur le résultat d'un essai dans une partie de ses participants, par exemple ceux qui partaient carencés. Prévue d'avance, elle met une hypothèse à l'épreuve ; décidée après avoir vu les données (a posteriori), elle ne fait qu'en suggérer une."
levels: vitamin-d-blood-levels
match: ['analyses? (de|en) sous-groupes?', 'sous-groupes?', 'a posteriori', 'post hoc', 'post-hoc', 'analyses? exploratoires?', 'prédéfinie?s?', 'préspécifiée?s?']
---
<figure class="tc-fig">
<svg class="dg" viewBox="0 0 340 214" role="img" aria-labelledby="dg-subgroup-analysis-t"><title id="dg-subgroup-analysis-t">Schéma : le résultat d'un essai entier partagé en deux sous-groupes</title><line x1="200" y1="8" x2="200" y2="176" class="dg-one"/><text x="4" y="24" class="dg-strong">Essai entier</text><text x="336" y="24" text-anchor="end" class="dg-muted">coupe la ligne</text><line x1="150" y1="42" x2="215" y2="42" class="dg-ci"/><circle cx="182" cy="42" r="5" class="dg-dot"/><text x="4" y="84" class="dg-strong">Bas au départ</text><text x="336" y="84" text-anchor="end" class="dg-muted">moins de gens</text><line x1="50" y1="102" x2="185" y2="102" class="dg-ci"/><circle cx="115" cy="102" r="5" class="dg-dot"/><text x="4" y="144" class="dg-strong">Haut au départ</text><text x="336" y="144" text-anchor="end" class="dg-muted">moins de gens</text><line x1="160" y1="162" x2="250" y2="162" class="dg-ci"/><circle cx="204" cy="162" r="5" class="dg-dot"/><text x="110" y="198" text-anchor="middle" class="dg-muted">moins fréquent</text><text x="200" y="198" text-anchor="middle" class="dg-muted">aucun effet</text><text x="280" y="198" text-anchor="middle" class="dg-muted">plus fréquent</text></svg>
<figcaption>Schéma, sans données. Un effet limité à un sous-groupe peut se diluer dans la moyenne de l'essai entier. Chaque sous-groupe est plus petit, son intervalle est donc plus large, et les trouvailles dues au hasard deviennent plus probables à mesure qu'on multiplie les partages.</figcaption>
</figure>

Une **analyse de sous-groupes** regarde le résultat d'un essai dans une partie de ses participants : les femmes et les hommes, les plus vieux et les plus jeunes, ceux qui partaient bas et ceux qui partaient haut. Quand le partage est inscrit dans le protocole avant qu'on voie les données, il est **prédéfini**. Quand on le choisit après coup, il est **a posteriori** (*post hoc*), et les auteurs disent d'ordinaire l'analyse **exploratoire**.

Deux raisons d'être prudent. Chaque sous-groupe est plus petit que l'essai, et son [intervalle de confiance](/glossary/statistical-significance/) est donc plus large. Et plus on partage un essai de façons différentes, plus il devient probable qu'un partage montre une différence par le seul hasard. On lit donc les résultats de sous-groupes comme des hypothèses pour l'essai suivant.

Pour les nutriments, il y a une raison de regarder quand même. Heaney a écrit que **« faire la moyenne des résultats sur tout un groupe d'intervention brouillera souvent, si elle ne le masque pas tout à fait, un effet réel sous-jacent »** :{% include cite.html id="heaney-2014" ex="averaging" %} l'effet peut se trouver chez ceux qui partaient carencés (voir [statut de départ](/glossary/baseline-status/)).

### Exemples sur ce site {#examples-on-this-resource}

- VITAL : **« Dans une analyse qui excluait 1 et 2 ans de suivi, et qui n'était pas prévue au protocole, la mortalité par cancer était significativement réduite dans les deux cas (HR=0,79 [0,63–0,99] et HR=0,75 [0,59–0,96], respectivement). »**{% include cite.html id="manson-2019" ex="cancerdeath" %}
- D-Health, avec une dose mensuelle : **« Les estimations ponctuelles et les analyses exploratoires excluant le début du suivi concordaient avec une augmentation du risque de décès par cancer. »**{% include cite.html id="neale-2022" ex="abstract" %} Le même genre d'analyse a pointé dans des directions opposées dans deux essais.
- Infections respiratoires : dans une méta-analyse sur données individuelles, chez les personnes qui recevaient des doses quotidiennes ou hebdomadaires sans bolus, la protection était **« plus forte chez celles dont la 25-hydroxyvitamine D de départ était <25 nmol/L (rapport de cotes ajusté 0,30, 0,17 à 0,53) »**.{% include cite.html id="martineau-2017" ex="abstract" %} Dans une méta-analyse postérieure, sur données agrégées, **« aucun effet significatif de la supplémentation en vitamine D sur le risque d'avoir une ou plusieurs IRA n'a été observé dans aucun des sous-groupes définis par la concentration de départ de 25(OH)D »**.{% include cite.html id="jolliffe-2021" ex="abstract" %} La [page sur la vitamine D](/rights/vitamin-d/) consigne les deux résultats.

### Voir aussi {#see-also}
- [Vitamine D](/rights/vitamin-d/)
- [Metformine](/drugs/metformin/)
- [Calibré pour rien](/critique/calibrated-for-nothing/)
- [Statut de départ](/glossary/baseline-status/), [Signification statistique](/glossary/statistical-significance/), [Méta-analyse](/glossary/meta-analysis/)
