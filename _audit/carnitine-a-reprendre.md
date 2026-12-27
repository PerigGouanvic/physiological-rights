---

> **Mise à jour du 27 décembre au soir.** Cet audit date du 18 décembre et une
> journée entière de lecture l'a largement dépassé. **Commencer par la
> section 0 de `notes/exploration/2026-12-27-carnitine-tissulaire-humain.md`** :
> elle dit en une page ce qui tient, ce qu'il ne faut pas écrire et ce qui
> manque, et renvoie au détail. Les points 2n, 2p et 3i ci-dessous sont réglés
> et annotés ; le reste des écarts relevés sur l'ancienne page reste valable.
> La fiche et ses deux versions restent dépubliées, et rien ne se rédige avant
> que Perig ait vu le plan.

title: "Fiche carnitine : à reprendre sur la forme et sur le fond"
---

# Fiche carnitine : à reprendre

**Décision de Perig, 27 décembre 2026.** La fiche `_rights/carnitine.md` et sa
jumelle `fr/rights/carnitine.md` sont à reprendre entièrement, dans une session
neuve. Motif : elle est née d'une conversation longue et tortueuse, et non d'un
travail de sources. Trop d'écarts entre ce que la page affirme et ce que les
sources disent. Forme et fond.

**Consigne pour la session qui reprendra.** Ne pas repartir de cette page.
Repartir des sources, qui sont déjà dans `_sources/` (une trentaine, construites
par `make_source.py`, extraits ancrés), et reconstruire le plan à partir de ce
qu'elles établissent. Lire ce fichier en entier avant de toucher à la page.

**État au 27 décembre 2026 : les deux pages sont réécrites, et toujours hors
ligne** (`published: false`, `status: draft`), parce que Perig a demandé de les
retirer pendant la reprise. La remise en ligne attend son accord. Pour la faire :
retirer `published: false` et remettre `status: published` dans les deux fiches,
et retirer `published: false` des deux entrées de glossaire
`carnitine-blood-levels`, qui n'ont pas de `status`.

**Reste à faire après la remise en ligne.** L'index de la page `/ask/`
(`assets/ask/passages.json`) contient encore quinze passages de l'ancienne
fiche : il se refait par `scripts/ask_index.py` (marche à suivre en tête du
fichier, hors de ce conteneur).

**Accord des langues.** 88 blocs pour la fiche, 15 pour le tableau de référence,
en accord. Le site se construit avec `--unpublished`, et les 17 valeurs
sanguines de la fiche ouvrent toutes le tableau.

**Sources et statut de lecture** : `notes/exploration/2026-12-27-carnitine-sources.md`.

## 0. Ce que la réécriture fait de chaque point de la section 2

