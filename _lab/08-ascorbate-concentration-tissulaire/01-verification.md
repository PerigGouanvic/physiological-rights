# Vérification : groupe 5, concentration tissulaire, SVCT2, AUC contre Cmax

Matériau : rapport Kagi du 9 déc. 2026, versé tel quel dans
`brut/kagi-2026-12-09-groupe-05.md`.

Vérification du 9 déc. 2026 (session cloud) : PubMed (eutils), et textes intégraux PMC pour
trois sources. **Lu en texte intégral (passages ciblés, pas lecture complète)** :
Lykkesfeldt 2019, Harrison & May 2009, Davis 2016. **Vu au résumé** : Ginter 1979,
Viscovich 2004, Møller 2004, Schleicher 2009. Le reste n'a été vérifié qu'en existence
(titre, auteurs, revue). KB et Reddit hors service dans cette session.

Légende : **OK** · **FAUX** · **INEXACT** (vrai en partie, tronqué, mal attribué) ·
**AJOUT** (absent de la source citée) · **NON VÉRIFIÉ**.

---

## 0. La question de Perig : le rapport est-il orienté par « la supplémentation ne sert à rien » ?

**Pour le rapport, oui, et c'est démontrable référence par référence.** Chaque fois qu'une
source contient une réserve favorable à la supplémentation, le rapport la perd. Deux fois sur
cinq, la revue intermédiaire (Lykkesfeldt 2019) penchait déjà dans ce sens, et le moteur a
accentué la pente (§1).

**Pour les auteurs des sources, en partie seulement.** Ce qu'on peut documenter, c'est le
vocabulaire (« saturation », « supraphysiological »,
« benefits have yet to be documented ») et un compte rendu sélectif. Lykkesfeldt rend
compte d'un essai dont il est coauteur (Viscovich 2004) sans en donner le résultat
significatif, ni le résultat fonctionnel publié sur le même essai (Møller 2004). L'intention,
elle, ne se documente pas. L'origine de la conclusion est connue : Levine 1996, une étude
conçue pour fixer une ANR, conclut que « daily doses above 400 mg have no evident value ». La
question posée (quelle dose sature un volontaire sain préalablement déplété ?) exclut par
construction la question de Perig : de quoi a besoin un tissu sous charge oxydante ?

**Deux nuances contre la lecture de Perig** (§4) :
1. La question 3 du groupe demandait elle-même des données montrant qu'au-delà d'un plancher,
   monter le plasma n'augmente presque pas la captation. C'était l'hypothèse des notes §4. Le
   rapport a répondu à la question posée. L'orientation se loge ailleurs : dans le **plafond**
   supposé.
2. La section AUC du rapport (§4 du rapport) **soutient** la logique des prises fréquentes :
   « duration becomes the only lever ». Elle rejoint Hickey et Cathcart sur le régime. Le
   rapport ne dit pas « inutile », il dit « le bolus est inutile » ; puis il fixe le plancher
   trop bas (60–100 µM).

Distinction de `CLAUDE.md` : la revue dit « l'évidence est faible » (« yet to be
documented ») ; le moteur en fait « le mainstream désapprouve » (« no measured benefit »,
« hard ceiling »).

---

## 1. La chaîne de citation : où le biais entre

