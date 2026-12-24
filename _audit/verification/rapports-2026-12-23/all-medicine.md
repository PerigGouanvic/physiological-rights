# Lot all-medicine : _definitions/all-medicine-is-preventive.md (terminé)

## 1. Appels et fiches
1.1. 121 appels posés, 90 fiches distinctes : 65 créées, 25 réutilisées. `last_revised: December 2026`. Le contrôle /tmp/inv.py ne signale plus que l'exception connue.
1.2. Fiches réutilisées : pauling-1968, magpie-2002, kew-2014, banach-2015, fischer-2007, dacosta-2006, padayatty-2004, auerbach-adamson-2016, auerbach-ballard-2010, gomes-2021, seligmann-1991, dorup-1988, sebastian-2006, medical-nemesis-wikipedia, mei-2021, camaschella-2017, workinger-2018, selhub-2007, nishikimi-1994, drouin-2011, zeisel-dacosta-2009, caudill-2018, sekhar-2011, who-constitution, cameron-pauling-1976.
1.3. Incident réparé : mon outil a réécrit deux fiches existantes (who-constitution, cameron-pauling-1976) et leurs spécifications ; je les ai remises à l'état de HEAD (git show, aucune commande git qui écrit), et la page utilise leurs clés d'origine. Le texte local de who-constitution a été redéposé depuis le PDF de l'OMS.
1.4. Qualité des appuis : beaucoup de fiches ne montrent qu'un résumé PubMed ; l'étymologie vient de Wiktionary et de l'American Heritage (Etymonline refuse curl, 403) ; quelques appuis sont secondaires (Wikipédia pour « right molecules in the right amounts » et pour Hoffer et Osmond, revues de 2021 à 2026).

