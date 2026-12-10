# Inventaire des termes difficiles — candidats au glossaire

Périmètre : 112 pages publiées (`index.md` + `_rights` 17, `_definitions` 9, `_reports` 3, `_critique` 23, `_editorials` 18, `_resources` 4, `_drugs` 5, `_did-you-know` 26, `_currents` 6). Corps de texte seulement : front matter, SVG, balises HTML et tags Liquid retirés. Comptage = nombre de pages où le terme apparaît au moins une fois (regex, insensible aux variantes listées). Scripts et comptages bruts : `/tmp/claude-0/s/485754151997/scratchpad/count2.py`, `counts2.json` (même dossier).

Abréviations des pages : `rights/` `defs/` `crit/` `edit/` `drugs/` `dyk/` `curr/` `rep/`.
Classement = portée (nombre de pages) × difficulté estimée (1 à 3) pour un lecteur cultivé non clinicien.
Déjà couverts dans `_glossary/` : **[G]** (25-hydroxyvitamin-d, vitamin-d-blood-levels, bolus-dose, reading-a-ratio, toll-like-receptors).

Réserves sur les comptages : certains motifs sont gonflés par l'usage courant du mot (*depletion/deplete*, *insufficient*, *threshold*, *status*, *membrane*), donc leur chiffre est un plafond. *Specificity* sert surtout au sens juridique (« clinical specificity ») dans `_definitions` ; le sens test (sensibilité/spécificité) ne concerne qu'environ 11 pages.

## 1. Tableau classé

