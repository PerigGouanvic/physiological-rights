# Vidéos hebdomadaires : la file de production

Écrit le 23 décembre 2026 pour qu'une autre session de Claude puisse fabriquer tout de suite. Quatorze vidéos courtes, une par semaine après le lancement, et une quinzième, plus longue, ajoutée le 26 décembre 2026.

## A. À lire d'abord, dans l'ordre

1. Ce fichier.
2. `notes/exploration/video-style/README.md` : la fabrique, le style, les garde-fous, la livraison.
3. Rien d'autre n'est nécessaire pour commencer. Les pages et les fiches `_sources/` se lisent au moment de fabriquer la vidéo concernée.

## B. Règles de la file

1. **Deux agents travaillent en même temps (Perig, 24 décembre 2026).** L'agent A continue dans l'ordre, à partir de H5. L'agent B part de la fin, H14, puis H13, H12, etc. Une vidéo à la fois, l'envoyer à Perig, passer à la suivante sans attendre sa réponse. S'il répond, corriger d'abord.
   - 1a. **Réserver avant de commencer.** `git pull`, relire la ligne « État » de la vidéo. Si elle dit « à faire », écrire « en cours, agent A » (ou B), pousser tout de suite, puis fabriquer. Si elle est réservée ou montrée, ne pas y toucher.
   - 1b. **Si le push de la réservation est refusé**, faire `git pull --no-rebase`, relire l'état, et céder la vidéo si l'autre l'a prise entre-temps.
   - 1c. **S'arrêter quand les deux se rejoignent**, c'est-à-dire quand plus aucune vidéo n'est « à faire ». Ne pas entamer la réserve (partie C) sans l'accord de Perig.
   - 1d. **Fichiers communs.** Chacun travaille dans le dossier de son film. Un dessin nouveau reste dans ce dossier. Ne modifier ni `modele/` ni `outils/` pendant que l'autre travaille, sauf pour réparer une panne, et le pousser aussitôt.
2. Les scripts sont de Claude, à partir du site. Perig ne les a pas encore vus et n'a pas choisi l'ordre : il tranche sur pièces.
3. Sans musique fournie dans la session, livrer muet (README, partie 7).
4. Les sources citées ici ont été relues dans `_sources/` le 23 décembre 2026, au résumé sauf mention contraire. Ne pas ajouter un chiffre sans le relire à la source.
5. V17 (« La carence, fonction par fonction ») n'est pas dans la file. Elle attend Perig. Ne pas la proposer.
6. Mettre à jour la ligne « État » à chaque étape : à faire, montrée, validée.
7. Chaque vidéo finit sur `physiological-rights.org`, 3,5 secondes, comptées dans la durée.

Dans les scripts : le nombre entre parenthèses est la durée de la scène. Le texte anglais est ce qui s'affiche. La ligne « Image » dit ce qui bouge.

---

## H1. Same Blood, Six Laboratories (environ 45 s) · inventaire V10

État : montrée, muette, le 23 décembre 2026. Film : `video-style/h1-same-blood/`.
Page : `_rights/vitamin-d.md`, l. 119. Source : `_sources/binkley-2004.md`, résumé.

1. (5) “Ten healthy adults give blood.”
   Image : dix tubes se remplissent.
2. (6) “The same blood goes to six laboratories.”
   Image : les tubes se partagent et partent vers six portes numérotées (`W.door`).
3. (9) “Vitamin D, says one laboratory: 17 on average.” puis “Says another: 36.”
   Image : deux bulletins (`W.slip`) sortent de deux portes. Étiquette : ng/mL. Valeurs exactes : 17.1 et 35.6.
4. (8) “The study drew its line at 32. One result falls below it, the other above.”
   Image : une échelle, un trait à 32, les deux valeurs s'y posent.
5. (9) “Whether you are found low or normal ‘is a function of the laboratory used.’”
   Image : le même tube devant les deux portes. Source à l'écran : Binkley and others, 2004.
6. (4.5) “Keep the name of the laboratory with the number.”
   Image : le nom s'écrit en tête du bulletin.
7. (3.5) Fin.

Attention : les « 17 % contre 90 % » de la page viennent de femmes différentes. Ne pas les présenter comme un même sang. L'année 2004 doit rester à l'écran : les dosages ont changé depuis. Le seuil de 32 est celui de l'étude, qui l'appelle « arbitrary ». La phrase 6 est de Claude.