0a. **Réglés par une source** : 2a (Harper 1995 trouve l'inverse), 2b, 2e
(retiré), 2g (Wall et Stephens 2013 sont le même essai ; la dose de Wall n'est
plus citée), 2h (lu en entier ; la carnitine musculaire a été mesurée par
biopsie, sans changement moyen), 2i (effectifs donnés), 2j (tableau refait,
les trois lignes retirées, Vielhaber ramené à ce que dit son résumé), 2k
(retiré ; Davis et Schooneman se contredisent, la page le dit), 2n (90 à 99 %,
Rebouche 2004), 2p (la tension est exposée), 2q, 2s, 2t.

0b. **Réglés en retirant l'affirmation** : 2c, 2d, 2f, 2l (iii et iv), 2m, 2r,
2u. Les absences qui restent
disent où l'on a cherché : PubMed à la date du 27 décembre 2026, ou les textes
lus pour la page.

0c. **2o, en partie.** L'apport animal est dit sans le chiffre de 75 % des
réserves de Noland, parce que les deux études de végétariens mesurent moins
d'écart que ce chiffre n'en laisse attendre.

0d. **2l (ii), toujours ouvert.** La page dit que le sérum baisse dans la
première expérience de Dodson. La contradiction avec sa conclusion ne se lève
qu'avec l'article.

## 1. Ce qui a été corrigé le 27 décembre (ne pas refaire)

1a. L'analogie du fourneau : la pelle est nommée là où elle travaille, et
« cette pelle, c'est la carnitine » est dit explicitement. Les seaux (coenzyme A)
sont des deux côtés de la membrane, aucun ne traverse.

1b. « Conditions » était un anglicisme pour « situations ». Corrigé partout.

1c. Borum 1986 : aciduries au pluriel. Son « appear to » de 1986 n'est plus
porté seul : Stanley 1993 (PMID 8356025) montre que dans quatre maladies
héréditaires le rein laisse filer la carnitine **libre**, pas seulement les
acylcarnitines.

1d. Noland 2009 : lu en entier (texte fourni par Perig, déposé dans
`kb/sources/texts/noland-2009.txt`). Le « diabète génétique » de son résumé est
le rat **ZDF**, modèle génétique de diabète de **type 2** — « génétique »
qualifie la lésion du modèle, pas le type de diabète. La page disait le
contraire. Ses quatre modèles sont tous des rats ; la seule partie humaine est
une culture de cellules musculaires.

1e. L'humain pour le type 2 : Op den Kamp-Bruls 2025 (doi:10.1111/dom.16298),
32 patients, douze semaines, sensibilité à l'insuline améliorée.

1f. Ajouté : le muscle squelettique détient « environ 95 % des réserves de
carnitine du corps » (Noland). C'est l'argument le plus court de la section sur
le dosage sanguin.

1g. L'acidurie glutarique de type I est retirée : incidence 1 sur 40 000, hors
sujet dans un article généraliste (Perig).

## 2. Écarts relevés dans l'ancienne page (voir la section 0 pour leur sort)

2a. **La prémisse de l'ouverture n'est pas établie.** « Les personnes en excès
de poids en ont moins, là où le feu brûle. » Aucune mesure de carnitine
tissulaire chez des humains en excès de poids n'a été trouvée. Noland est du
rat ; Celik 2017 est une phrase d'autorité sur le plasma, que la page elle-même
tient pour un mauvais indicateur ; Vielhaber est deux adultes dont le poids
n'est pas donné. **À chercher ou à réécrire.**

2b. **« Le dernier essai date de 2003 » est faux et la page le contredit.** Les
essais de 2006, 2007, 2011, 2013, 2016 et 2021 ont cherché à amener la carnitine
au muscle. Hongu 2003 n'a mesuré que le sang et l'urine chez 19 femmes en bonne
santé : ce n'était pas un essai de charge. Ce qui est peut-être vrai, et reste à
vérifier : aucun essai de charge chez des personnes en excès de poids.

2c. **« Aucun de ces essais ne remplit les conditions » est une inférence.**
Seuls les résumés des deux méta-analyses ont été lus ; ils ne donnent ni la
charge glucidique ni la durée essai par essai. Se vérifie dans leurs tableaux.

2d. **« A échoué », « réfutation » contredisent les méta-analyses**, qui
concluent à une perte significative mais modeste (Pooyandjoo : « receiving the
carnitine resulted in weight loss »). Et « il était établi » est anachronique
pour les essais antérieurs à 2006.

2e. **L'effet qui décroît avec la durée ne porte pas la conclusion qu'on lui
fait porter.** Une perte qui s'estompe s'explique aussi par l'adhésion qui
baisse ou le biais de publication.

2f. **Le « piège » des 160 g de glucides est contredit par la page même.**
Chee 2021 a obtenu +20 % de carnitine musculaire avec une seule boisson
quotidienne de 44,4 g de glucides et 13,8 g de protéines — alors que la page
affirme par ailleurs que les protéines annulent l'effet (Shannon 2016, qui est
une mesure aiguë du bilan de l'avant-bras chez sept hommes, pas un gain
musculaire). L'équivalence « 90 mU/L = 160 g de glucides » n'a aucune source.

2g. **Les douze semaines se contredisent.** Wall 2011 : rien à douze semaines.
Stephens 2013 : +20 % à douze semaines, même dose. La page bâtit un argument sur
le premier sans expliquer le second. Et « 2 g de carnitine » est faux : c'est
2 g de L-carnitine L-tartrate, soit 1,36 g de carnitine (chiffre donné par
Stephens 2013).

2h. **Bruls 2019 cadre mal avec la thèse de l'insuline.** 2 g/j pendant 36 jours,
aucun apport glucidique mentionné, et pourtant des effets musculaires. La
carnitine musculaire totale n'a pas été mesurée : le ranger sous « charge
réelle » est abusif. À lire en entier.

2i. **Les effectifs ne sont nulle part.** Stephens 2013 : 12 hommes (6 contre 6).
Chee 2021 : 14 (7 contre 7). Bruls : 11. Vielhaber : 2. Hongu 2003 : 19 femmes.
C'est ce qui donne leur poids, ou leur légèreté, aux +6 % et aux +20 %.

