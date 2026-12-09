# Notes de raisonnement — session du 9 déc. 2026

> Statut : raisonnements de travail entre Perig et Claude, **pas une rédaction**.
> Sources lues en entier : Cathcart 1985, Cathcart 1991, Hickey 2005, Hickey 2008
> (voir `_sources/`). Le reste relève des connaissances générales et est signalé comme tel.

## 1. Ce que pèse « ascorbate is the only nonrate-limited electron donor »

- **Le pivot, c'est 1991, pas 1985.** En 1991, Cathcart déplace la thèse : le facteur
  limitant est la disponibilité des électrons de haute énergie (NAD(P)H, plafonné par la
  voie des pentoses phosphates). L'ascorbate massif apporte ces électrons sans passer par
  une enzyme, et son squelette est perdu (« thrown away »).
- **Porteur ou donneur.** Aux doses physiologiques, l'ascorbate est un porteur recyclé. Il ne
  devient donneur net qu'en mégadose. Cathcart le dit lui-même et fait le calcul : re-réduit
  toutes les ~23 min « if ascorbate was the only carrier (which it is not) ».
- **Le mot « only » tient, comme unicité empirique.** Quantités livrables par 24 h, en ordres
  de grandeur issus des connaissances générales (posologies usuelles et masses molaires) :

  | réducteur | ordre de grandeur livrable | écart à l'ascorbate |
  |---|---|---|
  | ascorbate oral en maladie | ~1 mol | — |
  | NAC IV au plafond | ~0,13 mol | ~10× moins |
  | NAC oral soutenable | ~0,01 mol | ~100× moins |
  | GSH ou acide lipoïque IV | ~0,003–0,006 mol | ~150–350× moins |

  Le NAC et le GSH alimentent la voie enzymatique plafonnée au lieu de la contourner.
  L'objection « d'autres réducteurs existent » (avancée par Claude puis retirée) ne tient
  donc ni sur la quantité livrable, ni sur le mécanisme.
- **Ce qui reste lâche chez Cathcart.** La notation « two hydride anions » est inexacte : le
  couple AA/DHA échange 2 e⁻ + 2 H⁺. Le calcul des 185 g est un argument de plausibilité et
  non une mesure. Enfin, l'absence de limite de débit porte sur le *turnover enzymatique* :
  le goulot est déplacé vers la pharmacocinétique (absorption, tolérance), pas supprimé.
  Cathcart 1985 le dit d'ailleurs : « rate-limited only by […] the tolerance of the patient ».
- **Correction de vocabulaire (Perig).** Il ne faut pas écrire « en masse » ni « en vrac ».
  La fenêtre est titrée : la tolérance sert de rétroaction, la concentration est modeste et
  le turnover élevé. L'image de la masse n'appartient qu'au bras IV pro-oxydant.

## 2. Flux contre concentration : trois fois la même erreur de variable

- Cathcart oppose le **flux d'électrons** à la concentration.
- Hickey oppose le **régime dynamique** à la saturation statique.
- Les organes concentrateurs opposent l'**AUC tissulaire** au Cmax plasmatique.

Dans les trois cas, le cadre de Levine mesure le pic ou l'état stationnaire. Une
concentration étroitement régulée reste compatible avec un débit élevé. Formule de travail :
« l'urine n'est pas la preuve du gaspillage, c'est la preuve que le plancher a été tenu ».
**Cette formule est à requalifier, voir §4.**

## 3. Pourquoi 10 g ne font pas ce que font 30 g (Cathcart 1991, p. 33)

- En bolus unique, l'absorption sature (Levine 1996 : ~100 % à 200 mg, ~50 % à 1,25 g,
  ~16 % à 12 g). Prise seule, elle donne des rendements décroissants, ce qui joue *contre*
  Cathcart.
- Le seuil vient de l'argument nernstien de Cathcart lui-même. Le potentiel du couple AA/DHA
  suit le logarithme du rapport des concentrations. Tant que le foyer oxyde l'ascorbate aussi
  vite qu'il arrive, le rapport reste bloqué côté oxydant. Quand l'apport dépasse le taux
  d'oxydation local, le potentiel bascule d'un coup. C'est un changement de *signe* du flux
  net, comme une barque qu'on écope plus vite qu'elle ne prend l'eau.
