---
title: "Red-cell folate levels, and the neural tube threshold"
kicker: "Reference table"
short: "Red-cell folate measures the folate held inside red blood cells. Results come in nanomoles per litre of red cells (nmol/L) or nanograms per millilitre (ng/mL); multiply ng/mL by 2.266 to get nmol/L. This entry places the levels measured in different groups on one scale and lists what each threshold stands for. Folate in serum is a different test, with much lower values and a table of its own."
units: ["nmol/L", "ng/mL"]
names: ["red-cell folate", "red cell folate", "red blood cell folate", "red-blood-cell folate", "RBC folate", "erythrocyte folate", "folate érythrocytaire", "folates érythrocytaires"]
scale: {max: 2000, step: 500, dec: 0, unit: "nmol/L", unit2: "ng/mL", per: 2.266, dec2: 0}
groups:
  - name: "Folic acid added to food"
    rows:
      - label: "US population, before and after mandatory fortification"
        detail: "geometric means 747 and about 1100 nmol/L (330 and 485 ng/mL), adjusted to one method"
        v: 747
        v2: 1100
        sid: pfeiffer-2012-assay
        ex: abstract
      - label: "Canadian population"
        detail: "median 988 nmol/L (436 ng/mL), adjusted to the US method"
        v: 988
        sid: colapinto-2014
        ex: abstract
      - label: "New Zealand, aged 15 and over, 2008 to 2009"
        detail: "median 809 nmol/L (357 ng/mL), voluntary fortification"
        v: 809
        sid: bradbury-2014
        ex: abstract
      - label: "New Zealand women of childbearing age, 2011"
        detail: "geometric mean 996 nmol/L (440 ng/mL), after folic acid was added to some breads"
        v: 996
        sid: bradbury-2016
        ex: abstract
  - name: "Other populations"
    rows:
      - label: "Adults in northern China"
        detail: "geometric mean 502 nmol/L (222 ng/mL)"
        v: 502
        sid: hao-2003
        ex: abstract
      - label: "Adults in southern China"
        detail: "geometric mean 811 nmol/L (358 ng/mL)"
        v: 811
        sid: hao-2003
        ex: abstract
      - label: "Women in Shanghai planning a pregnancy"
        detail: "geometric mean 490 nmol/L (216 ng/mL)"
        v: 490
        sid: li-2022-shanghai
        ex: abstract
      - label: "Their partners"
        detail: "geometric mean 405 nmol/L (179 ng/mL)"
        v: 405
        sid: li-2022-shanghai
        ex: abstract
      - label: "Women in Ethiopia"
        detail: "median 567.3 nmol/L (250 ng/mL); from 387 to 1,036 depending on the local farming system"
        v: 567.3
        sid: sisay-2022
        ex: abstract
      - label: "Schoolchildren in Taiwan"
        detail: "means 700 nmol/L in boys, 751 in girls (308 and 331 ng/mL)"
        v: 700
        v2: 751
        sid: chen-2007-folate
        ex: abstract
      - label: "Healthy Nigerian adolescents"
        detail: "mean 369 nmol/L (163 ng/mL), published in 1986"
        v: 369
        sid: osifo-1986
        ex: abstract
  - name: "Pregnancy and supplements"
    rows:
      - label: "Danish women, from week 18 of pregnancy to after birth"
        detail: "medians 0.84 falling to 0.55 µmol/L, that is 840 to 550 nmol/L (371 to 243 ng/mL)"
        v: 550
        v2: 840
        sid: milman-2006
        ex: abstract
      - label: "Women taking 400 µg of folate a day"
        detail: "means 632 nmol/L before, 1021 after eight weeks (279 and 451 ng/mL)"
        v: 632
        v2: 1021
        sid: obeid-2018
        ex: abstract
      - label: "Women taking 800 µg of folate a day"
        detail: "means 652 nmol/L before, 1218 after eight weeks (288 and 538 ng/mL)"
        v: 652
        v2: 1218
        sid: obeid-2018
        ex: abstract
  - name: "Same blood, different methods"
    rows:
      - label: "One group of women, four assays"
        detail: "means from 1155 to 1727 nmol/L (510 to 762 ng/mL) depending on the assay"
        lo: 1155
        hi: 1727
        sid: clifford-2005
        ex: abstract
      - label: "US survey before fortification"
        detail: "403 nmol/L by radioassay, 747 once converted to the microbiological assay (178 and 330 ng/mL)"
        v: 403
        v2: 747
        sid: pfeiffer-2012-assay
        ex: abstract
      - label: "Canadian survey"
        detail: "median 1250 nmol/L as measured, 988 once adjusted to the US method (552 and 436 ng/mL)"
        v: 988
        v2: 1250
        sid: colapinto-2014
        ex: abstract
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Dots are group averages: means, geometric means or medians, as each row says. Where a row has two dots, the hollow one is the higher value, and the row says which group, date or method it belongs to. The line in the four-assay row runs from the lowest assay mean to the highest; it does not show the spread between women. Studies, populations and assays differ, so the dots are not strictly comparable with one another. Vertical lines mark 500, 1,000 and 1,500 nmol/L.</figcaption>
</figure>