2j. **Le tableau « besoin documenté » ne documente pas un besoin** pour trois de
ses lignes (vieillissement/diabète/obésité, stéatose, perte de poids en cours) :
une carnitine plasmatique haute n'est pas un besoin démontré. Et la ligne
« déficit primaire » attribue à Vielhaber une cardiomyopathie, une hypoglycémie
et OCTN2 ; son résumé parle de deux adultes avec une myopathie à surcharge
lipidique et conclut à des défauts **légers** du transport, sans gène, sans
cœur, sans hypoglycémie. Dose à ajouter : 3 g/j pendant quatre mois.

2k. **Des hypothèses écrites au présent de l'indicatif.** « Ce qui est élevé dans
le plasma est ce qui n'est pas entré », « maigrir consomme la pelle » (titre de
section). Personne, dans ce qui a été lu, n'a mesuré la carnitine **urinaire**
pendant un amaigrissement. Schooneman mesure le plasma.

2l. **La « troisième voie » est fragile sur quatre points.** (i) Dans Hongu 2003,
la choline seule **baisse** la carnitine sérique et urinaire, et les auteurs
concluent à une évacuation des carbones « sous forme d'acylcarnitines » dans
l'urine : cela ressemble plus à une fuite organisée qu'à une fuite fermée.
(ii) Dodson 1996 expérience 1 : la carnitine sérique baisse aussi, alors que sa
conclusion dit que la choline **maintient** le sérum — contradiction interne au
résumé, que la page efface. (iii) Chez le rat, la choline ne retient pas la
carnitine : Hongu 2000 (rat) ne peut donc pas soutenir ce mécanisme, et il
montre des triglycérides musculaires **augmentés**, ce que la page tait.
(iv) Sachan 2005 porte probablement sur les mêmes 19 femmes que Hongu 2003
(même laboratoire, 21 jours) : à vérifier, pour ne pas compter deux fois.

2m. **Les absences sont affirmées sans recherche.** « Que personne n'a examinée »,
« depuis 2003, personne n'a repris », « le seul essai moderne », et toute la
troisième colonne de la chronologie (« aucune suite », « aucun programme de
recherche », « dossier considéré comme clos »). La chronologie se contredit :
la ligne 2013 dit « aucun programme de recherche » alors que la page cite
elle-même des essais de charge en 2016 et 2021. Règle du dépôt : « non trouvé »
n'est pas « n'existe pas ». Soit des recherches chiffrées, soit « je n'en ai pas
trouvé ».

2n. **Deux chiffres sans source.** « Plus de 90 % de la carnitine filtrée est
réabsorbée » : aucune source sur la page, aucune trouvée, et Noland cite la
réabsorption rénale sans chiffre. Et « l'instrument qui prétend mesurer ce
besoin » suppose qu'il existe un apport de référence pour la carnitine ; à
vérifier, il n'en existe peut-être aucun. — **Vérifié le 27 décembre au soir :
il n'en existe aucun.** La fiche du NIH écrit que le Food and Nutrition Board a
conclu en 1989 que la carnitine n'est pas un nutriment essentiel et n'a donc
fixé aucun apport de référence. La phrase de la page doit changer de forme, pas
seulement de source : il n'y a pas d'instrument mal réglé, il n'y a pas
d'instrument. Détail et citation : points 9b à 9d de
`notes/exploration/2026-12-27-carnitine-tissulaire-humain.md`.

2o. **Le paragraphe sur le rein est incomplet.** Noland donne un chiffre qui le
complique : chez l'omnivore, les produits animaux fournissent environ **75 %**
des réserves. L'apport compte donc beaucoup. Et « deux leviers connus » est une
affirmation d'exhaustivité : Noland en cite d'autres (fibrates et PPARα à la
hausse, alimentation grasse prolongée à la baisse).

