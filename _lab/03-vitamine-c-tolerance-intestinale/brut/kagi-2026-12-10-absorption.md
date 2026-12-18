# Kagi : prise des doses dans Anderson 1974 et Karlowski 1975, absorption selon la dose

*Question envoyée le 10 déc. 2026, réponse transmise par Perig le même jour. Copie brute, non corrigée.
Les renvois `[^…]` sont ceux de Kagi : leurs cibles n'ont pas été transmises.
Vérification : `02-fractionnement-absorption.md`.*

---

**Question**

```text
Answer only from sources you have actually opened. Quote the exact sentences in the original language, with URL and DOI or PMID. If not found, write "not found".

1. Anderson TW, Suranyi G, Beaton GH. "The effect on winter illness of large doses of vitamin C." Can Med Assoc J 1974;111(1):31-6 (PMID 4601508, PMC1947567). The therapeutic arms received 4 g or 8 g of vitamin C on the first day of illness. Quote the Methods passage that says how this dose was taken: one dose or several, how many tablets, at what times or intervals.

2. Same question for Karlowski et al., JAMA 1975 (3 g/day regular and 3 g/day therapeutic for five days): how was each daily amount divided?

3. Absorbed fraction of single oral doses of ascorbic acid in humans, for doses between 0.5 g and 12 g: give the primary sources and their exact values (for example Kübler and Gehler 1970, Int Z Vitaminforsch; Hornig 1981; Levine et al. 1996, PNAS, PMID 8623000; Graumlich et al. 1997). For each: method (urinary recovery, plasma AUC against intravenous, fecal recovery), subjects, fasting or fed, and whether subjects were depleted or saturated beforehand.

4. Any human study that measured absorption or plasma exposure for the same daily total of vitamin C taken once versus split into several doses (for example one dose of several grams versus several 1 g doses). Quote the results.
```

---

**Réponse de Kagi**

I'll start by opening the primary sources directly.

## 1. Anderson, Suranyi & Beaton 1974 (PMID 4601508; PMC1947567)