## H2. The Rat That Makes More (environ 60 s) · idée née de Burns 1954

État : montrée, muette, le 23 décembre 2026. Film : `video-style/h2-the-rat/`. Perig : « très très très intéressant ».
Page : `_did-you-know/vitamin-c-humans-among-few-mammals-not-synthesizing.md`. Source : `_sources/burns-1954.md`, texte intégral lu.

1. (5) “A rat makes its own vitamin C.”
   Image : le rat (`W.beast`), un filet vert qui vient du foie.
2. (8) “In 1954, three chemists measured how much. 26 milligrams per kilogram, every day.”
   Image : l'article, surligné si Perig fournit l'image (accès libre, CC BY), sinon une balance et un cadran. Source à l'écran : Burns, Mosbach and Schulenberg, 1954.
3. (7) “Then they gave three rats a sedative.”
   Image : une fiole devant chacun des trois rats, et l'étiquette « Chloretone, 45 mg a day, by stomach tube ».
4. (9) “Production rose to 215. Eight times as much.”
   Image : le filet devient un ruisseau, l'aiguille du cadran traverse.
5. (7) “With another drug, it rose more than four times.”
   Image : deuxième rat, aiguille à 116.
6. (8) “There was almost no vitamin C in their food. They made it themselves.”
   Image : le bol de lait est pâle, le corps est vert.
7. (7) “Our ancestors lost the last step. We make none.”
   Image : une personne à côté du rat, la vanne du foie fermée.
8. (7) “When life gets harder, a rat can answer from within. What do we answer with?”
   Image : le rat se remplit, la personne regarde sa main vide.
9. (3.5) Fin.

Attention : trois rats sous Chloretone, deux sous pentobarbital, quatre normaux : garder « three rats » à l'écran. Ce sont des médicaments, l'article ne parle pas de stress. La phrase 8 étend l'idée et vient de Claude : la signaler à Perig. Ne pas convertir en grammes pour un humain et ne pas comparer à une dose avalée (Perig : « oral vs endogène : différent »). Le Chloretone est du chlorobutanol, un sédatif : connaissance générale, pas dans l'article.

Vérifié dans l'article le 23 décembre 2026, après fabrication : 26, 215 et 116 mg/kg/jour, quatre, trois et deux rats, moins de 0,5 mg de vitamine C par jour dans le lait. « Eight times more » est devenu « Eight times as much » (215 / 26 = 8,3). La cuillère de la scène 3, inexacte, est remplacée par des fioles : le Chloretone a été donné chaque jour par sonde gastrique (le pentobarbital, dans le lait). Deuxième version envoyée à Perig le 23 décembre 2026, 61,5 s, muette.

## H3. The Missing Letter (environ 45 s) · V21

État : montrée, muette, le 23 décembre 2026. Film : `video-style/h3-missing-letter/`.
Page : `_critique/one-missing-letter.md`, l. 28 à 46. Source : `_sources/melendez-hevia-2009.md`, résumé.

1. (6) “You have a full rack of letters. You need one more.”
   Image : des tuiles de bois sur un chevalet. Le mot COLLA_EN se place, il manque le G.
2. (6) “You have the others in double, in triple. The word stays unfinished.”
   Image : les tuiles en trop s'empilent, la case reste vide.
3. (7) “Your tissues write proteins this way, with twenty letters called amino acids.”
   Image : les tuiles deviennent une chaîne qui s'enroule.
4. (8) “In that alphabet, G is glycine. Collagen takes a great deal of it.”
   Image : une corde de collagène se tisse avec les G et s'arrête, faute de G.
5. (8) “One team did the count for an adult of 70 kilos. About ten grams a day could be missing.”
   Image : la pile fabriquée (3 g), la pile mangée (1,5 à 3 g), le vide qui reste. Source à l'écran : Meléndez-Hevia and others, 2009.
6. (6) “Dietary advice counts protein in grams. The tissue counts letters.”
   Image : une balance pleine de tuiles, le mot toujours incomplet.
7. (3.5) Fin.

