---
title: "Vitamin B12 blood levels, and what a low value means"
kicker: "Reference table"
short: "The usual blood test measures total vitamin B12 (cobalamin) in serum or plasma. Results come in picomoles per litre (pmol/L) or picograms per millilitre (pg/mL); multiply pg/mL by 0.738 to get pmol/L. This entry places the levels measured in different groups on one scale and lists what each threshold stands for. The same value can be read differently once methylmalonic acid is measured, as a section below shows."
units: ["pmol/L", "pg/mL"]
names: ["vitamin B12", "vitamin B-12", "serum B12", "B12", "B-12", "cobalamin", "vitamine B12", "B12 sérique", "cobalamine"]
scale: {max: 800, step: 200, dec: 0, unit: "pmol/L", unit2: "pg/mL", per: 0.738, dec2: 0}
groups:
  - name: "Diet"
    rows:
      - label: "British men eating meat"
        detail: "mean 281 pmol/L (381 pg/mL)"
        v: 281
        sid: gilsing-2010
        ex: abstract
      - label: "British vegetarian men"
        detail: "mean 182 pmol/L (247 pg/mL)"
        v: 182
        sid: gilsing-2010
        ex: abstract
      - label: "British vegan men"
        detail: "mean 122 pmol/L (165 pg/mL)"
        v: 122
        sid: gilsing-2010
        ex: abstract
      - label: "Long-term raw vegans"
        detail: "mean 193 pmol/L (262 pg/mL), individuals from 35 to 408"
        v: 193
        lo: 35
        hi: 408
        sid: rauma-1995
        ex: abstract
      - label: "Omnivores matched to them"
        detail: "mean 311 pmol/L (421 pg/mL), individuals from 131 to 482"
        v: 311
        lo: 131
        hi: 482
        sid: rauma-1995
        ex: abstract
      - label: "Norwegian vegans and vegetarians"
        detail: "median 357 pmol/L (484 pg/mL); the survey also recorded their B12 supplements"
        v: 357
        sid: henjum-2023
        ex: abstract
  - name: "Populations"
    rows:
      - label: "Norwegian adults"
        detail: "mean 328 pmol/L (444 pg/mL); 95% of people between 133 and 595"
        v: 328
        lo: 133
        hi: 595
        sid: schwettmann-2015
        ex: abstract
      - label: "Women in Shanghai planning a pregnancy"
        detail: "geometric mean 353 pmol/L (478 pg/mL)"
        v: 353
        sid: li-2022-shanghai
        ex: abstract
      - label: "Their partners"
        detail: "geometric mean 277 pmol/L (375 pg/mL)"
        v: 277
        sid: li-2022-shanghai
        ex: abstract
      - label: "Adults in Bangladesh"
        detail: "means 256 pmol/L in women, 281 in men (347 and 381 pg/mL)"
        v: 256
        v2: 281
        sid: gamble-2005
        ex: abstract
      - label: "Schoolchildren in rural Kenya"
        detail: "mean 193.6 pmol/L (262 pg/mL)"
        v: 193.6
        sid: mclean-2007
        ex: abstract
      - label: "Healthy Nigerian adolescents"
        detail: "mean 615 pmol/L (833 pg/mL), published in 1986"
        v: 615
        sid: osifo-1986
        ex: abstract
  - name: "Before and after vitamin B12"
    rows:
      - label: "Vegetarian women in India, 500 µg by mouth every other day"
        detail: "125 pmol/L before, 215 after two weeks (169 and 291 pg/mL)"
        v: 125
        v2: 215
        sid: yajnik-2007
        ex: abstract
      - label: "Patients with B12 deficiency, treated by mouth"
        detail: "93 pg/mL before, 1,005 after four months (69 and 742 pmol/L)"
        v: 68.6
        v2: 741.7
        sid: kuzminski-1998
        ex: abstract
      - label: "Patients with B12 deficiency, treated by injection"
        detail: "95 pg/mL before, 325 after four months (70 and 240 pmol/L)"
        v: 70.1
        v2: 239.9
        sid: kuzminski-1998
        ex: abstract
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Dots are group averages: means, geometric means or medians, as each row says. Where a row has two dots, the hollow one is the higher value: after treatment, or men in the Bangladesh row. A line without a second dot shows the spread between individuals, or the central 95% of them for the Norwegian adults. Studies, populations and assays differ, so the dots are not strictly comparable with one another. Vertical lines mark 200, 400 and 600 pmol/L.</figcaption>
</figure>

### What each threshold stands for

