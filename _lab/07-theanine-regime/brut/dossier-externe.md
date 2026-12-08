# Dossier externe reçu le 2026-12-08 (NON VÉRIFIÉ, voir ../00-fiche.md pour les corrections)

# La théanine et l'illusion du « mg/jour » — dossier pour un article

## 1. La thèse, en une phrase

> **La littérature clinique sur la L‑théanine modélise une substance à demi‑vie de ~1 h comme si elle était à libération prolongée : elle rapporte des totaux quotidiens (« 200–400 mg/j ») au lieu de régimes posologiques (dose unitaire × intervalle × heure × délai avant mesure), et évalue les effets à des moments où, selon sa propre pharmacocinétique, il ne reste plus de molécule.**

C'est une critique **falsifiable et quantitative** — donc publiable, ce qui n'est pas le cas des critiques de type « les études sont hétérogènes ».

## 2. L'état des lieux en quatre lignes

| Méta‑analyse / revue | Portée | Ce qu'elle conclut | Ce qu'elle ne fait pas |
|---|---|---|---|
| Mátyus et al. 2026, *Molecular Psychiatry* | 31 ECR, n = 1168 | Effet aigu sur le stress SMD = 0,31 (surtout essais à haut risque de biais) ; attention SMD = 0,51 ; anxiété non significative sauf 1 essai (400 mg/j, 8 sem.) [^1] | Aucune analyse dose‑réponse ni par régime ; mélange dose unique et prises répétées |
| Cotter et al. 2026, revue | Cognition, humeur, sommeil | Cognition ~100–400 mg (dose unique) ; stress 200–400 mg/j ; sommeil 200–450 mg/j ; « optimal dosing protocol remains unclear » [^2] ; dose‑réponse « limited and inconsistent » [^2] | Sans objet : la revue recommande elle‑même l'étude qui manque |
| Dassanayake et al. 2025, revue syst. sommeil | 19–22 ECR, n ≈ 550–897 | Effets petits à moyens sur le sommeil subjectif ; **concentrations de 50 à 1000 mg/j, prises de 1 à 4 fois/j, durée d'une nuit à 8 semaines** [^3] ; sous‑groupe suggérant < 200 mg [^3] | Les auteurs notent que l'hétérogénéité de **timing** fait partie des explications de l'effet limité |
| Bulman et al. 2026, THESleep | 60 sujets, 4 bras 100/200/400 mg, 14 j | Premier essai conçu pour trouver une dose optimale [^4] | **L'horaire d'administration n'est pas précisé dans le résumé** — et le régime est un total quotidien |

Le point rhétoriquement décisif : **les trois revues les plus récentes demandent explicitement l'essai dose‑réponse**, ce qui vous dispense d'argumenter que la question est ouverte. Vous n'avez qu'à expliquer *pourquoi* l'essai tel qu'il est conçu (THESleep compris) ne répondra pas complètement.

## 3. Le socle pharmacocinétique (et le calcul qui fait l'article)

Paramètres humains établis, unique étude à doses multiples avec modélisation (15 hommes sains, 25–99 mg, 1 compartiment) [^5] :

| Paramètre | Valeur |
|---|---|
| Latence (t_lag) | 8–10 min |
| t½ absorption | 9–21 min |
| Tmax | 41–55 min |
| **t½ élimination** | **55–70 min** (moyenne ~65) |
| Cmax,70 | 0,97–4,43 mg/L |
| Cl/F | 0,20 ± 0,04 L/min |
| Linéarité | Cmax,70 = 0,045·D − 0,073 (R² = 0,89) ; AUC70 = 5,783·D + 5,293 (R² = 0,87) — **établie sur 20–100 mg seulement** [^5] |

Avec $k = \ln 2/65 = 0{,}01066\ \text{min}^{-1}$, on obtient des chiffres que tout relecteur peut vérifier :

| Grandeur | Valeur | Conséquence pour les essais |
|---|---|---|
| 5 demi‑vies | 325 min ≈ **5,4 h** | Durée d'exposition « pleine » ≈ une demi‑journée de veille |
| Résiduel à 10 h | 0,17 % du pic | Hidese mesure à 10–12 h du soir → **Cp quasi nulle** [^6] |
| Résiduel à 12 h | 0,045 % | Un « 200 mg/j » en 1 prise = 1 bolus/24 h, pas une exposition continue |
| Rapport d'accumulation 1/(1−e^(−kτ)) | q6h : 1,02 ; q4h : 1,08 ; q3h : 1,17 ; q2h : 1,38 | **Aucune accumulation** au‑delà de q4h |
| Temps > 50 % Cmax | 65 min | Fenêtre utile très étroite |
| Temps > 20 % Cmax | ~150 min après le pic | Même un schéma q4–6h laisse des creux profonds |

