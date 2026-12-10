---
title: "Vitamine D et COVID-19 : le décalage entre c19early et les a priori dominants"
status: internal
created: 2026-12-10
---

# Vitamine D et COVID-19 : le décalage entre c19early et les a priori dominants

## Ce qui a été lu

- **c19early, page vitamine D**, version 344 (mise à jour du 25 novembre 2026), téléchargée le 10 décembre 2026. Lu directement :
  - le résumé ;
  - les tableaux des essais randomisés, complet et après exclusions ;
  - les sections bolus, forme, exclusions, gradient d'efficacité et interactions ;
  - les sections NIH, NICE, biais médiatique et retard des autorités ;
  - les études de statut (« sufficiency »), les limites, Lakkireddy et la conclusion ;
  - les fiches d'annexe de CORONAVIT, Brunvoll et Ganmaa.
- **c19early, FAQ**, lue en entier. Elle répond sur l'anonymat et le financement, pas sur les critiques de méthode.
- **Pas lu** :
  - la page calcifédiol ;
  - l'annexe complète, avec l'extraction étude par étude ;
  - les graphiques chargés en JavaScript, dont celui qui nomme les études vitamine D couvertes par la presse ;
  - tout texte critique sur c19early (questions Kagi C6 et C7).
- **Essais phares et littérature dominante** : extraits vérifiés dans `_sources/`, cités par leur identifiant. Les sources lues au seul résumé sont signalées.
- **De mémoire, non vérifié** : signalé « (mémoire) » à chaque fois.

## 1. Le décalage n'est pas dans les données, il est dans l'unité de lecture

Les quatre essais qui fondent l'a priori « la vitamine D ne fait rien contre la COVID » sont tous dans c19early, et c19early les donne comme nuls.

| Essai | Ce qui a été testé | Résultat | Lecture de c19early |
|---|---|---|---|
| Murai 2021 (`murai-2021`, résumé) | Dose unique de 200 000 UI de cholécalciférol chez des patients hospitalisés. | Mortalité 7,6 % contre 5,1 % ; durée de séjour 7 jours contre 7 jours. | Traitement très tardif (10 jours après les symptômes en moyenne, 90 % sous oxygène), en bolus, en cholécalciférol : « a trifecta of poor design and low relevance ». Exclu de l'analyse de sensibilité, aussi pour déséquilibre entre les bras. |
| CORONAVIT 2022 (`jolliffe-2022`) | Dosage proposé, puis 800 ou 3 200 UI/j à ceux qui étaient sous 75 nmol/L. | Nul ; 49,9 % des témoins ont pris de la vitamine D pendant le suivi. | Prophylaxie. Entre dans le calcul par la ventilation : 1 événement contre 1 (RR 1,95 [0,12–31,10]). Sur les cas, RR 1,09 ; sur l'hospitalisation, RR 1,41 [0,88–2,27]. |
| Brunvoll 2022 (fiche c19early) | Huile de foie de morue à 400 UI/j, 34 601 personnes, Norvège. | Cas : 227 contre 228. | Prophylaxie à faible dose. Entre par l'admission en USI : 4 contre 4. |
| Ganmaa 2026, VIVID (fiche c19early) | Essai multinational en double aveugle contre placebo. | Recours aux soins liés à la COVID : OR 0,96. | Nul. Ajouté le 12 mars 2026. |

Le courant dominant lit ces essais comme un verdict sur la vitamine D. c19early les lit comme un coin de la carte :
- trois prophylaxies, dont une à 400 UI et une où la moitié des témoins se supplémentaient ;
- un traitement donné trop tard, sous la forme qui demande le plus de conversion, en une seule prise.

Les deux lectures s'appuient sur les mêmes chiffres. Ce qui les sépare, c'est la question posée :
- « donner de la vitamine D à une population, en moyenne, change-t-il quelque chose ? »
- ou « dans quelles conditions la vitamine D agit-elle ? »

Les auteurs de CORONAVIT écrivent que leur essai mesurait l'effet d'une politique de dépistage et de traitement, « rather than biological efficacy of vitamin D » (`jolliffe-2022`). L'a priori médiatique a retenu la conclusion biologique que l'essai déclarait ne pas tester.

## 2. Les interactions « émergentes » de c19early étaient déjà dans la littérature dominante

c19early présente quatre interactions comme une confirmation de l'efficacité :