Attention : c'est un calcul, l'article dit « may fall significantly short » : garder « could ». Tuiles génériques, sans la marque ni le plateau du jeu. Aucun conseil de dose à l'écran.

## H4. Four Point Two (environ 55 s) · V3

État : montrée, muette, le 23 décembre 2026. Film : `video-style/h4-four-point-two/`.
Pages : `_rights/potassium.md`, l. 68 à 94 ; `_drugs/diuretics.md`, l. 45. Sources : `_sources/gumz-2015.md`, `_sources/dorup-1988.md` (résumé).

1. (5) “Potassium, 4.2. The report says normal.”
   Image : `W.slip`.
2. (8) “98 percent of your potassium is inside your cells. The test reads the other 2.”
   Image : une personne remplie de vert, une goutte à côté.
3. (8) “When potassium runs short, the cells give theirs to the blood.”
   Image : le vert quitte le muscle et passe dans le tube. Le 4.2 ne bouge pas.
4. (7) “In 1988, researchers took muscle samples from 25 patients on diuretics.”
   Image : vingt-cinq silhouettes. Source à l'écran : Dørup and others, BMJ, 1988.
5. (8) “In 14 of them, muscle potassium was below the range of healthy people.”
   Image : quatorze se vident.
6. (8) “The blood test caught one.”
   Image : une seule s'entoure d'un trait. Tenir l'image.
7. (6) “13 were already taking potassium.”
   Image : treize comprimés se posent.
8. (3.5) Fin, avec la mention : “Too much potassium in the blood is dangerous. Ask before you supplement, above all with kidney disease or heart medication.”

Attention : la mention de la scène 8 est obligatoire, et doit rester lisible (allonger la scène au besoin). « Range of healthy people » traduit « control range », groupe témoin apparié par l'âge.

## H5. The Slow Line (environ 25 s) · V23

État : montrée, muette, le 24 décembre 2026. Film : `video-style/h5-the-slow-line/`.
Page : `_editorials/the-invisible-medical-emergency.md`, l. 20 à 29. Aucune donnée.

1. (6) “One line crosses the threshold. The alarm rings.”
   Image : `W.trace` qui plonge sous un trait, une cloche s'agite.
2. (10) “Another stays just above it, for twenty years.”
   Image : la deuxième courbe descend, longe le trait, les années défilent. La cloche est immobile.
3. (6) “Nobody built an alarm for this one.”
   Image : la caméra s'approche des quelques millimètres entre la courbe et le trait.
4. (3.5) Fin. À l'écran depuis la scène 1 : “A diagram, not data”.

Attention : une seule idée, pas de chiffre. L'essentiel est l'attente de la scène 2.

## H6. The Perfect Calcium (environ 35 s) · V4

État : montrée, muette, le 24 décembre 2026. Film : `video-style/h6-perfect-calcium/`.
Page : `_critique/behind-every-test-an-industry.md`, l. 105. Source : `_sources/calcium-status-2022.md`, passages lus (accès libre).

1. (5) “Calcium, 2.35. Perfect.”
   Image : `W.slip`.
2. (5) “It was perfect last year, and the year before.”
   Image : les bulletins s'empilent, tous pareils.
3. (8) “Your body defends this number. When calcium runs short, bone gives some up to the blood.”
   Image : un os en coupe, ses travées. Des grains passent dans le tube, dont le niveau ne bouge pas.
4. (8) “A skeleton can thin for twenty years while the number stays perfect.”
   Image : les travées s'amincissent, les années passent, la ligne reste droite.
5. (7) “This test ‘cannot be interpreted as a marker’ of how much calcium you have.”
   Image : la loupe sur le bulletin, puis sur l'os. Source à l'écran : Rana and others, 2022.
6. (3.5) Fin.

Attention : la citation exacte est « cannot be interpreted as a marker of calcium nutriture or status ». Les vingt ans sont une phrase du site, pas une mesure : « can ». Le test garde son utilité pour les parathyroïdes et certains cancers, dit la page : ne pas écrire qu'il ne sert à rien.

## H7. Soap (environ 35 s) · V25

État : montrée, muette, le 24 décembre 2026. Film : `video-style/h7-soap/`.
Page : `_critique/the-fall-of-hygiene.md`. Aucune donnée. La liste affichée est celle des « six non-naturals » des médecins galéniques : Minou, 2017 (doi:10.12688/wellcomeopenres.10415.2).