| Affirmation du rapport | Ce que dit la revue citée | Ce que dit la source primaire | Verdict |
|---|---|---|---|
| « The oral route hits a hard ceiling […] Plasma plateaus at ~70–80 µM » (§3.5) | Lykkesfeldt 2019, même paragraphe : « It may be possible to exceed the homeostatic saturation level of 70–80 µM by several fold through multiple daily gram doses of vitC. […] a dose of 2 g of vitC given three times a day is likely to result in a steady state plasma concentration of about 250 µM » | Padayatty 2004 : 1,25 g oral → pic 134,8 µM ; 3 g toutes les 4 h → 220 µM (modèle). Hickey 2008 : max Biolab 220 µM sur ~15 000 mesures ; creux matinaux 100–150 µM chez deux usagers de longue date | **INEXACT (troncature)**. Le moteur garde le plateau et coupe la phrase suivante de sa propre source |
| Liposomal 4 g : « no measured benefit on ischemia-reperfusion lipid peroxidation » (§4) | « no beneficial effect on ischemia-reperfusion-induced oxidative stress was observed on lipid peroxidation **over that of the non-encapsulated dose** of vitC » | Davis 2016, texte intégral : « Forearm ischemia–reperfusion […] increased circulating TBARS […] (P < 0.03); **this increase was prevented by all of the vitamin C treatments** and was unaffected by mode of delivery. » Donc 4 g oral ordinaire protège autant que l'IV | **FAUX**. La revue disait « pas mieux que l'oral ordinaire », le moteur en fait « pas de bénéfice ». La source primaire montre un bénéfice des trois formes |
| Libération prolongée : « no significant difference in exposure or other PK variables » (§4) | Même formule (« neither at study start nor after 4 weeks ») | Viscovich 2004 (résumé) : « The fluctuation of ascorbic acid plasma concentrations decreased significantly (P = 0.003) » avec la forme prolongée. Møller 2004, **même essai** : la forme prolongée réduit davantage et plus durablement les lésions oxydatives de l'ADN des cellules mononucléées ; « differences in plasma vitamin C levels at steady state could not explain the difference » | **INEXACT, déjà dans la revue**. La fluctuation est une variable PK et elle diffère. Le résultat fonctionnel, qui va dans le sens de la thèse « durée plutôt que pic », est omis. Lykkesfeldt est coauteur des deux papiers |
| Cobaye : régime mélangé > « an alternative (intermittent) regimen » (§4) | (non cité via la revue) | Ginter 1979 (résumé) : régime mélangé > **une prise orale par jour** ; 0,5 % p/p → état « close to maximal tissue steady-state levels » ; à 0,5 %, meilleure transformation du cholestérol en acides biliaires et lipides sériques et hépatiques plus bas qu'à 0,05 % ; « **Maximal tissue steady-state levels of vitamin C are probably optimal for the guinea pigs' health** » | **INEXACT (omission)**. Le moteur garde la comparaison et coupe la conclusion fonctionnelle. 0,5 % p/p = 5 000 mg/kg d'aliment, plus de 3× la dose la plus haute de Hasselholt 2015 (1 500 mg/kg), étude sur laquelle repose la « saturation précoce » du cerveau et des surrénales |
| « guinea-pig in vivo work shows tissue refilling is governed by sustained plasma status rather than transient peaks [^2] » | Lykkesfeldt dit seulement que cerveau et surrénales sont « the fastest to re-establish homeostasis » (réf. Hasselholt 2015) | — | **AJOUT**. Rien sur pic contre soutenu dans la source. L'ajout va dans le sens de la thèse, il n'est pas pour autant étayé |
| Cerveau : « at most ~20% », « difficult if not impossible » (§3.4) | Harrison & May 2009, conclusion : citation **exacte**, sans référence à cet endroit | Même phrase : « larger relative increases may occur if significant oxidant stress has caused localized ascorbate deficiency ». Même revue : l'ischémie-reperfusion **augmente l'ARNm de SVCT2** dans les neurones et la glie ; la glie sans SVCT2 dépend du DHA ; malades d'Alzheimer à ascorbate plasmatique et LCR bas « despite adequate nutritional intake » ; déficit striatal des souris Huntington corrigé par injections d'ascorbate | **OK (citation) / sélectif (contexte)**. L'exception, qui est le cas clinique, passe en subordonnée. La régulation à la hausse du transporteur est omise |
| « above ~500 mg/day the renal excretion coefficient is ~1, so surplus is excreted quantitatively » (§3.5) | « ranges from 0 to 1 depending on the individual's vitC status » | Levine 1996 | **OK** pour le chiffre. La lecture « gaspillé » ignore que l'excrétion suppose le plancher tenu (notes §2) |

**Ce qui se répète.** Dans aucun cas le moteur n'invente une donnée défavorable. Il coupe la
réserve favorable : plateau sans la phrase sur 250 µM, liposomal sans « over that of »,
Ginter sans sa conclusion, libération prolongée sans le résultat de Møller. C'est le
mécanisme de la leçon 2 de `METHODE.md`, mais inversé : ici ce sont les concessions des
sources qui disparaissent.

---

## 2. Erreurs de raisonnement internes au rapport

a. **Contradiction sur la saturation.** §2 : SVCT2 « already ~50–70% occupied at a normal
   plasma level ». Bottom line : « intracellular concentrating capacity is saturated at
   ordinary plasma levels ». Un transporteur occupé à 50–70 % garde 30–50 % de marge sur son
   Vmax. Harrison & May écrivent eux-mêmes que le Km (20–40 µM) « corresponds well to plasma
   ascorbate concentrations of 30–60 µM », c'est-à-dire que le système est calé sur la zone
   où il **répond**.

b. **Glissement du rapport vers la concentration absolue.** « A higher plasma concentration
   does not raise the achievable intracellular/plasma ratio. » C'est trivialement vrai (le
   rapport baisse quand le plasma monte), mais la question porte sur la concentration
   intracellulaire absolue. Si la perte cellulaire (efflux et consommation) est
   d'ordre 1, la teneur à l'état stationnaire est proportionnelle au flux d'entrée :
   +26 % de flux donne +26 % de teneur (§3).

c. **Gradient thermodynamique contre cinétique.** « The gradient is set by the Na⁺
   electrochemical potential » contredit la phrase suivante (« Efflux and consumption set the
   steady state »). Calcul de Claude, avec des valeurs ioniques de manuel (Na⁺ 145/12 mM,
   −70 mV, 2 Na⁺ pour 1 ascorbate) : le plafond thermodynamique est d'environ **2 000×**, alors
   que les rapports observés atteignent au plus ~200×. L'état stationnaire est donc cinétique,
   et il dépend de l'apport.

d. **Population supposée au plancher.** Le rapport traite 50–80 µM comme l'état par défaut
   (« sufficiency states do not [respond] »). NHANES 2003–2004 (Schleicher 2009) : moyenne
   51,4 µM ; fumeurs 35,2 (hommes) et 38,6 µM (femmes) ; carence (< 11,4 µM) 7,1 %. Une
   large part de la population vit sur la partie raide de la courbe. Même dans le modèle du
   rapport, atteindre le plancher est déjà une affaire de supplémentation pour elle.

e. **La surrénale, un non sequitur.** De « le pool surrénalien répond à la demande (ACTH) »,
   le rapport tire « plus qu'à l'apport au-dessus d'un plancher modeste ». Or un pool
   déplétable et régulé se recharge entre deux sollicitations, et la vitesse de recharge
   dépend de l'apport (concentration × durée). Sous stress répété, c'est elle qui compte. Le
   dosage de Sayers prouve que le pool se vide ; il ne dit rien de la vitesse de remplissage.

