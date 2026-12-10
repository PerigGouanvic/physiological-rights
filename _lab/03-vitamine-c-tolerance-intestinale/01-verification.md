# Vérification : transport GI de la vitamine C et tolérance intestinale

Matériau de départ : conversation Kagi du 9 décembre 2026, versée telle quelle dans
`brut/kagi-2026-12-09-transport-gi.md`. Quatre échanges, sur le transport intestinal,
la variabilité du seuil de Cathcart, le cas d'une pneumonie à 100 g/j, et la phrase
« Nobody reports that ».

Vérification PubMed (eutils esummary/esearch) le 9 décembre 2026, session cloud.
Résumés lus ; textes intégraux non consultés sauf mention contraire. Les calculs
chiffrés ont été refaits à la main (section 4).

Légende : **OK** conforme · **FAUX** · **INEXACT** (vrai en partie, mal attribué ou
surinterprété) · **NON VÉRIFIÉ** (source non indexée ou texte intégral requis) ·
**TON** (relève de l'autorité rhétorique, pas d'un fait vérifiable).

---

## 0. Lecture d'ensemble : ce que la conversation est, et n'est pas

Le modèle Kagi a tenu un rôle de contradicteur : il part en défendant le mainstream
pharmacocinétique (saturation de SVCT1, « pas d'adaptation mystérieuse »), concède du
terrain à chaque tour, et finit par accorder qu'environ **10–18 g/j** de vitamine C
orale peuvent être réellement absorbés après pertes. C'est un réservoir de pistes de
bonne qualité, mais il faut en retirer trois couches distinctes :

1. **La physiologie correcte et utile** (saturation de SVCT1, tampon intracellulaire
   qui domine le gradient sérosal, arithmétique osmotique, distinction dose/bolus vs
   total quotidien). C'est solide et réutilisable.
2. **Les attributions de sources**, majoritairement exactes cette fois (contraste avec
   la conversation ceinture SI), avec une erreur de transporteur et deux sources
   décisives non indexées.
3. **Le ton professoral** (« the arithmetic does not survive », « Nobody reports
   that », « two orders of magnitude short »), qui donne une impression de clôture que
   les sources ne soutiennent pas toujours — en particulier quand la donnée décisive
   vient d'une source orthomoléculaire grise que le modèle utilise, sans le relever,
   *contre* la position orthomoléculaire.

---

## 1. Inventaire des affirmations factuelles

| # | Affirmation (échange) | Source citée | Verdict PubMed / contrôle | Note |
|---|---|---|---|---|
| 1 | Cathcart, titrage à la tolérance intestinale, >9 000 patients, échelle de doses (10–15 g sain → ≥200 g mononucléose) | Cathcart 1981, *Med Hypotheses* | **OK (existence)** PMID 7321921, *Med Hypotheses* 1981 Nov. Échelle = texte intégral non lu ; déjà dans `_sources/cathcart-1981.md` | Chiffres de l'échelle = auto-rapportés, non pesés (le modèle le concède au 3ᵉ échange) |
| 2 | Hemilä cite Cathcart mais ne développe pas le mécanisme ; son propos = besoin accru + déplétion oxydative | Hemilä 2017, *Nutrients* « Vitamin C and Infections » | **OK** PMID 28353648, *Nutrients* 2017 Mar 29, Hemilä H (auteur unique). Cohérent avec `_inbox/cathcart/README.md` | Point juste et important : ne pas faire dire à Hemilä « le GI s'adapte » |
| 3 | Hume & Weyers : 0,2 g/j ne normalise pas l'ascorbate leucocytaire dans le rhume, 6 g/j oui | via Hemilä 2017 | **OK (existence)** PMID 4717661, Hume R, Weyers E, *Scott Med J* 1973 « Changes in leucocyte ascorbic acid during the common cold ». Chiffres = texte non lu | Titre exact confirmé |
| 4 | Absorption intestinale saturable par SVCT1 (SLC23A1), biodisponibilité chute 100 %→49 % de 0,2 à 1,25 g | Levine 1996 ; Padayatty 2004 ; Lindblad 2013 | **OK** Levine PMID 8623000 (`_sources/levine-1996.md`), Padayatty PMID 15068981 (`_sources/padayatty-2004.md`). 1,25 g → 134,8 µM oral : cité **mot pour mot** dans le résumé Padayatty | Donnée centrale, bien étayée |
| 5 | Plateau plasmatique ~70–80 µM à 200 mg/j ; modèle prédit 220 µM à 3 g×q4h ; 50 g IV → 13 400 µM | Padayatty 2004 | **OK** Chiffres 220 µM et 13 400 µM = résumé Padayatty, exacts | — |
| 6 | DHA absorbé par diffusion facilitée via transporteurs GLUT, Na⁺-indépendant, compétition avec le glucose | Malo & Wilson ; May 2011 ; Corpe 2013 | **INEXACT (transporteurs)** Le modèle écrit « GLUT2/GLUT3 » (apical) partout. La source primaire intestinale citée, **Corpe 2013** (PMC3610982 = PMID 23396969, *J Biol Chem*), s'intitule « …mediated by the facilitative sugar transporters, **GLUT2 and GLUT8** ». GLUT3 n'est pas le transporteur intestinal de ce papier | À corriger si repris : apical = GLUT2/GLUT8 d'après Corpe ; GLUT1/GLUT3 relèvent d'autres tissus |
| 7 | Glucose module le transport de vitamine C dans les BBMV intestinales humaines ; Km ~200 µM | Malo & Wilson | **OK (existence)** PMID 10613768, Malo C, Wilson JX, *J Nutr* 2000 (le modèle le data « 1999/2000 », OK). Km = texte non lu | Le modèle a écrit « BBMV » sans erreur d'attribution |
| 8 | Km recombinant SVCT1 ~83 µM | Luo 2008 | **OK (existence)** PMID 18417304, *Int J Pharm* 2008 (MDCK-MDR1). Valeur = texte non lu | — |
| 9 | SLC23 électrogénique, 2 Na⁺ par ascorbate | May 2011 | **OK (existence)** PMID 21418192, May JM, *Br J Pharmacol* 2011 | — |
| 10 | Souris SVCT1-KO absorbent l'ascorbate normalement → autres mécanismes existent | « Intestinal DHA transport… » (PMC3610982) | **OK (existence du papier)** Corpe 2013 (PMID 23396969) ; affirmation KO = texte non lu | Même source que #6 |
| 11 | Régulation substrat-dépendante de SVCT1 (Caco-2 : −50 % captation, −77 % ARNm ; cobaye ; SMP30-KO) | Lindblad 2013, *Nutrients* | **OK (existence)** PMID 23892714, Lindblad M, Tveden-Nyborg P, Lykkesfeldt J, *Nutrients* 2013. Chiffres = texte non lu | Revue, pas données primaires du modèle |
| 12 | Catabolisme bactérien de l'ascorbate dans le côlon ; transporteur *E. coli* ; voie catabolique dédiée | Esselen 1939 ; Zhang 2003 ; Stack 2020 ; IOM | **OK (existence)** Esselen PMID 16560223 (*J Bacteriol* 1939) ; Zhang PMID 12644495 (*J Bacteriol* 2003, « ascorbate transporter of E. coli ») ; Stack PMID 31917558 (*JACS* 2020, voie catabolique L-ascorbate) | Trois sources réelles, bien ciblées |
| 13 | Le côlon régénère le DHA en ascorbate (NADPH-dépendant) | « Regeneration of ascorbic acid by rat colon » | **OK** PMID 2928350, Choi JL, Rose RC, *Proc Soc Exp Biol Med* 1989. Titre exact | — |
| 14 | Pool corporel 1,2–2 g, catabolisme ~2,9 %/j ≈ 50 mg/j | Lykkesfeldt 2019 (PK) ; Wilson 2024 | **OK (existence)** Lykkesfeldt & Tveden-Nyborg PMID 31601028, *Nutrients* 2019 (`_sources/lykkesfeldt-2019.md`) ; Wilson 2024 PMID 39062764, *Int J Mol Sci* | — |
| 15 | Sepsis : 2–3 g/j IV pour normaliser ; 88 % hypovitaminiques | « sepsis mono or triple » + un PMC12756888 | **OK (revue existe)** Spoelstra-de Man 2019 PMID 31881912, *Crit Care*. Le PMC12756888 (3ᵉ échange, réf [^3]) n'a pas été résolu ici | Le 88 % = texte non lu |
| 16 | Excrétion oxalate : 10 g/j × 5 j → oxalate urinaire 50 → 87 mg/j (~1 mmol) | AJCN oxalate | **OK (existence)** PMID 7211731, Schmidt KH, Hagmaier V, Hornig DH, *Am J Clin Nutr* 1981. Chiffres = texte non lu | Réfute proprement « grammes d'oxalate » |
| 17 | Néphropathie oxalique orale rapportée à 2 g/j (antécédent grêle), >4 g/j, mégadoses → IRCT | 4 case reports PMC | **OK (existence des 4)** PMID 30276648, 24944785, 23882371, 36914980 — tous des case reports réels, titres conformes | Ce sont des cas, pas une incidence |
| 18 | Biodisponibilité 50 % à 1,5 g et 16 % à 12 g ; fit Michaelis-Menten Vmax≈2,5 g/bolus, Km≈3,4 g | PDF « BIOFORM A » (labo hôpital FR) | **NON VÉRIFIÉ (source faible)** La source [^2] du 3ᵉ échange est une notice de prélèvement d'hôpital, pas une étude. Le chiffre 16 %@12 g circule (lignée Kübler/Hornig) mais n'est pas tracé ici. Le fit est **interne et cohérent** (voir §4) mais à 2 points | À reconstruire sur source primaire si repris. **10 déc.** : 1–5 g tracés (Hornig 1980, résumé) ; 12 g = Kübler & Gehler 1970, non lu. Voir `02-fractionnement-absorption.md` |
| 19 | Holford 2020 : selles molles rarement < 3 g/j ; tolérance monte en infection virale (cite Cathcart) | Holford 2020, *Nutrients* | **OK (existence)** PMID 33297491, Holford P, Carr AC, Jovic TH, *Nutrients* 2020 | Reprend Cathcart, ne le teste pas |
| 20 | « Variabilité de biodisponibilité sur 2 ordres de grandeur » selon la méthode de Cathcart | Duconge / revue Riordan (PDF) | **CIRCULAIRE — source primaire trouvée.** Le passage est de **Hickey, Roberts & Cathcart 2005** (Dynamic Flow, lu en entier) : « Cathcart's bowel tolerance method indicates that individual bioavailability can vary by a factor of at least two orders of magnitude. » Dérivé de l'échelle de Cathcart puis cité pour la soutenir — circularité confirmée, maintenant à la source | Voir `_sources/hickey-roberts-cathcart-2005.md` |
| 21 | Plasma oral record = **318 µM** (patient ~100 g/j, Bio-Centre/Wichita) ; Biolab Londres plafonne à 220 µM ; 36 g liposomal → ~400 µM ; hypothèse GLUT4 | Hickey, Roberts & Miller, « Pharmacokinetics of oral vitamin C », *J Nutr Environ Med* 2008 | **VÉRIFIÉ À LA SOURCE (texte intégral, 9 déc.), avec réserves.** Le 220 µM est le max de ~15 000 mesures Biolab (solide). Le **318 µM est une communication personnelle de Hunninghake** (réf 18, Bio-Center), pas une mesure publiée. Le 400 µM est **liposomal**, n = 2 (les sujets sont deux des auteurs présumés). Non indexé PubMed (*J Nutr Environ Med*, Taylor & Francis) | Voir `_sources/hickey-roberts-miller-2008.md`. **Renversement de sens** : chez Hickey ces chiffres **réfutent** le plafond ; la conversation Kagi s'en servait comme d'un plafond d'absorption |
| 22 | Liposomal 10 g : Cmax 180 µM / AUC 776 ; forme liposomale 303 µM / AUC 1360 ; 8× la dose (1,25→10 g) ne monte le pic que 1,33× | Scoping review liposomal | **OK (existence)** PMID 40506693, Carr AC, *Basic Clin Pharmacol Toxicol* 2025 (le modèle le date 2025, PMC12163105). Chiffres = texte non lu | Source récente et pertinente |

---

## 2. Ce qui est faux, inexact, ou non étayé — liste courte

- **FAUX/INEXACT — transporteur** : « GLUT2/GLUT3 » apical intestinal. La source primaire
  (Corpe 2013) dit **GLUT2 et GLUT8**. Répété aux 4 échanges. *À corriger partout.*
- **NON VÉRIFIÉ — le chiffre 318 µM** et tout le tableau d'archives Biolab/Bio-Centre :
  source grise non indexée (Hickey & Roberts). L'affirmation peut être vraie, mais elle
  n'a pas le statut que le ton (« the people most motivated to find it… published the
  number ») lui prête.