1. (5) “Hygiene once named a whole art of living.”
   Image : un grand cercle gravé.
2. (9) “Air. Food and drink. Movement and rest. Sleep. The passions of the soul.”
   Image : chaque mot apporte son dessin dans le cercle.
3. (7) “Then came the germs, and a war against contagion that was won.”
   Image : le cercle se resserre, les dessins sortent un à un.
4. (5) “Today the word means soap.”
   Image : le cercle est devenu un savon.
5. (6) “What do we call the rest?”
   Image : les dessins, autour, sans nom.
6. (3.5) Fin.

Attention : la page rend hommage à cette victoire. Pas d'ironie sur les microbes ni sur le lavage des mains. La question finale est de Claude, tirée de la l. 47.

## H8. Researchers Have Discovered, Again (environ 45 s) · V89

État : montrée, muette, le 24 décembre 2026. Film : `video-style/h8-discovered-again/`. La plus drôle.
Page : `_critique/researchers-have-discovered-again.md`, l. 28 à 43. Le texte entre guillemets est le modèle fictif de la page.

1. (7) “New Study Finds [MAGNESIUM] May Lower Your Risk of [HEART FAILURE].”
   Image : une coupure de journal. Les deux mots entre crochets sont sur des rouleaux, comme une machine à sous.
2. (7) Les rouleaux tournent : OMEGA-3 et DEMENTIA, CHOLINE et DEPRESSION, VITAMIN D et FALLS.
   Image : le reste de l'article ne change pas.
3. (6) “‘We were struck by the strength of the association.’”
   Image : le chercheur change de tête, la phrase reste.
4. (7) “‘Most people can get all the [NUTRIENT] they need from a balanced diet.’”
   Image : l'assiette, toujours la même.
5. (6) “‘More research is needed.’”
   Image : un tampon s'abat, plusieurs fois.
6. (8) “The article survives every substitution. It can be written before the study is published.”
   Image : la presse imprime seule, la pile monte.
7. (3.5) Fin. À l'écran depuis la scène 1 : “A template, not a real article”.

Attention : aucun vrai journal, aucun vrai nom. Le rythme fait l'humour : c'est la vidéo où la musique compte le plus. Les couples de la scène 2 sont de Claude, sauf magnésium, oméga-3, choline, vitamine D, démence et insuffisance cardiaque, qui sont dans la page.

## H9. Twelve Weeks (environ 45 s) · V8

État : montrée, muette, le 24 décembre 2026. Film : `video-style/h9-twelve-weeks/`.
Page : `_critique/ai-mirror-medical-information-zinc.md`, l. 73. Source : `_sources/prasad-2020.md`, résumé (accès libre).

1. (6) “Volunteers agree to eat very little zinc.”
   Image : une assiette pâle, une frise de 24 semaines.
2. (8) “Week 12. An immune signal has already weakened.”
   Image : le curseur avance, la première lampe baisse. Étiquette : thymulin, weeks 8 to 12.
3. (6) “The blood test is normal.”
   Image : `W.slip`, zinc, normal.
4. (7) “Week 20. The white cells run low.”
   Image : deuxième lampe. Étiquette : zinc in lymphocytes.
5. (7) “Week 24. The blood test finally moves.”
   Image : le bulletin change.
6. (8) “For twelve weeks, the body had been short and the test had not said so.”
   Image : la frise, l'intervalle de 12 à 24 se colore. Source à l'écran : Prasad, 2020.
7. (3.5) Fin.

