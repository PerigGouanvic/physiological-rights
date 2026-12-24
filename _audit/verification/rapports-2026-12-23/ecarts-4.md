# Lot ecarts-4

## 1. Par page

1. optimal-hormonal-levels : 4 appels ajoutés (thyroid-t3-review-2026, ludwig-2021-full, syndrome-x-tribute-2020 deux fois).
2. insulin : 4 appels ajoutés (syndrome-x-tribute-2020 à côté des trois reaven-1988, dinicolantonio-2017-kraft sur « Kraft published in 1975 »).
3. muscle-mass : 2 ajouts (sarcopenia-scwd-2019, myokines-review-2025), 1 remplacement (kreider-2017 par kreider-2017-full).
4. john-68 : 1 ajout (lipididiet-2017-full).
5. blunder : 1 ajout (e3n-2015).
6. seventy-years : 1 ajout (morris-2011-full).
7. coenzyme-q10 : 5 ajouts (coq10-formulations-2020, us-4929437-dates, us-4933165 en trois extraits).
8. nemesis et choline : aucune modification.
9. Fiches créées (13) : e3n-2015, morris-2011-full, lipididiet-2017-full, kreider-2017-full, ludwig-2021-full, sarcopenia-scwd-2019, syndrome-x-tribute-2020, dinicolantonio-2017-kraft, myokines-review-2025, thyroid-t3-review-2026, coq10-formulations-2020, us-4933165, us-4929437-dates. Spécifications dans _audit/source-specs/.
10. Contrôle /tmp/inv.py : seul « mauvais » = l'exception connue.

## 2. Corrections de fait appliquées

1. john-68. Avant : « secondary outcomes of memory function and hippocampal atrophy ». Après : « secondary outcomes of cognition and function and hippocampal atrophy ». Source : texte intégral LipiDiDiet (PMC5697936) : aucune différence significative sur les scores composites secondaires du NTB (dont la mémoire) ; différence sur le CDR-SB.
2. john-68. Avant : « one standard deviation in plasma homocysteine ». Après : « in log-transformed plasma homocysteine ». Source : résumé Seshadri 2002.
3. muscle-mass. Avant : « updated it in 2020 ». Après : « updated it in 2019 (published 2020) ». Source : Chen et al., titre « 2019 Consensus Update », doi:10.1016/j.jamda.2019.12.012.

## 2bis. Écarts réglés sans changer le texte

1. fournier / blunder : le chiffre de près de 100 000 est celui de la cohorte E3N entière (profil de cohorte, doi:10.1093/ije/dyu184) ; 54 548 (2005) et 80 377 (2008) sont les sous-ensembles analysés. Pas d'erreur, source ajoutée.
2. morris-2011 : le texte intégral dit bien que trois travaux tombent sur 17 ans en mesurant des points différents (doi:10.1258/jrsm.2011.110180).
3. lopez-lluch / essai de dix hommes âgés : déjà réglé à mon arrivée (zhang-2018).
4. pauling-1968, ames-2006 : titre, revue et année figurent dans la fiche (règle 6).
5. slutsky-2010 : les valeurs de magnésium sont celles du cas fictif John, pas un fait de l'article. littlejohns : 25 nmol/L = 10 ng/mL est une conversion.
6. rossouw-2002 : « hormone replacement therapy » décrit la conclusion largement diffusée ; le paragraphe suivant de la même page précise Premarin et médroxyprogestérone.
7. golomb-2008 : l'appel suit « the mechanism », que le résumé appuie ; « Q10-related deficit » est dans une réserve de raisonnement. « UC San Diego » n'est pas sur la page.

## 3. Énoncés non sourcés

1. muscle-mass, « His 1989 summary comments in the AJCN » et « conference on Health and Aging ... nine years earlier ... proceedings in 1989 ». La référence 1989 existe (Crossref : « Summary comments », doi:10.1093/ajcn/50.5.1231) mais je n'en ai pas lu le texte. Le récit de la conférence vient sans doute du texte intégral de 1997 (doi:10.1093/jn/127.5.990S), que le site de l'éditeur m'a refusé (403). Perig : les deux PDF.
2. bianco-2019 et golomb-2008 : texte intégral PMC derrière un contrôle anti-robot, non contourné. La part extrathyroïdienne de T3 est sourcée par Azizi 2027 (revue qui conteste par ailleurs l'hypothyroïdie périphérique ; seul l'extrait sur les 80 % est montré). doi:10.1210/er.2018-00275.
3. muscle-mass, « thresholds calibrated to Asian body morphology » : les résumés donnent les seuils asiatiques, pas cette justification.
4. choline, « every membrane ... contains choline as a structural component » : rien trouvé qui dise « every membrane ».

## 4. Appuis partiels, propositions

1. choline (priorité). Page : « When dietary choline is inadequate, the cell breaks down its own phosphatidylcholine reserves to release free choline for the synthesis of acetylcholine ... Richard Wurtman named this the autocannibalism hypothesis. » Wurtman 1985 parle des neurones cholinergiques, dans la maladie d'Alzheimer, et de choline extracellulaire du cerveau trop basse pour soutenir la libération d'acétylcholine. Une revue en libre accès dit que seuls les neurones cholinergiques utilisent ces phospholipides comme réserve pour l'acétylcholine (PMC10499952). Proposition : « When choline around them runs short, cholinergic neurons break down their own phosphatidylcholine to keep making acetylcholine, at the cost of membrane integrity. Richard Wurtman proposed this as the autocannibalism hypothesis of Alzheimer's disease. »
2. lopez-2022 (hors de mon lot : la citation est dans _critique/strength-they-measure-mass-they-miss.md, et rien de tel dans muscle-mass). « The largest meta-analysis available on the question » n'est pas dans le résumé. Proposition : « A large meta-analysis on the question ».
3. ludwig-2021 : « three decades of physiological evidence » n'est affirmé ni dans le résumé ni dans le passage ajouté, qui donne les faits (insuline et prise de poids). L'article présente le modèle glucides-insuline comme à tester contre le modèle concurrent. Proposition si Perig veut coller à la source : retirer « three decades of ».