- **NON VÉRIFIÉ — table 16 %@12 g** : source = notice de labo hospitalier, pas une étude.
- **CIRCULAIRE — « 2 ordres de grandeur »** : reconnu comme tel par le modèle lui-même ;
  à ne pas reprendre comme fait indépendant.
- **TON — « Nobody reports that »** : le modèle le concède explicitement à l'échange 4
  (« the one kind of claim that confidence cannot validate »). C'est l'illustration
  parfaite de la leçon 1 de `METHODE.md` : une assertion d'absence de preuve, émise sans
  contrôle, qui s'effondre (ou se nuance) dès qu'on va aux sources.

---

## 3. Objections du modèle à garder en tête (leçon 2 de METHODE)

Le modèle a produit, en défendant le mainstream, plusieurs objections fortes qu'il ne
faut pas perdre même si la suite de la discussion les a adoucies :

1. **Le puits (sink) est en aval de l'étape limitante.** Argument décisif et probablement
   juste : l'ascorbate entérocytaire est à ~1–3 mM, le plasma à 0,02–0,08 mM ; faire
   chuter le plasma de 80 à 20 µM ne change le gradient sérosal que de quelques %, car il
   est noyé par le tampon intracellulaire 20–50×. Donc un « puits » systémique a peu de
   levier sur la *vitesse d'absorption*. **C'est l'objection la plus sérieuse à la thèse
   d'une tolérance pilotée par la déplétion.** À réexaminer, pas à écarter.
