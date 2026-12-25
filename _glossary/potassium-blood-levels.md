---
title: "Potassium blood levels, at rest, in exercise and in the tube"
kicker: "Reference table"
units: ["mmol/L", "mEq/L", "mmol per litre", "mmol per liter"]
short: "The usual blood test for potassium measures the potassium dissolved in serum or plasma, the liquid part of the blood. Results come in millimoles per litre (mmol/L) or milliequivalents per litre (mEq/L), which give the same number. About 98% of the body's potassium is inside cells and is not measured by this test."
names: ["serum potassium", "plasma potassium", "serum K", "hypokalemia", "hypokalaemia", "hyperkalaemia", "hyperkalemia", "potassium", "potassium sérique", "potassium plasmatique", "kaliémie", "hypokaliémie", "hyperkaliémie"]
scale: {max: 6, step: 1, dec: 0, unit: "mmol/L"}
groups:
  - name: "General populations"
    rows:
      - label: "Adults, United States, 2013 to 2014"
        detail: "median 4.0 mmol/L (same number in mEq/L), serum"
        v: 4.0
        sid: kong-2025
        ex: abstract
      - label: "Adults of four settlements in Kazakhstan"
        detail: "median 4.3 mmol/L, fasting serum"
        v: 4.3
        sid: bjorklund-2026
        ex: abstract
      - label: "Healthy men, China"
        detail: "median 3.96 mmol/L, middle 95% from 3.21 to 4.72, plasma"
        v: 3.96
        lo: 3.21
        hi: 4.72
        sid: mei-2026-potassium
        ex: abstract,medians
      - label: "Healthy women, China"
        detail: "median 3.83 mmol/L, middle 95% from 3.21 to 4.51, plasma"
        v: 3.83
        lo: 3.21
        hi: 4.51
        sid: mei-2026-potassium
        ex: abstract,medians
  - name: "Minutes of hard exercise"
    rows:
      - label: "During intense continuous exercise"
        detail: "mean 5.94 mmol/L, arterial plasma"
        v: 5.94
        sid: altarawneh-2016
        ex: abstract
      - label: "Healthy participants, lowest point after exercise"
        detail: "mean 3.1 mmol/L, plasma"
        v: 3.1
        sid: tran-2022
        ex: abstract
  - name: "Kidney failure and drugs"
    rows:
      - label: "Patients on haemodialysis, Korea"
        detail: "mean 5.08 mmol/L"
        v: 5.08
        sid: kim-2021-seasonal
        ex: abstract
      - label: "Haemodialysis patients with high potassium, before a session"
        detail: "mean 5.9 mmol/L at entry to a trial, placebo group"
        v: 5.9
        sid: spinowitz-2022
        ex: abstract
      - label: "Peritoneal dialysis patients with low potassium"
        detail: "mean over time 3.33 mmol/L, at entry to a trial of supplements"
        v: 3.33
        sid: pichitporn-2022
        ex: abstract
      - label: "Patients with severe magnesium deficiency on a proton pump inhibitor"
        detail: "mean 2.8 mEq/L (2.8 mmol/L)"
        v: 2.8
        sid: hoorn-2010
        ex: abstract
  - name: "What happens to the sample"
    rows:
      - label: "Same donors, plasma and serum, 30 minutes after the draw"
        detail: "means 4.06 mmol/L in plasma, 4.40 in serum"
        v: 4.06
        v2: 4.4
        sid: reuter-2024
        ex: baseline
      - label: "Same donors, serum left standing before the laboratory separates it"
        detail: "means 4.40 mmol/L after 30 minutes, 5.34 after 8 hours"
        v: 4.4
        v2: 5.34
        sid: reuter-2024
        ex: baseline,late
      - label: "Emergency samples, intact and with broken red cells"
        detail: "means 3.99 mmol/L intact, 4.60 with red cells broken in sampling"
        v: 3.99
        v2: 4.6
        sid: nigro-2022
        ex: abstract
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Dots are group averages (medians for the first four rows). A line shows the middle 95% of individuals. Where a row has two dots, the hollow one is the second condition named. The studies differ in population, and some measured serum, others plasma, so the dots are not strictly comparable. Vertical lines mark 1 to 5 mmol/L.</figcaption>
</figure>

### What each threshold stands for

| mmol/L (= mEq/L) | Who uses it, and for what |
|---|---|
| 2.5 | Below this, a clinical review calls for intravenous potassium with monitoring of the heart; between 2.5 and 3.5, potassium by mouth may be enough.{% include cite.html id="kardalas-2018" ex="iv" %} |
| 3.0 | Below this, hypokalaemia is called severe in trials of thiazide diuretics.{% include cite.html id="chekka-2022" ex="definitions" %} |
| 3.5 | Lower limit of the usual reference range (3.5 to 5.0), and definition of hypokalaemia.{% include cite.html id="chekka-2022" ex="definitions" %}{% include cite.html id="alderman-2012" ex="abstract" %} |
| 4.5 to 5.0 | Upper part of the normal range, used as a treatment target: in a Danish trial in people with an implanted defibrillator who started at 4.3 or lower,{% include cite.html id="jons-2025" ex="abstract" %} and, with little evidence according to its authors, in a US statement on torsades de pointes, a dangerous heart rhythm.{% include cite.html id="drew-2010" ex="tdp" %} |
| 5.0 | Upper limit of the usual reference range.{% include cite.html id="chekka-2022" ex="definitions" %} |
| 5.4 | Above this, definition of hyperkalaemia in a large US trial of blood pressure drugs.{% include cite.html id="alderman-2012" ex="abstract" %} |

These thresholds concern the potassium outside cells. The body holds about 98% of its potassium inside them.{% include cite.html id="gumz-2015" ex="distribution" %} A clinical review estimates that a fall of 1 mEq/L in serum corresponds to a deficit of roughly 200 to 400 mEq in the whole body, and notes that this can be wrong in either direction.{% include cite.html id="kardalas-2018" ex="iv" %}

### Units

- **1 mmol/L = 1 mEq/L** for potassium, because each potassium ion carries one charge.
- Concentrations inside cells, near 140 mmol/L{% include cite.html id="al-qusairi-2026" ex="gradient" %}, are not blood levels and have no place on this scale.

This entry describes groups. It does not say what level any one person should aim for, or what dose would reach it.
