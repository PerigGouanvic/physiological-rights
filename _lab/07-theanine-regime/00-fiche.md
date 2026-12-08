# Fiche de départ : la théanine et l'illusion du « mg/jour »

## Thèse

La L-théanine a une demi-vie plasmatique d'environ une heure, mais les essais rapportent des totaux quotidiens (« 200 à 400 mg/j ») au lieu de régimes (dose × intervalle × heure × délai avant la mesure), et mesurent souvent les effets à des moments où la concentration plasmatique est retombée près de zéro.

Même famille que `04-collagene-frequence` et `03-vitamine-c-tolerance-intestinale` : le total quotidien masque le régime. Une série possible.

## Dossier de départ

Dossier externe versé tel quel dans `brut/dossier-externe.md`. **Ses affirmations ne sont PAS vérifiées**, sauf celles listées ci-dessous.

## Vérifications faites (PubMed, 2026-12-08)

### Confirmé
- Hidese et al., *Nutrients* 2019 (PMID 31623400, PMC6836118) : 200 mg/j, « orally self-administered before sleep each night », « compliance was checked only verbally », évaluations « from 10:00 to 12:00 ». Le cas d'école du découplage tient.
- Bulman et al., *Contemp Clin Trials* 2026, THESleep (PMID 41991056).
- Cotter et al., *Front Nutr* 2026 (PMID 42761839).
- Sarris et al., *J Psychiatr Res* 2019 (PMID 30580081) : 450 à 900 mg, TAG, en adjuvant, 8 semaines.
- Calculs pharmacocinétiques refaits : résiduels à 10 h (0,17 %) et 12 h (0,045 %), rapports d'accumulation, temps au-dessus de 20 % du pic (~150 min), V/F ≈ 19 L cohérent avec Cl/F et t½.