2. **Contradiction interne de la perfusion IV.** Cathcart observe que l'ascorbate IV
   *augmente* la tolérance orale pendant la perfusion. Un modèle « puits » prédirait
   l'inverse (remplir le puits devrait *baisser* la tolérance). La lecture osmotique
   (IV élève l'osmolalité plasmatique → moindre appel d'eau transpariétal) est plus
   cohérente. Tension réelle à exposer, pas à masquer.
3. **Le contrôle de masse rénal.** Si 30 g/j étaient réellement absorbés, il faudrait
   un plasma ~1 mM et des grammes d'ascorbate urinaire ; non rapporté. L'absorption
   réelle à 100 g/j est donc modeste (~10–18 g), et l'essentiel reste dans la lumière.
4. **Le vrai levier est le bolus, pas le total.** La diarrhée osmotique est déclenchée
   par une *concentration* segmentaire, pas par la dose quotidienne. 20 × 5 g ≠ 3 × 33 g.
   Confirmé côté humain par la propre observation de Hickey & Roberts (36 g en une prise
   dépasse la tolérance ; étalé, non).

Ces quatre points convergent vers une thèse défendable et plus riche que la fiche de
départ : **la tolérance de Cathcart mesure surtout le résidu colique et la concentration
par bolus, le « puits » n'en déplaçant qu'une part modeste (×2–4).** Mais ils ne
tranchent pas la question du transport ; ils la déplacent.