| Interaction | p |
|---|---|
| Gradient selon la gravité du critère | 0,031 |
| Calcifédiol ou calcitriol contre cholécalciférol | 0,033 |
| Prise continue contre bolus | 0,000035 |
| Traitement aigu contre prophylaxie chronique | 0,0042 |

La plus forte, bolus contre prise continue (60 % [50–68 %] contre 22 % [1–38 %]), n'est pas une thèse marginale. On la trouve dans les méta-analyses que le courant dominant cite lui-même pour les infections respiratoires :

- **Martineau 2017**, BMJ (`martineau-2017`) : effet protecteur avec une prise quotidienne ou hebdomadaire (OR 0,81 [0,72–0,91]), aucun avec un ou plusieurs bolus (OR 0,97 [0,86–1,10]).
- **Jolliffe 2021** (`jolliffe-2021`, résumé) : prise quotidienne, OR 0,78 ; doses de 400 à 1 000 UI/j, OR 0,70.
- **Hollis et Wagner 2013** (`hollis-wagner-2013`, résumé) : la demi-vie courte de la vitamine D native implique que le schéma de dosage « could have profound effects on the outcomes of clinical trials ».
- **Sanders 2010** (`sanders-2010`) : 500 000 UI une fois par an donnent plus de chutes et de fractures que le placebo.

Murai a été conçu et publié après Martineau 2017, avec le schéma que cette méta-analyse désignait comme inefficace, et le NIH le cite parmi ses quatre essais. Sur ce point, c19early et la littérature dominante d'avant 2020 sont d'accord ; ce sont l'essai phare et la recommandation qui s'écartent des deux.

**Le statut de départ.**
- Martineau 2017 trouve un OR de 0,30 [0,17–0,53] chez les personnes sous 25 nmol/L.
- Jolliffe 2021 ne retrouve pas de modulation par le statut de départ. Il faut le dire.
- Dans ce que j'ai lu, c19early ne stratifie pas ses études de traitement selon le statut de départ.
- Ses 233 études de statut vont presque toutes dans le même sens (219 sur 233), avec la réserve de causalité que c19early écrit lui-même (voir section 5).

## 3. Le tri des preuves par les autorités : omission ou péremption

| Autorité | Position | Ce que c19early lui reproche |
|---|---|---|
| NIH | « insufficient evidence » | 4 essais randomisés cités sur 41 ; aucun essai de traitement précoce ; 1 étude observationnelle sur 97 ; Murai retenu. |
| NICE | recommandation contre | 7 essais cités, 34 ignorés ; aucune étude observationnelle. |

Deux nuances à garder si on reprend l'argument :

- **Les listes « missing » contiennent aussi des essais nuls.** CORONAVIT, Brunvoll et Ganmaa y figurent. L'omission ne joue donc pas seulement contre la vitamine D.
- **Une partie des essais « manquants » est postérieure aux recommandations.** Ganmaa date de 2026, par exemple. Une part du décompte mesure la péremption plus que la sélection. Les dates des dernières mises à jour du NIH et du NICE sont à vérifier ; les recommandations COVID du NIH auraient été archivées en 2024 (mémoire).

La forme forte de l'argument porte donc sur la péremption : une recommandation reste en vigueur, ou reste citée, pendant que des dizaines d'essais s'accumulent sans être relus. c19early appelle cela « authority delay » : les autorités changent rarement leur position initiale, en raison de « moral, legal, career, and reputational liabilities ».

Le même schéma existe hors COVID dans le dossier vitamine D :
- la RDA de 600 UI repose sur une erreur statistique publiée en 2014 (`veugelers-2014`) et confirmée sur données réelles (`heaney-2015`) ; la RDA n'a pas été révisée depuis ;
- Demay 2024 maintient : pas de dosage, pas de cible (`demay-2024`).

c19early ajoute un argument plus discutable : sur 227 traitements, les études observationnelles ne diffèrent pas systématiquement des essais randomisés (RR 0,97 [0,91–1,03]). C'est un résultat agrégé de c19early lui-même. Il n'établit pas que chaque étude observationnelle sur la vitamine D est fiable.

## 4. Les médias

Mesure de c19early, sur Altmetric et PlumX, avec un seuil de 100 articles de presse :