**Verification status: only partly found.** The PMC record ([PMC1947567](https://pmc.ncbi.nlm.nih.gov/articles/PMC1947567/); Can Med Assoc J 1974;111(1):31–36) contains no machine-readable body text — the full text is served only as page images (`canmedaj01585-0029.pdf` etc.). The only text I could open and verify is the abstract [^49ccc9#78-78], which confirms the design but not the administration schedule:

> "Subjects were randomly allocated to eight treatment regimens: three prophylactic-only (daily dose 0.25, 1 or 2 g), two therapeutic-only (4 or 8 g on the first day of illness), one combination (1 g daily and 4 g on the first day of illness), and two all-placebo." [^49ccc9#78-78]

One text-extraction pass over the same URL returned the following Methods passage, which I quote **provisionally** — I could not re-verify it against the page images, so treat it as unconfirmed:

> "Three strengths of tablets were used — 500, 250 and 0 (placebo) mg ascorbic acid equivalent." … "Each subject received two bottles of tablets, one marked 'Daily' (containing either 360 or 100 tablets), the other marked 'Extra' (containing 100 tablets). Groups 1 to 4 were instructed to take four of their 'Daily' tablets each day (one qid or two bid) plus 12 of their 'Extra' tablets (two every hour) on the first day of any illness. Groups 5 to 8 were instructed to take one 'Daily' tablet each day, plus 16 tablets (two every hour) on the first day of any illness."

If that wording is correct, the answer to your question is: **not one dose — the first-day supplement was 12 tablets (groups 1–4) or 16 tablets (groups 5–8), taken two tablets every hour**, on top of that day's "Daily" tablets. Note the arithmetic problem: 12 × 500 mg = 6 g and 16 × 250 mg = 4 g, so the passage alone does not cleanly reproduce the "4 g" and "8 g" totals in the abstract, and the paper's group-by-group tablet-strength assignment is not recoverable from the text I could access. **Not found: a verifiable verbatim Methods statement.**

## 2. Karlowski et al., JAMA 1975 (PMID 163386; DOI 10.1001/jama.1975.03240220018013)

**Found and verified** (full article PDF opened).

> "The maintenance dose of study drug was two capsules taken three times a day with meals. When a volunteer had a cold, the dose was doubled (supplemental drug was recommended: two additional capsules three times a day). Each test capsule contained 500 mg of ascorbic acid…" [^d085fe#1-1]

> "If a cold developed, the volunteers were instructed to return … to receive supplemental study drug to be taken for the first five days of their colds." [^d085fe#2-2]

So each daily amount was divided into **three doses taken with meals**:

| | Capsules per dose | Doses/day | Capsules/day | Ascorbic acid/day |
|---|---|---|---|---|
| Regular (all 9 months) | 2 | 3 (with meals) | 6 | 3 g |
| During cold, days 1–5 | 2 + 2 = 4 | 3 (with meals) | 12 | 6 g (i.e. +3 g/day) |

The therapeutic increment is 3 g/day *added to* the 3 g/day baseline, giving 6 g/day total for five days — not 3 g/day total.

## 3. Absorbed fraction of single oral doses (0.5–12 g)

**Levine et al. 1996, PNAS (PMID 8623000; DOI 10.1073/pnas.93.8.3704; [PMC39676](https://pmc.ncbi.nlm.nih.gov/articles/PMC39676/))** — only the abstract was readable (the PDF would not parse):

> "Bioavailability was complete for 200 mg of vitamin C as a single dose." … "At single doses of 500 mg and higher, bioavailability declined and the absorbed amount was excreted." [^2edaf6#153-153]

The abstract gives no numerical fractions for 500, 1250 or 2500 mg, and no fasting status.

**Levine et al. 2011, "Vitamin C: a concentration-function approach…" ([PMC3065766](https://pmc.ncbi.nlm.nih.gov/articles/PMC3065766/))** — reports the same group's absolute bioavailability data:

| Dose (mg) | Median bioavailability (%) |
|---|---|
| 15 | 89 |
| 30 | 87.3 |
| 50 | 58 |
| 100 | 80 |
| 200 | 72 |
| 500 | 63 |
| 1250 | 46 |

[^012491#59-71]

Method and conditions, verbatim:

> "Bioavailability was determined by calculating the ratio of the AUC of vitamin C plasma concentrations, following oral and i.v. administration of the same dose of vitamin C on successive days. AUC was calculated by the linear trapezoidal method." [^012491#55-55]

> "Participants were hospitalized to carefully control vitamin C intake and received an inpatient diet containing <5 mg/d of vitamin C. When their plasma concentrations fell to <8 μmol/L, they were administered vitamin C twice daily in the fasted state." … "Although dosing more frequently than twice daily would have been ideal, it was impractical…" [^012491#23-23]

Subjects: "Bioavailability of vitamin C in 7 healthy men at steady state for each dose" [^012491#59-71]; the 1.25 g AUC comparison figure used 12 participants (3 men, 9 women), fasted [^012491#55-55]. So: **plasma AUC (oral vs i.v.), not urinary recovery; depleted then repleted to steady state (i.e. saturated at each dose); fasted; dosed twice daily.**

**Doseděl et al. 2021, Nutrients review ([PMC7918462](https://pmc.ncbi.nlm.nih.gov/articles/PMC7918462/))** — summary values and sourcing:

> "The bioavailability decreases with an increasing dose being 100% in a low dose of 200 mg and dropping to an average of 73% at a dose of 500 mg and to approximately 50% in the dose of 1.25 g [55]. Higher doses have even lower bioavailability [56]." [^79541f#263-263]

Its Figure 3 legend: "The data are from three studies—1 Graumlich et al. 1997 [57], 2 Levine et al., 1996 [55], and 3 Hornig et al., 1980 [56]." [^79541f#279-279] Reference 56 is Hornig D, Vuilleumier JP, Hartmann D, "Absorption of large, single, oral intakes of ascorbic acid," *Int J Vitam Nutr Res* 1980;50:309–314 (PMID 7429760) — note this is 1980, not 1981 [^79541f#619-621].

**Not found (could not be opened):**
- **Kübler & Gehler 1970**, *Int Z Vitaminforsch* 40:442–453 — I located only an unopened secondary snippet ("…single 1.5 g dose to 16% of a single 12 g dose"), from a Springer chapter PDF that failed to parse. No method, subject count, fasting state or depletion status verified; no verbatim quote.
- **Graumlich et al. 1997**, *Pharm Res* 14:1133–1139 (PMID 9327438; DOI 10.1023/A:1012186203165) — I have only its bibliographic record as cited by the review above [^79541f#619-621]; the paper itself was not opened, so no values.
- No opened source gave a measured fraction for 3 g, 6 g or 12 g single doses.

## 4. Same daily total, once vs split

**Not found.** No source I opened measured absorption or plasma exposure for an identical daily total given as one dose versus several. The Levine studies used twice-daily dosing by design but did not compare schedules; their only statement on frequency is that more frequent dosing "would have been ideal" but was impractical [^012491#23-23].

I did see a search hit with the directly relevant title *"Ascorbic acid absorption in man: influence of divided dose and food"*, but the full text was not accessible to me, so I will not quote a result from it.
