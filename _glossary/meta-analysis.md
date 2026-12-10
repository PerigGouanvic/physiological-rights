---
title: "Meta-analysis, systematic review"
short: "A systematic review gathers every study on a question by a method fixed in advance. A meta-analysis then combines their results into one estimate. The estimate is only as meaningful as the studies are alike."
match: ["meta-analys[ie]s", "meta-regressions?", "systematic reviews?", "Cochrane reviews?", "Cochrane", "pooled analys[ie]s"]
---
<figure class="tc-fig">
<svg class="dg" viewBox="0 0 340 194" role="img" aria-labelledby="dg-meta-analysis-t"><title id="dg-meta-analysis-t">Schematic forest plot: five trials and their pooled estimate</title><line x1="200" y1="8" x2="200" y2="160" class="dg-one"/><text x="4" y="24" class="dg-small">trial A</text><line x1="100" y1="20" x2="220" y2="20" class="dg-ci"/><circle cx="160" cy="20" r="4" class="dg-dot"/><text x="4" y="48" class="dg-small">trial B</text><line x1="130" y1="44" x2="190" y2="44" class="dg-ci"/><circle cx="160" cy="44" r="6" class="dg-dot"/><text x="4" y="72" class="dg-small">trial C</text><line x1="60" y1="68" x2="260" y2="68" class="dg-ci"/><circle cx="150" cy="68" r="3" class="dg-dot"/><text x="4" y="96" class="dg-small">trial D</text><line x1="140" y1="92" x2="215" y2="92" class="dg-ci"/><circle cx="178" cy="92" r="5" class="dg-dot"/><text x="4" y="120" class="dg-small">trial E</text><line x1="120" y1="116" x2="200" y2="116" class="dg-ci"/><circle cx="158" cy="116" r="4" class="dg-dot"/><text x="4" y="150" class="dg-strong">pooled</text><polygon points="150,146 165,138 180,146 165,154" class="dg-box dg-accent"/><text x="110" y="182" text-anchor="middle" class="dg-muted">favours the nutrient</text><text x="270" y="182" text-anchor="middle" class="dg-muted">favours placebo</text><text x="204" y="160" class="dg-muted">no effect</text></svg>
<figcaption>Schematic forest plot, not data. Each line is one trial's confidence interval; the larger the dot, the more weight the trial carries. The diamond is the pooled estimate, narrower than any single trial.</figcaption>
</figure>

A **systematic review** collects all the studies on a question, using a search and selection method stated in advance, and assesses how well each was conducted. A **meta-analysis** combines their numbers into a single estimate, giving larger trials more weight. Pooling many trials narrows the [confidence interval](/glossary/statistical-significance/): a small effect that no single trial could detect may become visible. **Cochrane** is an international network that publishes systematic reviews by a common method.

An example from this resource: a Cochrane review of vitamin D and mortality found that **"only vitamin D3 decreased mortality (4,153/37,817 (11.0%) vs 4,340/38,110 (11.4%); RR 0.94 (95% CI 0.91 to 0.98)"**.{% include cite.html id="bjelakovic-2014" ex="abstract" %} How to read that ratio is explained in [Hazard ratio, odds ratio, relative risk](/glossary/reading-a-ratio/).

### Pooling unlike with unlike

A meta-analysis assumes that its trials ask the same question. Heaney argued that, with nutrients, they often do not: **"systematic reviews and meta-analyses have commonly pooled studies using different doses and different starting values"**.{% include cite.html id="heaney-2014" ex="basal" %} He set out rules for pooling, **"six for systematic reviews and/or meta-analyses"**;{% include cite.html id="heaney-2014" ex="abstract" %} in his words, **"Basically, they boil down to ‘pool like with like.’"**{% include cite.html id="heaney-2014" ex="pooling" %} Disregarding them **"will inevitably bias the results toward the null"**.{% include cite.html id="heaney-2014" ex="null" %}

Splitting the pool can change the picture. In a meta-analysis of vitamin D trials and cancer deaths, the reduction found was **"largely attributable to interventions with daily dosing (as opposed to infrequent bolus dosing)"**.{% include cite.html id="keum-2019" ex="abstract" %} Statistics of heterogeneity (such as I²) measure how much trials disagree beyond chance. A low value does not show that the trials shared the same dose, form or [starting status](/glossary/baseline-status/).

### See also
- [Vitamin D](/rights/vitamin-d/)
- [Calibrated for Nothing](/critique/calibrated-for-nothing/)
- [Recognised When It Hinders](/critique/recognised-when-it-hinders/)
- [Bolus dose](/glossary/bolus-dose/), [Randomised controlled trial](/glossary/randomised-controlled-trial/), [Subgroup analysis](/glossary/subgroup-analysis/)