## 2. Corrections de fait appliquées
2.1. Wernicke : « 500 mg trois fois par jour pendant trois jours, selon le RCP et l'EFNS » devient « pendant deux à trois jours, selon le RCP ; l'EFNS prévoit 200 mg trois fois par jour ». Sources : praharaj-2021, galvin-2010-efns.
2.2. « This dose is roughly four hundred times » devient « Each 500 mg dose is... » (la dose quotidienne vaut plus de mille fois l'apport). Source : ods-thiamin.
2.3. Enzymes pancréatiques : « bioidentical » devient « porcine enzymes, close to what the pancreas would produce » (section VI) et « near-bioidentical » (section X). Source : pert-cf-2022.
2.4. Créatine : « muscle and brain creatine content » devient « muscle creatine content ». Solis et al. 2014 trouvent un taux cérébral comparable chez les végétariens (doi:10.1017/S0007114513003802).
2.5. Illich : (1976) devient (1975), première édition. L'éditorial a-second-medical-nemesis (1975) est juste ; 1976 est l'année de l'édition américaine et de la version « Limits to Medicine » (de mémoire, non sourcé).
2.6. Emily Martin : la scène de la conception vient de « The Egg and the Sperm » (1991), ajouté à côté de The Woman in the Body (1987). Source : dsd-metaphor-2022.
2.7. Vitamine C : « had used the intravenous route » devient « the intravenous route as well as the oral one ». Source : padayatty-2006.
2.8. Hoffer et Osmond : « in the Canadian Psychiatric literature » devient « in a 1976 report published by the Canadian Schizophrenia Foundation ». Source : hoffer-osmond-1976 (scan Internet Archive).

## 3. Énoncés non sourcés
3.1. « admired by Kant and Goethe » (Hufeland) : on trouve seulement que Kant a répondu à la Macrobiotique par sa propre diététique (PMID 40213840) et que Hufeland fréquentait Goethe (Abt 1931). Non plus « one of the most widely read medical books » (la source dit : traduit dans toutes les langues européennes).
3.2. Galien « wrote on each of them at length » ; la transmission par Byzance, les traductions latines et Salerne ; « for eighteen centuries ».
3.3. Pasteur, Koch, Snow, Chadwick, Pettenkofer, Virchow et le rétrécissement du mot hygiène. Attention : Pettenkofer et Voit faisaient entrer la nutrition dans l'hygiène (de mémoire), ce qui fragilise la liste.
3.4. « uterus is a factory » et « shape what the physician sees » (The Woman in the Body) ; les livres d'Ehrenreich et English, Rich, Davis-Floyd. Il faudrait les ouvrages.
3.5. Cytotoxique, offensives et défenses, vocabulaire de siège en antibiothérapie (métaphores, sans source cherchée).
3.6. Mayo : la rétractation jamais faite et la réception comme « réfutation définitive » ; la dérive commerciale du mot orthomoléculaire ; « Journal of Orthomolecular Medicine » non appelé.
3.7. Magnésium dans « acute myocardial infarction complicated by arrhythmia » et « refractory migraine » : voir 4.4 et 4.5.
3.8. Auerbach, « rapid symptomatic response in patients whose oral therapy had failed for years » ; liste FCM, isomaltoside, fer dextran ; « dose calibrated to the calculated deficit ». Il faudrait le texte intégral (doi:10.1182/asheducation-2010.1.338).
3.9. « No placebo-controlled trial establishes » pour le potassium ; « administered with meals ».
3.10. « CME largely paid for by industries » : Steinman 2012 (doi:10.1056/NEJMp1114776) et Relman 2008 (doi:10.1001/jama.300.9.1071) n'ont pas de résumé. Il faudrait les PDF. Aux États-Unis, je crois le soutien commercial minoritaire dans les revenus totaux (de mémoire).
3.11. Sarcopénie, ostéoporose et chutes qui « dominate the geriatric population » ; « none of which currently exist in any industrialized country » ; baisse de létalité pour l'AVC, le sepsis, le traumatisme, l'obstétrique.
3.12. Folate dans la carence en folate ; somatropine bioidentique ; lévothyroxine identique à la T4 ; liste des « conditionally essential » (créatine, glycine, inositol, etc.) ; CoQ10 « intake from food cannot match » ; muscle des personnes âgées ; albumine et immunoglobulines sont appelées sur des sources indirectes ou absentes (immunoglobulines : aucun appel).

## 4. Énoncés contredits ou appuyés en partie (rien de tout cela n'est changé)
4.1. « an early clinical trial by the American Psychiatric Association that used a fifth of the dose » : la source contredit. L'APA n'a pas mené d'essai ; le rapport 7 de 1973 est une revue par un groupe de travail. Hoffer et Osmond discutent des essais à 3 g par jour, soit leur propre dose ; je n'ai trouvé aucun « cinquième ». Proposition : « was met with a 1973 review by an American Psychiatric Association task force, which concluded that the credibility of the megavitamin proponents was low », puis reformuler « null result ». C'est le point le plus exposé de la page.
4.2. « None is administered on the basis of a placebo-controlled trial that established its efficacy at the given dose » (section I) et « No placebo-controlled trial... » (magnésium) : Magpie est un essai contre placebo à la dose standard (et la page l'appelle) ; il existe aussi des essais contre placebo pour le magnésium dans l'asthme. Proposition : « Several are administered without any placebo-controlled trial of the dose » ; pour l'éclampsie, garder seulement « against alternative regimens ».
4.3. Section I, « Intravenous potassium to arrest a torsade de pointes » : l'AHA/ACCF 2010 place le magnésium en première intention et juge la réplétion potassique moins documentée (drew-2010). Proposition : « Intravenous magnesium and potassium ».
4.4. Infarctus : ISIS-4 et MAGIC, aucun bénéfice de mortalité du magnésium en routine (zavaleta-monestel-2026) ; rien trouvé pour « infarctus compliqué d'arythmie ». Proposition : retirer.
4.5. Migraine « refractory » : les sources parlent de migraine aiguë aux urgences, et la méta-analyse Choi 2014 (choi-2014) ne trouve pas de bénéfice. Proposition : « in acute migraine ».
4.6. Paralysie périodique hypokaliémique : la source dit que le potassium total n'est pas abaissé, il se déplace dans la cellule (statland-2018). « The deficit is causative » ne vaut pas pour ce cas.
4.7. Vitamine K « without consent conversation » : le refus parental existe et est documenté (doi:10.7759/cureus.79368). « uncontested » aussi. Proposition : « usually administered as routine ».
4.8. Insuline : « death within days » ; l'OMS dit seulement que l'insuline est nécessaire à la survie. « patented » (analogues) : non dit par rodbard-2020. « Insulin lispro, glargine, detemir » non nommés dans l'extrait.
4.9. « recombinant factor VIII or IX... bioidentical » : plusieurs produits sont modifiés (délétion du domaine B, demi-vie prolongée ; de mémoire). Proposition : « near-bioidentical ».
4.10. Grec ὑγίεια : « eu- + gwiyēs » est l'une de deux étymologies ; Beekes, Weiss et l'American Heritage préfèrent *h2yu-gwih3-, « longue vie, vie vigoureuse ». « safe and sound » n'est pas un doublet (latin salvus d'un côté, germanique de l'autre).
4.11. Pauling 1968 définit la psychiatrie orthomoléculaire (cerveau, maladie mentale) ; « treatment of disease » élargit (l'élargissement vient plus tard chez Pauling, fiche lpi-pauling-ortho).
4.12. Glutamine « fall in proportion to their mortality risk » : un taux bas est associé à une mortalité plus haute (Oudemans-van Straaten 2001, doi:10.1007/s001340000703), sans proportionnalité montrée. Aucun appel.
4.13. Vitamine K à la naissance « most industrialized countries » : la source dit pratique mondiale depuis 1944 ; « Cancer is close behind » : la fiche dit « a leading cause » ; choline « conditionally essential » : le résumé dit essentielle ; le prix CoQ10 et statines : la source montre la baisse plasmatique, pas la synthèse face à l'apport.
4.14. Infertilité : hausse modeste en taux standardisé (appuyé). Troubles du neurodéveloppement : hausse appuyée, mais la source l'attribue peut-être au dépistage (extrait montré). Démence : hausse en nombre, taux standardisé stable (extrait montré).

Point 9 de _audit/verification/editorials-definitions.md : traité par 2.5 et 4.1 ; les deux essais de la Mayo sont relus (résumés).
