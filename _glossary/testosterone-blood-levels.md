---
title: "Testosterone blood levels in men and women"
kicker: "Reference table"
units: ["nmol/L", "ng/dL", "nmol per liter", "nmol per litre", "ng per deciliter"]
short: "The usual blood test for testosterone measures total testosterone: the part bound to proteins and the small free part together. Results come in nanomoles per litre (nmol/L) or nanograms per decilitre (ng/dL); 10 nmol/L is 288 ng/dL. This entry places total testosterone on one scale. It does not cover free testosterone, which has its own units."
names: ["total testosterone", "serum testosterone", "testosterone", "testostérone totale", "testostérone sérique", "testostérone"]
scale: {max: 40, step: 10, dec: 0, unit: "nmol/L", unit2: "ng/dL", per: 0.0347, dec2: 0}
groups:
  - name: "Men"
    rows:
      - label: "Healthy men aged 19 to 39 without obesity, Europe and United States"
        detail: "harmonised normal range from 264 to 916 ng/dL (9.2 to 31.8 nmol/L)"
        lo: 9.15
        hi: 31.8
        sid: travison-2017
        ex: abstract
      - label: "Men, United States, 2021 to 2023"
        detail: "adjusted mean 477.6 ng/dL (16.6 nmol/L); 432.4 to 451.9 in the three earlier surveys, 2011 to 2016"
        v: 16.6
        sid: glover-2026
        ex: abstract
      - label: "Gujarati men living in India"
        detail: "median 21.7 nmol/L (625 ng/dL), adjusted for age"
        v: 21.7
        sid: heald-2007
        ex: abstract
      - label: "Gujarati men from the same villages, living in Birmingham, UK"
        detail: "median 17.2 nmol/L (496 ng/dL); free testosterone did not differ"
        v: 17.2
        sid: heald-2007
        ex: abstract
      - label: "Malay and Chinese men aged 40 and over, Malaysia"
        detail: "means 15.1 nmol/L in Malay men, 17.0 in Chinese men (435 and 490 ng/dL)"
        v: 15.1
        v2: 17.0
        sid: rajandram-2022
        ex: abstract
      - label: "Men after surgical removal of the testes"
        detail: "about 15 ng/dL (0.5 nmol/L), with recent methods"
        v: 0.52
        sid: renzulli-2020
        ex: castrate
  - name: "Women"
    rows:
      - label: "Healthy women before menopause, middle of the cycle"
        detail: "mean 43.6 ng/dL (1.5 nmol/L), the peak of the cycle"
        v: 1.51
        sid: huang-2022-cycle
        ex: abstract
      - label: "Women after menopause, United States"
        detail: "mean 25.2 ng/dL (0.87 nmol/L)"
        v: 0.87
        sid: goulian-2026
        ex: abstract
      - label: "Women without and with polycystic ovary syndrome"
        detail: "0.20 ng/mL without, 0.40 with (20 and 40 ng/dL; 0.7 and 1.4 nmol/L)"
        v: 0.69
        v2: 1.39
        sid: yavuz-2026
        ex: abstract
  - name: "The same men at two moments"
    rows:
      - label: "Athletes at the end of a marathon and two days before it"
        detail: "means 303 ng/dL at the end, 673 before (10.5 and 23.3 nmol/L); back to the first level 20 hours later"
        v: 10.5
        v2: 23.3
        sid: franca-2006
        ex: abstract
      - label: "Men with symptoms, median age 65, afternoon and morning"
        detail: "medians 373 ng/dL after 2 pm, 387 before 10 am (12.9 and 13.4 nmol/L)"
        v: 12.9
        v2: 13.4
        sid: novaes-2024
        ex: diurnal
  - name: "One blood sample, many laboratories"
    rows:
      - label: "A sample whose true value is 402 ng/dL"
        detail: "results from 24.8% too low to 8.6% too high: about 302 to 437 ng/dL (10.5 to 15.1 nmol/L)"
        v: 13.9
        lo: 10.5
        hi: 15.1
        sid: cao-2017
        ex: abstract
---
<figure class="tc-fig level-scale" aria-describedby="ls-note">
{% include level-scale.html %}
<figcaption id="ls-note">Dots are group means or medians, as each row says; the dot in the last row is the reference value of the sample. A line shows the range of healthy men in the first row, and the range of laboratory results in the last. Where a row has two dots, the hollow one is the higher value, the second one named. The studies differ in population, age, hour of sampling and method, so the dots are not strictly comparable. Vertical lines mark 10, 20 and 30 nmol/L.</figcaption>
</figure>

### What each threshold stands for

| nmol/L | ng/dL | Who uses it, and for what |
|---|---|---|
| 0.7 and 1.7 | 20 and 50 | Prostate cancer: targets for drugs that suppress testosterone. Below 50 ng/dL is the historical definition of castration level; European guidelines have since set 20 ng/dL.{% include cite.html id="renzulli-2020" ex="castrate" %} |
| 1.7 | 49 | Women: excess testosterone, in a study of infertile women with polycystic ovary syndrome measured by mass spectrometry.{% include cite.html id="li-2026-hyperandrogenism" ex="abstract" %} |
| 8 to 13 | 230 to 370 | European Male Ageing Study: range in which three sexual symptoms and reduced vigour become more frequent as testosterone falls.{% include cite.html id="wu-2010" ex="abstract" %} |
| 9.2 | 264 | Lower end of the harmonised range in healthy men aged 19 to 39 without obesity: a statistical limit.{% include cite.html id="travison-2017" ex="abstract" %} |
| 10.4 | 300 | Entry limit of a large US trial of testosterone gel, on two fasting samples, in men who also had symptoms.{% include cite.html id="lincoff-2023" ex="abstract" %} |
| 11 | 320 | European Male Ageing Study: proposed definition of late-onset hypogonadism, together with at least three sexual symptoms and a low free testosterone.{% include cite.html id="wu-2010" ex="abstract" %} |
| 12.1 to 26 | 350 to 750 | Range the same US trial aimed for during treatment.{% include cite.html id="lincoff-2023" ex="abstract" %} |
| 31.8 | 916 | Upper end of the harmonised range in healthy young men.{% include cite.html id="travison-2017" ex="abstract" %} |
| 34.7 | 1,000 | Above this, called supraphysiologic in a study of men using testosterone gel.{% include cite.html id="pichilingue-2023" ex="abstract" %} |

Laboratories differ most at the low levels found in women: for a sample whose true value was 15.5 ng/dL, results ran from 17.8% too low to 73.1% too high.{% include cite.html id="cao-2017" ex="abstract" %}

### Units

- **nmol/L = ng/dL × 0.0347.** 300 ng/dL is 10.4 nmol/L; 1,000 ng/dL is 34.7 nmol/L.{% include cite.html id="pichilingue-2023" ex="abstract" %}
- **1 ng/mL = 100 ng/dL.** 3.2 ng/mL is 320 ng/dL, or 11 nmol/L.{% include cite.html id="wu-2010" ex="abstract" %}
- Free testosterone is given in pmol/L or pg/mL and cannot be read on this scale.

This entry describes groups. It does not say what level any one person should aim for, or what dose would reach it.
