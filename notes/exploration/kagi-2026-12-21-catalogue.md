# Clinical Research Patterns: Intervention Blockage

*Created: 2026-12-21 13 h 41 min 05 s*

---

**You** · 2026-12-21 13 h 41 min 05 s

I am mapping a pattern in clinical research: an intervention (a nutrient, a diet, a drug, a lifestyle change) is judged ineffective or only modestly effective in trials, and later work shows that an accumulated excess in the body was blocking it. When the excess is removed, or when the analysis is stratified by it, the effect comes back.

The founding example: hepatic insulin resistance in type 2 diabetes does not yield to moderate diets, but a 600 kcal/day diet empties liver fat and normalises hepatic insulin sensitivity within one week (Lim et al. 2011, doi:10.1007/s00125-011-2204-7). Remission follows the amount of weight lost (DiRECT, doi:10.1016/S0140-6736(17)33102-1), and the relevant threshold is personal, not set by BMI (Taylor's personal fat threshold, doi:10.1042/CS20140553 and doi:10.1042/CS20230586).

Cases I already have, so do not repeat them: vitamin D response blunted by adiposity in VITAL (doi:10.1001/jamanetworkopen.2022.50681, doi:10.1001/jamanetworkopen.2020.25850); oral iron blocked by adiposity-driven hepcidin (doi:10.1038/ijo.2008.43, doi:10.1038/oby.2009.490) and by daily dosing itself (doi:10.1182/blood-2015-05-642223); weight loss blunted by short sleep (doi:10.7326/0003-4819-153-7-201010050-00006) and by organochlorines released from fat (doi:10.1038/sj.ijo.0802527); beta-carotene turning harmful in smokers (ATBC, CARET); iron turning harmful under high malaria transmission (Pemba, doi:10.1016/S0140-6736(06)67962-2).

Find other cases, in any field of physiology. Look in particular at: inflammation; oxidative load; iron overload; ectopic fat in liver, pancreas, muscle, heart or bone marrow; stored pollutants and heavy metals; microbial load (small intestinal bacterial overgrowth, endotoxin); competing nutrients that share a transporter or an enzyme (zinc and copper, calcium and magnesium, linoleic acid and omega-3, iodine against bromide, perchlorate or thiocyanate, folic acid and B12); glycation and other long-lived damage; receptor resistance after chronic hormone excess (insulin, cortisol, leptin, thyroid hormone); slow tissue pools that turn over in years while the trial lasts months.

Include mainstream trials and their secondary analyses, but also clinicians, case series, orthomolecular literature and older monographs. Do not rank sources by journal prestige.

For each case, give one card, one field per line, no tables:
- Intervention, and the conclusion drawn about it (quote the trial or review word for word)
- The excess that blocked it
- Evidence that removing the excess, or stratifying for it, brought the effect back (quote word for word)
- Whether the effect changed sign, becoming harmful, in the presence of the excess
- Primary sources with DOI (or PMID, or URL)
- What you could not verify from a primary page

Two rules. First, in this project a deficiency is defined function by function, and an excess must be too: the liver can be overloaded while muscle is not. Report which organ or function the excess blocks. Second, "the evidence is limited" is not an answer: tell me what exists.

---

**Assistant** · 2026-12-21 13 h 41 min 05 s

I found 12 cases. Two caveats apply before you use them:
- Several cards don't fit your pattern exactly. Some are interactions found by stratifying, not shown by removing the excess. In cards 4 and 5, the excess is what the drug needs in order to work, rather than what blocks it. Each card says which kind it is.
- I verified the quoted text from abstract or full-text pages wherever the card says it is verbatim. Some quotes are labelled as coming from search-result snippets, which I could check only that far.

---

**1. Low-dose aspirin, blocked by body size**
- Intervention and conclusion: aspirin for cardiovascular prevention. Verbatim: "A one-dose-fits-all approach to use of aspirin has yielded only modest benefits in long-term prevention of cardiovascular events" [^1] (snippet).
- Excess and function blocked: body weight of 70 kg (about 154 lb) or more. The blocked function is protection against vascular events, presumed to work through platelet inhibition. Treat this as body size, not fat: the interaction also held "in relation to height (p interaction =0·0025 for cardiovascular events)" [^2].
- Evidence that stratifying brings the effect back (verbatim): "Low doses of aspirin (75-100 mg) were only effective in preventing vascular events in patients weighing less than 70 kg, and had no benefit in the 80% of men and nearly 50% of all women weighing 70 kg or more. By contrast, higher doses of aspirin were only effective in patients weighing 70 kg or more." [^ec6ff5#23] The protection against colorectal cancer also depended on weight (p interaction =0·038) [^2].
- Sign change: yes. "the case fatality of a first cardiovascular event was increased by low-dose aspirin in people weighing 70 kg or more" [^3] (snippet).
- Primary source: Rothwell et al., Lancet 2018, doi:10.1016/S0140-6736(18)31133-4, PMID 30017552. Individual patient data from 10 primary-prevention trials, 117,279 participants.
- Not verified: the full odds ratio for case fatality; the mechanism (drug dilution versus platelet turnover); whether high doses were harmful in people under 70 kg.

**2. Vitamin E, unblocked by haptoglobin genotype (oxidative load)**
- Intervention and conclusion (verbatim): "Clinical trials of vitamin E have failed to demonstrate a decrease in cardiovascular events. However, these studies did not address possible benefit to subgroups with increased oxidative stress." [^4] (snippet)
- Excess and function: oxidative load from haemoglobin that the Hp 2 protein clears poorly, in type 2 diabetes. The function is protection of the vasculature. This is the reverse of a block: the excess marks the people who respond.
- Evidence (verbatim): "1434 DM individuals ≥55 years of age with the Hp 2-2 genotype were randomized to vitamin E (400 U/d) or placebo… the primary outcome was significantly reduced in individuals receiving vitamin E (2.2%) compared with placebo (4.7%; P =0.01) and led to early termination of the study." [^13f092#27] Conclusion: "Vitamin E supplementation appears to reduce cardiovascular events in individuals with DM and the Hp 2-2 genotype" [^13f092#29].
- Sign change: possibly in other genotypes, but I did not verify it (see below).
- Primary source: Milman et al., ATVB 2008, doi:10.1161/ATVBAHA.107.153965.
- Not verified: ICARE enrolled only Hp 2-2 patients, so it has no comparison across genotypes inside the trial. The re-analyses of HOPE and the Women's Health Study by genotype, including the reported harm in Hp 2-1 carriers (Farbstein et al., 2011), are from memory only.

**3. Selenium, harmful when the same nutrient is already high**
- Intervention and conclusion (verbatim): SELECT "found no effect of selenium supplementation on prostate cancer (PCa) risk but a 17% increased risk from vitamin E supplementation" [^5] (snippet).
- Excess and function: high baseline selenium (toenail selenium). The organs involved are the prostate and glucose regulation.
- Evidence (verbatim): "Selenium supplementation… had no effect among men with low selenium status (<60th percentile of toenail selenium) but increased the risk of high-grade PCa among men with higher selenium status by 91% (P = .007). Vitamin E supplementation (alone) had no effect among men with high selenium status… but increased the risks of total, low-grade, and high-grade PCa among men with lower selenium status (63%…; 111%…)" [^78e3cc#1378]. Stratifying showed harm in the excess group; it did not reveal benefit in the low group.
- Sign change: yes. In the NPC trial, the excess risk of diabetes "was largely limited to participants in the top tertile of plasma selenium levels at baseline (>121.6 ng/mL)… the hazard ratio… was 2.70" [^6]. Stranges reports "An exposure–response gradient… across tertiles of baseline plasma selenium" [^7].
- Primary sources: Kristal et al., JNCI 2014, doi:10.1093/jnci/djt456; Stranges et al., Ann Intern Med 2007, doi:10.7326/0003-4819-147-4-200708210-00175.
- Not verified: the confidence interval for the 2.70 hazard ratio (I could only see an editorial snippet). The harm from vitamin E in men with low selenium is a deficiency interaction, not an excess.

**4. Infliximab for treatment-resistant depression, depending on systemic inflammation**
- Intervention and conclusion (verbatim): "No overall difference in change of HAM-D scores between treatment groups across time was found." [^dacc98#39]
- Excess and function: hs-CRP above 5 mg/L. The function is the antidepressant response. Here the excess is the drug's target, not a blocker.
- Evidence (verbatim): "change in HAM-D scores… favoring infliximab-treated patients at a baseline hs-CRP concentration greater than 5 mg/L and favoring placebo-treated patients at a baseline hs-CRP concentration of 5 mg/L or less… 62% (8 of 13 patients)… vs 33% (3 of 9 patients)… (P = .19)" [^dacc98#39]
- Sign change: yes. With low CRP, placebo did better.
- Primary source: Raison et al., JAMA Psychiatry 2013, PMID 22945416.
- Not verified: the size of the placebo advantage in the low-CRP group.

**5. EPA versus DHA for major depression, depending on inflammation**
- Intervention and conclusion (verbatim): "overall treatment group differences were negligible (ES=-0.13 to +0.04)" [^d63143#9]
- Excess: high IL-1ra, IL-6, hs-CRP or leptin, or low adiponectin.
- Evidence (verbatim): "subjects with any 'high' inflammation improved more on EPA than placebo (ES=-0.39) or DHA (ES=-0.60)… EPA-placebo separation increased with increasing numbers of markers of high inflammation" [^d63143#9]
- Sign change: yes for DHA. Patients with high inflammation improved "less on DHA than placebo (ES=+0.21)" [^d63143#9]. High inflammation also blunted the placebo response: "Subjects with 'high' hs-CRP, IL-6 or leptin were less placebo-responsive" [^d63143#9].
- Primary source: Rapaport et al., Mol Psychiatry 2016, PMID 25802980.
- Not verified: whether the omega-6 (linoleic acid) background was measured.

**6. Interferon for hepatitis C, blocked by liver iron**
- Intervention and premise (verbatim): "Patients with chronic hepatitis C and low serum and hepatic iron stores may have an improved response to interferon (IFN)." [^cf749d#9]
- Excess and function: iron stored in the liver, blocking the antiviral and anti-inflammatory response there.
- Evidence (verbatim): "Serum HCV RNA was undetectable at the end of treatment in 15 group B [phlebotomy] patients compared with 7 group A patients (P =.03); 7 group B patients and 3 group A patients had persistently undetectable serum HCV RNA 24 weeks after the end of therapy (P =.20)." Conclusion: "iron reduction via therapeutic phlebotomy improves the end-of-treatment virological and histological response to short-term IFN therapy." [^cf749d#9] A separate trial gave repeat interferon after phlebotomy to 20 people who had not responded before [^11].
- Sign change: not shown.
- Primary sources: Fontana et al., Hepatology 2000, PMID 10706565; PMID 9382046.
- Not verified: the sustained (24-week) response was not significant. I did not read the outcome of PMID 9382046.

**7. Calcium for colorectal adenomas, blocked by the calcium:magnesium ratio (competing nutrient)**
- Intervention and conclusion (verbatim): "Early randomised trials showed calcium supplementation reduced risk for metachronous colorectal adenoma; however, a larger trial failed to find…" [^12] (snippet)
- Excess and function: a high dietary Ca:Mg ratio. The organ is the colorectal mucosa.
- Evidence (verbatim): "Among subjects with the intake ratio above the median, calcium supplementation had no effect… (RR=0.98…). In contrast, among those with the baseline ratio less than or equal to the median, calcium treatment was associated with reduced risk (RR=0.68 [95%CI=0.52–0.90]; test for interaction, P = 0.075)." [^9f665a#80] Magnesium intake alone did not modify the effect (P = 0.68) [^13]. The cut-off was reported as "less than or equal to 2.63" [^216e61#518].
- Sign change: no.
- Primary sources: Dai et al., 2012, re-analysis of the Calcium Polyp Prevention Study, [PMC3320715](https://pmc.ncbi.nlm.nih.gov/articles/PMC3320715/); Dai et al., 2013, [PMC3585973](https://pmc.ncbi.nlm.nih.gov/articles/PMC3585973/).
- Not verified: the DOI of the 2012 letter; whether the later large null trial was stratified by Ca:Mg.

**8. Inhaled corticosteroids in asthma, blocked by smoking (oxidative load). This one is specific to one function.**
- Intervention and conclusion (verbatim): "This study confirms the presence of corticosteroid insensitivity in patients with asthma who smoke" [^15] (snippet)
- Excess and function: smoke-derived oxidant load. It blocks the effect on lung function but not the effect on eosinophils. "Beclomethasone significantly reduced sputum eosinophils and eosinophil cationic protein (ECP) in both smokers and nonsmokers, but increased FEV1 (170 ml, p = 0.0003) only in nonsmokers." [^2ab2d9#195]
- Evidence after quitting (verbatim): "the mean (confidence interval [CI]) difference in FEV(1) was 407 ml… Total cutaneous vasoconstrictor response score to topical beclometasone improved after smoking cessation… There was no change in airway corticosteroid responses after smoking cessation." [^79aa20#23] So the skin's steroid response came back within 6 weeks, but the airway's did not.
- Sign change: no.
- Primary sources: Lazarus et al., 2007, [PMC1899291](https://pmc.ncbi.nlm.nih.gov/articles/PMC1899291/); Chaudhuri et al., AJRCCM 2006, PMID 16645173.
- Not verified: the quitters chose to quit (10 quitters against 11 who kept smoking), so this was not randomised. I did not verify the histone deacetylase-2 (HDAC2) mechanism.

**9. Levodopa, blocked by *H. pylori***
- Intervention: levodopa in Parkinson's disease with motor fluctuations.
- Excess and function: *H. pylori* infection with gastritis or duodenitis, blocking absorption from the gut.
- Evidence (verbatim): "the HP-eradicated patients showed a significant increase of l-dopa absorption, which was coupled with a significant improvement of clinical disability and with a prolonged 'on-time' duration" [^a14ce5#19]. The control arm received an antioxidant, double-blind, 17 patients per arm [^18].
- Sign change: no.
- Primary source: Pierantozzi et al., Neurology 2006, doi:10.1212/01.wnl.0000221672.01272.ba, PMID 16801644.
- Not verified: no trial was found that called levodopa "ineffective" because of this.

**10. Oral iron, blocked by *H. pylori* (a different blocker from the hepcidin case you already have)**
- Intervention: iron replacement for long-standing iron-deficiency anaemia.
- Excess and function: *H. pylori* gastritis, blocking iron absorption in the stomach and duodenum.
- Evidence (verbatim): the intervention was "Eradication therapy with two antibiotics and discontinuation of iron replacement therapy" [^19]. Results: "At 6 months, 75% of patients had recovered from anemia (P<0.001), ferritin values increased from 5.7+/-0.7 microg/L to 24.5+/-5.2 microg/L… After 12 months, 91.7% of patients had recovered from anemia." [^5c2b75#39]
- Sign change: no.
- Primary source: Annibale et al., Ann Intern Med 1999, PMID 10577329. For a definition of refractory iron deficiency, see [PMC8114894](https://pmc.ncbi.nlm.nih.gov/articles/PMC8114894/).
- Not verified: that these 30 patients had formally failed oral iron. I saw only "long history" in the snippet. The case series had no control group.

**11. Aerobic exercise training, blocked by high blood sugar (glycation)**
- Intervention (verbatim): "some individuals are resistant to improvements in exercise capacity" [^5bf9fd#35]
- Excess and function: chronic hyperglycaemia. It blocks aerobic remodelling of skeletal muscle "via glucose-mediated modifications of the extracellular matrix, impaired vascularization and aberrant mechanical signalling" [^5bf9fd#35].
- Evidence of removal: a 2026 follow-up titled "A ketogenic diet enhances aerobic exercise adaptation and promotes muscle mitochondrial remodeling in hyperglycemic male mice" [^21] (title only).
- Sign change: no.
- Primary sources: MacDonald et al., Nat Metab 2020, doi:10.1038/s42255-020-0240-7; Pattamaprapanont et al., Nat Commun 2026, doi:10.1038/s41467-026-69349-5.
- Not verified: almost all the evidence is in animals (human data limited to the observation quoted); I could not verify the 2026 paper's abstract.

**12. Insulin therapy, blocked by liver fat. Leptin, blocked by leptin excess.**
- Insulin. Excess and function: liver fat, blocking insulin's suppression of glucose production by the liver. Verbatim: "the percent hepatic fat was the parameter best correlated with the daily insulin dose (r = 0.76, P < 0.001)… Variation in hepatic fat content may influence insulin requirements via an effect on the sensitivity of endogenous glucose production to insulin." [^e1067b#9] Source: Ryysy et al., Diabetes 2000, PMID 10905483. The study is cross-sectional; I did not verify a trial that removed the fat.
- Leptin. Excess: high leptin in obesity. Verbatim: "partial leptin reduction restores hypothalamic leptin sensitivity and leads to reduced food intake, increased energy expenditure, and improved insulin sensitivity" [^23]. Source: Zhao et al., Cell Metab 2019, [S1550-4131(19)30434-6](https://www.cell.com/cell-metabolism/fulltext/S1550-4131(19)30434-6). Mice only. I did not verify a quote from the failed human leptin trials in common obesity.

---

**Leads I identified but didn't check against a primary page in this session:**
- Vitamin E harm in Hp 2-1 carriers (Farbstein 2011).
- Erythropoietin hyporesponsiveness driven by inflammation in kidney disease.
- Glucotoxicity reversed by short-term intensive insulin (Weng, Lancet 2008).
- Chelation for lead and cadmium: the diabetic subgroup of TACT, then TACT2.
- Thiocyanate from smoking lowering breast-milk iodine (Laurberg 2004).
- High folate with low B12 (Morris 2007).
- B vitamins for cognition working only with high omega-3 in VITACOG (Oulhaj 2016).
- Magnesium raising or lowering vitamin D depending on baseline (Dai 2018).
- Selenium given without iodine worsening hypothyroidism in Zaire (Contempré 1991).

**References**

[^1]: [Effects of aspirin on risks of vascular events and cancer according to bodyweight and dose: analysis of individual patient data from randomised trials - The Lancet](https://www.thelancet.com/journals/lancet/article/PIIS0140-6736(18)31133-4/fulltext) (1%)
[^2]: [pubmed.ncbi.nlm.nih.gov](https://pubmed.ncbi.nlm.nih.gov/30017552/) (3%)
[^3]: [Effects of aspirin on risks of vascular events and cancer according to bodyweight and dose: analysis of individual patient data from randomised trials - PubMed](https://pubmed.ncbi.nlm.nih.gov/30017552/?dopt=Abstract) (1%)
[^4]: [Vitamin E Supplementation Reduces Cardiovascular Events in a Subgroup of Middle-Aged Individuals With Both Type 2 Diabetes Mellitus and the Haptoglobin 2-2 Genotype | Arteriosclerosis, Thrombosis, and Vascular Biology](https://www.ahajournals.org/doi/10.1161/ATVBAHA.107.153965) (4%)
[^5]: [Baseline Selenium Status and Effects of Selenium and Vitamin E Supplementation on Prostate Cancer Risk | JNCI: Journal of the National Cancer Institute | Oxford Academic](https://academic.oup.com/jnci/article-abstract/106/3/djt456/977656) (4%)
[^6]: [Selenium and Diabetes: More Bad News for Supplements | Annals of Internal Medicine](https://www.acpjournals.org/doi/10.7326/0003-4819-147-4-200708210-00177) (2%)
[^7]: [Effects of Long-Term Selenium Supplementation on the Incidence of Type 2 Diabetes: A Randomized Trial: Annals of Internal Medicine: Vol 147, No 4](https://www.acpjournals.org/doi/10.7326/0003-4819-147-4-200708210-00175) (1%)
[^8]: [pubmed.ncbi.nlm.nih.gov](https://pubmed.ncbi.nlm.nih.gov/22945416/) (7%)
[^9]: [pubmed.ncbi.nlm.nih.gov](https://pubmed.ncbi.nlm.nih.gov/25802980/) (11%)
[^10]: [pubmed.ncbi.nlm.nih.gov](https://pubmed.ncbi.nlm.nih.gov/10706565/) (9%)
[^11]: [Effect of iron depletion on long-term response to interferon-alpha in patients with chronic hepatitis C who previously did not respond to interferon therapy - PubMed](https://pubmed.ncbi.nlm.nih.gov/9382046/) (1%)
[^12]: [Calcium: magnesium intake ratio and colorectal carcinogenesis, results from the prostate, lung, colorectal, and ovarian cancer screening trial - PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6889387/) (1%)
[^13]: [Calcium, Magnesium, and Colorectal Cancer - PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3320715/) (4%)
[^14]: [Modifying effect of calcium/magnesium intake ratio and mortality: a population-based cohort study - PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3585973/) (13%)
[^15]: [Smoking Affects Response to Inhaled Corticosteroids or Leukotriene Receptor Antagonists in Asthma - PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC1899291/) (5%)
[^16]: [pubmed.ncbi.nlm.nih.gov](https://pubmed.ncbi.nlm.nih.gov/16645173/) (4%)
[^17]: [pubmed.ncbi.nlm.nih.gov](https://pubmed.ncbi.nlm.nih.gov/16801644/) (2%)
[^18]: [Helicobacter pylori eradication and l-dopa absorption in patients with PD and motor fluctuations | Neurology](https://www.neurology.org/doi/10.1212/01.wnl.0000221672.01272.ba) (3%)
[^19]: [pubmed.ncbi.nlm.nih.gov](https://pubmed.ncbi.nlm.nih.gov/10577329/) (1%)
[^20]: [Hyperglycaemia is associated with impaired muscle signalling and aerobic adaptation to exercise | Nature Metabolism](https://www.nature.com/articles/s42255-020-0240-7) (6%)
[^21]: [A ketogenic diet enhances aerobic exercise adaptation and promotes muscle mitochondrial remodeling in hyperglycemic male mice](https://www.nature.com/articles/s41467-026-69349-5) (1%)
[^22]: [pubmed.ncbi.nlm.nih.gov](https://pubmed.ncbi.nlm.nih.gov/10905483/) (13%)
[^23]: [Partial Leptin Reduction as an Insulin Sensitization and Weight Loss ...](https://www.cell.com/cell-metabolism/pdf/S1550-4131(19)30434-6.pdf) (4%)

---

