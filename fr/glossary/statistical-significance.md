---
lang: fr
permalink: /fr/glossary/statistical-significance/
en_url: /glossary/statistical-significance/
layout: term
slug: statistical-significance
title: "Signification statistique, valeur p, résultat nul"
short: "On dit un résultat statistiquement significatif quand il aurait peu de chances de survenir par le seul hasard si l'intervention ne faisait rien. Un résultat non significatif n'a pas montré qu'il n'y a pas d'effet."
match: ['statistiquement significati(f|fs|ve|ves)', 'signification statistique', 'non significati(f|fs|ve|ves)', 'valeurs? p', 'intervalles? de confiance', 'résultats? nuls?', 'essais? nuls?', 'puissance (statistique|insuffisante)']
---
<figure class="tc-fig">
<svg class="dg" viewBox="0 0 340 214" role="img" aria-labelledby="dg-statistical-significance-t"><title id="dg-statistical-significance-t">Schéma : trois sortes de résultats d'essai par rapport à la ligne d'absence d'effet</title><line x1="170" y1="8" x2="170" y2="176" class="dg-one"/><text x="4" y="24" class="dg-strong">Résultat net</text><text x="336" y="24" text-anchor="end" class="dg-muted">reste d'un côté</text><line x1="80" y1="42" x2="150" y2="42" class="dg-ci"/><circle cx="115" cy="42" r="5" class="dg-dot"/><text x="4" y="84" class="dg-strong">Petit essai</text><text x="336" y="84" text-anchor="end" class="dg-muted">large : ne tranche pas</text><line x1="60" y1="102" x2="300" y2="102" class="dg-ci"/><circle cx="140" cy="102" r="5" class="dg-dot"/><text x="4" y="144" class="dg-strong">Grand essai</text><text x="336" y="144" text-anchor="end" class="dg-muted">étroit, près de la ligne</text><line x1="155" y1="162" x2="190" y2="162" class="dg-ci"/><circle cx="172" cy="162" r="5" class="dg-dot"/><text x="90" y="198" text-anchor="middle" class="dg-muted">moins fréquent</text><text x="170" y="198" text-anchor="middle" class="dg-muted">aucun effet</text><text x="252" y="198" text-anchor="middle" class="dg-muted">plus fréquent</text></svg>
<figcaption>Schéma, sans données. Le point est l'estimation, la ligne son intervalle de confiance à 95 %. Seul le premier résultat est significatif ; le deuxième dit peu de chose dans un sens ou dans l'autre ; le troisième rend un grand effet peu probable.</figcaption>
</figure>

On dit qu'un résultat d'essai est **statistiquement significatif** quand une différence de cette taille aurait peu de chances d'apparaître par le seul hasard si l'intervention n'avait aucun effet. L'étalon habituel est la **valeur p** : la probabilité de voir une différence au moins aussi grande que celle qu'on a trouvée, à supposer qu'il n'y en ait en vérité aucune. Par convention, une valeur p sous 0,05 compte comme significative. La valeur p n'est pas la probabilité que le traitement marche, et 0,05 est une convention.

Les mêmes données peuvent tomber d'un côté ou de l'autre de cette ligne. Dans l'essai BENDIP sur la benfotiamine, le critère principal **« différait significativement entre les groupes de traitement (p=0,033) dans la population PP (per protocole) »**, tandis que **« dans la population ITT (intention de traiter), l'amélioration du NSS était légèrement au-dessus du seuil de signification (p=0,055) »**.{% include cite.html id="stracke-2008" ex="abstract" %} Les deux analyses ne comptent pas les mêmes personnes (voir [essai contrôlé randomisé](/glossary/randomised-controlled-trial/)).

L'**intervalle de confiance** donne l'éventail des effets compatibles avec les données. Un résultat est significatif quand cet éventail exclut « aucun effet ». On montre comment le lire sur un rapport dans [Rapport de risques instantanés, rapport de cotes, risque relatif](/glossary/reading-a-ratio/).

### Résultats nuls et essais sans puissance {#null-results-and-underpowered-trials}

Un **résultat nul** est un résultat non significatif. Il peut vouloir dire qu'il n'y a pas d'effet, ou que l'essai manquait de **puissance** : trop petit, ou trop court, pour déceler un effet de taille plausible. Un essai de vitamine D avec calcium chez des femmes ménopausées en bonne santé **« n'a pas donné un risque significativement plus bas de cancer, tous types confondus, à 4 ans »**, avec un rapport de risques instantanés de **0,70 (IC à 95 %, 0,47 à 1,02)** :{% include cite.html id="lappe-2017" ex="abstract" %} un intervalle qui va d'une grande réduction à une légère augmentation.

L'absence de preuve n'est pas la preuve de l'absence. Heaney demandait qu'un essai nul soit rapporté **« non pas comme "le nutriment X n'a eu aucun effet sur le système Y", mais plutôt comme "le changement du statut du nutriment X, du niveau A au niveau B, n'a eu aucun effet sur l'issue Y" »**.{% include cite.html id="heaney-2014" ex="wording" %} [Médecine fondée sur les droits, médecine fondée sur les données probantes](/definitions/rights-based-vs-evidence-based/) soutient que les essais de nutriments sont souvent petits et sans puissance, et que l'absence de preuves qui en résulte sert ensuite de raison pour refuser la correction.

### Voir aussi {#see-also}
- [Calibré pour rien](/critique/calibrated-for-nothing/)
- [Vitamine D](/rights/vitamin-d/)
- [Thiamine (B1)](/rights/thiamine-b1/)
- [Rapport de risques instantanés, rapport de cotes, risque relatif](/glossary/reading-a-ratio/), [Risque absolu et risque relatif](/glossary/absolute-and-relative-risk/), [Analyse de sous-groupes](/glossary/subgroup-analysis/)
