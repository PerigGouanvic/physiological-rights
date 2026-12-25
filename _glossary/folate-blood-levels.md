---
title: "Serum folate levels, before and after fortification"
kicker: "Reference table"
short: "Serum (or plasma) folate measures the folate circulating in the liquid part of the blood. Results come in nanomoles per litre (nmol/L) or nanograms per millilitre (ng/mL); multiply ng/mL by 2.266 to get nmol/L. This entry places the levels measured in different groups on one scale and lists what each threshold stands for. Folate inside red blood cells is a different test, with values many times higher and a table of its own."
units: ["nmol/L", "ng/mL"]
names: ["serum folate", "plasma folate", "serum total folate", "total serum folate", "high folate", "folate deficiency", "folate sérique", "folates sériques", "folate plasmatique", "carence en folate"]
scale: {max: 60, step: 10, dec: 0, unit: "nmol/L", unit2: "ng/mL", per: 2.266, dec2: 0}
groups:
  - name: "Folic acid added to food"
    rows:
      - label: "US population, before and after mandatory fortification"
        detail: "geometric means 16.7 and about 43 nmol/L (7.4 and 19 ng/mL), adjusted to one method"
        v: 16.7
        v2: 43
        sid: pfeiffer-2012-assay
        ex: abstract
      - label: "Framingham adults who took no supplement, before and after"
        detail: "means 4.6 and 10.0 ng/mL (11 and 23 nmol/L)"
        v: 11
        v2: 23
        sid: jacques-1999
        ex: abstract
      - label: "US population aged 1 and over, 2011 to 2016"
        detail: "geometric mean 40.6 nmol/L (17.9 ng/mL)"
        v: 40.6
        sid: pfeiffer-2019
        ex: abstract
      - label: "New Zealand, aged 15 and over, 2008 to 2009"
        detail: "median 23 nmol/L (10 ng/mL), voluntary fortification"
        v: 23
        sid: bradbury-2014
        ex: abstract
      - label: "New Zealand women of childbearing age, 2011"
        detail: "geometric mean 30 nmol/L (13 ng/mL), after folic acid was added to some breads"
        v: 30
        sid: bradbury-2016
        ex: abstract
  - name: "Other populations"
    rows:
      - label: "Norwegian adults"
        detail: "mean 11.9 nmol/L (5.3 ng/mL); 95% of people between 5.2 and 29.2"
        v: 11.9
        lo: 5.2
        hi: 29.2
        sid: schwettmann-2015
        ex: abstract
      - label: "Adults in northern China"
        detail: "geometric mean 8.4 nmol/L (3.7 ng/mL)"
        v: 8.4
        sid: hao-2003
        ex: abstract
      - label: "Adults in southern China"
        detail: "geometric mean 16.7 nmol/L (7.4 ng/mL)"
        v: 16.7
        sid: hao-2003
        ex: abstract
      - label: "Women in Shanghai planning a pregnancy"
        detail: "geometric mean 20.1 nmol/L (8.9 ng/mL)"
        v: 20.1
        sid: li-2022-shanghai
        ex: abstract
      - label: "Their partners"
        detail: "geometric mean 13.5 nmol/L (6.0 ng/mL)"
        v: 13.5
        sid: li-2022-shanghai
        ex: abstract
      - label: "Adults in Bangladesh"
        detail: "means 9.8 nmol/L in men, 12.3 in women (4.3 and 5.4 ng/mL)"
        v: 9.8
        v2: 12.3
        sid: gamble-2005
        ex: abstract
      - label: "Women in Ethiopia"
        detail: "median 12.3 nmol/L (5.4 ng/mL)"
        v: 12.3
        sid: sisay-2022
        ex: abstract
      - label: "Healthy Nigerian adolescents"
        detail: "mean 2.8 nmol/L (1.2 ng/mL), published in 1986"
        v: 2.8
        sid: osifo-1986
        ex: abstract
  - name: "Diet and pregnancy"
    rows:
      - label: "Norwegian vegans"
        detail: "25.8 nmol/L (11.4 ng/mL)"
        v: 25.8
        sid: henjum-2023
        ex: abstract
      - label: "Norwegian vegetarians"
        detail: "21.6 nmol/L (9.5 ng/mL)"
        v: 21.6
        sid: henjum-2023
        ex: abstract
      - label: "Danish women, from week 18 of pregnancy to after birth"
        detail: "medians 14.4 falling to 8.9 nmol/L (6.4 to 3.9 ng/mL)"
        v: 8.9
        v2: 14.4
        sid: milman-2006
        ex: abstract
  - name: "Same survey, two methods"
    rows:
      - label: "US survey before fortification"
        detail: "13.0 nmol/L by radioassay, 16.7 once converted to the microbiological assay (5.7 and 7.4 ng/mL)"
        v: 13.0
        v2: 16.7
        sid: pfeiffer-2012-assay
        ex: abstract
      - label: "US survey after fortification"
        detail: "about 30 nmol/L by radioassay, about 43 once converted (13 and 19 ng/mL)"
        v: 30
        v2: 43
        sid: pfeiffer-2012-assay
        ex: abstract
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Dots are group averages: means, geometric means or medians, as each row says. Where a row has two dots, the hollow one is the higher value, and the row says which group, date or method it belongs to. The line in the Norwegian adults row covers the central 95% of people. Studies, populations and assays differ, so the dots are not strictly comparable with one another; the last group shows how much the method alone can change. Vertical lines mark every 10 nmol/L.</figcaption>
</figure>