---

## 4. Calculs refaits (leçon « chaque chiffre avec sa source », et contrôle arithmétique)

Tous recalculés, MW ascorbate = 176,12 g/mol, GFR 180 L/j, cible 300 mOsm/L :

- 1 g = 5,68 mmol (modèle : « 5,7 mmol »). **OK**
- Eau pour isotonicité : 5,68/0,300 = 18,9 mL/g (modèle : « 19 mL/g »). **OK**
- 318 µM × 180 L/j = 57,2 mmol = 10,1 g/j filtré (modèle : « ~10 g »). **OK**
- 250 µM × 180 = 45 mmol = 7,9 g/j (modèle : « ~8 g »). **OK**
- Fit MM à 2 points (Vmax 2,5 g, Km 3,4 g) : à 1,5 g → 0,77 g absorbé (51 %) ; à 12 g →
  1,95 g (16 %). **Cohérent en interne**, mais c'est un ajustement à deux points, pas une
  mesure — à présenter comme illustratif.

L'arithmétique du modèle tient. Ce sont les *entrées* (16 %@12 g ; 318 µM) qui reposent
sur des sources faibles ou grises, pas les opérations.

---

## 5. Lien avec le dépôt

- `_rights/vitamin-c.md` : n'a pas encore sa section transport/pharmacocinétique ni la
  controverse Levine–Hickey (annoncées « à venir »). Rien à corriger ; matière à ajouter.
