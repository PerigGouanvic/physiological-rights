# Relance Kagi — audit du rapport du groupe 5

> But : faire que Kagi **rouvre ses propres sources** et re-cite le passage complet autour de
> chaque affirmation, pour que la troncature se corrige d'elle-même. On ne lui demande pas de
> prouver que la supplémentation marche (ce serait réintroduire le biais, à l'envers) : on lui
> demande de citer en entier ce qu'il a déjà cité à moitié. Neutre et mécanique.
>
> À coller dans une **conversation Kagi neuve**, à la suite du rapport du groupe 5 (ou seul,
> les sources sont nommées). Une seule relance.

---

```text
Réponds uniquement à partir de sources que tu as ouvertes. Pour chaque élément : citation exacte en langue originale, entre guillemets, avec l'URL. Pas de synthèse, pas d'interprétation, pas de conseil. Si tu ne trouves pas, écris « non trouvé ».

This is an audit of citations, not a new question. For each source below, reopen it and quote the COMPLETE passage, including the sentence immediately before and immediately after the part relevant to the claim. Do not paraphrase, do not conclude.

1. Lykkesfeldt & Tveden-Nyborg, "The Pharmacokinetics of Vitamin C", Nutrients 2019 (PMC6835439), section 2.1.5 "Steady State Homeostasis Following Oral Administration". The 70–80 µM plasma maximum is quoted from here. Quote the two sentences that immediately FOLLOW the "70–80 µM" sentence in the same paragraph. What steady-state plasma concentration do the authors estimate for a dose of 2 g three times a day, and from which reference do they derive it?

2. Davis et al., "Liposomal-encapsulated Ascorbic Acid...", Nutr Metab Insights 2016 (PMC4915787). Quote the single Results sentence that reports what happened to TBARS (lipid peroxidation) after forearm ischemia–reperfusion in each arm: placebo, unencapsulated oral, liposomal, intravenous. Then quote verbatim the Funding statement and the Competing Interests statement.

3. Viscovich, Lykkesfeldt & Poulsen, Clin Nutr 2004 (PMID 15380894): quote the Results sentence reporting the effect on plasma fluctuation, with its P value. Is there a companion paper reporting a functional outcome (oxidative DNA damage) on the SAME trial? If so, give its PMID and quote its conclusion sentence verbatim.

4. Ginter, Bobek & Vargová, "Tissue levels and optimum dosage of vitamin C in guinea pigs", Nutr Metab 1979 (PMID 424088): quote the FINAL sentence of the abstract. State the dietary concentration (% w/w) that reached near-maximal tissue steady-state levels, and convert that percentage to mg per kg of feed.

5. Arithmetic, no source needed: for a saturable transporter with occupancy S/(Km+S), compute the value at S = 70 µM and at S = 220 µM, first with Km = 30 µM, then with Km = 100 µM. For each Km, state the relative increase in occupancy going from 70 to 220 µM.

For each item: exact quote in the original language, the URL, and "non trouvé" if you cannot open the source. Do not add commentary beyond what is asked.
```

---

## Ce qu'on regarde dans la réponse (pour « voir le résultat »)

- **1** doit faire ressortir « It may be possible to exceed … by several fold » et l'estimation
  ~250 µM pour 2 g × 3/j — la phrase que le rapport avait coupée.
- **2** doit donner « this increase was prevented by all of the vitamin C treatments » (les
  trois formes protègent) et le financement Empirical Labs / conflit Valimenta.
- **3** doit retrouver Møller 2004 (PMID 15309445) et sa conclusion, et le P = 0,003 sur la
  fluctuation.
- **4** doit donner « Maximal tissue steady-state levels of vitamin C are probably optimal for
  the guinea pigs' health » et 0,5 % p/p = 5 000 mg/kg.
- **5** : à Km 30, 70 → 220 µM = +26 % ; à Km 100, +67 %.

Si Kagi re-cite tout cela de lui-même, c'est que la troncature venait du cadrage de la question,
pas des sources. S'il « ne trouve pas » un passage qu'on sait présent, noter l'écart : c'est la
leçon 1 de `METHODE.md` (ne jamais prendre un résumé de moteur pour une lecture).