### What each threshold stands for

| nmol/L | ng/mL | Who uses it, and for what |
|---|---|---|
| 3.4 | 1.5 | Lower limit of the reference range (1.5 to 16.9 ng/mL) in a Korean cohort of older people.{% include cite.html id="jang-2019" ex="range" %} |
| 6.8 to 7 | 3 | Deficiency, set on megaloblastic anaemia.{% include cite.html id="pfeiffer-2016-cutoffs" ex="abstract" %} Also used in surveys in New Zealand{% include cite.html id="bradbury-2014" ex="abstract" %} and China.{% include cite.html id="hao-2003" ex="abstract" %} |
| 8.2 | 3.6 | Deficiency in a study of patients with cognitive impairment.{% include cite.html id="hama-2020" ex="abstract" %} |
| 10 | 4.4 | "Possible deficiency", set on the point where homocysteine starts to rise, with an older radioassay.{% include cite.html id="pfeiffer-2016-cutoffs" ex="abstract" %} |
| 13.4 | 5.9 | Top of the lowest quarter of the Korean cohort. Cognitive disorders were more frequent in that quarter than in the highest, although all values were within the reference range.{% include cite.html id="jang-2019" ex="results,range" %} |
| 20 | 9 | In US adults with low vitamin B12, homocysteine and methylmalonic acid rose with serum folate from about this level.{% include cite.html id="selhub-2007" ex="abstract" %} |
| 24 to 26 | 11 | Serum value estimated to match the red-cell folate linked to fewest neural tube defects, in people with enough vitamin B12.{% include cite.html id="fothergill-2023" ex="abstract" %} |
| 45.3 | 20 | Above this, "elevated" in a trial of folic acid in children with sickle cell disease.{% include cite.html id="williams-scd-2021" ex="abstract" %} |
| 59 | 26 | The highest fifth of older US adults. With low vitamin B12, values above this went with more anaemia.{% include cite.html id="morris-2007" ex="abstract" %} |

A cut-off belongs to the assay it was set with. Applied to the 1988 to 1994 US survey, matched cut-offs gave 5.6% of people at risk of deficiency, and mismatched ones 16%.{% include cite.html id="pfeiffer-2016-cutoffs" ex="abstract" %} Within the microbiological assay itself, the choice of calibrator changed serum results by 12%.{% include cite.html id="zhang-2018-folate" ex="abstract" %}

Folate measured inside red blood cells has [its own table](/glossary/red-cell-folate-levels/).

### Units

- **nmol/L = ng/mL × 2.266**, from the molar mass of folic acid (441 g/mol). 3 ng/mL is 6.8 nmol/L. The Framingham study gives the same conversion: 10.0 ng/mL is 23 nmol/L.{% include cite.html id="jacques-1999" ex="abstract" %}
- ng/mL and µg/L are the same unit.

This entry describes groups. It does not say what level any one person should aim for, or what dose would reach it.
