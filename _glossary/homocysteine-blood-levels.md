---
title: "Homocysteine blood levels, by sex, diet and vitamin status"
kicker: "Reference table"
short: "The test measures total homocysteine in plasma or serum, an amino acid that accumulates when folate, vitamin B12, vitamin B6 or riboflavin falls short, among other causes. Results come in micromoles per litre (µmol/L). Here, unlike in most vitamin tables, a higher value is the one that raises questions. This entry places the levels measured in different groups on one scale and lists what each threshold stands for."
units: ["µmol/L"]
names: ["homocysteine", "tHcy", "Hcy", "hyperhomocysteinaemia", "hyperhomocysteinemia", "homocystéine", "hyperhomocystéinémie"]
scale: {max: 40, step: 10, dec: 0, unit: "µmol/L"}
groups:
  - name: "Age, sex and region"
    rows:
      - label: "US children and adolescents, 8 to 19 years"
        detail: "mean 5.77 µmol/L"
        v: 5.77
        sid: shi-2023-lead
        ex: abstract
      - label: "Couples in Shanghai planning a pregnancy"
        detail: "geometric means 7.54 µmol/L in women, 12.0 in men"
        v: 7.54
        v2: 12.0
        sid: li-2022-shanghai
        ex: abstract
      - label: "Adults in southern China"
        detail: "geometric means 7.9 µmol/L in women, 10.7 in men"
        v: 7.9
        v2: 10.7
        sid: hao-2007
        ex: abstract
      - label: "Adults in northern China"
        detail: "geometric means 10.6 µmol/L in women, 16.1 in men"
        v: 10.6
        v2: 16.1
        sid: hao-2007
        ex: abstract
      - label: "Adults in Bangladesh"
        detail: "means 9.5 µmol/L in women, 15.3 in men"
        v: 9.5
        v2: 15.3
        sid: gamble-2005
        ex: abstract
  - name: "Diet"
    rows:
      - label: "Omnivores"
        detail: "mean 10.19 µmol/L"
        v: 10.19
        sid: krajcovicova-2000
        ex: abstract
      - label: "Vegetarians, same study"
        detail: "mean 13.18 µmol/L"
        v: 13.18
        sid: krajcovicova-2000
        ex: abstract
      - label: "Vegans, same study"
        detail: "mean 15.79 µmol/L"
        v: 15.79
        sid: krajcovicova-2000
        ex: abstract
      - label: "Norwegian vegans and vegetarians"
        detail: "median 9.0 µmol/L, with a median B12 of 357 pmol/L"
        v: 9.0
        sid: henjum-2023
        ex: abstract
      - label: "Healthy volunteers without coffee, then with a litre a day"
        detail: "means 8.1 and 9.6 µmol/L"
        v: 8.1
        v2: 9.6
        sid: urgert-2000
        ex: abstract
  - name: "Genes, pregnancy and medication"
    rows:
      - label: "Kazakh adults, by MTHFR genotype"
        detail: "10.7 µmol/L with CC or CT, 19.7 with TT"
        v: 10.7
        v2: 19.7
        sid: akilzhanova-2008
        ex: abstract
      - label: "Danish women, from week 18 of pregnancy to after birth"
        detail: "medians 6.4 rising to 10.8 µmol/L"
        v: 6.4
        v2: 10.8
        sid: milman-2006
        ex: abstract
      - label: "People with type 2 diabetes, end of a metformin trial"
        detail: "means 14.9 µmol/L with normal B12, 23.7 with B12 deficiency"
        v: 14.9
        v2: 23.7
        sid: de-jager-2010
        ex: abstract
  - name: "Before and after vitamins"
    rows:
      - label: "Framingham adults, after folic acid was added to flour"
        detail: "means 10.1 before, 9.4 µmol/L after"
        v: 9.4
        v2: 10.1
        sid: jacques-1999
        ex: abstract
      - label: "Vegetarian women in India, given vitamin B12"
        detail: "18.0 before, 13.0 µmol/L after two weeks"
        v: 13.0
        v2: 18.0
        sid: yajnik-2007
        ex: abstract
      - label: "Patients with B12 deficiency, treated by mouth"
        detail: "means 37.2 before, 10.6 µmol/L after four months"
        v: 10.6
        v2: 37.2
        sid: kuzminski-1998
        ex: abstract
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Dots are group averages: means, geometric means or medians, as each row says. Where a row has two dots, the hollow one is the higher value: men, coffee, the TT genotype, after birth, B12 deficiency, or the level before vitamins. The line joins the two dots; it does not show the spread between individuals. Studies, populations and methods differ, so the dots are not strictly comparable with one another. Vertical lines mark 10, 20 and 30 µmol/L.</figcaption>
</figure>

### What each threshold stands for

| µmol/L | Who uses it, and for what |
|---|---|
| 8 | Upper end of the range (7.9 to 8.1) in women aged 30 to 59 and in adults under 30, in one study, counting only people whose level hardly moved with folic acid.{% include cite.html id="rasmussen-1996" ex="abstract" %} For men aged 30 to 59 the same method gives 11.2.{% include cite.html id="rasmussen-1996" ex="abstract" %} |
| 10 | "Raised" in a study of pregnant women in India.{% include cite.html id="yajnik-2008" ex="abstract" %} |
| 10.4 and 11.4 | "High" for US women and men: the 95th percentile of adults aged 20 to 39 with enough folate and vitamin B12.{% include cite.html id="selhub-1999" ex="abstract" %} |
| 11 to 11.3 | Middle value of participants in a trial of B vitamins in mild cognitive impairment. The benefit on brain volume and on cognition was seen above it.{% include cite.html id="douaud-2013" ex="abstract" %}{% include cite.html id="de-jager-2012" ex="abstract" %} |
| 13 | In the same trial, brain shrinkage was 53% slower with B vitamins among people above this.{% include cite.html id="smith-2010" ex="abstract" %} Also the limit of "normal" in the Canadian national survey{% include cite.html id="macfarlane-2011" ex="abstract" %} and of "high" in Framingham.{% include cite.html id="jacques-1999" ex="abstract" %} |
| 14 | Above this, the risk of Alzheimer's disease nearly doubled in Framingham.{% include cite.html id="seshadri-2002" ex="abstract" %} |
| 15 | The usual limit for "hyperhomocysteinaemia". A Norwegian group that studied 18,000 people notes that associations with disease are usually seen above it, but that for most conditions the relation is continuous, with no apparent threshold.{% include cite.html id="refsum-2006" ex="abstract" %} |
| 16 | Hyperhomocysteinaemia in the Chinese survey.{% include cite.html id="hao-2007" ex="abstract" %} |
| Above 100 | Homocystinuria, a rare inherited disease: median 135 off medication, beyond this scale.{% include cite.html id="orendac-2003" ex="abstract" %} |

A range drawn from the general population includes people short of folate or vitamin B12, which moves its upper limit up. The first and third rows of the table come from studies that tried to leave those people out. Laboratories also differ: in three proficiency surveys, results varied by 13% on average from one method to another.{% include cite.html id="hanson-2002" ex="abstract" %}

### Units

- **µmol/L** is the only unit used on this site. A few reports use mg/L: divide µmol/L by 7.397 to get mg/L,{% include cite.html id="nurk-2002" ex="abstract" %} so 15 µmol/L is about 2 mg/L.
- µmol/L and nmol/mL are the same unit.

This entry describes groups. It does not say what level any one person should aim for, or what dose would reach it.