- Le chiffre de 30 g n'a rien d'absolu : il est relatif au puits du moment, que lit la
  tolérance. Le seuil n'existe que si deux prémisses empiriques de Cathcart tiennent : la
  tolérance monte avec la maladie, et les prises sont fréquentes.

## 4. Tension ouverte (Perig, 9 déc.) : le seuil de 30 g et l'apport aux organes concentrateurs

Voir le développement dans la conversation. Résumé :

- **SVCT2 sature tôt.** Son Km se situe dans les dizaines de µM ; les valeurs publiées
  varient selon les systèmes, non revérifiées dans cette session. Au plancher de ~70 µM, la
  captation par SVCT2 est déjà proche de son maximum. Passer à 220 µM l'augmente peu, et
  30 g n'ajoutent presque rien *par cette voie*. Pour les organes, la variable est le
  **plancher × la durée**, pas la hauteur. La formule « exposition longue et relativement
  élevée » de la veille doit être corrigée sur ce point.
- **Deux cibles, deux régimes.** Les organes sains demandent un plancher tenu (quelques
  grammes fractionnés). Le puits inflammatoire demande un flux supérieur au taux d'oxydation
  (seuil, 30–200 g, seulement si la tolérance le permet).
- **Là où les deux se rejoignent : l'organe est lui-même le puits.** C'est le cas de la
  neuro-inflammation, de la surrénale qui sécrète son ascorbate sous ACTH, et du « acute
  induced scurvy » de Cathcart, qui commence dans le tissu atteint. Pistes :
  (a) une voie non saturée, le DHA via GLUT1. Agus et al. 1997 (*J Clin Invest*, PMID
  9389750, résumé seul lu) montrent que la vitamine C traverse la barrière
  hémato-encéphalique sous forme oxydée, par GLUT1, dans leur modèle, alors que l'ascorbate
  ne la traverse pas. Cela contredit en partie Hickey 2005 (« GLUT […] overemphasized ») et
  reste à démêler.
  (b) Un effet d'épargne : un ascorbate plasmatique massif neutralise les oxydants avant
  qu'ils n'atteignent l'organe, ce qui protège sa réserve sans la remplir.
- **Suite (groupe 5, 9 déc.)** : `_lab/08-ascorbate-concentration-tissulaire/01-verification.md`.
  Sur la plage orale atteignable (51 → 220–250 µM), le flux SVCT2 (Km 30) gagne ~40 %,
  pas « presque rien » ; les compartiments sans SVCT2 suivent le plasma (×3).

## 5. Le DHA comme voie d'urgence (Perig, 9 déc.)

> Lu au niveau des **résumés seulement** (PubMed, 9 déc.) ; aucun texte intégral.

- **Cathcart ne le voit pas.** Chez lui, le DHA n'est qu'un déchet ou un toxique. En 1985,
  il le dit toxique « when there is a low AA/DHA ratio » (p. 67), avec trois références sur
  son effet diabétogène. En 1991, le DHA est « excreted rapidly in the urine or metabolized
  further » (p. 35).
- **Hickey 2005 en décrit la moitié.** Selon lui, les GLUT retirent du plasma le DHA,
  « relatively toxic », pour que les cellules le re-réduisent. C'est une lecture en termes
  d'épuration, pas d'approvisionnement.