| # | Terme (tel qu'il apparaît) | Catégorie | Pages | Exemples (≤4) | Pourquoi on bute | Idée de schéma |
|---|---|---|---|---|---|---|
| 1 | reference range / normal range | tests | 40 | rights/folate, rights/coenzyme-q10, index, defs/all-medicine-is-preventive | « normal » = 95 % d'une population, pas « suffisant » | courbe en cloche, bornes 2,5–97,5 %, zone optimale décalée |
| 2 | serum / plasma vs intracellular (compartiments) | physiologie | 61 | rights/magnesium, rights/potassium, crit/behind-every-test-an-industry, dyk/magnesium-serum-test-misses-99-percent | pourquoi le sang ne reflète pas les cellules | iceberg ou réservoirs : sang 1 %, cellules/os 99 % |
| 3 | cofactor / coenzyme | biochimie | 39 | rights/folate, rights/riboflavin-b2, index, crit/one-missing-letter | rôle exact d'un « cofacteur » flou | clé (cofacteur) qui active la serrure (enzyme) |
| 4 | RCT (randomised controlled trial), placebo, double-blind | méthodologie essais | 35 | rights/coenzyme-q10, rights/omega-3, crit/calibrated-for-nothing, drugs/statins | logique du tirage au sort et du masquage | deux bras tirés au sort, placebo vs actif |
| 5 | subclinical / insufficiency vs deficiency | clinique | 37 (subclinical seul : 15) | rights/magnesium, rights/riboflavin-b2, defs/all-medicine-is-preventive, dyk/magnesium-subclinical-public-health-crisis | carence sans maladie visible : paraît contradictoire | échelle continue : optimal → insuffisance → carence franche |
| 6 | red-cell / RBC folate, RBC magnesium (erythrocyte) | tests | 26 | rights/folate, rights/magnesium, crit/behind-every-test-an-industry, crit/john-68-a-model-case | pourquoi doser dans le globule rouge | globule rouge = mémoire de 120 jours vs sérum instantané |
| 7 | ferritin (+ transferrin saturation) | tests | 24 | rights/iron, index, crit/ferritin-24-a-model-case, crit/the-ferritin-threshold | stock vs circulant ; faussée par l'inflammation | réservoir de fer + robinet transferrine |
| 8 | methylation / one-carbon / SAMe / homocysteine | biochimie | 25 | rights/folate, rights/choline, crit/john-68-a-model-case, dyk/creatine-methylation-budget | cycle abstrait, homocystéine = marqueur d'embouteillage | cycle méthionine–homocystéine, B9/B12/B2/B6 aux étapes |
| 9 | enzyme | biochimie | 36 | rights/folate, rights/thiamine-b1, index, crit/one-missing-letter | base nécessaire à « cofacteur » | none needed (fusionner avec cofactor) |
| 10 | functional tests: ETKAC, EGRAC, MMA, holotranscobalamin | tests | 19 | rights/thiamine-b1, rights/riboflavin-b2, crit/behind-every-test-an-industry, dyk/b12-serum-test-late-insensitive | sigles opaques ; mesurer une fonction plutôt qu'un taux | enzyme avant/après ajout du cofacteur : coefficient d'activation |
| 11 | RDA / EAR / Adequate Intake / UL (DRI) ; IOM, EFSA | réglementaire | 30 | rights/vitamin-d, rights/choline, crit/ai-mirror-medical-information-zinc, dyk/vitamin-e-ninety-percent-americans-below-rda | RDA ≠ besoin individuel ; sigles empilés | courbe de distribution des besoins : EAR au centre, RDA à +2 ET, UL |
| 12 | dosing: pharmacological dose, high-dose/megadose, loading dose, repletion, titration | pharmacologie | 44 | rights/vitamin-c, rights/thiamine-b1, crit/two-doses-one-molecule, defs/all-medicine-is-preventive | dose nutritionnelle vs dose pharmacologique : frontière floue | axe logarithmique des doses : apport, RDA, thérapeutique, UL |
| 13 | ATP / mitochondria / Krebs cycle / electron transport chain / NAD+ | biochimie | 29 | rights/coenzyme-q10, rights/magnesium, crit/one-missing-letter, dyk/nad-decline-tissue-specific | « centrale énergétique » mal comprise | mitochondrie : entrée glucose → ATP, cofacteurs B1/B2/B3/Mg/CoQ10 placés |
| 14 | meta-analysis / systematic review / Cochrane | méthodologie | 23 | rights/magnesium, rights/omega-3, crit/recognised-when-it-hinders, edit/the-seventy-years-task-force | agrégation d'essais hétérogènes | forest plot simplifié |
| 15 | cohort / observational / prospective / cross-sectional / confounding | méthodologie | 34 | rights/omega-3, rights/potassium, crit/the-hunger-we-dont-see, drugs/metformin | association ≠ causalité ; types d'études | frise : transversal (instantané) vs cohorte (suivi) |
| 16 | prevalence / incidence | épidémiologie | 34 | rights/folate, rights/vitamin-d, crit/false-negative-serum-potassium, dyk/iron-deficiency-without-anaemia-most-missed | confusion stock vs flux | baignoire : niveau (prévalence), robinet (incidence) |
| 17 | absorption / bioavailability / malabsorption / intrinsic factor / achlorhydria | physiologie digestive | 30 | rights/folate, rights/coenzyme-q10, crit/two-doses-one-molecule, drugs/proton-pump-inhibitors | avalé ≠ absorbé ≠ utilisé | tube digestif : étapes estomac (acide, FI) → iléon → sang |
| 18 | tissue stores / saturation | physiologie | 28 | rights/iron, rights/thiamine-b1, crit/behind-every-test-an-industry | délai entre apport et taux, épuisement silencieux | réservoir qui se vide avant que le sang ne baisse |
| 19 | statistical significance / p-value / confidence interval / null result | statistiques | 14 | rights/omega-3, rights/vitamin-e, crit/calibrated-for-nothing, crit/strength-they-measure-mass-they-miss | « non significatif » lu comme « pas d'effet » | IC traversant 1 vs IC à côté de 1 |
| 20 | hazard ratio / odds ratio / relative risk / absolute risk / NNT | statistiques | 12 | rights/magnesium, drugs/metformin, crit/researchers-have-discovered-again, dyk/vitamin-k2-arterial-calcification-rotterdam | lire 0,81 ; relatif vs absolu | **[G] reading-a-ratio** (à étendre : absolu vs relatif, NNT) |
| 21 | endpoint / primary outcome / all-cause mortality | méthodologie | 23 | rights/coenzyme-q10, rights/muscle-mass, crit/calibrated-for-nothing | ce qu'un essai mesure vraiment | none needed |
| 22 | post hoc / subgroup analysis | méthodologie | 9 | rights/vitamin-d, rights/potassium, crit/calibrated-for-nothing, drugs/metformin | pourquoi ces analyses sont « exploratoires » | none needed |
| 23 | sensitivity / specificity / false negative | tests | ~13 | rights/potassium, rights/insulin, crit/false-negative-serum-potassium, crit/the-workup-they-do-not-order | test « normal » malgré carence | matrice 2×2 vrais/faux positifs/négatifs |
| 24 | General Comment 12 / 14 ; ICESCR | droit | 21 | rights/water, defs/beyond-right-to-food, defs/a-litigation-brief, crit/ferritin-24-a-model-case | statut juridique d'un « commentaire général » | pyramide : Pacte → Comité → Observation générale |
| 25 | AAAQ / core obligation / justiciability / progressive realization | droit | 14 | rights/water, defs/physiological-rights, defs/a-litigation-brief, index | jargon des droits ESC | grille AAAQ 4 cases avec exemple nutritionnel |
| 26 | units: nmol/L, ng/mL, µmol, mg/dL, mcg/µg, IU | mesure | 33 | rights/vitamin-d, rights/folate, crit/behind-every-test-an-industry, crit/john-68-a-model-case | conversions ; µg vs mg vs UI | table de conversion par marqueur ; échelle de masses |
| 27 | 25(OH)D / calcidiol ; calcitriol (1,25) ; PTH | tests / endocrinologie | 10 | rights/vitamin-d, crit/behind-every-test-an-industry, drugs/diuretics | forme stockée vs active | **[G] 25-hydroxyvitamin-d + vitamin-d-blood-levels** (calcitriol/PTH : compléter) |
| 28 | TSH / T4 / T3 / reverse T3 / deiodinase | endocrinologie | 24 | rights/optimal-hormonal-levels, rep/hypothyroidism, edit/the-life-we-call-normal, dyk/selenium-deiodinase-t4-t3-conversion | boucle de rétrocontrôle, conversion T4→T3 | axe hypophyse→thyroïde, conversion périphérique (Se, Fe) |
| 29 | insulin resistance / HOMA-IR / HbA1c / Kraft test | métabolisme / tests | 21 | rights/insulin, rights/optimal-hormonal-levels, crit/the-workup-they-do-not-order, dyk/insulin-cardiovascular-patients-simply-undiagnosed | glycémie normale malgré hyperinsulinisme | courbes Kraft : glucose stable, insuline qui grimpe |
| 30 | homeostasis | physiologie | 13 | rights/potassium, rights/iron, defs/all-medicine-is-preventive | régulation qui masque la carence | thermostat : le taux sanguin tenu au prix des réserves |
| 31 | electrolytes / hypokalaemia, hypomagnesaemia / Na-K-ATPase | physiologie | 22 | rights/potassium, rights/magnesium, drugs/diuretics, crit/john-68-a-model-case | noms en hypo-/hyper- ; pompe cellulaire | pompe Na/K dans la membrane, Mg comme cofacteur |
| 32 | glutathione / oxidative stress / antioxidant / redox | biochimie | 17 | rights/glutathione, rights/vitamin-e, dyk/oxidative-stress-biomarkers-exist-but-absent-from-care | « antioxydant » galvaudé | chaîne de recyclage : E → C → glutathion → B2/NADPH |
| 33 | folic acid vs folate / 5-MTHF / UMFA ; MTHFR | biochimie / génétique | 16 | rights/folate, rights/riboflavin-b2, crit/behind-every-test-an-industry, dyk/riboflavin-subclinical-deficiency-not-measured | forme synthétique ≠ forme naturelle | chemin acide folique → DHF → THF → 5-MTHF, MTHFR marquée |
| 34 | polymorphism / genetic variant / heterozygous | génétique | 12 | rights/folate, rights/choline, rights/riboflavin-b2 | variation banale vs maladie génétique | deux allèles, enzyme à 100 / 65 / 30 % |
| 35 | half-life | pharmacocinétique | 6 | rights/vitamin-d, rights/omega-3, drugs/diuretics, crit/calibrated-for-nothing | lien demi-vie / régularité des prises | courbe de décroissance exponentielle (voir [G] bolus-dose) |
| 36 | pharmacokinetics / dose-response | pharmacologie | 10 | rights/vitamin-c, rights/potassium, crit/the-blunder-they-called-a-refutation, drugs/ace-inhibitors | relation dose/taux non linéaire (vitamine C) | courbe sigmoïde dose → concentration plasmatique |
| 37 | route: intravenous / intramuscular / parenteral | clinique | 22 | rights/magnesium, rights/iron, crit/two-doses-one-molecule, crit/john-68-a-model-case | pourquoi contourner l'intestin | trois voies vers le sang, ce qui est court-circuité |
| 38 | conditionally essential | nutrition | 10 | defs/all-medicine-is-preventive, crit/one-missing-letter, drugs/statins | essentiel « parfois » : notion floue | spectre : non essentiel → conditionnel → essentiel |
| 39 | endogenous synthesis / de novo / precursor / metabolite / active form | biochimie | ~30 | rights/choline, rights/coenzyme-q10, crit/one-missing-letter | ce que le corps fabrique vs ce qu'il doit recevoir | flèche précurseur → forme active, étape limitante |
| 40 | drug–nutrient depletion (statins/HMG-CoA, PPI, metformin, diuretics) | pharmacologie | 53 (plafond) | drugs/statins, drugs/metformin, crit/recognised-when-it-hinders, dyk/statins-deplete-coenzyme-q10 | mécanisme de la déplétion induite | voie du mévalonate : statine bloque → cholestérol ET CoQ10 |
| 41 | HMG-CoA reductase / mevalonate pathway | biochimie | 7 | rights/coenzyme-q10, drugs/statins, crit/what-the-label-cannot-say | nom imprononçable, clé de la critique statines | idem #40 (même schéma) |
| 42 | receptor | biochimie | 25 | rights/vitamin-d, rights/folate, defs/rights-based-vs-evidence-based | sens moléculaire vs courant | clé/serrure sur membrane ; renvoi [G] toll-like-receptors |
| 43 | membrane / phospholipid | biologie cellulaire | 24 | rights/choline, rights/omega-3, crit/john-68-a-model-case | composition des membranes, rôle choline/oméga-3 | bicouche lipidique, place de DHA et choline |
| 44 | transporter (SLC19A2 etc.) | biochimie / génétique | 14 | rights/thiamine-b1, rights/riboflavin-b2, drugs/metformin | entrée active dans la cellule | porte membranaire saturable |
| 45 | NHANES | épidémiologie / source | 18 | rights/choline, rights/potassium, crit/false-negative-serum-potassium | sigle inconnu, autorité des chiffres | none needed |
| 46 | evidence-based medicine (EBM) / hierarchy of evidence | méthodologie / concept | 11 | rights/magnesium, defs/rights-based-vs-evidence-based | concept-clé du site, souvent pris au mot | pyramide des preuves (avec ses angles morts) |
| 47 | orthomolecular | histoire / concept | 6 | defs/all-medicine-is-preventive, edit/a-second-medical-nemesis, edit/the-seventy-years-task-force | terme rare, connoté | none needed |
| 48 | inflammation markers: CRP / cytokines / IL-6 | immunologie / tests | 10 | rights/iron, rights/omega-3, crit/behind-every-test-an-industry | effet de l'inflammation sur les dosages | ferritine qui monte avec la CRP (réactif de phase aiguë) |
| 49 | flavins FAD/FMN ; TDP (thiamine pyrophosphate) | biochimie | 15 / 6 | rights/riboflavin-b2, rights/thiamine-b1, drugs/metformin | formes actives des vitamines B | vitamine → forme coenzyme (phosphorylée) |
| 50 | vitamin K carboxylation / MGP / MK-4, MK-7 / calcification | biochimie | 9 | rights/vitamin-d, drugs/statins, dyk/vitamin-k2-arterial-calcification-rotterdam | activation des protéines anti-calcification | protéine inactive → carboxylée (K2) → fixe le calcium |
| 51 | standard of care | clinique / droit | 14 | rights/coenzyme-q10, defs/a-litigation-brief | portée juridique du terme | none needed |
| 52 | fortification | santé publique | 23 | rights/folate, rights/iron, crit/behind-every-test-an-industry | mot simple, enjeux techniques | none needed |
| 53 | iatrogenic | clinique | 8 | rights/potassium, crit/recognised-when-it-hinders, edit/a-second-medical-nemesis | mot savant | none needed |
| 54 | baseline | méthodologie | 22 | rights/omega-3, rights/vitamin-c, defs/rights-based-vs-evidence-based | statut de départ qui conditionne l'effet | deux courbes de réponse selon le statut initial |
| 55 | neuropathy / myopathy / cardiomyopathy | clinique | 11 / 4 / 3 | rights/thiamine-b1, rights/vitamin-e, drugs/statins | familles de termes en -pathy | none needed |
| 56 | Wernicke / beriberi / pellagra / scurvy | histoire clinique | 8 / 5 | rights/thiamine-b1, rights/vitamin-c, crit/calibrated-for-nothing | maladies de carence historiques | none needed (frise éventuelle) |
| 57 | macrocytosis / MCV / megaloblastic anaemia | tests | 6 | rights/folate, crit/behind-every-test-an-industry | indice de taille des globules | globules normaux vs gros (B9/B12) vs petits (fer) |
| 58 | omega-3 index / omega-6:omega-3 ratio / EPA, DHA | tests / nutrition | 8 | rights/omega-3, edit/the-tragedy-of-diagnosis, dyk/depression-bipolar-real-chemical-imbalances | % dans les membranes des globules | barre : % EPA+DHA, zones < 4 % / > 8 % |
| 59 | epigenetic | biologie | 5 | rights/folate, rights/choline, curr/emily-ho | concept à la mode, mal compris | méthyles sur l'ADN qui éteignent un gène |
| 60 | body composition: DEXA / BIA / sarcopenia / lean mass | tests / clinique | 10 | rights/muscle-mass, crit/strength-they-measure-mass-they-miss, dyk/muscle-loss-strongest-predictor-frailty | méthodes de mesure de la masse musculaire | silhouette : os / muscle / graisse |
| 61 | TPO antibodies / autoimmune | immunologie | 12 | rights/iron, rights/optimal-hormonal-levels | anticorps contre son propre organe | none needed |
| 62 | lipoproteins LDL / VLDL | métabolisme | 8 | rights/choline, rights/vitamin-e | transporteurs des graisses (choline → VLDL) | foie exportant les graisses via VLDL (choline requise) |
| 63 | neural tube defects | clinique | 4 | rights/folate, rights/choline | jargon obstétrical | none needed |
| 64 | nocebo / intention-to-treat / UL / HAS | divers | 1–2 | drugs/statins, rights/vitamin-e, rights/vitamin-d | faible portée | none needed — glossaire secondaire |

