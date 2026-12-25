---
title: "Magnesium blood levels, and the limits laboratories set"
kicker: "Reference table"
units: ["mmol/L", "mg/dL", "mEq/L", "mmol per litre"]
short: "The usual blood test for magnesium measures the total magnesium in serum, the liquid part of the blood. Results come in millimoles per litre (mmol/L), milligrams per decilitre (mg/dL) or milliequivalents per litre (mEq/L); 1 mmol/L is 2.43 mg/dL or 2 mEq/L. This entry places serum levels on one scale. It does not measure the magnesium held in bone and cells."
names: ["serum magnesium", "plasma magnesium", "hypomagnesemia", "hypomagnesaemia", "magnesium", "magnésium sérique", "magnésium plasmatique", "hypomagnésémie", "magnésium"]
scale: {max: 1.0, step: 0.2, dec: 1, unit: "mmol/L", unit2: "mg/dL", per: 0.4114, dec2: 1}
groups:
  - name: "General populations"
    rows:
      - label: "Boys aged 12 to 18, United States, 2021 to 2023"
        detail: "middle 95% from 0.70 to 0.90 mmol/L (1.70 to 2.19 mg/dL)"
        lo: 0.7
        hi: 0.9
        sid: jiao-2026
        ex: abstract
      - label: "Girls aged 12 to 18, same survey"
        detail: "middle 95% from 0.68 to 0.90 mmol/L (1.64 to 2.18 mg/dL)"
        lo: 0.68
        hi: 0.9
        sid: jiao-2026
        ex: abstract
      - label: "Adults of the Framingham Offspring Study"
        detail: "mean 1.88 mg/dL (0.77 mmol/L), mean age 44"
        v: 0.773
        sid: khan-2013-framingham
        ex: abstract
  - name: "Health and pregnancy"
    rows:
      - label: "Adults in the Qatar Biobank, with and without metabolic syndrome"
        detail: "means 0.81 mmol/L with, 0.83 without (1.97 and 2.02 mg/dL)"
        v: 0.81
        v2: 0.83
        sid: alsheikh-2025
        ex: abstract
      - label: "Asian adults, with chronic kidney disease and healthy"
        detail: "means 0.86 mmol/L with the disease, 0.90 without (2.09 and 2.19 mg/dL)"
        v: 0.86
        v2: 0.9
        sid: khan-2026-ckd
        ex: abstract
      - label: "Women in Bangladesh, in the last three months of pregnancy and not pregnant"
        detail: "means 1.64 mg/dL pregnant, 1.94 not pregnant (0.67 and 0.80 mmol/L)"
        v: 0.675
        v2: 0.798
        sid: farzana-2026
        ex: abstract
  - name: "Acid-suppressing drugs (proton pump inhibitors)"
    rows:
      - label: "Older outpatients in Kyoto, taking the drug and not"
        detail: "means 2.1 mg/dL with the drug, 2.2 without (0.86 and 0.91 mmol/L)"
        v: 0.864
        v2: 0.905
        sid: nakamura-2022
        ex: abstract
      - label: "Patients whose magnesium fell on the drug, before and after a fermentable fibre (inulin)"
        detail: "0.60 mmol/L before, 0.68 after (1.46 and 1.65 mg/dL), drug continued"
        v: 0.6
        v2: 0.68
        sid: hess-2016
        ex: abstract
      - label: "Controls given the same fibre"
        detail: "0.84 mmol/L before, 0.93 after (2.04 and 2.26 mg/dL)"
        v: 0.84
        v2: 0.93
        sid: hess-2016
        ex: abstract
      - label: "Patients with severe deficiency on the drug"
        detail: "mean 0.30 mEq/L (0.15 mmol/L, 0.36 mg/dL)"
        v: 0.15
        sid: hoorn-2010
        ex: abstract
  - name: "Laboratories"
    rows:
      - label: "Same 221 samples, three measuring methods"
        detail: "means 1.84, 1.85 and 1.86 mg/dL (0.76 to 0.77 mmol/L)"
        v: 0.757
        v2: 0.765
        sid: harahap-2025
        ex: abstract
      - label: "Lower limit of normal used by 41 of 43 institutions, 16 countries"
        detail: "from 0.58 to 0.78 mmol/L (1.41 to 1.90 mg/dL); the other two used 0.85"
        lo: 0.58
        hi: 0.78
        sid: rosanoff-2022
        ex: survey
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Dots are group averages. Where a row has two dots, the hollow one is the higher of the two groups named, or the level after the fibre; for the three measuring methods, the two dots are the lowest and the highest mean. A line alone shows the middle 95% of individuals, or, in the last row, the range of limits chosen by institutions. The studies differ in population and method, so the dots are not strictly comparable. Vertical lines mark 0.2, 0.4, 0.6 and 0.8 mmol/L.</figcaption>
</figure>

### What each threshold stands for

| mmol/L | mg/dL | Who uses it, and for what |
|---|---|---|
| 0.58 to 0.78 | 1.41 to 1.90 | Lower limits of the reference range in 41 of 43 institutions surveyed.{% include cite.html id="rosanoff-2022" ex="survey" %} |
| 0.70 | 1.7 | Usual definition of hypomagnesaemia in studies of proton pump inhibitors,{% include cite.html id="gommers-2022" ex="abstract" %} diabetes{% include cite.html id="peters-2013" ex="abstract" %} and metformin.{% include cite.html id="xu-2025" ex="abstract" %} |
| 0.74 | 1.80 | Definition of hypomagnesaemia in a 1990 study of hospital samples, which counted values above 0.99 mmol/L (2.41 mg/dL) as high.{% include cite.html id="whang-1990" ex="abstract" %} |
| 0.75 to 0.95 | 1.82 to 2.31 | Reference interval in current use according to a 2016 review, whose authors argue that a person can lack magnesium inside it.{% include cite.html id="costello-2016" ex="abstract" %} |
| 0.85 | 2.07 | Lower limit proposed by the MaGNet group, because lower values are associated with a higher risk of several diseases.{% include cite.html id="rosanoff-2022" ex="conclusion,clmd" %} In the United States in 2021 to 2023, 67.8% of adults were below it.{% include cite.html id="jiao-2026" ex="abstract" %} |
| 2.0 | 4.9 | A drug level, not a nutritional one: reached by 63% of women after 11.5 hours of magnesium sulfate injected for pre-eclampsia.{% include cite.html id="brookfield-2021" ex="abstract" %} |

Serum magnesium moves little when intake changes. In a trial in overweight and obese adults, 24 weeks of supplementation raised it by 0.02 mmol/L compared with placebo, a difference that did not reach statistical significance, while magnesium in the urine rose clearly.{% include cite.html id="joris-2016" ex="abstract" %}

### Units

- **mmol/L = mg/dL × 0.411.** A millimole of magnesium weighs 24.3 mg. 1.7 mg/dL is 0.70 mmol/L.
- **1 mmol/L = 2 mEq/L**, because each magnesium ion carries two charges. The MaGNet group gives its limit in all three units: 0.85 mmol/L, 2.07 mg/dL, 1.7 mEq/L.{% include cite.html id="rosanoff-2022" ex="clmd" %}

This entry describes groups. It does not say what level any one person should aim for, or what dose would reach it.
