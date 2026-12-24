---
title: "Statistical significance, p-value, null result"
short: "A result is called statistically significant when it would be unlikely to arise by chance alone if the intervention did nothing. A result that is not significant has not shown that there is no effect."
match: ["statistically significant(ly)?", "statistical significance", "non-significant", "not significant", "p-values?", "confidence intervals?", "null results?", "null trials?", "underpowered"]
---
<figure class="tc-fig">
<svg class="dg" viewBox="0 0 340 214" role="img" aria-labelledby="dg-statistical-significance-t"><title id="dg-statistical-significance-t">Schematic: three kinds of trial result against the line of no effect</title><line x1="170" y1="8" x2="170" y2="176" class="dg-one"/><text x="4" y="24" class="dg-strong">Clear result</text><text x="336" y="24" text-anchor="end" class="dg-muted">stays on one side</text><line x1="80" y1="42" x2="150" y2="42" class="dg-ci"/><circle cx="115" cy="42" r="5" class="dg-dot"/><text x="4" y="84" class="dg-strong">Small trial</text><text x="336" y="84" text-anchor="end" class="dg-muted">wide: cannot tell</text><line x1="60" y1="102" x2="300" y2="102" class="dg-ci"/><circle cx="140" cy="102" r="5" class="dg-dot"/><text x="4" y="144" class="dg-strong">Large trial</text><text x="336" y="144" text-anchor="end" class="dg-muted">narrow, near the line</text><line x1="155" y1="162" x2="190" y2="162" class="dg-ci"/><circle cx="172" cy="162" r="5" class="dg-dot"/><text x="90" y="198" text-anchor="middle" class="dg-muted">fewer events</text><text x="170" y="198" text-anchor="middle" class="dg-muted">no effect</text><text x="252" y="198" text-anchor="middle" class="dg-muted">more events</text></svg>
<figcaption>Schematic, not data. The dot is the estimate, the line its 95% confidence interval. Only the first result is significant; the second says little either way; the third makes a large effect unlikely.</figcaption>
</figure>

A trial result is called **statistically significant** when a difference of that size would be unlikely to appear by chance alone if the intervention had no effect at all. The usual yardstick is the **p-value**: the probability of seeing a difference at least as large as the one found, supposing there were truly none. By convention, a p-value below 0.05 counts as significant. The p-value is not the probability that the treatment works, and 0.05 is a convention.

The same data can fall on either side of that line. In the BENDIP trial of benfotiamine, the primary outcome **"differed significantly between the treatment groups (p=0.033) in the PP (per protocol) population"**, while **"In the ITT (intention to treat) population, the improvement of NSS was slightly above significance (p=0.055)"**.{% include cite.html id="stracke-2008" ex="abstract" %} The two analyses count different people (see [randomised controlled trial](/glossary/randomised-controlled-trial/)).

The **confidence interval** gives the range of effects compatible with the data. A result is significant when that range excludes "no effect". How to read it on a ratio is shown in [Hazard ratio, odds ratio, relative risk](/glossary/reading-a-ratio/).

### Null results and underpowered trials

A **null result** is one that is not significant. It can mean that there is no effect, or that the trial was **underpowered**: too small, or too short, to detect an effect of plausible size. A trial of vitamin D with calcium in healthy postmenopausal women **"did not result in a significantly lower risk of all-type cancer at 4 years"**, with a hazard ratio of **0.70 (95% CI, 0.47 to 1.02)**:{% include cite.html id="lappe-2017" ex="abstract" %} an interval that runs from a large reduction to a slight increase.

Absence of evidence is not evidence of absence. Heaney asked that a null trial be reported **"not as ‘nutrient X had no effect on system Y,’ but, instead as, ‘change in status of nutrient X from level A to level B had no effect on outcome Y.’"**{% include cite.html id="heaney-2014" ex="wording" %} [Rights-Based Medicine vs Evidence-Based Medicine](/definitions/rights-based-vs-evidence-based/) argues that nutrient trials are often small and underpowered, and that the resulting absence of evidence is then used as a reason to withhold correction.

### See also
- [Calibrated for Nothing](/critique/calibrated-for-nothing/)
- [Vitamin D](/rights/vitamin-d/)
- [Thiamine (B1)](/rights/thiamine-b1/)
- [Hazard ratio, odds ratio, relative risk](/glossary/reading-a-ratio/), [Absolute and relative risk](/glossary/absolute-and-relative-risk/), [Subgroup analysis](/glossary/subgroup-analysis/)