Attention : modèle expérimental sur peu de volontaires (deux dans l'article de 1988), nombre absent du résumé de 2020 : écrire « volunteers », sans chiffre. Le lien entre thymuline et infections n'est pas montré ici : ne pas le suggérer.

## H10. Look at Her Tongue (environ 60 s) · V13

État : montrée, muette, le 24 décembre 2026. Film : `video-style/h10-look-at-her-tongue/`. La plus utile aux proches et aux soignants.
Page : `_rights/water.md`, l. 76, 86 à 104. Sources : `_sources/hooper-2015.md`, `_sources/el-sharkawy-2015.md`, `_sources/bunn-2019.md`.

1. (7) “Is she drinking enough? Someone looks at her tongue. Someone pinches her skin.”
   Image : une femme âgée dans un fauteuil, un verre sur la table.
2. (6) “Someone checks the colour of her urine.”
   Image : une échelle de couleurs.
3. (9) “Researchers examined 67 such tests in older people. ‘Individual tests should not be used’ to find dehydration.”
   Image : les tests tombent un à un, comme des fiches. Source à l'écran : Hooper and others, Cochrane, 2015.
4. (9) “In one hospital, 37 percent of 200 older patients arrived dehydrated. The notes said so for 8 percent.”
   Image : `W.crowd`, trente-sept se vident, huit s'entourent. Source à l'écran : El-Sharkawy and others, 2015.
5. (10) “A better clue may already be in her blood test. Sodium, potassium, urea, glucose.”
   Image : quatre lignes s'allument sur le bulletin.
6. (8) “Combined, they give a first estimate. Above 295, a laboratory can confirm it.”
   Image : les quatre nombres se rejoignent sur un cadran, trait à 295. Étiquette : osmolarity. Source à l'écran : Bunn and Hooper, 2019.
7. (5) “You can ask for the calculation.”
   Image : le verre se remplit.
8. (3.5) Fin.

Attention : la citation complète est « Individual tests should not be used in this population to indicate dehydration ». Le calcul est un dépistage, à confirmer par une mesure. Les 8 % (15 dossiers) sont rapportés à l'ensemble des patients. Dessin digne, jamais comique.

## H11. The Quiet Number (environ 50 s) · V61

État : montrée, muette, le 24 décembre 2026. Film : `video-style/h11-the-quiet-number/`.
Page : `_rights/insulin.md`, l. 40 à 73. Source : `_sources/crofts-2016.md`, résumé.

1. (6) “Blood sugar, normal. Year after year.”
   Image : `W.trace`, une ligne plate.
2. (9) “Below it, insulin is climbing to hold it there.”
   Image : la deuxième courbe monte, comme des bras qui soutiennent la première. Mention : A diagram, not data.
3. (7) “From the 1970s, a pathologist named Joseph Kraft measured both.”
   Image : deux tubes côte à côte.
4. (9) “4,185 people had a normal sugar test. In half of them, insulin was already high.”
   Image : `W.crowd`, cinquante sur cent. Source à l'écran : Crofts and others, 2016.
5. (9) “The sugar can stay normal for years. Then it lets go, and the diagnosis arrives.”
   Image : la ligne plate décroche, un calendrier s'arrête.
6. (6) “Has anyone measured your insulin?”
   Image : une ligne vide sur le bulletin.
7. (3.5) Fin.

Attention : 2 079 sur 4 185, soit 49,7 %, que l'article appelle « just over half » : écrire « half ». Personnes adressées pour un test, pas un échantillon de la population. L'insuline à jeun a peu de valeur diagnostique dans cette étude : ne pas conseiller un test précis.

## H12. Eight Glasses (environ 50 s) · V59

État : montrée, muette, le 24 décembre 2026. Film : `video-style/h12-eight-glasses/`.
Page : `_rights/water.md`, l. 60, 112 et 151 à 153. Sources : `_sources/valtin-2002.md`, `_sources/almond-2005.md`, `_sources/phillips-1984.md`, résumés.

1. (5) “Drink eight glasses of water a day.”
   Image : huit verres (`W.glass`).
2. (8) “In 2002, a physiologist looked for the evidence. ‘No scientific studies were found.’”
   Image : la loupe sur des étagères vides. Source à l'écran : Valtin, 2002.
3. (10) “That same year in Boston, 13 percent of the marathon runners tested had too little sodium in their blood. Many had drunk too much.”
   Image : un coureur, des verres qui s'ajoutent, le vert qui pâlit. Source à l'écran : Almond and others, 2005.
4. (10) “Meanwhile, after a day without water, older men felt less thirst than young ones.”
   Image : deux silhouettes, le signal de la soif part de l'une et pas de l'autre. Source à l'écran : Phillips and others, 1984.
5. (8) “One body needs less, another needs more. A single number will be wrong for someone.”
   Image : les huit verres se répartissent, trop pour l'un, pas assez pour l'autre.
6. (3.5) Fin.

Attention : « Many had drunk too much » résume une association avec la prise de poids pendant la course et plus de trois litres bus (analyse univariée). Si Perig préfère, écrire « Gaining weight during the race was a warning sign. » Valtin limite sa conclusion aux adultes en bonne santé, sédentaires, en climat tempéré : le mettre en étiquette, scène 2. Quatorze hommes chez Phillips.

## H13. The Antidote (environ 45 s) · V47

État : montrée, muette, le 24 décembre 2026. Film : `video-style/h13-the-antidote/`.
Page : `_rights/glutathione.md`, l. 87. Source : `_sources/prescott-1979.md`, résumé.

1. (6) “An overdose of acetaminophen can destroy a liver.”
   Image : le foie (`W.beast`, liver), des comprimés. Étiquette : also called paracetamol.
2. (8) “The liver has a shield called glutathione. The overdose uses it up.”
   Image : les jetons verts neutralisent les noirs, puis manquent.
3. (8) “The antidote is a form of cysteine, an amino acid. The liver uses it to rebuild the shield.”
   Image : une perfusion, les jetons reviennent.
4. (10) “In 1979, doctors treated 100 severe cases. Within eight hours, protection was virtually complete.”
   Image : un cadran de huit heures, le foie redevient vert. Source à l'écran : Prescott and others, BMJ, 1979.
5. (7) “In an emergency, medicine gives the body its own materials.”
   Image : le foie entier.
6. (5) Fin, avec la mention : “Suspected overdose? Call poison control now, even without symptoms.”

Attention : la mention finale est obligatoire. Quarante patients traités dans les huit heures. Ne pas laisser croire qu'un complément pris chez soi protège : la vidéo ne le dit nulle part, ne pas l'ajouter. Sujet lié au suicide : ton sobre.

## H14. Vitamin D Winter (environ 45 s) · V51

État : montrée, muette, le 24 décembre 2026. Film : `video-style/h14-vitamin-d-winter/`. De saison en janvier et février : peut passer en tête de file.
Page : `_rights/vitamin-d.md`, l. 67. Sources : `_sources/webb-1988.md`, `_sources/barger-lux-2002.md`, résumés.

1. (6) “Boston, a cloudless day in January.”
   Image : un soleil bas (`W.rays`), une main ouverte.
2. (8) “From November through February, the sun there made no vitamin D in human skin.”
   Image : les rayons touchent la peau, rien ne se passe. Source à l'écran : Webb and others, 1988.
3. (7) “In Edmonton, from October through March.”
   Image : une carte ou une échelle de latitude, l'hiver s'élargit vers le nord.
4. (6) “At 34 degrees north, winter sun still works.”
   Image : on descend, la peau verdit.
5. (9) “In Omaha, outdoor workers went from 122 at the end of summer to 74 at the end of winter.”
   Image : `W.tube`, le niveau baisse au fil des mois. Étiquette : nmol/L, the same 26 men. Source à l'écran : Barger-Lux and Heaney, 2002.
6. (6) “What carries you to spring?”
   Image : le tube, en mars.
7. (3.5) Fin.

Attention : Webb a exposé des échantillons de peau et le précurseur, pas des personnes. Ces travailleurs partaient de haut : ne pas dire que 74 est bas. Pas de conseil de dose.


## H15. I've Tried Everything (environ 2 min 20 s) · demandée par Perig le 26 décembre 2026

État : montrée, muette, le 26 décembre 2026. Film : `video-style/h15-tried-everything/`.
Page : aucune encore. Texte : `_inbox/j-ai-tout-essaye.md`, deuxième version, « Super » de Perig, pas encore validée passage par passage. Sources : `_sources/wieland-2011.md` et `_sources/fischer-2007.md` (textes entiers lus), `_sources/demay-2024.md` (résumé).

Le fil : comment un besoin du corps s'est-il retrouvé parmi les croyances ?

1. (8,4) “I've tried everything.” “One of these is not like the others.”
   Image : un bloc-notes, quatre lignes barrées une à une, « vitamins » entouré de vert.
2. (9,2) “You can live a hundred years without a healer.” “No one lives without vitamin B12.”
   Image : le guérisseur s'efface, la personne reste pleine. Le jeton B12 sort, elle se vide.
3. (6,2) “How did a need of the body end up among the beliefs?”
   Image : deux tablettes, la carte B12 glisse des besoins aux croyances.
4. (14,8) “You can take them. They probably won't do you any harm.” “It is how we speak to someone wearing a Saint Christopher medal.” “Often, no one asks whether anything is missing.”
   Image : le flacon devient une médaille au cou. Trois questions s'écrivent et pâlissent.
5. (7) “Cochrane is a bit like the Vatican of evidence-based medicine.”
   Image : un dôme, les essais entrent, une revue sort.
6. (10,4) “In 2011, one of its groups listed what counts as alternative medicine.” “Vitamins are on the list.” “So is prayer.”
   Image : six lignes de la liste, dans l'ordre alphabétique, deux surlignées. Source à l'écran.
7. (14) “A doctor finds you low in iron and gives you iron.” “You take the same iron on your own.” “Same pill. The difference is that someone looked.”
   Image : la même gélule, deux tampons, une loupe sur le bulletin.
8. (16) “One guideline advises healthy adults against extra vitamin D.” “It also advises against routine testing.” “No one looks, so nothing is found.” “The vitamin stays a belief.”
   Image : une armoire, deux barres, deux cadenas. Source à l'écran.
9. (19) “If you were short of something, you would feel it.” “57 healthy adults ate only the meals a research centre gave them.” “The meals held the amount of choline judged adequate.” “Within ten days, six of the 26 men had signs of liver or muscle damage.”
   Image : une personne se vide sans bruit, puis les 57, puis les 26 hommes, dont six se vident. Source à l'écran.
10. (8,4) “None of them felt a thing.” “They did not need to believe in choline to run short of it.”
    Image : les six, et leurs bulles « I'm fine ».
11. (11) “No one says they believe in iron.” “You are short of it, or you are not.” “Vitamins belong on the same shelf.”
    Image : les deux tablettes, B12 remonte.
12. (9,4) “Next time someone tells you they have tried everything, ask which vitamins, and whether anyone checked what was missing.”
    Image : le bloc-notes, la ligne « vitamins » se débarre.
13. (3,8) Fin.

Attention : le fer de la scène 7 est l'exemple de Claude, l'article donne l'iode et la vitamine A. La phrase du guide vaut pour les adultes en bonne santé de moins de 75 ans, au-delà de l'apport de référence. « I'm fine » résume « At no time did the subjects feel sick or abnormal », ce n'est pas une citation. Ne jamais écrire « 19 personnes » (erreur probable du résumé de Fischer). La réserve du texte sur le bêta-carotène n'est pas dans le film. La phrase « Vitamins belong on the same shelf » est de Claude.

---

## C. Réserve, si la file se vide

Scripts à écrire à partir de l'inventaire (`notes/exploration/2026-12-22-inventaire-videos.md`), après relecture des sources.

1. V88, le sel de substitution dans 600 villages. Attention : la carte des pays n'a pas de source.
2. V68, la flèche à un seul sens (médicaments et nutriments).
3. V90, Jane, dix-huit mois, ferritine 24. Personnage composite, à l'écrire à l'écran.
4. V52, l'échelle de la vitamine D, des Massaï à la clinique. Données déjà en place dans `_glossary/vitamin-d-blood-levels.md`.
5. V43, le potassium dans une cellule percée. Suite de H4.
6. V15, testostérone totale contre libre.
7. V24, toute médecine est préventive. Une vidéo manifeste : en parler à Perig avant.

## D. Suivi

**Versions françaises** : H1 à H15 fabriquées et envoyées à Perig, muettes, le 30 décembre 2026. Écarts voulus avec l'anglais : H3, le mot est COLLAGENE (neuf tuiles) ; H8, « insuffisance cardiaque » devient « maladie cardiaque » (place dans la bobine) et le titre du faux journal est tourné autrement ; H10, « heart rate » devient « pouls » ; H15, les phrases viennent de `_inbox/j-ai-tout-essaye.md`, l'étiquette de l'Endocrine Society dit seulement « avant 75 ans » (la phrase dit « adultes en bonne santé »).

Noter ici, vidéo par vidéo, les réactions de Perig mot pour mot, et la musique retenue.

- **H15, I've Tried Everything** (26 décembre 2026) : « Absolument magnifique. » Musique à choisir, page à écrire.