## 2. Top 12 pour commencer

1. **Reference range** — l'argument le plus récurrent du site (« normal » ≠ suffisant), 40 pages ; schéma en cloche très parlant.
2. **Serum vs intracellular (compartiments)** — 61 pages ; c'est la critique centrale des tests (Mg, K, B1…), un seul schéma sert partout.
3. **Cofactor / enzyme** — 39 pages ; prérequis pour comprendre presque toutes les fiches `_rights`.
4. **Subclinical deficiency / insufficiency** — notion fondatrice des droits physiologiques, souvent lue comme une contradiction.
5. **RCT / placebo / double-blind** — 35 pages ; base pour suivre toute la critique EBM.
6. **Methylation cycle (homocysteine, SAMe, folate/B12/B2)** — 25 pages, très abstrait ; un schéma de cycle débloque folate, choline, B2, B12.
7. **Functional tests (ETKAC, EGRAC, MMA, holoTC)** — sigles opaques, cœur de la thèse « on ne mesure pas ce qui compte ».
8. **RDA / EAR / UL (DRI)** — 30 pages ; distinguer apport populationnel et besoin individuel est central pour le site.
9. **Red-cell (RBC) folate / magnesium** — 26 pages ; explique le choix du compartiment mesuré, complète #2.
10. **Ferritin** — 24 pages, plusieurs vignettes cliniques (`ferritin-24`, `the-ferritin-threshold`) ; seuils discutés.
11. **Dose ranges (pharmacological / high-dose / loading)** — 44 pages ; frontière nutrition/médicament au cœur de l'argument.
12. **Mitochondria / ATP** — 29 pages ; ancre commune de B1, B2, Mg, CoQ10, fer, NAD.