### What each threshold stands for

| nmol/L | ng/mL | Who uses it, and for what |
|---|---|---|
| 305 | 135 | Deficiency, set on megaloblastic anaemia.{% include cite.html id="pfeiffer-2016-cutoffs" ex="abstract" %} Also used in the Canadian national survey.{% include cite.html id="colapinto-2011" ex="abstract" %} |
| 320 | 141 | Deficiency in another analysis of the Canadian survey.{% include cite.html id="macfarlane-2011" ex="abstract" %} |
| 340 | 150 | "Possible deficiency", set on rising homocysteine, with an older radioassay.{% include cite.html id="pfeiffer-2016-cutoffs" ex="abstract" %} In an Irish study, the highest risk of neural tube defects was below this level, at 66 per 10,000 births.{% include cite.html id="crider-2014" ex="daly" %} |
| 748 | 330 | Threshold for neural tube defect risk when folate is measured with the microbiological assay of the US Centers for Disease Control and Prevention.{% include cite.html id="tesfaye-2025" ex="abstract" %} Used for US women.{% include cite.html id="pfeiffer-2019" ex="abstract" %} |
| 906 | 400 | Level above which the risk of neural tube defects was lowest in the Irish study, at 8 per 10,000 births.{% include cite.html id="crider-2014" ex="daly" %} Used for Canadian women.{% include cite.html id="colapinto-2011" ex="abstract" %} |
| 1000 | 441 | Approximate threshold for a population, from a model that used Chinese data.{% include cite.html id="crider-2014" ex="abstract" %} |
| 1090 | 481 | Above this, "high folate status" in the Canadian survey.{% include cite.html id="macfarlane-2011" ex="abstract" %} |
| 1360 | 600 | Above this, "high" concentrations in the other analysis of the same survey.{% include cite.html id="colapinto-2011" ex="abstract" %} |
| 1800 | 794 | About one in ten US adults aged 60 and over who take no supplement is above this.{% include cite.html id="pfeiffer-2019" ex="abstract" %} |

The deficiency thresholds describe anaemia; 748, 906 and 1000 describe a risk in pregnancy. Someone can be above the first and below the second. The assay also counts: in the 1988 to 1994 US survey, cut-offs matched to the assay gave 7.4% of people at risk of deficiency, and mismatched ones 28%.{% include cite.html id="pfeiffer-2016-cutoffs" ex="abstract" %}

Folate measured in serum has [its own table](/glossary/folate-blood-levels/).

### Units

- **nmol/L = ng/mL × 2.266**, from the molar mass of folic acid (441 g/mol). 400 ng/mL is 906 nmol/L, the conversion printed in a study of women trying to conceive.{% include cite.html id="brown-1997" ex="abstract" %}
- Some papers use µmol/L: 0.84 µmol/L is 840 nmol/L.

This entry describes groups. It does not say what level any one person should aim for, or what dose would reach it.