| Traitements | Biais de couverture |
|---|---|
| Vitamine D | Études négatives 3,7 fois plus couvertes ; 1 étude positive couverte contre 3 négatives ou non concluantes. |
| Tous les traitements bon marché | Couverture négative 5,4 fois plus probable (6,9 fois pour les essais randomisés). |
| Traitements à forte marge | Couverture positive 3,8 fois plus probable. |

**Limite.** Pour la vitamine D, le ratio repose sur quatre études couvertes. Le chiffre transversal, sur 227 traitements, est plus solide. Les études couvertes sont nommées dans un graphique que je n'ai pas pu extraire ; je ne les devine pas.

**Lien avec la réplique au Journal des Femmes.** C'est le même mécanisme en petit :
- un article grand public reprend la conclusion la plus prudente ;
- il l'applique à toute la population (« pas sans avis médical ») ;
- il ignore les conditions dans lesquelles l'effet apparaît : dans Chen 2026, 48,7 % des participants se supplémentaient déjà (`chen-2026`).

## 5. Deux conceptions de la preuve, deux angles morts

### Ce que l'EBM telle qu'elle se pratique a manqué

- **Un critère qui mesure une politique, pas une biologie.** Elle juge sur le critère principal moyen dans des populations non sélectionnées. Les auteurs de CORONAVIT le disent eux-mêmes.
- **Des essais qui ne pouvaient rien montrer, pris comme preuves d'absence.** Des témoins contaminés (49,9 %) ou des populations déjà bien pourvues, comme dans les grands essais d'avant la COVID :
  - VITAL : 30,8 ng/mL au départ et supplémentation extérieure autorisée jusqu'à 800 UI (`manson-2019`) ;
  - D-Health : groupe placebo à 77 nmol/L et bolus mensuel (`neale-2022`) ;
  - ViDA : bolus mensuels (`scragg-2017`).
- **Une hiérarchie qui écarte au lieu de peser.** Elle écarte d'emblée 97 études observationnelles et 233 études de statut.
- **Un essai prestigieux pris pour représentatif.** Murai avait le schéma déjà désigné comme inefficace.

### Ce qui fragilise c19early (à traiter avant toute publication)

- **Le critère « le plus grave rapporté ».**
  - Il est prédéfini et appliqué à tous. Il fait entrer CORONAVIT par 1 ventilation contre 1, et Brunvoll par 4 admissions en USI contre 4.
  - Avec si peu d'événements, ces deux essais, les plus grands du corpus, ne pèsent presque rien dans le sous-groupe prophylaxie des essais randomisés (28 %, RR 0,72 [0,56–0,94]). C'est ma lecture : avec 1 événement contre 1, la variance est énorme et le poids presque nul. Sur les cas, où ils pèseraient, ils sont nuls.
  - c19early reconnaît la limite dans sa section « Limitations ».
  - La règle joue aussi dans l'autre sens :
    - Pour Murai, c19early garde le décès, défavorable, alors qu'il note lui-même que la ventilation et l'USI, avec plus d'événements, sont favorables.
    - Pour Entrenas Castillo (calcifédiol), le décès (0/50 contre 2/26) remplace l'admission en USI, bien plus favorable : 1/50 contre 13/26 (mémoire, à vérifier).
- **La circularité des exclusions.**
  - Plusieurs essais sont exclus parce qu'ils sont « very late stage using cholecalciferol instead of calcifediol or calcitriol ». Exclure pour mauvaise forme présuppose l'interaction de forme que l'analyse veut montrer.
  - Murai est exclu aussi pour déséquilibre entre les bras. Al Sulaiman, Beigmohammadi, Bychinin, Cannata-Andía, Domazet Bugarin et Hafezi n'ont que le motif de la forme.
- **Le traitement précoce repose surtout sur des études non randomisées.**
  - Le chiffre phare de 56 % [37–70 %] porte sur toutes les études de traitement précoce.
  - Après exclusions, il reste trois essais randomisés de traitement précoce, avec 19 événements sur 178 contre 25 sur 176. Cela fait 35 % de réduction, non significatif (p = 0,11).
- **L'hétérogénéité.**
  - L'I² est de 78,9 % pour le cholécalciférol.
  - Le chiffre global de 38 % mélange des formes, des doses, des moments et des critères très différents. c19early le dit dans le texte, mais le titre de la page (« Vitamin D reduces COVID-19 risk ») ne le dit pas.