f. **Le DHA écarté « en conditions normales ».** « plasma DHA is negligible under normal
   conditions, so it matters mainly in oxidant stress/inflammation ». Ce sont précisément
   les conditions de la question. Voir notes §5 (auto-ciblage, horloge de l'hydrolyse) et
   Washko 1993 (14 mM dans le neutrophile activé).

g. **Cible pratique trop basse.** « frequent moderate doses […] that hold plasma at
   60–100 µM ». C'est sous le **creux** des usagers de longue date chez Hickey 2008
   (100–150 µM), sous l'estimation de Lykkesfeldt lui-même pour 2 g × 3/j (~250 µM), et sous
   la moyenne sur 0–4 h après 4 g d'ascorbate de sodium chez Davis 2016 (~108 µM, calcul
   §3).

---

## 3. Le calcul refait avec les concentrations orales réellement atteignables

Le tableau Michaelis-Menten du rapport est juste, mais il saute de 80 µM à 200 µM puis à 1 mM.
Le voici refait sur la plage orale établie dans `_inbox/hickey-dynamic-flow/` et
`_lab/03-…/01-verification.md`. Fraction de Vmax = S/(Km+S). Gain relatif par rapport à
70 µM (plateau de Levine) et à 51 µM (moyenne NHANES).

| Plasma (µM) | D'où vient le chiffre | Km 30 : fraction | gain /70 | gain /51 | Km 100 : fraction | gain /70 |
|---|---|---|---|---|---|---|
| 35–39 | Fumeurs, NHANES 2003–04 | 0,54–0,56 | −23 à −20 % | −15 à −11 % | 0,26–0,28 | −37 à −32 % |
| 51 | Moyenne NHANES 2003–04 | 0,63 | −10 % | — | 0,34 | −18 % |
| 70–80 | Plateau stationnaire, Levine 1996 | 0,70–0,73 | — | +11 à +15 % | 0,41–0,44 | — |
| ~108 | Moyenne 0–4 h après 4 g oral (Davis 2016 ; AUC 7,6 mg/dL·h ÷ 4 h, calcul de Claude) | 0,78 | +12 % | +24 % | 0,52 | +26 % |
| 100–150 | Creux matinal, usagers de longue date (Hickey 2008, n = 2) | 0,77–0,83 | +10 à +19 % | +22 à +32 % | 0,50–0,60 | +21 à +46 % |
| 135 | Pic après 1,25 g (Padayatty 2004, mesuré) | 0,82 | +17 % | +30 % | 0,57 | +40 % |
| 220 | Max Biolab, 15 000 mesures ; modèle Padayatty 3 g/4 h | 0,88 | +26 % | +39 % | 0,69 | +67 % |
| ~250 | Estimation de Lykkesfeldt 2019, 2 g × 3/j | 0,89 | +28 % | +41 % | 0,71 | +73 % |
| > 300 | Hunninghake, soutenu (comm. personnelle via Hickey 2008) | 0,91 | +30 % | +44 % | 0,75 | +82 % |
| ~400 | Pic, 36 g liposomal (Hickey 2008, n = 2) | 0,93 | +33 % | +47 % | 0,80 | +94 % |

Lecture :

1. **Pour un tissu à SVCT2 de haute affinité (Km 30)**, le repère honnête est le plateau de
   Levine (70 µM), pas la moyenne de la population. Passer de **70 µM à 220–250 µM augmente
   le flux d'entrée de ~26–28 %** (et de ~40 % seulement si l'on part de la moyenne NHANES à
   51 µM, ce qui flatte le chiffre — voir §7). Si la perte cellulaire est d'ordre 1, la teneur
   à l'état stationnaire suit (§2b). C'est modeste, mais ce n'est pas « barely » : le rapport
   annonçait « at most ~45% more uptake rate » pour un facteur 12 sur le plasma, et l'omettait
   ensuite.
2. **La colonne Km 100** ne s'applique pas telle quelle au neurone, qui voit le LCR et le
   liquide interstitiel (200–400 µM), pas le plasma. Elle montre seulement ce qui se passerait
   pour toute cellule dont le transporteur aurait une affinité plus basse in vivo. Les Km
   publiés viennent de cellules en culture, et dépendent du Na⁺ et des cations divalents
   (Godoy 2007, **non vérifié ici**).
3. **Les compartiments sans SVCT2** suivent le plasma de près : les globules rouges (≈
   plasma, le meilleur modèle tissulaire selon Hickey 2005), la glie (DHA, 200–400 µM « by
   analogy to ascorbate content in erythrocytes », Harrison & May). Pour eux, 70 → 220 µM
   veut dire ×3.