### Faux ou mal attribué dans le dossier
- La méta-analyse de *Mol Psychiatry* 2026 (31 ECR) est de **Gerolymos et al.** (PMID 42410082), pas de Mátyus. Mátyus et al. est une autre revue : *J Clin Med* 2025 (PMID 41227106), sur la cognition.
- La méta-analyse sommeil de *Sleep Med Rev* 2025 est de **Bulman et al.** (PMID 40056718), pas de Dassanayake. C'est le même groupe que THESleep : il a constaté le manque d'étude dose-réponse puis conçu l'essai.
- Le résultat non monotone (100/200/400 mg, P3b) vient de **Dassanayake et al., *Nutr Neurosci* 2022** (PMID 32777998), un essai croisé à 4 bras, mesure **50 min après la prise**. Il montre un gradient : chaque 100 mg de plus réduit la latence P3b de 4 ms. Donc : il existe au moins un essai dose-réponse bien calé sur le pic, pour un critère neurophysiologique aigu. La thèse doit être restreinte aux critères cliniques et chroniques.
- « Unique étude PK » : faux. **Scheid et al., *J Nutr* 2012** (PMID 23096008) : 12 participants, 100 mg en capsules ou thé, plus 50 et 200 mg chez 3 participants, **avec la cinétique des métabolites** (éthylamine, acide glutamique). Corrige D4 (200 mg a été mesuré, chez 3 personnes) et l'objection « la cinétique des métabolites n'est jamais rapportée ».
- « Sarris est le seul essai à schéma divisé » : faux. **Lyon et al. 2011** (PMID 22214254), garçons TDAH : 2 × 100 mg deux fois par jour (petit-déjeuner et après l'école), 400 mg/j, résultat **positif** sur le sommeil objectif.
- « q4–6h plafonne à un creux de 2–8 % du pic » : à q6h environ 4 %, mais à q4h environ 13 %.
- van der Pijl 2010 : « doses multiples » signifie probablement plusieurs niveaux de dose uniques, pas des prises répétées. À vérifier dans le texte.

### Objection majeure à travailler
La concentration plasmatique n'est pas la concentration cérébrale. La théanine passe la barrière hémato-encéphalique, et chez le rat la cinétique cérébrale serait plus lente que la cinétique plasmatique (souvenir non vérifié : pic cérébral plusieurs heures après la prise). Si c'est confirmé, « il ne reste plus de molécule » doit devenir « il ne reste plus de molécule dans le plasma, et personne ne sait ce qu'il en reste dans le cerveau », ce qui sert d'ailleurs la thèse (absence de PK/PD).

## Format envisagé
Comme l'article 01 : une analyse de cohérence théorique, en anglais, publiable sur Zenodo. Simulation pharmacocinétique, audit d'une douzaine d'essais phares, figure des courbes avec les fenêtres de mesure. Pas de revue systématique complète (format B du dossier : double extraction, PROSPERO, 6 à 9 mois, peu réaliste seul).

## Cinétique cérébrale : pistes (2026-12-08)
- Yokogoshi et al., *Neurochem Res* 1998 (PMID 9566605) : chez le rat, la théanine entre dans le cerveau par le transporteur des acides aminés neutres (« leucine-preferring transport system »). Pas de chiffre de temps dans le résumé.
- Zhu et al., *J Chromatogr B* 2022 (PMID 35428008) : pharmacocinétique cerveau et plasma chez le rat, sain et stressé. Le résumé ne donne pas les temps ; il faut le texte intégral.
- Conséquence déjà sûre : entrée par un transporteur partagé avec la leucine, donc compétition possible avec les protéines du repas. Cela renforce l'item « à jeun ou avec repas » de la grille.

## Argument de Perig (2026-12-08) : à qui profite la négligence du régime
Les médicaments sont conçus pour agir pendant la durée voulue : dose, intervalle, formes à libération modifiée, études PK/PD obligatoires avant l'autorisation. Les nutriments sont testés en mg/jour, à des heures quelconques. Comparés ou classés côte à côte, le nutriment paraît faible (« evidence is limited ») et le médicament gagne dans les recommandations. Le désavantage est structurel, il n'est pas besoin de prouver une intention.

Contre-épreuve à vérifier (de mémoire, NON VÉRIFIÉ) : quand un nutriment devient un médicament breveté, il reçoit l'ingénierie du régime.
- Niacine à libération prolongée (Niaspan, années 1990).
- Oméga-3 sur ordonnance (icosapent éthyl, essai REDUCE-IT, doses bien supérieures aux essais de suppléments).
- Lévomefolate dans des contraceptifs.

Place : un paragraphe sobre dans la discussion de l'article (Zenodo), version mordante sur le site, en lien avec `/critique/recognised-when-it-hinders/` et `/critique/behind-every-test-an-industry/`.

## Statut physiologique de la théanine (2026-12-08)
Vérifié :
- Scheid et al. 2012 (PMID 23096008) : chez l'humain, la théanine « seems to be hydrolyzed to ethylamine and glutamic acid » ; éthylamine et glutamate augmentent dans le plasma et passent dans l'urine.
- Yokogoshi 1998 (PMID 9566605) : entrée cérébrale par le transporteur préférant la leucine (rat).
- Kakuda 2008 (PMID 18293419) : inhibe le transport de la glutamine dans les neurones et les astrocytes (rat).
- Ergothionéine, pour l'analogie : transporteur dédié découvert en 2005 (Gründemann, PNAS, PMID 15795384).

De mémoire, NON VÉRIFIÉ : non synthétisée par l'humain ; sources alimentaires = thé (Camellia sinensis) et un champignon, le bolet bai ; ordre de grandeur 5 à 30 mg par tasse, davantage pour le matcha ; statut GRAS aux États-Unis et additif autorisé au Japon depuis les années 1960.

Idée pour l'article : le « mg/jour » est une unité légitime pour un nutriment qui remplit une réserve (B12, fer, magnésium). Pour une molécule sans réserve, à demi-vie d'une heure, sans besoin ni carence, il n'y a rien à remplir : seule compte l'exposition au moment voulu. La théanine relève de la pharmacologie alimentaire, et devrait être étudiée selon les standards des médicaments.