- **Les « 22 autres méta-analyses ».** Non vérifiées. Il faudrait les mettre à côté de celles qui concluent à l'insuffisance de preuves ; une revue Cochrane de 2021 allait dans ce sens (mémoire, à vérifier).
- **Le ton.** Exemples :
  - « it would require an unrealistic conspiracy where many well-respected and independent teams in many countries conspire to harm humanity » ;
  - « anti-treatment researcher » ;
  - « censored » ;
  - la citation de Scott Alexander sur l'ivermectine dans la section médias.

  Repris tel quel, ce registre fournit aux contradicteurs la disqualification qu'ils cherchent.
- **L'anonymat et le voisinage.**
  - La FAQ répond : « US-based PhD researchers », des publications dans Science et Nature, aucun financement, aucun don accepté, hébergement payé de leur poche (environ 100 dollars par mois), données reproductibles depuis l'annexe.
  - Elle renvoie, pour les protocoles de traitement, vers « IMA and WCH », sans doute l'Independent Medical Alliance (ex-FLCCC) et le World Council for Health (mémoire, à vérifier).
  - Ce voisinage pèsera davantage dans la réception que la méthode.

### Une tension avec la ligne de la ressource

c19early trouve la prophylaxie chronique moins efficace que le traitement aigu (32 % contre 47 à 56 %). Il l'explique ainsi : la supplémentation au long cours augmenterait CYP24A1 et FGF23, donc la dégradation des métabolites actifs. Cela cadre mal avec la ligne Vieth / Hollis / Heaney d'une imprégnation quotidienne et stable.

Deux lectures possibles, à ne pas trancher sans les études :
- un vrai phénomène d'adaptation ;
- un artefact. Les études de prophylaxie mesurent surtout des cas, et le propre gradient de c19early prédit un effet plus faible sur les cas. Leurs doses sont aussi souvent inconnues, comme c19early le note lui-même.

## 6. Ce que le décalage révèle

Le dossier COVID rejoue en accéléré le problème que la fiche vitamine D documente déjà : comment concevoir un essai qui ne peut rien trouver. Les ingrédients sont connus :
- bolus ;
- populations déjà bien pourvues ;
- témoins supplémentés ;
- dose basse ;
- critère moyen.

Les essais phares COVID ont reproduit ces choix. Les essais qui les évitaient étaient petits, souvent ouverts, menés hors des pays qui font les recommandations, et la presse n'en a couvert qu'un.

c19early met le doigt sur un vrai problème d'agrégation et de mise à jour. Son outil de remplacement a ses propres biais : une méta-analyse globale sur le critère le plus grave, avec des exclusions guidées par l'hypothèse.

Position tenable pour la ressource : les deux lectures portent sur les mêmes essais. L'une ignore les conditions d'efficacité connues depuis 2017. L'autre agrège trop large et parle trop fort.

## 7. Conséquences pratiques

- **Fiche vitamine D.**
  - L'argument bolus contre prise quotidienne et l'argument du statut de départ se font entièrement avec des sources d'avant la COVID : Martineau 2017, Jolliffe 2021, Hollis et Wagner 2013, Sanders 2010, VITAL, D-Health, ViDA.
  - Le renvoi « Vitamin D and COVID-19 » vers une page dédiée ne coûte rien à la démonstration.
- **Future page COVID.**
  - Points forts : l'accord entre c19early et la littérature dominante sur le bolus ; le choix de Murai par le NIH.
  - À ne pas mettre en tête : le 38 % global, le « 3,7 fois » calculé sur quatre études, le registre du complot.
- **Article de mai 2020.**
  - c19early date le moment où l'efficacité était « connue », selon plusieurs seuils. Établie sur les seuls essais randomisés, elle arrive 12 mois après celle établie sur toutes les études.
  - Cela ne permet pas de dire que l'article de 2020 avait raison au vu des données disponibles à l'époque. Il faudrait lire la chronologie précise ; le graphique n'a pas été extrait.

## À vérifier ou à obtenir

- Dates des dernières révisions du NIH et du NICE sur la vitamine D et la COVID.
- Entrenas Castillo 2020 : le critère USI (mémoire).
- Les 22 méta-analyses citées par c19early, et les méta-analyses négatives (Cochrane).
- Les études vitamine D couvertes par la presse (graphique c19early).
- Les critiques publiées de c19early et ses réponses (Kagi C6, C7).
- Le sens exact de « IMA and WCH » dans la FAQ.
- La page calcifédiol de c19early, pour l'argument de forme.