- **Le mécanisme est documenté, et notamment par le laboratoire de Levine** :
  - Vera et al. 1993, *Nature*, PMID 8316303 : les GLUT transportent le DHA.
  - Washko, Wang & Levine 1993, *J Biol Chem*, PMID 8340380 : le neutrophile activé oxyde
    l'ascorbate extérieur, capte le DHA, le re-réduit en quelques minutes et multiplie
    jusqu'à ×10 sa concentration interne, jusqu'à 14 mM, à partir d'une concentration
    externe physiologique.
  - Agus et al. 1997, *J Clin Invest*, PMID 9389750 : au cerveau, c'est le DHA qui traverse
    la barrière hémato-encéphalique, par GLUT1, dans leur modèle.
  - Sotiriou et al. 2002, *Nat Med*, PMID 11984597 : sans SVCT2 (gène appelé Slc23a1 dans
    l'article), l'ascorbate tissulaire s'effondre et les souris meurent à la naissance,
    alors même qu'elles synthétisent la vitamine C. La voie du DHA ne remplace donc pas
    l'approvisionnement de base : c'est une voie **d'appoint ou d'urgence**.

### Pourquoi c'est local : l'horloge de l'hydrolyse

- Le DHA est une lactone. L'eau ouvre le cycle et donne l'acide 2,3-dicétogulonique, de
  façon **irréversible** : la molécule est alors perdue comme vitamine. La dégradation se
  poursuit ensuite, notamment en oxalate.
- Bode et al. 1990 (*Clin Chem*, PMID 2208658, résumé) : la décroissance est beaucoup plus
  rapide à pH 7–8 et à 37 °C qu'à pH acide ou à froid. Le chiffre souvent cité, de
  l'ordre de quelques minutes, n'est **pas vérifié ici**.
- Longueur de diffusion avant destruction, L ≈ √(D·τ), estimation de Claude : avec D de
  l'ordre de 5×10⁻⁶ cm²/s dans un tissu et une demi-vie de 6 à 30 min, on obtient
  **environ 0,5 à 1 mm**. La racine carrée rend l'ordre de grandeur peu sensible à la
  demi-vie exacte. Le DHA ne voyage donc pas : il sert là où il naît.
- **Le sang fait exception.** La convection y transporte le DHA, mais les globules rouges
  le recyclent. Plusieurs travaux de J. M. May vont dans ce sens (titres seulement : PMID
  14752116, 11687303, 10623584, 17068337 ; ce dernier sur un cytochrome b561 membranaire
  qui pourrait réduire le radical ascorbyle extracellulaire). Le lien avec la place que
  Hickey donne aux globules rouges reste à faire.
- Pour le site : c'est un cas concret où **la quantité qui arrive au bon endroit ne se lit
  pas dans le plasma**.

### Le coût du recyclage : qu'est-ce qui peut l'alléger ?

La logique (mécaniste, non testée chez l'humain dans ces combinaisons) est de distinguer ce
qui limite : la **taille d'un pool**, le **débit** de régénération, ou l'existence d'une
**autre source d'électrons**.

- **Le pool de GSH.** La cystéine limite souvent sa synthèse : NAC et whey (piste Bounous à
  vérifier) agrandissent la réserve, mais n'augmentent pas le débit de recharge en NADPH.
- **Le pool de NAD(P).** B3 compte surtout si le pool s'effondre, par exemple sous l'effet
  de la PARP activée par les dommages de l'ADN en stress oxydatif (connaissance générale, à
  sourcer). Cathcart 1991 (p. 34) nomme lui-même B3 (NAD(P)H) et B2 (FAD), mais juge que
  ces nutriments n'ajoutent pas grand-chose hors carence (p. 35).
- **B2.** La glutathion réductase dépend du FAD.
- **Le sélénium.** May et al. 1997 (*J Biol Chem*, PMID 9278416, résumé) : la thiorédoxine
  réductase, une sélénoenzyme, réduit le DHA avec un Km élevé (2,5 mM, 0,7 mM avec la
  thiorédoxine), donc surtout quand le DHA abonde. Chez le rat carencé en sélénium,
  l'activité tombe de 88 % et l'ascorbate hépatique de 33 %. C'est un **profil d'enzyme
  d'urgence**.
- **Le débit de NADPH.** Il dépend de la voie des pentoses phosphates (G6PD), avec B1 pour
  la transcétolase de la branche non oxydative (à vérifier).
- **Une autre source d'électrons : l'acide lipoïque.** Le DHLA réduit le DHA directement.
  L'acide lipoïque peut être réduit par la dihydrolipoamide déshydrogénase, qui puise dans
  le NADH plutôt que dans le NADPH cytosolique. Ce serait donc une navette depuis un autre
  pool (réseau antioxydant de Packer, à sourcer).
- **Recycler plus tôt.** Le radical ascorbyle peut être re-réduit *avant* de devenir DHA,
  par des réductases dépendantes du NADH. On évite ainsi l'horloge de l'hydrolyse.
- Conjecture liée : un meilleur recyclage voudrait dire moins de DHA hydrolysé, donc moins
  d'oxalate. À relier à la question des calculs rénaux.