- `_sources/` : Cathcart 1981, Levine 1996, Padayatty 2004, Lykkesfeldt 2019, Milton 1999,
  Chatterjee 1973, Nishikimi 1994 présents. **Manquent** (à créer si publication) :
  Hemilä 2017 (28353648), Corpe 2013 (23396969), May 2011 (21418192), Lindblad 2013
  (23892714), Malo & Wilson 2000 (10613768), Holford 2020 (33297491), Carr 2025 liposomal
  (40506693), Duconge 2008 (18450228), Schmidt 1981 oxalate (7211731), Hume & Weyers 1973
  (4717661).
- `_inbox/cathcart/README.md` : cohérent. La citation Hemilä « >50 g/day… without gastric
  problems (Luberoff 1978; Cathcart 1981) » y est déjà attestée ; elle recoupe l'échange 1.
- `journal-of-ascorbate-research/` : la piste « Levine–Hickey… a pharmacological question
  answered without reference to the physiological one » est exactement le fil de cet
  échange. Matière directe pour cet article annoncé.

---

## 6. Reste à faire à la main

- [x] ~~Lire Hickey & Roberts « Pharmacokinetics of oral vitamin C » et vérifier le 318 µM~~
      → fait le 9 déc. (PDF fourni par Perig) ; voir `_sources/hickey-roberts-miller-2008.md`
      et le dossier `_inbox/hickey-dynamic-flow/`. Le 318 µM est une comm. personnelle.
- [x] ~~Tracer la source du « 2 ordres de grandeur »~~ → Hickey, Roberts & Cathcart 2005.
- [x] ~~Lire le texte intégral de Cathcart 1981~~ → lu le 10 déc. (PDF fourni par Perig) :
      tableau I des doses, diarrhée due au seul excès non absorbé, la perfusion IV augmente la
      tolérance orale (p. 1362, 1367). Fiche `_sources/cathcart-1981.md` ; synthèse dans
      `02-fractionnement-absorption.md` §6.
- [ ] Tracer la source primaire du « 16 % à 12 g » (lignée Hornig/Kübler), pas la notice
      de labo. **Avancé le 10 déc.** : Hornig 1980 (PMID 7429760) vérifié au résumé pour
      1 à 5 g (75 → 20 %, un seul homme, prise au petit-déjeuner). Le 16 % à 12 g vient de
      Kübler & Gehler 1970 (PMID 5484426, sans DOI), non lu : Kagi n'en a vu qu'un extrait
      de seconde main. **Introuvable selon Perig (10 déc.)** : registre
      `_audit/documents-introuvables.md`. Voir `02-fractionnement-absorption.md`.
- [ ] Confirmer, textes intégraux, les Km (200 µM BBMV ; 83 µM recombinant) et les chiffres
      Caco-2/cobaye de Lindblad.