Juste derrière : statistical significance / confidence interval (lecture des « null results »), observational vs RCT, sensitivity/specificity, thyroid axis, insulin resistance/Kraft.

## 3. Regroupements proposés (une entrée, plusieurs variantes)

- **Reading a ratio** [G existant] : hazard ratio / odds ratio / relative risk — à étendre ou doubler d'une entrée « absolute vs relative risk / NNT ».
- **Statistical significance** : p-value / confidence interval / « no significant difference » / null result / underpowered.
- **Randomised controlled trial** : RCT / randomised / placebo / double-blind / intention-to-treat / baseline.
- **Pooled evidence** : meta-analysis / systematic review / Cochrane / pooled analysis.
- **Observational study** : cohort / prospective / cross-sectional / confounding / (association vs causation).
- **Subgroup and post hoc analysis** : post hoc / subgroup / exploratory.
- **Compartments** : serum / plasma / whole blood / red-cell / intracellular / extracellular / tissue stores.
- **Reference range** : normal range / reference interval / lab range / cut-off / threshold / « optimal » vs « normal ».
- **Test accuracy** : sensitivity / specificity / false negative / false positive.
- **Functional tests** : ETKAC (B1) / EGRAC (B2) / MMA et holotranscobalamin (B12) / homocysteine (B9-B12-B2-B6).
- **Dietary reference values** : RDA / EAR / AI (Adequate Intake) / UL / DRI ; organismes IOM-NAM, EFSA (renvoi).
- **Cofactor** : cofactor / coenzyme / active form / FAD-FMN / TDP / pyridoxal phosphate.
- **Methylation** : methylation / one-carbon metabolism / SAMe / homocysteine / methyl donor / MTHFR / 5-MTHF / folic acid vs folate / UMFA.
- **Energy metabolism** : ATP / mitochondria / Krebs cycle / glycolysis / electron transport chain / NAD+ / CoQ10.
- **Oxidative stress** : antioxidant / redox / free radicals / glutathione (GSH/GSSG).
- **Dose** : pharmacological dose / high-dose / megadose / loading dose / repletion / titration / bolus [G bolus-dose].
- **Absorption** : bioavailability / malabsorption / intrinsic factor / pernicious anaemia / achlorhydria (PPI).
- **Thyroid axis** : TSH / T4 / T3 / free & reverse T3 / deiodinase / TPO antibodies.
- **Insulin** : insulin resistance / hyperinsulinaemia / HOMA-IR / HbA1c / Kraft test.
- **Electrolytes** : hypo-/hyperkalaemia, hypomagnesaemia, hypocalcaemia / Na-K-ATPase / electrolyte.
- **Vitamin D forms** [G existants] : 25(OH)D / calcidiol / calcitriol / PTH.
- **Rights instruments** : ICESCR / General Comment 12 & 14 / AAAQ / core obligation / progressive realization / justiciability.
- **Drug-induced depletion** : statins (HMG-CoA, mevalonate) / PPI / metformin / diuretics — une entrée « mécanisme », les fiches `_drugs` détaillant.
- **Iron status** : ferritin / transferrin saturation / haemoglobin / MCV.
- **Body composition** : DEXA / BIA / lean mass / sarcopenia / frailty.
- **Study frequencies** : prevalence / incidence.

Remarque : seules 6 inclusions `term.html` existent aujourd’hui, toutes dans `_rights/vitamin-d.md` ; aucune autre page publiée ne pointe encore vers le glossaire.
