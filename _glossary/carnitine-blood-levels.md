---
title: "Carnitine blood levels, from ordinary blood to depletion"
kicker: "Reference table"
short: "The blood test for carnitine usually reports free carnitine, in serum or plasma, in micromoles per litre (µmol/L). This entry places the levels measured in different groups on one scale and lists what each threshold stands for. About 95% of the body's carnitine is in the muscles, so a level describes what is in transit in the blood and can stay normal while the store is low."
units: ["µmol/L"]
names: ["free carnitine", "carnitine"]
scale: {max: 70, step: 10, dec: 0, unit: "µmol/L", unit2: "mg/L", per: 6.2, dec2: 1}
groups:
  - name: "Untreated, or taking carnitine by mouth"
    rows:
      - label: "Adults in Sweden, before a course of an unrelated antibiotic"
        detail: "free carnitine 40.0 µmol/L in serum"
        v: 40.0
        sid: abrahamsson-1995b
        ex: abstract
      - label: "Adults with impaired glucose tolerance, before and after 36 days of 2 g a day"
        detail: "free carnitine 40.8 and 50.5 µmol/L in plasma"
        v: 40.8
        v2: 50.5
        sid: bruls-2019
        ex: plasma
      - label: "Volunteers in an exercise study, before and after one or two weeks of 6 g a day"
        detail: "free carnitine 44.1 and 66.1 µmol/L in serum"
        v: 44.1
        v2: 66.1
        sid: vukovich-1994
        ex: abstract
      - label: "Children and adolescents with type 1 diabetes"
        detail: "free carnitine 20.0 µmol/L in plasma, lower than in the control group"
        v: 20.0
        sid: mamoulakis-2004
        ex: abstract
  - name: "On an antibiotic that releases pivalic acid"
    rows:
      - label: "Adults, before and after 7 days of pivmecillinam"
        detail: "free carnitine 44.6 and 12.9 µmol/L in serum"
        v: 12.9
        v2: 44.6
        sid: abrahamsson-1995b
        ex: abstract
      - label: "Healthy volunteers, before and after 54 days"
        detail: "35.0 and 3.5 µmol/L in serum"
        v: 3.5
        v2: 35.0
        sid: abrahamsson-1996
        ex: abstract
      - label: "One girl of six with a muscular dystrophy, before and after 3 days"
        detail: "free carnitine 29.0 and 6.2 µmol/L in serum"
        v: 6.2
        v2: 29.0
        sid: ito-2017
        ex: abstract
      - label: "Six children treated for more than a year, who could not fast normally"
        detail: "free carnitine 0.7 to 2.6 µmol/L in serum"
        lo: 0.7
        hi: 2.6
        sid: holme-1992
        ex: abstract
  - name: "Without the carnitine transporter"
    rows:
      - label: "The boy who later received a heart transplant, at three weeks"
        detail: "free carnitine 12 µmol/L in serum, reference range 12 to 46"
        v: 12
        sid: grunert-2020
        ex: table
      - label: "His sister, at one month"
        detail: "free carnitine 3.76 µmol/L in serum, reference range 15 to 68"
        v: 3.76
        sid: grunert-2020
        ex: table
      - label: "Patients in the Faroe Islands, treated with carnitine"
        detail: "mean free carnitine 18.6 µmol/L in men, 18.8 in women"
        v: 18.7
        sid: abrahamsen-2023
        ex: abstract
published: false
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Dots are group means, except the girl of six and the two children without the transporter, who are single patients. Where a row has two dots, the hollow one is the value with carnitine in the first group, and the value before the antibiotic in the second. The volunteers of the 54-day study had their carnitine reported without saying whether it was free or total. The line for the six children shows the range between them. Vertical lines mark every 10 µmol/L.</figcaption>
</figure>

### What each threshold stands for

| µmol/L | mg/L | Who uses it, and for what |
|---|---|---|
| About 10 | 1.6 | Free carnitine around which, for a team in Gothenburg, the production of ketone bodies during a fast may begin to fail.{% include cite.html id="abrahamsson-1995b" ex="abstract" %} It is the only threshold in this table tied to a function that fails. |
| 12 to 46 | 1.9 to 7.4 | Reference range of a German hospital for an infant of three weeks. A boy without the transporter stood at 12.{% include cite.html id="grunert-2020" ex="table" %} |
| 15 to 68 | 2.4 to 11 | Reference range given in the same report for his sister, at one month.{% include cite.html id="grunert-2020" ex="table" %} |
| 20 | 3.2 | Below it, deficiency in some hospitals, as a study in Utah notes.{% include cite.html id="gordon-2026" ex="range" %} |
| 36 to 74 | 5.8 to 11.9 | Reference range used in that study. In 41.7% of the intensive care patients measured, free carnitine was below it.{% include cite.html id="gordon-2026" ex="cutoff" %} |
| 40 to 60 | 6.5 to 9.7 | Level above which the kidney begins to let carnitine go, close to the usual level in plasma.{% include cite.html id="evans-fornasini-2003" ex="abstract" %} |

### Free, total and bound

- **Free carnitine** is available to carry an acid. **Total carnitine** adds the acylcarnitines, which already carry one. A total can look normal when the free part is low, as in a patient on dialysis whose confusion cleared after an injection of carnitine.{% include cite.html id="davanzo-2002" ex="abstract" %}
- **µmol/L = mg/L × 6.2**, from the molar mass of carnitine (161.2 g/mol). µmol/L and nmol/mL are the same unit.

This entry describes groups. It does not say what level any one person should aim for, or what dose would reach it.