| pmol/L | pg/mL | Who uses it, and for what |
|---|---|---|
| 118 | 160 | Deficiency in the British study of vegetarian and vegan men.{% include cite.html id="gilsing-2010" ex="abstract" %} |
| 126 | 171 | Below this, methylmalonic acid was highest in US adults: a statistical break in the curve that links the two measurements.{% include cite.html id="bailey-2013-b12" ex="abstract" %} |
| 148 to 150 | 200 to 203 | The most common definition of deficiency in surveys and trials.{% include cite.html id="allen-2009-b12" ex="abstract" %}{% include cite.html id="macfarlane-2011" ex="abstract" %}{% include cite.html id="de-jager-2010" ex="abstract" %}{% include cite.html id="aroda-2016" ex="abstract" %} It is also the lower limit of a laboratory range of 200 to 900 pg/mL.{% include cite.html id="kuzminski-1998" ex="abstract" %} |
| 220 to 221 | 298 to 300 | Upper limit of the "marginal" or "low" zone that starts at 148 or 150.{% include cite.html id="allen-2009-b12" ex="abstract" %}{% include cite.html id="de-jager-2010" ex="abstract" %}{% include cite.html id="aroda-2016" ex="abstract" %} |
| 258 | 350 | Screening limit in the Framingham study of older people.{% include cite.html id="lindenbaum-1994" ex="abstract" %} Another group, studying older people of several ethnic origins, found that extending suspicion of deficiency to the zone from 140 to 258 had more disadvantages than advantages.{% include cite.html id="carmel-1999" ex="abstract" %} |
| 287 | 389 | Above this, US adults "likely had adequate vitamin B-12 status", judged by methylmalonic acid.{% include cite.html id="bailey-2013-b12" ex="abstract" %} |
| 308 | 417 | Older people in the lowest third, below this value, lost brain volume faster in an observational study.{% include cite.html id="vogiatzoglou-2008" ex="abstract" %} |

A laboratory limit, a deficiency cut-off and a level linked to a function answer different questions. The laboratory matters too: on the same 69 samples, one analyser read on average 122 pg/mL (90 pmol/L) lower than the comparison.{% include cite.html id="ispir-2015" ex="abstract" %} In another comparison of four platforms, applying 148 pmol/L to all of them classified people differently depending on the method.{% include cite.html id="madenci-2026" ex="abstract" %}

### The same value, read with methylmalonic acid

Methylmalonic acid (MMA) builds up when a reaction that depends on vitamin B12 slows down. Serum B12 says how much of the vitamin is in the blood; MMA says something about whether cells are able to use it. The two do not always agree.

- **Between 126 and 287 pmol/L** (171 to 389 pg/mL), where a third of US adults fell, B12 status "was difficult to interpret" from serum B12 alone.{% include cite.html id="bailey-2013-b12" ex="abstract" %} A value of 200 pmol/L with a normal MMA and the same value with a high MMA are two different results.
- **Below 258 pmol/L**, 40.5% of older people in Framingham had a low serum B12, but only 11.3% of the whole group combined it with a markedly raised MMA.{% include cite.html id="lindenbaum-1994" ex="abstract" %}
- **Below 118 pmol/L**, 32% of 22 British men had both MMA above 750 nmol/L and homocysteine above 15 µmol/L.{% include cite.html id="gilsing-2010" ex="mma" %}
- **With treatment**, MMA fell from 3,850 to 169 nmol/L in the deficient patients treated by mouth.{% include cite.html id="kuzminski-1998" ex="abstract" %}

The limit for a raised MMA also varies: above 210 nmol/L in a US survey, set in people with enough B12 and normal creatinine,{% include cite.html id="morris-2007" ex="abstract" %} 260 nmol/L in a dose-finding trial,{% include cite.html id="eussen-2005" ex="abstract" %} 271 nmol/L in a treatment trial.{% include cite.html id="kuzminski-1998" ex="abstract" %} See also [functional tests](/glossary/functional-tests/).

### Units

- **pmol/L = pg/mL × 0.738**, from the molar mass of cyanocobalamin (1,355 g/mol). 200 pg/mL is 148 pmol/L. One trial gives the same conversion: 100 to 300 pmol/L is 135 to 406 pg/mL.{% include cite.html id="eussen-2005" ex="abstract" %}
- pg/mL and ng/L are the same unit.
- Methylmalonic acid is reported in nmol/L or µmol/L: 0.27 µmol/L is 270 nmol/L.

This entry describes groups. It does not say what level any one person should aim for, or what dose would reach it.