Deux corollaires originaux, qui constituent la valeur ajoutée de l'article :

1. **Le « plateau » clinique observé (100–400 mg) n'est pas une dose‑réponse : c'est un artefact de mesure.** Si l'effet est lié à Cmax, comparer 200 et 400 mg revient à comparer deux pics ; si l'effet est lié au temps passé au‑dessus d'un seuil, il faut l'intégrer. Aucun essai ne permet de trancher, parce qu'aucun n'a mesuré la concentration.
2. **« Couverture continue » est pharmacologiquement impossible avec les formes actuelles.** q4–6h plafonne à un trough de 2–8 % du pic. Toute prétention à un effet de fond par gélules immédiates est non falsifiée *et* non falsifiable avec les données existantes — sauf formulation à libération modifiée, dont je n'ai trouvé aucune caractérisation PK publiée (point à vérifier lors de votre recherche documentaire, mais à formuler comme « nous n'avons pas identifié »).

## 4. Taxonomie des défauts — la charpente critique

| # | Défaut | Exemple documenté | Ce que ça invalide |
|---|---|---|---|
| D1 | **Unité d'exposition inadaptée** : total quotidien au lieu de dose × intervalle | « 50 à 1000 mg/j, 1 à 4 fois/j » [^3] | Toute comparaison inter‑essais |
| D2 | **Confusion dose unique / prises répétées** dans les méta‑analyses | Mátyus sépare les objectifs mais pas les estimations [^1] | L'inférence « 200–400 mg/j » |
| D3 | **Découplage entre administration et mesure** | Hidese : 200 mg au coucher, bilans 10 h–12 h [^6] | L'attribution causale des effets « chroniques » |
| D4 | **Extrapolation PK hors du domaine validé** : 200–400 mg utilisés cliniquement, PK caractérisée jusqu'à ~100 mg [^5] | Cmax prédite à 200 mg ≈ 8,9 mg/L, jamais mesurée ; saturation possible des transporteurs | Toute hypothèse de proportionnalité au‑delà de 100 mg |
| D5 | **Relation non monotone ignorée** | 100 et 200 mg améliorent vitesse/attention, 400 mg non ; 400 mg seul efficace sur le P3b auditif [^3] | Le présupposé « plus = mieux » des recommandations |
| D6 | **Aucune analyse dose‑réponse** dans les méta‑analyses (pas de méta‑régression dose, pas de modèle Emax) | Mátyus 2026, Dassanayake 2025 | La possibilité même d'un EC₅₀ |
| D7 | **Régime non rapporté** (horaire, jeûne, co‑ingestion protéique) — échec à l'item 8 de TIDieR | Hidese : compliance « checked only verbally » [^6] | Reproductibilité, et l'absorption est compétitive (transporteurs d'acides aminés) |
| D8 | **Aucune étude PK/PD** : pas un essai ne dose la théanine plasmatique en parallèle des outcomes | — | Tout modèle concentration‑effet |
| D9 | **Cécité insuffisante de l'horaire** : le placebo ne peut pas mimer la signature sensorielle/aspect d'une gélule active à heure fixe | — | Risque de biais spécifique aux essais « moment d'administration » |

## 5. Ce que la littérature ne permet pas de dire

- Qu'une dose de 400 mg vaut mieux que 200 mg (aucun essai parallèle dose fixe avec critère clinique principal).
- Qu'un effet « chronique » existe indépendamment du sommeil (mesures faites à Cp nulle).
- Qu'un effet de fond existe (aucun régime de couverture continue testé).
- Qu'un seuil plasmatique existe (aucune PK/PD).
- Que le résultat de Sarris (450–900 mg/j, divisé en 2 prises, négatif sur l'anxiété) réfute la théanine dans le TAG : le seul essai ayant utilisé un **schéma divisé** est aussi le seul négatif sur le critère principal [^7] — ce qui mérite discussion plutôt que conclusion.

## 6. Le design qui manque (grille de lecture)

| Dimension | Ce que la littérature fait | Ce qu'il faudrait |
|---|---|---|
| Facteur | 1 dose vs placebo | ≥ 3 doses fixes en parallèle + placebo |
| Unité | mg/jour | dose unitaire × fréquence, avec trough documenté |
| Ancrage temporel | variable | dose 30–45 min avant le critère (aigu) **ou** q6h pendant 7 j avec mesure à trough (chronique) |
| PK | absente | Cp sériques chez un sous‑échantillon → modèle PK/PD (Emax, EC₅₀, Hill) |
| Critère | hétérogène | critère principal unique + fenêtre pré‑spécifiée |
| Contrôle | placebo | + contrôle « horaire » (placebo à la même heure, même nombre de prises) |
| Analyse | comparaisons 2 à 2 | méta‑régression / modèle dose‑réponse (Emax, spline) |
| Rapport | mg/j | TIDieR complet + courbe Cp |

Le point le plus publiable : **un essai q6h avec mesure à trough est le seul design capable de distinguer un effet pharmacodynamique direct d'un effet indirect (sommeil, humeur) — et il n'a jamais été fait.**

## 7. Trois formats d'article possibles

| Format | Volume | Forces | Faiblesses | Délai |
|---|---|---|---|---|
| **A. Perspective méthodologique** | 2 500–3 500 mots, 1 figure | Rapide, forte lisibilité | Faible originalité formelle | 2–3 mois |
| **B. Méta‑recherche : « regimen audit »** ⭐ | 4 000–5 000 mots | Originalité réelle : extraction systématique du régime + simulation PK par essai | Charge de travail (double extraction, 60–80 essais) | 6–9 mois |
| **C. Protocole d'essai PK/PD** | 3 500 mots | Utile, finançable | Demande un promoteur | 4–6 mois |

**Recommandation : B, avec A en « commentary » parallèle.** Le format B transforme une intuition juste en donnée : *« dans X % des essais, la concentration plasmatique simulée au moment de la mesure était < 1 % de la Cmax »*. C'est une statistique qu'on cite.

## 8. Plan détaillé pour le format B

1. **Introduction** — le « mg/jour » comme unité héritée des essais chroniques ; pourquoi elle est inadaptée pour t½ ≈ 65 min ; question de recherche en une phrase (PICO‑like : chez l'adulte, quel régime posologique a été réellement testé, et quelle exposition plasmatique cela implique‑t‑il ?).
2. **Méthodes**
   - Sources : PubMed, Embase, CENTRAL, ClinicalTrials.gov, ICTRP ; essais contrôlés randomisés, toute indication, 1995–2026.
   - Extraction (grille ci‑dessous).
   - Reconstruction PK : modèle 1 compartiment, paramètres de van der Pijl [^5], $C(t)=\frac{F D k_a}{V(k_a-k)}\,(e^{-k(t-t_{lag})}-e^{-k_a(t-t_{lag})})$, avec $k_a=\ln2/15$, $k=\ln2/65$, $t_{lag}=10$ min, V/F = 19 L.
   - Sorties par essai : Cmax, trough, Cp au moment de la mesure, % du temps de veille > 20 % Cmax, nombre de prises/jour, AUC quotidienne.
   - Analyse : distribution des régimes ; méta‑régression exploratoire (dose vs effet) avec avertissement sur l'agrégation ; sensibilité en excluant les essais où Cp_mesure < 5 % Cmax.
   - Rapport : PRISMA 2020 ; enregistrement PROSPERO.
3. **Résultats** (attendus) : n essais ; % rapportant l'heure d'administration ; % à prise unique ; Cp_mesure médiane en % de Cmax ; nombre d'essais avec trough documenté (probablement 0).
4. **Discussion** : les quatre inférences non autorisées (§5) ; proposition d'un standard de reporting minimal (encadré).
5. **Encadré « Reporting standard for L‑theanine trials »** (8 items) — c'est ce qui rend l'article citable et utile.
6. **Limites** : modèle 1 compartiment, paramètres issus de 15 hommes jeunes à 25–100 mg, extrapolation à 400 mg non validée, variabilité inter‑individuelle de la t½ (55–70 min, p = 0,07 pour la dépendance à la dose) [^5].

**Grille d'extraction (à publier en supplément) :** dose unitaire ; nb de prises/j ; heure(s) ; à jeun/avec repas ; formulation ; durée ; heure de la mesure ; délai dernière prise → mesure ; matrice (plasma/urine) dosée ? ; critère principal ; effet ; risque de biais (RoB 2).

## 9. Figures à produire

- **Fig. 1** — Courbes simulées 200 mg ×1, ×2 (q6h), ×4 (q3h) sur 24 h, avec zones de mesure des essais superposées. C'est la figure qui vend l'article.
- **Fig. 2** — « Cp au moment de la mesure / Cmax » par essai, trié ; ligne à 5 % et 1 %.
- **Fig. 3** — Effet standardisé vs dose, code couleur = nombre de prises/jour (montre la non‑monotonie et la confusion).
- **Tableau 1** — les régimes réels des essais phares ; **Tableau 2** — paramètres PK et calculs dérivés ; **Encadré 1** — standard de reporting.

## 10. Objections à désarmer d'avance

| Objection | Réponse à intégrer |
|---|---|
| « t½ plasmatique ≠ durée d'effet » | Vrai, et c'est un argument *pour* notre point : personne ne peut dire laquelle des deux on mesure, faute de PK/PD. Retenir un compartiment érythrocytaire possible [^5] et l'absence de données tissulaires (BBB). |
| « La théanine agit par métabolites (éthylamine, glutamate) » | Renforce la critique : la cinétique des métabolites n'est jamais rapportée, donc l'exposition effective est inconnue. |
| « Les effets chroniques passent par le sommeil, pas par une présence continue » | Plausible → c'est précisément pourquoi il faut un bras q6h vs prise unique vs coucher, et un critère médiateur (sommeil) pré‑spécifié. |
| « Vous construisez un homme de paille » | Anticiper : Sarris a utilisé un schéma divisé ; Hidese a choisi un horaire raisonné. Le problème n'est pas l'absence totale de réflexion mais l'absence de **système** de reporting. |
| « Les données PK sont limitées » | Oui — et c'est un résultat : 25–100 mg caractérisés, 200–400 mg utilisés depuis 25 ans. **L'écart entre doses étudiées et doses prescrites est en soi un résultat.** |

## 11. Cibles éditoriales et titres

| Revue | Angle | Pourquoi |
|---|---|---|
| *Nutritional Neuroscience* / *Journal of Dietary Supplements* | B | Cœur de cible, accepte les audits méthodologiques |
| *European Journal of Clinical Pharmacology* | B | La critique du « mg/jour » y est comprise immédiatement |
| *Advances in Nutrition* / *Nutrients* (perspective) | A | Diffusion large, rapide |
| *Contemporary Clinical Trials Communications* | C | Protocole |
| *BMJ Open* / *Accountability in Research* | B (méta‑recherche) | Si vous visez la portée méthodologique générale |

**Titres candidats :**
- « 200 mg/day of what? Administration regimens in L‑theanine trials are incompatible with its 65‑minute half‑life »
- « The dose that wasn't given: a meta‑research audit of L‑theanine dosing regimens and simulated plasma exposure at outcome assessment »
- « Plateau or artefact? Why the L‑theanine dose–response curve cannot be estimated from the published literature »

## 12. Références d'ancrage à citer en priorité

1. van der Pijl et al., *J Funct Foods* 2010 — PK de référence, linéarité 20–100 mg [^5]
2. Mátyus et al., *Mol Psychiatry* 2026 — méta‑analyse 31 ECR [^1]
3. Cotter et al. 2026 — revue cognition/humeur/sommeil, « optimal dosing unclear » [^2]
4. Dassanayake et al., *Sleep Med Rev* 2025 — hétérogénéité des régimes, sous‑groupe < 200 mg [^3]
5. Hidese et al., *Nutrients* 2019 — cas d'école du découplage [^6]
6. Sarris et al., *J Psychiatr Res* 2019 — seul essai à schéma divisé [^7]
7. Bulman et al., *Contemp Clin Trials* 2026 — THESleep [^4]
8. Hoffmann et al., TIDieR, *BMJ* 2014 — cadre de reporting

---

**Le mot de la fin pour votre §1** : le problème n'est pas que la théanine ne marche pas ; c'est que la communauté a adopté, sans justification, une unité d'exposition empruntée aux médicaments à demi‑vie longue, et que cette unité rend la question dose‑réponse **structurellement inestimable** avec les données publiées. Un article qui le démontre par simulation, essai par essai, est publiable sans avoir à produire de nouvelle donnée clinique.

**References**

[^1]: [Cognitive and affective effects of L-Theanine: a systematic review and meta-analysis of 31 randomized trials | Molecular Psychiatry](https://www.nature.com/articles/s41380-026-03727-9)
[^2]: [Effects of L-theanine on cognition, mood and sleep: evidence from human trials - PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13587617/)
[^3]: [The effects of L-theanine consumption on sleep outcomes: A systematic review and meta-analysis - ScienceDirect](https://www.sciencedirect.com/science/article/pii/S1087079225000292)
[^4]: [THESleep project, study protocol - PubMed](https://pubmed.ncbi.nlm.nih.gov/41991056/)
[^5]: [Human disposition of L–theanine in tea or aqueous solution](https://gwern.net/doc/tea/2010-vanderpijl.pdf)
[^6]: [Hidese et al. 2019 - PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6836118/)
[^7]: [Sarris et al. 2019 - PubMed](https://pubmed.ncbi.nlm.nih.gov/30580081/)