2p. **La vitamine C : la page fait dire à Rebouche plus qu'il ne dit.** « Il a
tranché dans l'autre sens » suppose qu'il abandonne la biosynthèse ; en 1991 il
écrivait déjà que les preuves de la participation de l'ascorbate sont
convaincantes, et en 1995 il écrit « probablement ». Il **ajoute** une cause
rénale. Surtout, la littérature ne l'a pas suivi : Noland, en 2009, cite encore
le fer, la vitamine C et l'alpha-cétoglutarate comme cofacteurs dont la
déplétion compromet les réserves. La page présente la question comme réglée en
1995 ; cette tension vaut mieux que son effacement. — **Complété le
27 décembre au soir** : Jacob et Pianalto 1997 apportent la seule donnée humaine
expérimentale sur la question, deux déplétions contrôlées en unité métabolique.
L'excrétion urinaire de carnitine monte en déplétion d'ascorbate, le plasma ne
bouge pas, et les auteurs rangent eux aussi le résultat du côté du rein. La
tension avec Noland reste entière, et la page doit l'exposer avec cette donnée
en main. Points 9z à 9ab de la note d'exploration.

2q. **Daily 1995, détail d'exactitude.** Chez le cochon d'Inde, le plasma est
aussi **plus élevé**, pas seulement le muscle. La page ne garde que le muscle,
ce qui rapproche l'espèce de l'humain plus qu'elle ne l'est (chez la femme, le
plasma ne bouge pas).

2r. **Le rapprochement cochon d'Inde–humain par la vitamine C est une inférence
de Claude**, pas celle d'un auteur. La page devrait le dire.

2s. **La navette.** Quand la pelle entre avec son morceau, elle revient : le
transporteur échange une acylcarnitine contre une carnitine libre. « Elle ne
revient pas » n'est vrai que pour la sortie hors de la cellule. Un lecteur
attentif entend une contradiction entre les deux paragraphes.

2t. **Le TMAO est nommé sans sa donnée.** Koeth 2019 (doi:10.1172/JCI94601, lu
au résumé) : chez les omnivores, la production de TMAO après carnitine marquée
est **plus de vingt fois** supérieure à celle des végétariens, et la seconde
étape de la conversion est induite par l'exposition chronique à la carnitine.
Koeth 2013 (doi:10.1038/nm.3145) repéré, non lu. Une page qui plaide pour la
carnitine sans cela est unilatérale.

2u. **Style.** La question entre guillemets « existe-t-il une démonstration
humaine… » vient de la conversation, le lecteur ne l'a jamais vue. « Elle date
de 2013 » ignore le déficit primaire cité juste avant, qui est précisément une
oxydation des graisses limitée par un nutriment. « Cette ressource » est opaque.
« La poignée » est une image de Claude, et « les transporteurs les saisissent
par là » n'est sourcé nulle part.

## 3. Documents qui manquent

**Mise à jour du 27 décembre au soir.** Cette liste date du 18 décembre et a
été largement dépassée. Ont été lus en entier depuis : Stephens 2013,
Bruls 2019, Harper 1995 (3d), Wall 2011 (3e), Hongu 2003 (3a), Daily 1995 (3b),
Dodson 1996 (3c), et la fiche du NIH (3i). **L'état à jour de ce qui manque est
aux points 9ag et 9ah de
`notes/exploration/2026-12-27-carnitine-tissulaire-humain.md`** ; ce qui suit
est conservé tel quel pour mémoire.

3a. Hongu & Sachan 2003 — `10.1093/jn/133.1.84` — doses, formes, régime
d'exercice.

3b. Daily & Sachan 1995 — `10.1093/jn/125.7.1938` — forme de la choline et
fractionnement.

3c. Dodson & Sachan 1996 — `10.1093/ajcn/63.6.904` — pour lever la contradiction
du point 2l (ii).

3d. Harper 1995 — `10.1093/ajcn/61.1.18` — effectifs, valeurs, et ce que
mangeaient les femmes avant l'opération. C'est la source la plus lourde de la
section sur le poids, et elle n'est lue qu'au résumé.

3e. Wall 2011 — `10.1113/jphysiol.2010.201343` — pourquoi rien à douze semaines.

3f. Costell 1989 — `10.1016/0006-291X(89)91360-0` — âges et effectifs humains.

3g. Pooyandjoo 2016 — `10.1111/obr.12436` — et Talenezhad 2020 —
`10.1016/j.clnesp.2020.03.008` — pour savoir si un essai donnait des glucides.

3h. Davis 1990 — `10.1080/07315724.1990.10720378` — l'ampleur de la baisse.

3i. ~~La fiche carnitine du NIH~~ — **obtenue et lue le 27 décembre au soir**
(Perig l'a fournie en capture). Réponse : aucun apport de référence n'existe.
Voir 2n et les points 9b à 9d de la note d'exploration.
