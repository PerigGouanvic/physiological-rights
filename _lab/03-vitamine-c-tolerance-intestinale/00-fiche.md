# Fiche de départ : seuil de tolérance intestinale de la vitamine C (Cathcart)

## Thèse

La croyance selon laquelle 2 g de vitamine C seraient une dose « astronomique », dont l'intolérance digestive serait normale, ne repose pas sur une physiologie solide de la vitamine C chez les mammifères. Elle empêche de poser les bonnes questions.

## Idées reçues visées

- La limite supérieure de 2 g/jour comme signe d'intolérance fondamentale
- « Il est normal de ne pas tolérer de telles doses »

## Axes (à partir de votre message)

1. La synthèse endogène chez les mammifères qui fabriquent leur vitamine C, ramenée au poids corporel
2. Les apports alimentaires des grands singes, par exemple les gorilles
3. Le seuil de tolérance intestinale selon Cathcart (1981) : variation selon l'état physiologique
4. La pauvreté des études sur le transport intestinal : SVCT1, saturabilité, acide déhydroascorbique (DHA) passant par les transporteurs GLUT, recyclage
5. L'origine de la limite supérieure de 2 g (IOM 2000) : sur quoi repose-t-elle exactement ?

## Matériau brut

- `brut/kagi-2026-12-09-transport-gi.md` : conversation Kagi (9 déc. 2026) sur le
  transport GI, la variabilité du seuil, le cas pneumonie à 100 g/j, et la phrase
  « Nobody reports that ». Inventaire et vérification PubMed dans `01-verification.md`.
- `brut/kagi-2026-12-10-absorption.md` : réponse Kagi (10 déc. 2026) sur la prise des doses
  dans Anderson 1974 et Karlowski 1975, et sur l'absorption selon la dose. Vérification et
  calcul dans `02-fractionnement-absorption.md`.
- `03-question-kagi-temoignages-megadoses.md` : la question Kagi sur les témoignages de prises
  fractionnées jusqu'à la tolérance intestinale (versions, relance, version consolidée).
- Reste à verser : l'ancien travail (serveur hors service / GitHub).

## Ce que l'échange du 9 déc. 2026 a ajouté (vérifié)

- **Déplacement de la thèse.** La meilleure objection du modèle tient : un « puits »
  systémique agit *en aval* de l'étape limitante (SVCT1), et le gradient sérosal est
  noyé par le tampon entérocytaire (1–3 mM vs plasma 0,02–0,08 mM). La tolérance de
  Cathcart se lit mieux comme un titrage du **résidu colique** et de la **concentration
  par bolus** que du transport lui-même. Cela ne réfute pas la fiche de départ — la
  limite de 2 g reste mal fondée physiologiquement — mais ça change l'axe 4.
- **Le bolus, pas le total** : la diarrhée osmotique dépend d'une concentration
  segmentaire. 20 × 5 g ≠ 3 × 33 g. Nouvel axe dosimétrique (recoupe la série théanine
  `07` et collagène `04` : le total quotidien masque le régime).
- **Correction factuelle** : le DHA intestinal passe par **GLUT2/GLUT8** (Corpe 2013),
  pas « GLUT2/GLUT3 ».
- **Crux méthodologique** (mis à jour le 9 déc., papiers lus) : le 318 µM vient de Hickey,
  Roberts & Miller 2008 (*J Nutr Environ Med*, non indexé), et c'est une **communication
  personnelle de Hunninghake** ; le chiffre solide est le 220 µM (max de ~15 000 mesures
  Biolab). La conversation Kagi s'en servait comme d'un **plafond** d'absorption, alors que
  Hickey l'oppose justement à l'idée de plafond. Dossier complet : `_inbox/hickey-dynamic-flow/`.
  Pièce pour le *Journal of Ascorbate Research* (fil Levine–Hickey).

## Ce que le 10 déc. 2026 a ajouté (vérifié, détail dans `02-fractionnement-absorption.md`)

- **Fractionner fait absorber davantage, et la nourriture aussi.** Yung 1981 (texte intégral) :
  1 g en 8 × 125 mg toutes les 15 min passe d'environ 40 à 66 % de l'intraveineuse ; 1 g
  après un repas gras, à 64 %. Trois sujets ; « bons » et « mauvais » absorbeurs.
- **La table classique d'absorption (Hornig 1980) repose sur un seul homme**, une prise par
  jour au petit-déjeuner. Au-delà de 3 g en une prise, la quantité absorbée plafonne vers
  1 à 1,2 g. Son « maximum de 1160 mg en 24 h » ne vaut que pour une prise unique.
- **Ordre de grandeur pour 9 g/j** : 1,2 à 1,8 g en une prise ; environ 3,6 g en 9 × 1 g à jeun ;
  environ 5,8 g en 9 × 1 g avec de la nourriture. Le total quotidien ne dit presque rien sans
  le schéma : même leçon que « le bolus, pas le total ».
- **Anderson 1974** : les 8 g du premier jour étaient pris à 1 g par heure pendant 8 h. Son effet
  dose (repris par Hemilä 2017) dépend de la ligne de base placebo ; face au placebo de même
  schéma (groupe 6), le bras 8 g ne se distingue pas. L'écart tient surtout à des épisodes
  arrêtés au premier jour.

## Pistes de mémoire (NON VÉRIFIÉES)

- Cathcart RF, *Medical Hypotheses*, 1981, sur le titrage jusqu'à la tolérance intestinale
- Les chiffres de synthèse endogène chez la chèvre ou le rat, souvent cités : remonter à la source primaire (Chatterjee ? années 1970)
- Les estimations d'apport chez les primates sauvages (Milton) : vérifier les chiffres et la méthode

## Matériau existant dans le dépôt

- Dans ce dépôt : `_inbox/cathcart/` (README et texte de Cathcart, AFD 2007), `journal-of-ascorbate-research/`
