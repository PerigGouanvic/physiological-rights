---
title: "Vitamin E blood levels, from the Samburu to supplement users"
kicker: "Reference table"
short: "The blood test for vitamin E measures alpha-tocopherol, the form the liver keeps in circulation. Results come in micromoles per litre (µmol/L) or micrograms per millilitre (mcg/mL, the same as mg/L); multiply mcg/mL by 2.32 to get µmol/L. This entry places the levels measured in different groups on one scale and lists what each threshold stands for. Alpha-tocopherol travels with blood fats, so a value also depends on cholesterol."
units: ["µmol/L", "mcg/mL", "µg/mL"]
names: ["alpha-tocopherol", "α-tocopherol", "vitamin E", "tocopherol", "alpha-tocophérol", "α-tocophérol", "vitamine E", "tocophérol"]
scale: {max: 40, step: 10, dec: 0, unit: "µmol/L", unit2: "mcg/mL", per: 2.322, dec2: 1}
groups:
  - name: "Populations"
    rows:
      - label: "Samburu semi-nomadic herders, Kenya"
        detail: "individuals from 3 to 15 nmol/mL, that is µmol/L (1.3 to 6.5 mcg/mL)"
        lo: 3
        hi: 15
        sid: theuri-2013
        ex: abstract
      - label: "City dwellers in Nairobi, same study"
        detail: "individuals from 5 to 20 µmol/L (2.2 to 8.6 mcg/mL)"
        lo: 5
        hi: 20
        sid: theuri-2013
        ex: abstract
      - label: "Rural Nepal, southern plains"
        detail: "means 4.32 mcg/mL in men, 4.27 in women (10.0 and 9.9 µmol/L)"
        v: 10.0
        sid: hirai-2004
        ex: abstract
      - label: "Finnish men, 40 to 79 years"
        detail: "mean 8.6 mg/L (20.0 µmol/L), in frozen stored samples"
        v: 20.0
        sid: knekt-1988
        ex: abstract
      - label: "Finnish women, 40 to 79 years"
        detail: "mean 10.5 mg/L (24.4 µmol/L), same samples"
        v: 24.4
        sid: knekt-1988
        ex: abstract
      - label: "Healthy French children, 1 to 16 years"
        detail: "mean 9.5 mg/L (22.1 µmol/L)"
        v: 22.1
        sid: malvy-1989
        ex: abstract
      - label: "US adults, 1988 to 1994"
        detail: "mean 26.8 µmol/L (11.5 mcg/mL)"
        v: 26.8
        sid: ford-1999
        ex: abstract
      - label: "US adults, 1999 to 2000"
        detail: "mean 30.09 µmol/L (13.0 mcg/mL); median 25.94"
        v: 30.09
        sid: ford-2006
        ex: abstract
  - name: "Food alone, or with supplements"
    rows:
      - label: "US adults, 2003 to 2006, food alone"
        detail: "mean 24.9 µmol/L (10.7 mcg/mL)"
        v: 24.9
        sid: mcburney-2015
        ex: abstract
      - label: "US adults, 2003 to 2006, food and supplements"
        detail: "mean 33.7 µmol/L (14.5 mcg/mL)"
        v: 33.7
        sid: mcburney-2015
        ex: abstract
      - label: "Triathletes, placebo or 800 IU a day for two months"
        detail: "means 13.8 and 24.1 µmol/L (5.9 and 10.4 mcg/mL)"
        v: 13.8
        v2: 24.1
        sid: nieman-2004
        ex: abstract
  - name: "When absorption or transport fails"
    rows:
      - label: "Patients with cystic fibrosis, before and after three weeks of vitamin E"
        detail: "means 10.5 and 25.7 µmol/L (4.5 and 11.1 mcg/mL)"
        v: 10.5
        v2: 25.7
        sid: winklhofer-roob-1996
        ex: abstract
      - label: "Healthy people of the same age"
        detail: "mean 23.6 µmol/L (10.2 mcg/mL)"
        v: 23.6
        sid: winklhofer-roob-1996
        ex: abstract
      - label: "One woman with an inherited defect of the transfer protein, before and after a year of vitamin E"
        detail: "0.8 and 7.5 mcg/mL (1.9 and 17.4 µmol/L)"
        v: 1.9
        v2: 17.4
        sid: zaki-dizaji-2026
        ex: abstract
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Dots are group means, except the last row, which is a single patient. Where a row has two dots, the hollow one is the value with vitamin E. In the two Kenyan rows, which give no average, the line shows the range between individuals. Studies, populations, storage of samples and methods differ, so the dots are not strictly comparable with one another. The Kenyan and French studies report "vitamin E" without naming the form. Vertical lines mark 10, 20 and 30 µmol/L.</figcaption>
</figure>

### What each threshold stands for

| µmol/L | mcg/mL | Who uses it, and for what |
|---|---|---|
| Below 1 | Below 0.4 | Plasma level given by a review for ataxia with vitamin E deficiency, an inherited disease of the nerves.{% include cite.html id="traber-2021" ex="aved" %} |
| 12 | 5 | Clinical deficiency in the US survey.{% include cite.html id="mcburney-2015" ex="abstract" %} Below it, a review reports more infection, anaemia, stunted growth and poor outcomes of pregnancy.{% include cite.html id="traber-2014" ex="abstract" %} In a review of studies worldwide, 13% of the values collected were below it, mostly in newborns and children.{% include cite.html id="peter-2015" ex="abstract" %} |
| 11.6 to 42 | 5 to 18 | Reference range of a clinical laboratory. Once blood fats were taken into account, 47% of the people below it were found normal.{% include cite.html id="winbauer-1999" ex="abstract" %} |
| 20 | 8.6 | "Low" in an analysis of the US survey of 1988 to 1994: 27% of adults.{% include cite.html id="ford-1999" ex="abstract" %} |
| 30 | 13 | Criterion of adequacy in the US survey.{% include cite.html id="mcburney-2015" ex="abstract" %} In Finnish male smokers, mortality fell as the level rose to 13 or 14 mg/L (30 to 33 µmol/L), with no further gain above.{% include cite.html id="wright-2006" ex="abstract" %} Worldwide, 21% of the populations studied reached 30.{% include cite.html id="peter-2015" ex="abstract" %} |
| 48.4 | 20.8 | Older people above this after supplementation had stronger responses to hepatitis B vaccine and to a skin test of immunity.{% include cite.html id="meydani-sn-1997" ex="abstract" %} |

### Units

- **µmol/L = mcg/mL × 2.32**, from the molar mass of alpha-tocopherol (430.7 g/mol). 5 mcg/mL is 11.6 µmol/L, usually rounded to 12. One trial gives the same conversion: 48.4 µmol/L is 2.08 mg/dL, that is 20.8 mcg/mL.{% include cite.html id="meydani-sn-1997" ex="abstract" %}
- mcg/mL, µg/mL and mg/L are the same unit; 1 mg/dL is 10 mcg/mL. µmol/L and nmol/mL are the same unit.

This entry describes groups. It does not say what level any one person should aim for, or what dose would reach it.
