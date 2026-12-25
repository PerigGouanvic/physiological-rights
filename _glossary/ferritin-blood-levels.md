---
title: "Ferritin blood levels, from teenage girls to Inuit hunters"
kicker: "Reference table"
units: ["µg/L", "ng/mL", "ug/L", "mcg/L", "micrograms/l", "microg/l", "nanograms per milliliter"]
short: "The blood test for ferritin measures the small amount of this iron-storing protein that circulates in the blood. Results come in micrograms per litre (µg/L) or nanograms per millilitre (ng/mL), which give the same number. This entry puts levels measured in different groups on one scale, then lists what each threshold stands for."
names: ["serum ferritin", "ferritin", "ferritine sérique", "ferritine"]
scale: {max: 250, step: 50, dec: 0, unit: "µg/L"}
groups:
  - name: "Men and women in general populations"
    rows:
      - label: "Men, Korea"
        detail: "median 98.8 µg/L (same number in ng/mL), ages 16 to 80, national survey"
        v: 98.82
        sid: shim-2017-ferritin
        ex: abstract
      - label: "Women, Korea"
        detail: "median 38.60 µg/L, same survey"
        v: 38.6
        sid: shim-2017-ferritin
        ex: abstract
      - label: "Women before menopause, Denmark"
        detail: "medians 37 and 40 µg/L, with and without antibodies to Helicobacter pylori"
        v: 37
        v2: 40
        sid: milman-2000
        ex: abstract
      - label: "Women after menopause, Denmark"
        detail: "medians 63 and 77 µg/L, with and without the same antibodies"
        v: 63
        v2: 77
        sid: milman-2000
        ex: abstract
      - label: "Women aged 70, Denmark"
        detail: "median 81 µg/L; 5% were below 20 and 5% above 273"
        v: 81
        sid: milman-1994
        ex: abstract
      - label: "Men aged 70, Denmark"
        detail: "median 114 µg/L; 5% were below 28 and 5% above 373"
        v: 114
        sid: milman-1994
        ex: abstract
  - name: "Diet and way of life"
    rows:
      - label: "Teenage girls eating no meat or fish, Sweden"
        detail: "estimated mean 10.9 µg/L (vegetarians and vegans)"
        v: 10.9
        sid: stubbendorff-2025
        ex: abstract
      - label: "Teenage girls eating all foods, Sweden"
        detail: "estimated mean 19.6 µg/L, same study"
        v: 19.6
        sid: stubbendorff-2025
        ex: abstract
      - label: "Women of an Inuit hunting district, Greenland"
        detail: "median 87 µg/L; individuals from 33 to 794"
        v: 87
        sid: milman-1992-inuit
        ex: abstract
      - label: "Men of the same district"
        detail: "median 211 µg/L; individuals from 30 to 1,040"
        v: 211
        sid: milman-1992-inuit
        ex: abstract
  - name: "Iron given, or absorbed in excess"
    rows:
      - label: "Anaemic patients who absorb iron poorly, before and four weeks after intravenous iron"
        detail: "means 28.5 µg/L before and 188.2 after"
        v: 28.5
        v2: 188.2
        sid: scalamonti-2026
        ex: abstract
      - label: "Women with inherited iron overload (HFE C282Y, two copies), before menopause"
        detail: "median 165 µg/L; individuals from 8 to 1,894"
        v: 165
        sid: barton-2025-hfe
        ex: abstract
  - name: "One blood sample, three laboratory methods"
    rows:
      - label: "A sample reading 20 µg/L with the Beckman method"
        detail: "16 µg/L with the Ortho method; 6 µg/L higher than Beckman with the Roche method"
        v: 20
        lo: 16
        hi: 26
        sid: choy-2022
        ex: abstract
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Dots are medians, except for the Swedish girls and the patients given iron, where they are means. Where a row has two dots, the hollow one is the group without antibodies, or the level after treatment. The line in the last row is the spread between laboratory methods; the spread between individuals is given in words, because in several groups it runs off the scale. Each group comes from a different study, population and assay, so the dots are not strictly comparable. Vertical lines mark 50, 100, 150 and 200 µg/L.</figcaption>
</figure>

### What each threshold stands for

| µg/L (= ng/mL) | Who uses it, and for what |
|---|---|
| 10 | Mean levels in normal subjects were 69 for men and 35 for women in one of the first studies of the test, in 1972; below 10, iron was already lacking for red cell production.{% include cite.html id="jacobs-1972" ex="abstract" %} |
| 12 | WHO cut-off for iron deficiency in children, from expert opinion.{% include cite.html id="mei-2021" ex="abstract" %} |
| 15 | WHO cut-off for iron deficiency in women, from expert opinion.{% include cite.html id="mei-2021" ex="abstract" %} In a trial of intravenous iron for fatigue in women without anaemia, the benefit was confined to those at or below this level.{% include cite.html id="krayenbuehl-2011" ex="abstract" %} |
| 25 | Level at which haemoglobin begins to fall in non-pregnant US women (25.2), a functional threshold; about 20 in young children.{% include cite.html id="mei-2021" ex="abstract" %} |
| 30 | American Society of Hematology, 2026: suggested threshold for diagnosing iron deficiency in adults, menstruating or not, in place of 15 (conditional recommendation, low-certainty evidence).{% include cite.html id="ash-2026-iron" ex="rec2,rec3" %} A usual diagnostic cut-off in people without inflammation.{% include cite.html id="auerbach-2025" ex="abstract" %} |
| 50 | Upper limit for entering the trials of iron for unexplained fatigue in women without anaemia.{% include cite.html id="vaucher-2012" ex="abstract" %}{% include cite.html id="krayenbuehl-2011" ex="abstract" %} As a test for iron deficiency it misses fewer cases than 30 (sensitivity 0.89 against 0.67) and gives more false alarms (specificity 0.86 against 0.96).{% include cite.html id="ash-2026-iron" ex="accuracy" %} |
| 70 | Recommended by one author for women with increased hair shedding, who adds that the level is not definitively established.{% include cite.html id="rushton-2002" ex="abstract" %} |
| 75 | Restless legs syndrome: oral iron possibly effective at or below this level.{% include cite.html id="allen-rls-2018" ex="abstract" %} |
| 100 | Chronic heart failure: definition of iron deficiency in a trial of intravenous iron, extended to 299 when transferrin saturation is below 20%.{% include cite.html id="anker-2009" ex="abstract" %} |
| 300 | Restless legs syndrome: below this level, intravenous ferric carboxymaltose is considered effective for moderate to severe cases.{% include cite.html id="allen-rls-2018" ex="abstract" %} |
| 1,000 | Men with two copies of HFE C282Y at or above this level reported more fatigue and more liver disease.{% include cite.html id="allen-2008-hfe" ex="abstract" %} |

The lower limit printed on a report is chosen by each laboratory. When the limits of 52 Dutch laboratories were applied to the same large set of results, between 11 and 53% of women before menopause were classed as low, depending on the laboratory.{% include cite.html id="kurstjens-2025" ex="abstract" %} Ferritin also rises with inflammation, whatever the iron stores.{% include cite.html id="dignass-2018" ex="acutephase" %}

### Units

- **1 µg/L = 1 ng/mL.** The two units give the same number, because a litre is a thousand millilitres and a microgram is a thousand nanograms.

This entry describes groups. It does not say what level any one person should aim for, or what dose would reach it.
