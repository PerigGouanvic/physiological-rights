---
lang: fr
permalink: /fr/glossary/meta-analysis/
en_url: /glossary/meta-analysis/
layout: term
slug: meta-analysis
title: "Méta-analyse, revue systématique"
short: "Une revue systématique réunit toutes les études sur une question selon une méthode fixée d'avance. Une méta-analyse combine ensuite leurs résultats en une seule estimation. L'estimation n'a de sens que dans la mesure où les études se ressemblent."
match: ['méta-analys(e|es|ée?s?)', 'méta-régressions?', 'revues? systématiques?', 'revues? Cochrane', 'Cochrane', 'analyses? groupées?']
---
<figure class="tc-fig">
<svg class="dg" viewBox="0 0 340 194" role="img" aria-labelledby="dg-meta-analysis-t"><title id="dg-meta-analysis-t">Graphique en forêt schématique : cinq essais et leur estimation groupée</title><line x1="200" y1="8" x2="200" y2="160" class="dg-one"/><text x="4" y="24" class="dg-small">essai A</text><line x1="100" y1="20" x2="220" y2="20" class="dg-ci"/><circle cx="160" cy="20" r="4" class="dg-dot"/><text x="4" y="48" class="dg-small">essai B</text><line x1="130" y1="44" x2="190" y2="44" class="dg-ci"/><circle cx="160" cy="44" r="6" class="dg-dot"/><text x="4" y="72" class="dg-small">essai C</text><line x1="60" y1="68" x2="260" y2="68" class="dg-ci"/><circle cx="150" cy="68" r="3" class="dg-dot"/><text x="4" y="96" class="dg-small">essai D</text><line x1="140" y1="92" x2="215" y2="92" class="dg-ci"/><circle cx="178" cy="92" r="5" class="dg-dot"/><text x="4" y="120" class="dg-small">essai E</text><line x1="120" y1="116" x2="200" y2="116" class="dg-ci"/><circle cx="158" cy="116" r="4" class="dg-dot"/><text x="4" y="150" class="dg-strong">groupée</text><polygon points="150,146 165,138 180,146 165,154" class="dg-box dg-accent"/><text x="110" y="182" text-anchor="middle" class="dg-muted">favorise le nutriment</text><text x="270" y="182" text-anchor="middle" class="dg-muted">favorise le placebo</text><text x="204" y="160" class="dg-muted">aucun effet</text></svg>
<figcaption>Graphique en forêt schématique, sans données. Chaque ligne est l'intervalle de confiance d'un essai ; plus le point est gros, plus l'essai pèse. Le losange est l'estimation groupée, plus étroite que n'importe quel essai seul.</figcaption>
</figure>

Une **revue systématique** réunit toutes les études sur une question, par une méthode de recherche et de sélection énoncée d'avance, et évalue la qualité de chacune. Une **méta-analyse** combine leurs chiffres en une seule estimation, en donnant plus de poids aux grands essais. Regrouper beaucoup d'essais resserre l'[intervalle de confiance](/glossary/statistical-significance/) : un petit effet qu'aucun essai seul ne pouvait déceler peut devenir visible. **Cochrane** est un réseau international qui publie des revues systématiques selon une méthode commune.

Un exemple tiré de ce site : une revue Cochrane sur la vitamine D et la mortalité a trouvé que **« seule la vitamine D3 a réduit la mortalité (4 153/37 817 (11,0 %) contre 4 340/38 110 (11,4 %) ; RR 0,94 (IC à 95 % 0,91 à 0,98) »**.{% include cite.html id="bjelakovic-2014" ex="abstract" %} On explique comment lire ce rapport dans [Rapport de risques instantanés, rapport de cotes, risque relatif](/glossary/reading-a-ratio/).

### Mélanger ce qui ne se ressemble pas {#pooling-unlike-with-unlike}

Une méta-analyse suppose que ses essais posent la même question. Heaney soutenait qu'avec les nutriments, souvent, ils ne le font pas : **« les revues systématiques et les méta-analyses ont couramment regroupé des études à doses différentes et à valeurs de départ différentes »**.{% include cite.html id="heaney-2014" ex="basal" %} Il a énoncé des règles pour regrouper, **« six pour les revues systématiques et/ou les méta-analyses »** ;{% include cite.html id="heaney-2014" ex="abstract" %} selon ses mots, **« au fond, elles se résument à "ne regrouper que ce qui se ressemble" »**.{% include cite.html id="heaney-2014" ex="pooling" %} Les négliger **« biaisera inévitablement les résultats vers le nul »**.{% include cite.html id="heaney-2014" ex="null" %}

Séparer le groupe peut changer le tableau. Dans une méta-analyse d'essais de vitamine D et de décès par cancer, la réduction trouvée était **« largement attribuable aux interventions à dose quotidienne (par opposition aux bolus espacés) »**.{% include cite.html id="keum-2019" ex="abstract" %} Les statistiques d'hétérogénéité (comme I²) mesurent à quel point les essais se contredisent au-delà du hasard. Une valeur basse ne montre pas que les essais avaient la même dose, la même forme ou le même [statut de départ](/glossary/baseline-status/).

### Voir aussi {#see-also}
- [Vitamine D](/rights/vitamin-d/)
- [Calibré pour rien](/critique/calibrated-for-nothing/)
- [Reconnu quand il gêne](/critique/recognised-when-it-hinders/)
- [Dose bolus](/glossary/bolus-dose/), [Essai contrôlé randomisé](/glossary/randomised-controlled-trial/), [Analyse de sous-groupes](/glossary/subgroup-analysis/)