4. **Sous charge (l'organe est le puits)**, la marge compte plus que la fraction. Si la
   consommation locale approche le débit maximal de livraison, quelques dizaines de pour cent
   de livraison en plus peuvent faire la différence entre suivre et se vider. C'est la logique
   du seuil nernstien de Cathcart (notes §3). **Conjecture**, non testée.
5. **Le levier « durée » du rapport (§4) joue dans le même sens.** Si le creux reste à
   100–150 µM au lieu de redescendre à 50, l'intégrale de l'occupation sur 24 h monte,
   même sans pic.

---

## 4. Ce qui tient dans le rapport, et où Perig doit nuancer

- **La physique de SVCT2 est réelle.** Km 20–40 µM (cultures cellulaires), régulation serrée
  du cerveau (Harrison & May), saturation précoce chez le cobaye (Hasselholt 2015). Pour les
  organes concentrateurs sains, le gain marginal d'un plasma plus haut **est** modeste. Les
  notes §4 l'avaient déjà admis.
- **Le vrai levier de ces organes est le nombre de transporteurs**, que le rapport cite sans
  en tirer la suite : il est régulé (à la hausse après ischémie-reperfusion selon Harrison &
  May ; à la baisse en inflammation, à documenter au groupe 14).
- **La section AUC converge avec Hickey et Cathcart sur le régime** (fréquence, durée). Le
  désaccord porte sur la **hauteur du plancher** tenable par voie orale. C'est exactement le
  litige Levine–Hickey du dossier `hickey-dynamic-flow` : même cinétique, plafond contre flux.
- **Corrections justes du rapport à garder** : le piège de nomenclature de Sotiriou 2002
  (titre « Slc23a1 », gène orthologue de SVCT2) ; les érythrocytes comme témoin négatif ; le
  cerveau en deux étages (plasma → LCR → neurone) ; la mise en garde sur les valeurs en mM
  anciennes et dépendantes de la méthode.

---

## 5. Inventaire des références du rapport

| Réf. | Identification | Statut |
|---|---|---|
| [^1] | May JM, « The SLC23 family of ascorbate transporters… », *Br J Pharmacol* 2011;164:1793–801, PMID 21418192 | **OK (existence)**. Texte non consulté |
| [^2] | Lykkesfeldt & Tveden-Nyborg, *Nutrients* 2019, PMID 31601028 | **Texte intégral, passages lus.** Voir §1 |
| [^3] | Patak, Willenberg & Bornstein, *Endocr Res* 2004;30:871–5, PMID 15666839 | **OK (existence)** |
| [^4] | Harrison & May, *Free Radic Biol Med* 2009, PMID 19162177 (PMC2649700) | **Texte intégral, passages lus.** Citations exactes ; voir §1 |
| [^5] | Ito et al., *Sci Rep* 2019;9:372, PMID 30674957 (humeur aqueuse) | **OK (existence)**. Valeur non vérifiée |
| [^6] | Du, Cullen & Buettner, *BBA* 2012;1826:443–57, PMID 22728050 | **OK (existence)**. Valeurs leucocytaires non vérifiées |
| [^7] | May JM, *Subcell Biochem* 2012;56:85–103, PMID 22116696 | **OK (existence)**. Valeur plaquettaire non vérifiée |
| [^8] [^12] | Bürzle et al., *Mol Aspects Med* 2013;34:436–54, PMID 23506882 | **OK (existence)**. Km SVCT1 ~70 µM non vérifié |
| [^9] | Tsukaguchi et al., *Nature* 1999;399:70–5, PMID 10331392 | **OK (existence)** |
| [^10] [^11] | Sotiriou et al., *Nat Med* 2002;8:514–7, PMID 11984597 | **OK.** Titre « Slc23a1 » confirmé ; cohérent avec les notes §5 |
| [^13] | Ginter, Bobek & Vargová, *Nutr Metab* 1979;23:217–26, PMID 424088 | **Résumé lu.** Conclusion omise par le rapport (§1) |
| [^14] | Sayers, Sayers & Woodbury, *Endocrinology* 1948;42:379–93, PMID 18863962 | **OK (existence)** |
| [^15] | Thèse de doctorat, McGill (Clayman) | **NON VÉRIFIÉ** (littérature grise). Le « 0,15–2,5 µg/100 g » en dépend |
| (via [^2]) | Davis et al., *Nutr Metab Insights* 2016;9:25–30, PMID 27375360 | **Texte intégral, passages lus.** Financement : Empirical Labs (fournisseur des liposomes) ; un auteur vend de la vitamine C liposomale. Le résultat fonctionnel (liposomal pas meilleur que l'oral ordinaire) va **contre** l'intérêt du financeur |
| (via [^2]) | Viscovich, Lykkesfeldt & Poulsen, *Clin Nutr* 2004;23:1043–50, PMID 15380894 | **Résumé lu.** 2 × 250 mg/j, fumeurs, 4 sem. |
| (ajout) | Møller et al., *Eur J Nutr* 2004;43:267–74, PMID 15309445 | **Résumé lu.** Même essai que Viscovich ; absent du rapport et de la revue |
| (ajout) | Schleicher et al., *Am J Clin Nutr* 2009;90:1252–63, PMID 19675106 | **Résumé lu.** NHANES 2003–04 |

Non revérifiés dans le rapport : valeurs du corps jaune, de l'hypophyse et de l'humeur
aqueuse ; Km SVCT1 de 70 µM ; le « rectilinear » du dosage de Sayers.

---

## 7. Peser, pas équilibrer — contrôle de la note elle-même

> Correction du 9 déc. (objection de Perig, juste). La version précédente de cette section
> s'intitulait « ai-je coupé de l'autre côté ? » et se donnait pour règle d'ajouter une réserve
> défavorable en face de chaque point favorable. **C'est du both-sideism**, c'est-à-dire la
> même erreur que le rapport, retournée : fabriquer un contrepoids pour *paraître* équilibré.
> L'erreur du rapport n'est pas d'avoir « penché » ; c'est d'avoir **mal pesé** — rogné des
> données vraies et lu « l'évidence est faible » comme « le mainstream désapprouve » (distinction
> de `CLAUDE.md`). Le correctif n'est donc pas de pencher moins vers la thèse : c'est de donner à
> chaque donnée **son poids exact, quel qu'en soit le sens**, et de nommer le non-mesuré comme
> non-mesuré. Le mainstream n'est pas le pôle neutre autour duquel on s'équilibre. Une thèse
> « réellement documentée » (le but de Perig) exige cette pesée, pas une politique anti-flatterie.

Reclassé selon ce principe :

**a. Corrections factuelles — elles rendent la thèse mieux documentée, ce ne sont pas des concessions.**
- **+40 % → +26–28 %.** J'avais pris la moyenne NHANES (51 µM) comme ligne de base, ce qui gonfle
  le chiffre *en faveur de la thèse*. Le repère honnête est le plateau de Levine (70 µM). Une thèse
  documentée veut le vrai chiffre : +26–28 % à Km 30. Corrigé en §3. (Ce n'est pas « pencher moins » :
  c'est arrêter de tricher dans le bon sens.)
- **Plafond thermodynamique ~2 000×** : mon propre calcul d'ordre de grandeur, pas une mesure.
  Étiqueté comme tel en §2c. Vrai et utile, mais ce n'est pas une donnée externe.
- Le gain de flux suppose une perte cellulaire d'ordre 1 ; si le tissu est déjà plein, le gain de
  *teneur* est plus faible que le gain de *flux*. Dit en §3.

**b. Faits que j'avais mal rangés « contre la thèse » — ils n'y sont pas.**
- **Le plafond de Ginter** (0,5 % optimum, 8,6 % nuit à la croissance) ne contredit pas la thèse de
  Perig : la fiche vise le **niveau tissulaire de saturation / le repère du régime naturel** (groupe
  22), pas la mégadose. Ginter *soutient* ce repère. Il ne s'oppose qu'à un homme de paille mégadose
  que Perig ne défend pas. Je l'avais filé sous « prudence contre Perig » : c'était l'erreur même
  qu'il pointe.
- **Davis 2016** : « toutes les formes protègent à égalité » s'oppose à une **prime au liposomal/
  mégadose**, pas à la thèse. À ne pas présenter comme une réserve contre Perig.

**c. Non-mesuré — à nommer comme tel, ni preuve pour ni preuve contre.**
- Hasselholt plafonne le plasma à 78,5 µM et **ne teste jamais** 150–250 µM soutenus ; les auteurs :
  « remains to be clarified » (§8). Le chargement tissulaire des organes concentrateurs sous plasma
  oral soutenu et haut est donc une **inférence ouverte**. Ce n'est pas un point contre la thèse ;
  c'est la frontière du mesuré, et l'article doit la tracer là.
- Møller 2004 (ADN) soutient le levier « durée » : n = 48, forme + vitamine E, marqueur intermédiaire.
  Limitation d'une étude favorable, énoncée comme telle — pas un contrepoids inventé.

Asymétrie de lecture (PDF fournis le 9 déc.) : Ginter 1979 et Hasselholt 2015 lus **en entier** (§8).
Restent au résumé seul : Viscovich 2004 et Møller 2004.

---

## 8. Lecture des deux textes intégraux (Ginter 1979, Hasselholt 2015)

> **CADUC — 25 décembre 2026.** Ce qui suit range la surrénale et le cerveau parmi les organes « saturés tôt ». C'est faux pour les deux, et le § 6 ci-dessus (pas de convergence de Hill pour la surrénale) comme le § 9 ci-dessous (le cerveau par compartiment) le contredisaient déjà. Lire `04-par-organe.md` à la place. Conservé tel quel : il documente l'erreur et la façon dont elle s'est propagée jusqu'à `_audit/verification/vitamin-c.md`.

Les deux PDF ont été fournis par Perig et lus en entier le 9 déc. Ils **resserrent** la
conclusion dans les deux sens à la fois — c'est précisément ce qu'on attend d'une lecture qui
n'est pas orientée.

**Ce qu'ils confirment contre le rapport.**
- **La continuité bat le bolus, à dose égale.** Ginter, Table I : même dose quotidienne (6 g/100 g
  de régime), mélangée à l'aliment contre une prise unique par sonde. Foie 39,0 vs 13,5 ; surrénales
  162 vs 67 ; cerveau 26,3 vs 18,3 (mg/100 g). C'est la démonstration première du levier « durée /
  plancher tenu » qui sous-tend Hickey et Cathcart — et le rapport l'avait citée ([^13]) en coupant
  la conclusion.
- **La durée, pas la mégadose.** Mécanisme donné par Ginter : le bolus dépasse le seuil rénal (perte
  urinaire). Exactement la cinétique de Hickey (demi-vie courte au-dessus de ~70 µM → prises
  rapprochées). Le levier est la fréquence, pas la taille de la dose.

**Ce qu'ils confirment en faveur du rapport (et que je dois porter).**
- **Saturation précoce des organes concentrateurs, de première main.** Hasselholt, D50 de Hill ≈
  109–149 mg/kg pour les régions cérébrales ; cerveau et surrénales ne corrèlent que modérément au
  plasma (ρ 0,46–0,64) contre foie/rein (0,83–0,91). Ginter : surrénales, rate, rein, cerveau, sang
  saturent dès ~0,1 % alimentaire. **La physique SVCT2 du rapport est juste** : pour ces organes
  sains, au-dessus d'un plancher bas, monter le plasma n'ajoute presque rien. Les notes §4 l'avaient
  anticipé ; c'est maintenant mesuré.
- **Ginter n'est pas un partisan de la mégadose.** Son optimum (0,5 % = 5 000 mg/kg) correspond au
  **régime végétal naturel** ou à ce que fabrique un rongeur synthétiseur, et il **avertit** que
  plus haut est « superfluous… untoward effects » (8,6 % ralentit la croissance). Ginter sert donc
  le repère du groupe 22 (niveau endogène/grand singe), pas le bras mégadose. À ne pas sur-citer.

**Ce qu'ils laissent ouvert — et qui discipline mon propre versant.**
- Hasselholt plafonne le plasma à **78,5 µM** à la dose la plus forte : la voie alimentaire ne
  dépasse pas le plafond physiologique. L'étude **ne teste jamais** un plasma soutenu à 150–250 µM.
  Les auteurs le disent : il serait possible d'y aller par de plus fortes doses, « however, it is
  questionable how valuable an extended plasma concentration curve would be as several potential
  target tissues are already saturated… Whether this reflects the situation in humans **remains to
  be clarified** ».
- Conséquence nette : **ces deux études ne prouvent pas** que tenir 220 µM charge davantage les
  organes concentrateurs sains (le plasma n'y est jamais monté si haut) — mais **elles ne prouvent
  pas non plus** le « hard ceiling → inutile » du rapport, puisqu'elles n'ont pas tenté l'expérience
  et que les auteurs la déclarent non tranchée. La question du groupe 5 pour le **régime oral soutenu
  et haut** reste donc une **inférence à tester**, pas un fait acquis — ni dans un sens, ni dans
  l'autre. C'est le constat le plus honnête, et il recoupe « cinétique de repletion non mesurée »
  (protocole, groupe 21).
- Nuance de méthode à porter : chez Ginter, l'écart régime/bolus est aussi gonflé par le protocole
  (24 h sans ascorbate avant le sacrifice → le foie perd ~50 %). Le gain réel de la continuité est
  donc un peu inférieur à l'écart brut du Table I.
- Non saturés dans la plage testée : **foie** (ratio ×8,9) et rein — tous les tissus ne saturent pas
  tôt. La « saturation précoce » vaut pour cerveau et surrénales, pas pour le foie.

Bilan : les textes intégraux renforcent **à la fois** la physique du rapport (saturation précoce
des concentrateurs) et la critique de sa clôture rhétorique (« plafond », « inutile »), et ils
posent la vraie question ouverte — le chargement tissulaire sous plasma oral soutenu et haut — comme
**non mesurée**. C'est là que se logera l'article, pas dans un « qui a raison ».

---

## 9. Le scorbut local, défini par la concentration (10 déc. 2026)

### La définition de Perig

« Scorbut du cerveau », « du neurone de l'hippocampe », « du pancréas » : ce n'est pas l'effet du scorbut sur ces tissus. C'est la **définition stricte du scorbut, déplacée au niveau du tissu ou de la cellule** : une concentration locale basse. Le §6 du 9 déc. avait lu « scorbut du cerveau » comme une atteinte fonctionnelle, et en avait tiré que le cerveau, « organe le plus protégé », devait sortir de la liste. Cette lecture est corrigée ici.

Le corpus contient déjà cette définition. Cathcart 1981 (`_sources/cathcart-1981.md`) : *« first local tissues involved in the disease, then the blood, and then the body in general becomes deplete of ascorbate (ANASCORBEMIA and ACUTE INDUCED SCURVY) »*. Chez lui, la vidange commence par le tissu qui consomme, pas par le sang.

Texte intégral lu le 10 déc. (fiche `_sources/cathcart-1981.md`). Deux passages de plus, qui posent la même définition :
- p. 1360 : *« The deficit of ascorbate probably starts in the tissues directly involved in the disease and then spreads to other tissues of the body. A condition of localized and then systemic acute scurvy is produced. »*
- p. 1363, à propos du rhume : *« The levels of ascorbate in the nose, throat, eustachian tubes, and bronchial tubes locally infected by a 100 gram cold must be very low indeed. With this acute induced scurvy localized in these areas, it is small wonder that healing can be delayed »*.

C'est exactement le scorbut local par la concentration. Mais Cathcart le **déduit** (« must be ») de la tolérance intestinale ; il ne le mesure pas.

### Le seuil transposé (de mémoire, à vérifier)

Il faut un seuil relatif : un seuil absolu comme les 11 µM du plasma ne se transpose pas à des tissus qui travaillent en millimolaire. De mémoire, dans les études de l'Iowa (Baker 1969, 1971), les signes apparaissent quand la réserve totale tombe sous environ 300 mg, pour environ 1 500 mg à saturation, soit vers 20 % du plein. **Non lu** : documents demandés dans `03-questions-kagi.md`.

Proposition : **un tissu est en scorbut local sous environ 20 % de sa propre teneur à saturation.**

### Ce que donne Hasselholt 2015 (texte intégral lu le 9 déc.)

Teneur de chaque compartiment au régime de 100 mg/kg, rapportée à sa teneur au régime de 1 500 mg/kg. À 100 mg/kg, les cobayes n'ont aucun signe clinique de scorbut.
- LCR : 4,5 %
- plasma : 5 %
- foie : 11 % au plus
- rein : 15 à 17 % (notre fiche source donne 109 → 638 nmol/g, soit ×5,9, mais un rapport de 6,4 : écart à revérifier sur le PDF)
- hippocampe : 23 %
- surrénales : 25 % au plus
- cortex frontal : 32 %
- cervelet : 44 %

Le foie et les surrénales n'étaient pas saturés à 1 500 mg/kg : leur part réelle est encore plus basse.

Avec un seuil de 20 % :
1. **« Le cerveau » n'est pas un seul compartiment.** Le LCR est le plus déplété de tous, au niveau du plasma, plus bas que le foie. C'est pourtant par lui que l'ascorbate arrive au neurone (plasma → LCR → neurone). Au sens strict, le scorbut cérébral commence donc par le LCR, pas en dernier.
2. **Ce qui résiste, c'est le stock intracellulaire des neurones, et pas partout** : le cervelet et le cortex restent au-dessus du seuil, l'hippocampe est juste au seuil.
3. **Quatre compartiments sur huit sont sous le seuil chez un animal sans scorbut clinique**, si le seuil se transpose bien.

### Pourquoi « priorité » est un mot finaliste (objection de Perig, 10 déc.)

Une machinerie de capture exceptionnelle n'implique pas qu'elle comble un besoin exceptionnel. Le raisonnement du 9 déc. a glissé en trois temps :
- « le cerveau garde la plus grande part de sa vitamine C » ;
- donc « il est le dernier à souffrir » ;
- donc « le retirer des exemples ».

Ce dernier pas suppose que chaque tissu a la même marge entre sa teneur pleine et son seuil fonctionnel, autrement dit que la machinerie est calée sur le besoin.

**Calcul d'ordre de grandeur** (le mien) : avec le Km de SVCT2 mesuré en culture cellulaire (20 à 40 µM), quand le LCR passe de 296 à 13 µM, l'entrée dans le neurone ne baisse que de 2,4 à 3,6 fois, parce que le transporteur était saturé. Or la teneur des régions cérébrales baisse de 2,3 fois (cervelet) à 4,4 fois (hippocampe). La teneur suit donc le débit d'entrée : la « rétention » est l'arithmétique d'un transporteur saturé, pas une règle d'allocation. Si la consommation locale augmente, rien dans ce mécanisme ne protège le stock.

Ce que la machinerie prouve :
- la concentration compte, sinon un gradient entretenu contre la fuite et payé en sodium n'aurait pas été conservé ;
- elle fixe l'ordre de service quand l'apport manque.

Elle ne dit rien de la couverture du besoin. Être servi en premier ne veut pas dire être servi assez. Hors corpus : SVCT2 est commun aux vertébrés, et ses réglages ont été sélectionnés chez des espèces qui fabriquent leur propre ascorbate (fil du groupe 22).

**La glie.** Selon Harrison & May 2009, la glie in vivo n'exprime pas SVCT2 et dépend du DHA : elle suivrait donc le milieu extracellulaire, c'est-à-dire le LCR. C'est une déduction tirée de leur revue : aucune mesure de concentration gliale in vivo n'est connue ici.

### Limites des données

- **États stationnaires à différents apports, pas une évolution dans le temps.** « Dernier » est un énoncé temporel ; l'ordre de vidange dans le temps n'est pas mesuré par Hasselholt (question A de `03-questions-kagi.md`).
- **Animaux sains.** Quand un tissu consomme davantage, Cathcart comme Harrison & May le placent en tête de la déplétion. Les cas cérébraux lus (Alzheimer, LCR bas *« despite adequate nutritional intake »*) portent eux aussi sur le compartiment extracellulaire.

### Le même laboratoire, au même régime : Tveden-Nyborg et Hansen

Fiches : `_sources/tveden-nyborg-2009.md` (résumé), `_sources/tveden-nyborg-2012.md` (texte intégral PMC), `_sources/hansen-2016.md` (résumé).
- **Tveden-Nyborg 2009** : cobayes nouveau-nés en carence non scorbutique pendant 2 mois. Mémoire spatiale altérée, moins de neurones dans l'hippocampe. Le résumé pose l'objection de Perig presque mot pour mot : *« the brain may still be more sensitive to deficiency despite these preventive measures »*.
- **Tveden-Nyborg 2012** :
  - Le régime carencé est de **100 mg/kg, le bras le plus bas de Hasselholt**.
  - L'ascorbate cérébral est plus bas chez les petits carencés (DEF et DEPL contre témoins, P<0,001) : c'est un scorbut cérébral local au sens de la concentration.
  - Le volume de l'hippocampe est 10 à 15 % plus faible après une carence prénatale, et la réplétion après la naissance ne le rattrape pas.
  - Le cerveau se recharge en priorité : *« brain ASC was not lower in REPL, demonstrating the preferential repletion of the brain »*. La concentration revient, la structure non.
  - Le labyrinthe aquatique multiplie le rapport d'oxydation de l'ascorbate cérébral : l'usage consomme.
- **Hansen 2016** : in utero (jours 45 et 56 de gestation), pas d'effet sur le volume de l'hippocampe. Le déficit apparaît après la naissance.

Toutes ces études portent sur le cerveau en développement. Pour le cerveau adulte en carence non scorbutique, elles ne disent rien.

### Conséquence pour la fiche `_rights/vitamin-c.md`

Le cerveau reste dans la liste des scorbuts localisés, par son LCR et son hippocampe. C'est même l'exemple de l'écart entre ordre de service et suffisance : l'organe qui retient le mieux, dont l'hippocampe en croissance est pourtant lésé sans scorbut clinique. La page n'est pas retouchée tant que Baker 1969/1971 et Tveden-Nyborg 2009 n'ont pas été lus (§6).

---

## 6. Reste à faire

**Prioritaire — erreur dans une page publiée.**
- [ ] `_rights/vitamin-c.md` cite Hasselholt à l'appui d'un « scurvy of the brain ». **Tâche
      corrigée le 10 déc.** (la version du 9 déc. allait trop loin, voir §9) : **ne pas sortir le
      cerveau de la liste.** Au sens où Perig l'entend (le scorbut défini par la concentration,
      transposé au tissu), le cerveau y reste, mais par compartiment :
      - le **LCR**, le plus déplété de tous les compartiments mesurés (4,5 % du plein) ;
      - l'**hippocampe**, au seuil (23 %) ;
      - et non « le cerveau » en bloc : le cervelet et le cortex restent au-dessus du seuil.

      Ce qui était faux, c'est de citer Hasselholt pour un cerveau **en bloc** plus touché que les
      autres organes. À réécrire avec le §9, sans toucher la page avant d'avoir lu Baker 1969/1971
      (seuil du corps entier) et Tveden-Nyborg 2009 en texte intégral. Le déplacement vers les tissus
      non tamponnés (muqueuse gastrique, tissus dépendants du collagène, leucocytes) reste valable,
      en plus du cerveau, pas à sa place.

**Fils ouverts en conversation (9 déc.), à verser au dépôt la prochaine session.**
- [ ] Note candidate `_lab/` : **« ce qu'on mesure vraiment in vivo chez l'humain »**. Trois niveaux :
      (1) vraiment in vivo répétable — plasma/sérum, leucocytes, plaquettes, érythrocytes, **LCR**
      (Reiber & Ruff 1993, PMID 8261625, **vérifié** : médiane 163 µM, rapport LCR/sérum ~4:1 non
      linéaire, CV 21 vs 43 % = homéostasie cérébrale) ; (2) in vivo mais chirurgie/biopsie —
      **cerveau par ¹H-MRS** (Emir/Terpstra 2011, PMID 21834011, **vérifié** ; valeur mM exacte à
      tirer), microdialyse cérébrale (traumatisés), humeur aqueuse, suc gastrique, muscle, peau ;
      (3) **pas in vivo** — la table canonique (surrénale ~10 mM, cerveau, foie, rein) = **autopsie**,
      matrice probable **Yavorsky, Almaden & King 1934** *J Biol Chem* (**non vérifié**, antérieur à
      MEDLINE ; Perig le connaît peut-être). Point pour la critique des tests : on mesure l'organe le
      mieux défendu, on est aveugle à ceux qui lâchent. Fiches sources à créer : Reiber 1993, Emir 2011.
- [ ] **Histoire naturelle post-crise du pool cérébral** = forme clinique du groupe 21. Le ¼–½ de
      Hasselholt est un **état stationnaire sous apport bas**, pas une trajectoire. La « remontée
      rapide » (Lykkesfeldt) s'appuie elle-même sur de l'état stationnaire, pas sur un décours
      chronométré. Expérience manquante : **vitesse de repletion cérébrale selon le plasma tenu**,
      surtout pour un cerveau **déplété ou enflammé** (où la saturation précoce du cerveau sain ne
      s'applique pas : Harrison & May, « larger relative increases… localized deficiency » ; SVCT2
      régulé à la hausse par le stress oxydatif). Chez l'humain : non mesuré.
- [ ] Nuance §8 à resserrer : la **surrénale** est lumpée avec le cerveau à tort — son Hill **n'a pas
      convergé** (contenu monte encore à la dose max). « Saturation précoce » est net pour le cerveau,
      trouble pour la surrénale. Et pour le cerveau, le fond (pas seulement la rhétorique) penche vers
      le rapport : en santé, pousser le plasma n'ajoute presque rien au contenu cérébral.
- [ ] Vérifier la dissociation **suc gastrique bas / plasma correct** en gastrite à H. pylori
      (Schorah/Sobala) — de mémoire, à documenter avant publication.

**Reste du groupe 5.**
- [ ] **Perig** : dire si l'hypothèse de `00-fiche.md` est la bonne formulation.
- [x] ~~Lire Hasselholt 2015 et Ginter 1979 en entier~~ → faits le 9 déc. (PDF fournis par
      Perig). Fiches `_sources/hasselholt-2015.md` et `_sources/ginter-1979.md` montées au texte
      intégral ; synthèse en §8.
- [ ] Lire Møller 2004 et Viscovich 2004 en entier : amplitude de la fluctuation, effet sur
      l'ADN, et ce que Lykkesfeldt en dit ailleurs.
- [ ] Chercher des données de **vitesse de recharge** tissulaire selon le niveau plasmatique
      soutenu (cobaye, souris Gulo-/-). C'est la donnée qui manque pour trancher le §2e.
- [ ] Régulation de SVCT2 : hausse après ischémie-reperfusion (réf. 91 de Harrison & May, à
      tracer) ; baisse en inflammation (groupe 14).
- [ ] Godoy 2007 (dépendance du Km de SVCT2 au Na⁺ et aux cations divalents) : à vérifier.
- [ ] Recoupements KB et Reddit sur la machine de Perig (hors service en session cloud).
