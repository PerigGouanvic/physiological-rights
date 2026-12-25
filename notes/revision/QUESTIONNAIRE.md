# Questionnaire de révision

Document évolutif, transmis d'une session à l'autre. Créé le 15 décembre 2026 à partir du plan de révision à la chaîne (`plan-chaine.md`), des journaux de révision (`journal/`), du rapport d'analyse du 24 novembre (`_audit/2026-11-24-analyse-ensemble-du-site.md`) et des chantiers du 15 décembre.

**Vue d'ensemble des trois chantiers (révision, sources, annexes) : `notes/revision/VUE-D-ENSEMBLE.md`.**

## Mode d'emploi

**Pour Perig.** Les blocs sont dans l'ordre où les réponses déterminent la suite : le bloc A conditionne tout le reste, le bloc B conditionne les révisions de pages, et ainsi de suite. Répondre par petits bouts, dans n'importe quel ordre à l'intérieur d'un bloc. Pour répondre : cocher une case (`[x]`), ou écrire après « Réponse : ». Une phrase suffit. Le document peut être modifié directement sur GitHub, depuis le téléphone.

**Pour Claude, en début de session.** Lire ce seul fichier, pas les journaux en entier. Ouvrir un fichier cité seulement pour la question en cours. Après chaque réponse de Perig :
1. appliquer la décision (ou noter pourquoi elle ne peut pas encore l'être) ;
2. passer la question en « ✅ appliqué le <date> (<commit>) » ou « 🕓 décidé, à appliquer » ;
3. reporter dans `decisions-style.md` toute décision qui vaut pour l'ensemble du site ;
4. pousser dans `main`.

Ne pas rouvrir une question tranchée. Une seule chose à la fois.

**Format des questions (16 décembre).** Claude pose les questions à Perig sous forme de fiches à cases à cocher (outil de questions interactives), un bloc à la fois, quatre questions au plus par fiche, puis reporte les réponses ici.

**KB hors ligne (16 décembre, durée indéterminée).** Ne pas tenter d'appeler la base de connaissance ni vérifier son état avant que Perig dise qu'elle est revenue.

---

## Bloc A. Le cadre (détermine tout le reste)

### A1. Méthode de révision
Le mode chaîne (27 novembre) : Claude fait seul une passe complète sur une page (anglais, français, vérification des faits, citations dans leur langue officielle), et ne remonte que cinq points au plus qui demandent ton jugement. Tu reçois la page d'une traite et tu valides.
- [ ] 1. On garde le mode chaîne tel quel.
- [x] 2. On le garde, avec moins de points par page (trois au plus).
- [ ] 3. Autre chose.

Réponse : 2. ✅ appliqué le 16 décembre (règle inscrite dans `decisions-style.md`). Avec A2, la passe ne comprend plus le français.

### A2. Étendue de la version française (D8)
Les fiches Rights font 2 000 à 6 500 mots chacune. La version française double le travail de relecture.
- [ ] 1. Tout le site.
- [ ] 2. Éditoriaux, définitions et critiques seulement ; les fiches Rights plus tard.
- [ ] 3. Seulement les pages à la Une et les pages d'entrée.
- [x] 4. Pas de version française pour l'instant.

Réponse : 4. ✅ appliqué le 16 décembre (inscrit dans `decisions-style.md`, remplace la décision du 27 novembre sur les éditoriaux). Conséquences à trancher : la page française de Deficiency (D1) et les versions françaises déjà écrites dans les journaux du bloc E restent en réserve, non publiées ; C4 tombe probablement.

**Remplacé le 25 décembre 2026** : le site sera toujours en évolution, retarder la traduction est une mauvaise idée. On traduit page par page, et un protocole porte chaque changement d'une langue dans l'autre : `notes/traduction/PROTOCOLE.md`. Tranché le même jour : Claude publie le français sans attendre la relecture, et le but est tout le site.

### A3. Emplacement des pages françaises
Proposé pour Deficiency (PR #12) : fichier `fr/<collection>/<slug>.md`, adresse `/fr/<collection>/<slug>/`, lien croisé entre les deux versions. Les traductions automatiques ES/PT/IT pointent alors vers la version française quand elle existe.
- [x] 1. D'accord, on l'inscrit comme règle pour tout le site.
- [ ] 2. Autre structure.

Réponse : 1. ✅ appliqué le 16 décembre (règle inscrite dans `decisions-style.md`, pour le jour où une page française sera publiée).

### A4. La médecine fondée sur les droits (RBM) comme porte d'entrée
Le rapport du 24 novembre en fait la priorité n° 1 : une page fondatrice de la rights-based medicine (ses trois affirmations, le renversement de la charge de la preuve, ce qu'elle vérifie : l'état du corps), puis la relecture du site à travers elle. Deficiency a déjà été réorientée dans ce sens.
- [ ] 1. Oui, la page RBM vient avant les autres révisions de fond.
- [x] 2. Oui, mais après le lot 1 des éditoriaux.
- [ ] 3. Non, pas maintenant.

Réponse : 2. ✅ page fondatrice publiée le 24 décembre 2026 (`_definitions/rights-based-medicine.md`), texte accepté par Perig. Reste la relecture du site à travers elle.

### A5. Sécurité
Le rapport relève l'angle mort le plus coûteux : rien sur l'hyperkaliémie (potassium), rien sur la surcharge et l'hémochromatose (fer), des doses élevées sans garde-fou (thiamine, B12, hormones), rien sur l'arrêt des antidépresseurs ni sur les troubles alimentaires. Il propose d'intégrer la sécurité à l'argument (« un droit à la réplétion est un droit à une réplétion surveillée ») plutôt que d'ajouter des avertissements génériques.
- [ ] 1. Un encadré « Limites et sécurité » standard sur chaque fiche Rights (apport maximal, contre-indications, interactions, test de surveillance).
- [x] 2. Une page transversale sur la réplétion sûre.
- [ ] 3. Les deux.
- [ ] 4. Seulement potassium, fer et hormones pour commencer.

Réponse : 2. 🕓 décidé, à écrire (une page transversale, pas d'encadré par fiche).

### A6. Les nuances des sources
Le rapport note que certaines pages durcissent ce que leurs sources disent avec prudence (« relatively insensitive » devient « insensitive », etc.), alors que le site reproche aux autres d'adoucir. Il propose une règle : citer la prudence telle quelle, et en tirer quand même les conséquences.
- [ ] 1. D'accord, la règle s'applique à toutes les révisions.
- [ ] 2. D'accord, et on la dit en une phrase dans À propos.
- [x] 3. Non.

Réponse : 3. ✅ tranché le 16 décembre : pas de règle générale sur les nuances des sources. Les points du rapport à ce sujet ne sont pas repris d'office.

### A7. Un auteur identifié
Le rapport : « Un nom et trois lignes de présentation pèsent lourd pour les parcours juriste et clinicien. Si l'anonymat est un choix, l'expliquer en une phrase. » Touche aussi la déclaration sur l'IA (bloc C).
- [ ] 1. Nom et courte présentation sur la page À propos.
- [ ] 2. Anonymat, expliqué en une phrase.
- [x] 3. Autre.

Réponse : ✅ appliqué le 16 décembre : section *Who writes this* ajoutée à la fin de `about/index.md`, à la troisième personne (citoyen engagé et traducteur ; maîtrise ancienne sur le conformisme en sciences et en médecine, terrain Wikipédia ; terminologie au Bureau de la traduction du gouvernement du Canada ; deux présentations à l'UPop Montréal ; pas de permis clinique ni d'affiliation). La déclaration sur l'IA (bloc C) pourra s'y raccrocher.

---

## Bloc B. L'architecture des pages (détermine quelles pages on révise)

### B1. Décisions déjà prises le 27 novembre, jamais appliquées
- [x] D1 confirmée : Limits of Healthy Eating et No Universal Good Food fondues en une page ; Balanced Diet Ambiguities reste à part et sera étoffée ; Practical Illustrations retirée ; renvois vers The Physiological Rights Dispensary.
- [x] D2 confirmée : Inadequacy of the Right to Health fondue dans Deficiency (avec redirection) ; The Invisible Medical Emergency révisée et renvoyant à Deficiency ; Beyond the Right to Food en révision de fond (le supplément comme cas particulier de l'alimentation, directive 2002/46/CE).
- [x] Claude peut les appliquer.

Réponse : D2 modifiée le 16 décembre : *Inadequacy of the Right to Health* n'est plus fondue dans Deficiency. Elle est gardée et développée en page de doctrine autour de l'obligation de moyens (du médecin, en droit civil) contre l'obligation de résultat (de l'État), comme le propose le rapport du 24 novembre (section « Obligation de moyens, obligation de résultat » ; arrêt Mercier de 1936 à vérifier, et l'équivalent québécois). 🕓 décidé, à écrire. D1 et le reste de D2 confirmés le 16 décembre. D1 ✅ appliqué le 16 décembre : *Limits of Healthy Eating* fondue dans *Why There Is No Universally Good Food* (redirection par `_layouts/redirect.html` et `redirects/`), *Practical Illustrations* supprimée, renvois vers *The Physiological Rights Dispensary* depuis la page fusionnée et depuis *Balanced Diet Ambiguities*. Reste de D1 : étoffer *Balanced Diet Ambiguities* (révision de fond, à faire). D2 (révision d'*Invisible Medical Emergency*, révision de fond de *Beyond the Right to Food*) : 🕓 à faire, ce sont des passes complètes.

### B2. The Ferritin Threshold (D3)
Recommandation de Claude (27 novembre, renforcée par les recommandations ASH 2026) : la fondre dans la fiche Iron, en gardant ses deux apports propres (ce que les patients savent déjà, la catégorie que le bilan ne nomme pas), avec une redirection.
- [x] 1. Fondre dans Iron.
- [ ] 2. Garder à part.

Réponse : 1, puis ⏸ suspendu le 16 décembre à la demande de Perig : la page vient d'être remaniée le 15 décembre dans la réorganisation « Jane précédent, John premier dossier » (ASH 2026, seuil 30 ; voir `_audit/2026-12-15-jane-precedent.md`), et elle est n° 5 du parcours *Where to start*. Ne pas fondre avant d'avoir revu son rôle dans ce nouveau discours.

### B3. The False Negative of Serum Potassium (D4)
- [x] 1. Fondre dans la fiche Potassium.
- [ ] 2. Garder à part.

Réponse : 1. ✅ appliqué le 18 décembre 2026 (ee2a3b2). Ce que la critique apportait en propre est versé dans *Why standard blood tests are the wrong tool* de la fiche Potassium : nouvelle sous-section *A false negative by construction* (le tableau clinique, l'argument structurel « un outil qui mesure un compartiment défendu, utilisé pour répondre sur un autre compartiment, avec la force d'une exclusion », la conséquence d'un déficit que rien n'enregistre) et un paragraphe sur les deux échelles, population et individu. La solution proposée doublait déjà la section *The right, in operational terms* : rien à ajouter. Redirection `/critique/false-negative-serum-potassium/` → `/rights/potassium/#why-standard-blood-tests-are-the-wrong-tool` ; les liens internes (19 fichiers) pointent vers `#a-false-negative-by-construction`. Ratio ancestral (G1) : le « 10:1 » n'était plus dans la fiche, mais restait dans l'entrée *Did you know* sur le ratio ancestral ; retiré et remplacé par ce que disent les sources du dépôt (Sebastian 2006 : plus de quatre fois l'apport actuel ; Frassetto 2001 : « inversion » du ratio).

Points pour Perig :
1. Ratio chiffré : aucune source du dépôt ne donne l'apport ancestral en sodium, donc aucun ratio n'est écrit. Si tu as la source des chiffres 6 000/500 ou 11 000/500 (Eaton et Konner 1985 ?), on peut remettre un ratio juste (12 à 22).
   Réponse : Perig (18 décembre) : à verser au chantier des sources à trouver (voir `VUE-D-ENSEMBLE.md`).
2. Retirés de la critique faute de source : la caféine, la nicotine et le « tonus sympathique » comme causes de perte rénale (le tonus bêta-adrénergique fait plutôt entrer le potassium dans les cellules, ce que la fiche dit déjà à *Redistribution*), et la phrase « les méta-analyses de cohortes lient linéairement le ratio sodium/potassium à l'AVC ». Tu as des sources pour les remettre ?
   Réponse : Perig (18 décembre) : il faut trouver les sources ; versé au chantier des sources à trouver.
3. *Where to start* annonçait trois pièces pour la branche « bilan normal, corps qui dit autre chose » ; la deuxième est désormais une section de la fiche Potassium. On garde ce lien, ou on le remplace par une autre page (par ex. *Calibrated for Nothing*) ?
   Réponse : Calibrated for Nothing. ✅ appliqué le 18 décembre dans *Where to start* (note : la page figure aussi en n° 2 du parcours principal).

### B4. The Textbook Body et You Are Not the Exception (D5)
Les deux pages défendent la même thèse avec deux calculs différents (cinq carences et une chance sur 5 000 d'en avoir une seule, contre trois carences et une chance sur 1 000 d'être adéquat partout). Proposition : The Textbook Body devient la porte d'entrée de la thèse, You Are Not the Exception y est fondue. Otherwise Healthy et The Life We Call Normal restent à part.
- [x] 1. Fondre.
- [ ] 2. Garder les deux, mais harmoniser le calcul.

Réponse : 1. ✅ appliqué le 18 décembre 2026 (8b713ea). Calcul retenu : celui de *The Textbook Body* (sept nutriments, chaque taux sourcé, histogramme recalculé et exact : une personne sur 5 000 avec une seule carence, environ une sur 400 000 sans aucune, mode à cinq). Celui de *You Are Not the Exception* est abandonné : une seule de ses six prévalences avait une source, et il mêlait la ferritine des femmes menstruées à une population générale. Repris de la page fondue, avec tes propositions du journal (fragments 1 à 10) : section *You are not the exception* (« those people », « But I feel fine », l'empreinte propre à chacun, « evidence of adaptation ») ; section *Publishing the prior* (l'objection « on ne diagnostique pas en ligne ») ; dans *What you are owed*, les trois droits en une phrase et la chute « The pieces on this resource were written about you ». Redirection vers `/editorials/the-textbook-body/#you-are-not-the-exception` ; *Where to start* (n° 3) et les autres liens pointent vers *The Textbook Body*. Rien touché à la ferritine.

Points pour Perig :
1. Les 95 % d'ATP et les seuils (Omega-3 Index « at eight » gardé ; vitamine D « saturante » devenue « enough vitamin D ») : j'ai retiré l'ATP faute de source. D'accord ?
   Réponse : Perig ne sait pas (18 décembre). L'ATP reste retiré tant qu'aucune source n'est trouvée ; versé au chantier des sources à trouver.
2. « This is not a diagnosis » a disparu. L'objection est désormais réglée par renvoi à *This Resource IS Indeed Intended to Diagnose* (diagnostiquer une carence = la rendre lisible ; la lecture de ton propre cas t'appartient). Ça te va comme articulation entre les deux pages (cf. F2) ?
   Réponse : d'accord (18 décembre) ; F2 relancée.
3. La page passe de 2 160 à 2 700 mots, avec deux chutes de plus (« evidence of adaptation », « written about you »). On garde les deux, ou une seule ?
   Réponse : garder les deux (18 décembre).

### B5. Les trois rapports de cas de 2025 (D6)
197 à 234 mots, sans source.
- [ ] 1. Les réécrire sur le modèle de Ferritin 24 et John, 68.
- [ ] 2. Les fondre dans les fiches Rights.
- [ ] 3. Les retirer.

Réponse : en discussion (16 décembre). Perig : depuis la réorganisation du 15 décembre, le site s'organise autour de deux cas phares (Jane, John) ; les réécrire sur leur modèle serait une mauvaise idée. Fondre dans les fiches Rights, confirmé par Perig. ✅ appliqué le 18 décembre : les trois fiches traitaient déjà chaque scénario, avec sources (Magnesium : *Why standard blood tests are a trap* ; Vitamin D : *A usable marker, disputed thresholds, restricted access* ; Optimal Hormonal Levels : section thyroïde). Rien n'a été ajouté aux fiches ; les rapports sont supprimés et chaque adresse redirige vers la section correspondante. La page `/reports/` présente désormais John et Jane.

### B6. Les pages qui ne sont qu'une annonce (D7)
International Recommendations, Legal Texts, Thematic Bibliography. Le rapport propose de déplacer les textes juridiques vers Currents et de générer la bibliographie à partir du système de sources.
- [ ] 1. Les retirer de la navigation.
- [x] 2. Les remplir comme proposé.

Réponse : 2. 🕓 décidé le 16 décembre, à faire : textes juridiques vers Currents, bibliographie générée à partir de `_sources/`, recommandations internationales à remplir.

### B7. AI as the Mirror (3 717 mots)
La page attend une décision sur la transcription Perplexity.
- [ ] 1. Publier la transcription en entier, en annexe.
- [ ] 2. Réduire la page.

Réponse : ✅ tranché le 16 décembre : ni l'un ni l'autre. Perig ne publiera pas la transcription et la page garde sa longueur. Question close.

---

## Bloc C. La déclaration sur l'IA (dépend de A7)

Ton intention (15 décembre) : le site parle pour toutes les personnes qui reviennent du médecin avec « tout est beau » et qui sentent que quelque chose ne va pas. Si l'on pouvait réunir toutes ces personnes pour écrire la ressource, ce serait fait. Il faut commencer quelque part : l'IA a rendu possible, pour une seule personne, un travail qui aurait demandé une équipe pendant des mois. Toutes les contributions sont bienvenues. Aujourd'hui, la seule déclaration est la question défensive de la FAQ (« How can I trust it? »).

### C1. Où
- [ ] 1. Une page dédiée (*How this resource was made* ou *Who this speaks for*), avec une réponse courte dans la FAQ qui y renvoie et une phrase dans À propos.
- [x] 2. Seulement la FAQ, réécrite.

Réponse : 2. ✅ appliqué le 18 décembre (`faq/index.md`, « This resource was written with AI. How can I trust it? »).

### C2. Les formules « tout est beau »
Variantes proposées de mémoire, à confirmer ou remplacer par de vraies formules tirées du corpus Reddit quand le serveur de la base de connaissance sera disponible (hors ligne depuis le 16 décembre pour une durée indéterminée : ne pas vérifier avant que Perig le dise) (AskDocs, Anemic, B12_Deficiency, CFS). Cocher celles à garder.
- [x] *"Your results are normal."* / « Votre bilan est normal. »
- [x] *"Everything came back fine."* / « Tout est beau. »
- [ ] *"Your bloodwork is perfect."*
- [ ] *"There's nothing on the tests."* / « Vous n'avez rien. »
- [ ] *"It's probably stress."* / « C'est le stress. »
- [ ] *"It's your age."* / « C'est l'âge. »
- [ ] Aller les chercher dans le corpus Reddit avant d'écrire.

Réponse : ✅ 18 décembre. Gardées : « Your results are normal », « Everything came back fine », et, parmi les autres proposées, « Your levels are within range ». À vérifier contre le corpus Reddit quand la KB reviendra (formules proposées de mémoire).

### C3. Le dispositif de vérification des sources
Chiffres mesurés le 15 décembre : 713 fiches de sources, 893 extraits verbatim, environ 1 700 appels de citation dans les pages, 657 sources vérifiées contre les registres de rétractations et de corrections (Crossref, Europe PMC). Chaque fiche dit ce qui a été réellement lu (résumé ou texte intégral), où se trouve l'extrait, surligne les phrases clés, et ajoute une note de contexte quand il le faut. L'audit a trouvé et corrigé de vraies erreurs (fiche fer : 10 liens PubMed sur 15 étaient faux).
- [x] 1. Décrire le dispositif avec ses chiffres.
- [x] 2. Dire aussi publiquement que l'audit a corrigé des erreurs, avec un exemple.
- [x] 3. Dire que l'audit n'est pas terminé, et lesquelles des pages ne sont pas encore passées.

Réponse : 1, 2 et 3. ✅ appliqué le 18 décembre dans la FAQ. Chiffres recomptés le 18 : 713 fiches, 893 extraits, 1 727 appels de citation, 155 sources lues en texte intégral et 560 au résumé. Pages sans pop-up de sources : 11 éditoriaux, 8 définitions, 8 critiques (comptées dans la FAQ, non listées).

### C4. Langues
- [ ] 1. Anglais et français dès le départ.
- [ ] 2. Anglais d'abord.

Réponse : tombe avec A2 (pas de version française pour l'instant) : anglais seulement.

---

## Bloc D. Publications en attente

### D1. PR #12 : Deficiency as a Rights Violation (révisée, version française, sélecteur de langue)
Validée par toi le 27 novembre (« Go »), jamais fusionnée. Le journal propose trois versions d'un passage sur le bilan de routine, à valider (`journal/deficiency-as-rights-violation.md`).
- [ ] 1. Fusionner telle quelle.
- [ ] 2. Me montrer d'abord la page entière, avec le passage sur le bilan en version 3.

Réponse : publier directement (18 décembre). ✅ appliqué le 18 décembre : version anglaise de la PR #12 reportée à la main dans `main` (pas d'historique commun), passage sur le bilan en version 3. Ajustements : renvoi à *The Textbook Body* (You Are Not the Exception fondue), renvoi au potassium vers la section de la fiche, « his best » devenu « their best », lien vers *Inadequacy of the Right to Health* ajouté. Page française et sélecteur de langue laissés dans la branche (A2). La PR #12 reste ouverte : à fermer avec le ménage des branches (bloc I).

### D2. PR #11 : rapport d'analyse du 24 novembre
Le rapport a été versé dans `main` le 15 décembre (`_audit/2026-11-24-analyse-ensemble-du-site.md`).
- [x] Fermer la PR #11. ✅ fermée le 18 décembre, avec un commentaire renvoyant au fichier dans `main`.

---

## Bloc E. Éditoriaux déjà révisés, en attente de ta lecture

Chaque page a une passe complète (anglais et français) dans son journal. Chaque point ci-dessous a une proposition de Claude, déjà appliquée dans la version révisée. Cocher « d'accord » ou écrire l'alternative.

### E1. Practicing the Physiological Right in an Ordinary Life (`journal/practicing-the-right-in-an-ordinary-life.md`)
- [x] Stoïciens : la phrase sur l'attention comme « retour » vient plutôt de la pleine conscience moderne ; remplacée par Épictète (*Entretiens* IV, 12) et Marc Aurèle (*Pensées* VI, 11). D'accord ?
- [ ] Honte : *Care of Self* et *The Fall of Hygiene* ne parlent pas de honte ; la première phrase est réécrite. La seconde (« retired the reasons for shame ») est gardée. D'accord ?
- [x] Mémoire : « literally unavailable to memory » devient « fades from memory, or memory rewrites it » (Conway et Ross, 1984). D'accord ?
- [x] Chutes : trois retirées, trois gardées. D'accord ?
- [x] Point de vue : « the author of these lines » (gallicisme) gardé. Ou « and so do I » ?
- [ ] Page validée dans son ensemble.

Réponse : 18 décembre : stoïciens, mémoire, chutes et point de vue acceptés tels que révisés (« the author of these lines » gardé). Honte : Perig a perdu le contexte et se demande si l'article ne devrait pas être recyclé. Décision : mettre de côté. ✅ appliqué le 18 décembre : la page (version de juillet) est déplacée dans `_inbox/mis-de-cote/`, la version révisée reste dans le journal ; redirection vers *Care of Self as Ground* ; retirée de l'accueil, du parcours *Where to start* et des liens « related ».

### E2. The Tragedy of Diagnosis (`journal/the-tragedy-of-diagnosis.md`)
- [x] Calcification coronaire : les essais (VitaK-CAC 2026, AVADEC 2024) montrent un ralentissement, pas une régression ; la phrase est réécrite. Sauf si tu as une source de régression chez l'humain.
- [x] MTHFR et hémochromatose : le chiffre de 90 % est introuvable ; la surcharge touche les homozygotes C282Y, pas les porteurs. Réécrit. D'accord ?
- [x] Calibration : Bredesen (dix cas sans témoins) devient « has been reported », etc. Trop timide ?
- [x] « Her Krebs cycle » : les substrats cités ne sont pas ceux du cycle de Krebs ; remplacé par « ordinary physiology, the kind the textbook diagram leaves out ». D'accord ?
- [x] Chutes et ton : « pushed by charlatans » retiré, trois phrases fortes gardées. D'accord ?
- [x] Page validée dans son ensemble.

Réponse : tous les points acceptés le 18 décembre. ✅ version anglaise révisée publiée le 18 décembre (description alignée sur le chapô) ; version française en réserve (A2). Les références du journal restent à poser en pop-up (voir `VUE-D-ENSEMBLE.md`).

### E3. Ethical Limits of RCTs (`journal/ethical-limits-of-rcts.md`)
- [x] Helsinki §33 : l'argument ne tient que si la correction d'un déficit documenté compte comme intervention avérée ; la prémisse est rendue explicite. D'accord ?
- [x] Nuremberg : le principe 5 parle de « death or disabling injury ». Garder les principes 4 et 5, ou seulement le 4 ?
- [x] Principe de précaution : « directly » retiré, Rio ajouté. Ajouter une phrase qui reconnaît que l'analogie sera contestée ?
- [x] Observation générale 14 : paragraphe 47 ajouté. D'accord ?
- [x] Chutes : garder les deux, ou une seule ?
- [x] Page validée dans son ensemble.

Réponse : 18 décembre : prémisse Helsinki gardée ; Nuremberg, seulement le principe 4 ; une phrase ajoutée qui reconnaît que l'analogie de précaution sera contestée (le principe restreint un produit, mais ce qui se transpose est sa règle de preuve) ; §47 gardé ; deux chutes gardées. ✅ version anglaise publiée le 18 décembre, description réécrite ; version française en réserve (A2).

---

## Bloc F. Révisions à reprendre (dépendent des blocs A et B)

- [x] F1. You Are Not the Exception : en pause depuis le 27 novembre ; dépend de B4. À relire d'un seul tenant avant de finir. ✅ appliqué le 18 décembre 2026 (8b713ea) : fondue dans *The Textbook Body* (voir B4 et ses trois points). La relecture d'un seul tenant porte désormais sur *The Textbook Body*.
- [x] F2. ✅ appliqué le 18 décembre 2026 (5d19141). Pas de journal pour cette page : passe complète en anglais, d'une traite. Changements : le disclaimer est situé dans le droit américain (DSHEA), comme dans *What the Label Cannot Say*, au lieu de « every continent » ; « three generations » retiré ; « often actively obscures » devient « as its standard of care is built, … often cannot see » (G4) ; le diagnostic renvoie à *The Textbook Body* (#publishing-the-prior) ; « treat » inclut désormais le cadre de la réplétion (test avant, cible, test après, limite haute) et nomme les cas où la correction passe par un clinicien et un test (potassium avec rein diminué ou médicament qui le retient, fer si surcharge possible, hormones, fortes doses), sans écrire la page A5 ; « cure » nuancé (« when repletion comes in time ») ; « fiches » et « ambulatory reader » corrigés ; « three qualifications » devient « a few » (il y a cinq sections). This Resource IS Indeed Intended to Diagnose : passe interrompue, à relancer. Vérifier la cohérence avec « This is not a diagnosis » (You Are Not the Exception ; la formule a disparu avec la fusion, voir B4 point 2) et avec la sécurité (A5).

  Points pour Perig :
  1. Section juridique : l'ancienne version affirmait que la plupart des régimes prévoient une exemption explicite pour les maladies carentielles classiques « dans les contextes éducatifs et d'édition ». Aucune source du dépôt ne le dit ; la disposition américaine que je connais (21 U.S.C. § 343(r)(6), maladie carentielle classique avec prévalence aux États-Unis) concerne l'étiquette, pas l'édition. J'ai remplacé par l'argument « le disclaimer lie une étiquette, pas une publication ; ce site ne vend rien ». À verser au chantier des sources si tu veux rétablir un argument juridique chiffré.
     Réponse : d'accord (18 décembre).
  2. Sécurité : la phrase sur la réplétion surveillée (« a right to repletion is a right to a monitored one ») est une prise de position du site. Elle anticipe la page A5. D'accord pour qu'elle soit dite ici dès maintenant ?
     Réponse : oui, la phrase reste (18 décembre).
  3. Le titre et la chute (« Medicine we leave to you. Bodily integrity we keep. ») : « you » désigne la médecine, alors que partout ailleurs sur le site « you » désigne le lecteur. On garde ?
     Réponse : reformuler (18 décembre). ✅ « Medicine we leave to you » devient « Medicine we leave to physicians » (description, intertitre, chute).
- [x] F3. Ordre confirmé le 18 décembre ; à faire en sessions filles, une page à la fois, après F2. Lot 1 des éditoriaux, dans l'ordre du plan : Proposed Reforms, The Store That Sells the Right, No One Is Coming, Interventions That Show Themselves, The Physiological Rights Dispensary, God Does Not Fund Research, A Second Medical Nemesis, The Life We Call Normal, The Seventy Years Task Force. L'ordre convient ?

Réponse : d'accord (21 décembre). ✅ lancé le 21 décembre avec *Proposed Reforms* ; voir la question F4.

- [x] F4. *Proposed Reforms* (178 mots, brouillon caché depuis le 27 juillet, sans lien entrant ni sources ; *A Litigation Brief* fait le même travail). Retirer, étoffer, ou fondre ?
  Réponse : la retirer (21 décembre). ✅ appliqué le 21 décembre : page déplacée dans `_inbox/mis-de-cote/`, redirection vers *A Litigation Brief*. Le lot 1 passe à *The Store That Sells the Right*.

- [ ] F5. *The Store That Sells the Right* : ✅ passe faite le 21 décembre (journal `journal/the-store-that-sells-the-right.md`, changements déjà publiés). Trois points :
  1. Pauling : toute la section « Pauling's quarrel » est sans source dans le dépôt. La recommandation en italique (« take large amounts of the vitamins that are inexpensive ») a l'air d'une citation, et les lettres de Pauling « into his last decade » contre la confusion naturel/synthétique ne sont appuyées par rien. Tu as la source (*How to Live Longer and Feel Better*, 1986 ? une lettre ?), ou j'envoie la question Kagi du journal ? En attendant, rien n'est changé dans la section.
     Réponse :
  2. Chutes : la page en a au moins cinq (« The right becomes an income », « The confusion won », « charges rent at the threshold of the right », « It is nothing », « the shadow the answer's absence casts »). On les garde toutes ?
     Réponse :
  3. Exceptions : l'enrichissement public ne livre pas le droit, il livre le plancher de population, à prix coûtant (phrase réécrite dans ce sens). Et Michael Murray est retiré des auteurs « outside the sales relationship », parce qu'il travaille pour un fabricant. D'accord sur les deux ?
     Réponse :

---

## Bloc G. Petites contradictions relevées par le rapport

Corrections de forme ou de fait, sans enjeu de fond.
- [x] G1. ✅ fait le 18 décembre : potassium avec B3 (ee2a3b2) ; « eugenic subject » devient « healthy subject » et « eugenic intake » « ordinary intake » ; choline (Did you know) : Zeisel 2006 n'est plus présenté comme la référence actuelle, Wallace et Fulgoni 2016 (NHANES 2009-2012, 6,6 % des adultes à l'apport adéquat) ajouté ; vitamine E : pas de contradiction, 84 % porte sur les apports (NHANES 2005-2016) et 93 % sur le statut sanguin des 20-30 ans (NHANES 2003-2006), la page le dit déjà. Rappel de l'énoncé : : potassium ancestral (6 000/500 = 12, pas « 10:1 »), vitamine E (84 % contre 93 % pour le même groupe), choline (revue de 2006 présentée comme actuelle), « eugenic subject » dans Two Doses, One Molecule.
- [ ] G2. (Non : rien à ajouter, 18 décembre.) The Seventy Years Task Force mêle références réelles et institutions inventées : ajouter un encadré « fiction » en tête ?
- [x] G3. ✅ 18 décembre, texte seulement : « codified in » devient « derives from » (description), « the codified right » devient « the right » ; titre inchangé. Self-Medication as a Codified Right : aucun instrument ne nomme l'auto-médication ; « déduit de » plutôt que « codified » ?
- [x] G4. ✅ 18 décembre : six passages réécrits vers l'architecture (The Store, Rights-Based vs EBM, Litigation Brief, Did you know stress oxydatif, Behind Every Test). Intentions prêtées (« both know, both do nothing », « structured to withhold », « has chosen not to ») alors que le site dit « architecture, pas conspiration » : harmoniser vers l'architecture ?
- [ ] G5. (Non : la recommandation est gardée, 18 décembre.) Vitamine E : la page recommande les produits de Barrie Tan tout en signalant ses intérêts commerciaux. Retirer la recommandation ?

Réponse :

---

## Bloc H. Suites de la conversation Kagi (15 décembre)

Détail dans `_audit/2026-12-15-jane-precedent.md`.
- [x] H1. 🕓 décidé le 18 décembre, en attente de la source : texte de l'OMS (Journée mondiale de la sécurité des patients 2024) non accessible depuis la session ; question Kagi rédigée. Cadrage « erreur diagnostique » (OMS) pour Jane, alors que la page dit « not medical error, the problem is the frame ». Conciliable si l'erreur est produite par le cadre. L'ajouter ?
- [ ] H2. (Plus tard, 18 décembre.) Soumission à la Rapporteuse spéciale sur le droit à la santé (vérifier d'abord la nomination de Mariângela Simão).
- [x] H3. Oui, pendant la révision de No One Is Coming (lot 1), 18 décembre. No One Is Coming : une phrase qui distingue la position structurelle d'une profession de la liberté d'agir du clinicien.
- [ ] H4. (Non, 18 décembre.) Documents prêts à l'emploi pour un juriste (lettre de mise en demeure, liste de pièces du dossier médical, squelette de requête, modèle de coût).

Réponse :

---

## Bloc I. Ménage du dépôt

- [ ] I1. Fusionner dans `main` les deux branches récentes : `claude/pensive-mccarthy-yk77xn` (Cathcart 1981 et Bee 1980 lus, registre des documents) et `claude/fervent-dirac-qoah7u` (notes Science & Vie sur les statines).
- [ ] I2. Les branches anciennes n'ont plus d'historique commun avec `main` (réécrit début décembre). Les notes de révision et le rapport du 24 novembre ont été versés dans `main` le 15 décembre. Il reste hors de `main` :
  - la version révisée de Deficiency et sa page française (PR #12, voir D1) ;
  - dans `audit/references-2026-11`, le dossier `_audit/references/` (premier audit des références, 13 novembre, probablement remplacé par le système `_sources/`). Le verser dans `main` comme archive ?
  - environ 70 fichiers qui diffèrent de `main` dans chaque branche, très probablement d'anciennes versions des pages. Non vérifié fichier par fichier.

  Supprimer les branches une fois ces points réglés ?

Réponse :
- I1 ✅ 18 décembre : `claude/pensive-mccarthy-yk77xn` et `claude/fervent-dirac-qoah7u` fusionnées dans `main` (cb47f13, ce3bf11), build vérifié. La fusion a apporté dans CLAUDE.md les consignes Kagi du 10 décembre.
- I2, inventaire du 18 décembre (13 branches) :
  - Six branches récentes (`blissful-allen`, `lab-publications`, `lucid-goldberg`, `practical-pasteur`, `vigilant-bardeen`, `zen-fermat`) ont un historique commun avec `main` et aucun commit absent de `main` : tout y est déjà. Le seul fichier absent (brouillon JdF vitamine D et sommeil) a été retiré volontairement à la publication des répliques (fb8c9e1).
  - Sept branches anciennes sans historique commun. Fichiers qui n'existent nulle part dans `main` : le dossier `_audit/references/` (8 fichiers, premier audit du 13 novembre, branche `audit/references-2026-11`) et la page française de Deficiency (`fr/editorials/deficiency-as-rights-violation.md`, branche de la PR #12). Le reste : anciennes versions de pages, ou pages retirées ou fusionnées volontairement depuis.
  - Décidé le 18 décembre : archiver puis supprimer. ✅ archive versée (0f4b4f0 : `_audit/references/` et `_audit/archive/`) ; PR #12, #10 et #9 fermées avec commentaire. ⚠️ Suppression des branches refusée depuis la session cloud (le proxy GitHub interdit d'effacer une branche) : à faire par Perig sur la page Branches de GitHub. Les 15 branches autres que `main` peuvent toutes partir (y compris les deux fusionnées en I1).

---

## Bloc J. La thèse et le mot « carence » (20 décembre)

Origine : la passe Kagi francophone du 20 décembre (`_inbox/cartographie-passeurs/README.md`) a réfuté la formule « le droit se réduit à des calories et des protéines », que Claude avait glissée dans la question ; puis la remarque de Perig sur la fausse dichotomie « prévenir les carences » contre « apport optimal ». Les deux garde-fous sont inscrits dans `CLAUDE.md` (Concept fondateur).

### J1. La thèse sur les pages d'entrée
Le fond est juste là où le site argumente (`_definitions/beyond-right-to-food.md`, `a-litigation-brief.md`, `the-instruments-already-exist.md` citent l'Observation générale 12 et « the dietary needs of individuals »). Reste à vérifier que la formule courte des pages d'entrée (accueil, À propos, Where to start, définition du droit physiologique) dit bien : le texte promet tous les nutriments nécessaires, ne dit pas qui mesure le besoin, et délègue ce besoin aux apports de référence.
- [x] 1. Relire les pages d'entrée et corriger la formule là où elle glisse.
- [ ] 2. Et ajouter une section qui cite l'Observation générale 12 et la fiche n° 34 contre nous, puis y répond (l'objection retournée en argument).
- [ ] 3. Autre.

Réponse : 1 (20 décembre). Relecture : l'accueil est juste (« Its clinical specification does not »). Seul glissement trouvé : la légende du cercle « Right to food » dans le schéma de `_definitions/physiological-rights.md` (« general frameworks · minimum floor »). ✅ appliqué le 20 décembre : « all nutrients needed · none specified ». Pas de section sur l'objection.

### J2. Une page sur la carence fonction par fonction
Une définition (`_definitions/`) : la carence se définit fonction par fonction ; la maladie de carence classique n'est que la première fonction à défaillir de façon visible ; « optimal » = absence de toutes les carences fonctionnelles. Appuis : Heaney 2003, « Long-latency deficiency disease » (doi:10.1093/ajcn/78.5.912, pas encore dans `_sources/` ; la fiche `heaney-2003` du site est un autre article) ; Ames 2006, triage (déjà dans `_sources/`) ; le choix de l'os comme seul critère pour la vitamine D (IOM 2011) ; exemples : cathelicidine et vitamine D (Gombart 2005, doi:10.1096/fj.04-3284com ; Liu 2006, déjà cité), dopamine β-hydroxylase et vitamine C. Lien juridique : c'est ce qui fait de l'apport de référence un plancher.
- [x] 1. Oui, nouvelle page de définition.
- [ ] 2. Plutôt une entrée de glossaire.
- [ ] 3. Plutôt une section dans une page existante (laquelle ?).

Réponse : 1 (20 décembre). ✅ appliqué le 20 décembre : `_definitions/deficiency-function-by-function.md` (« Deficiency, Function by Function »). Heaney 2003 et Gombart 2005 lus en entier (PDF fournis par Perig), versés dans `_sources/` (`heaney-2003-latency`, `gombart-2005`) ; Ames 2006 cité sur son résumé.

### J3. Le vocabulaire du site
Le site emploie « subclinical » (58 fois), « insufficien… » (80) et « optimal » (93), qui portent la dichotomie. Exemples : `_rights/vitamin-c.md` l. 33 (« Designed to prevent overt scurvy, not to optimize physiology ») ; `_rights/folate.md` l. 50 (« biologically insufficient to sustain optimal metabolism »). À l'inverse, `_rights/vitamin-e.md` l. 120 dit déjà « The definition of "deficiency" is too narrow ».
- [x] 1. Tout reprendre d'un coup (« carence fonctionnelle », « carence de [fonction] » au lieu de « subclinique » et « sous-optimal »).
- [ ] 2. Reprendre page par page pendant la révision, avec une règle dans `decisions-style.md`.
- [ ] 3. Garder les mots courants (le lecteur les cherche), mais renvoyer à la page J2 à leur première occurrence.

Réponse : 1, avec la règle validée le 20 décembre (inscrite dans `decisions-style.md`). ✅ appliqué le 20 décembre : passe sur 66 fichiers ; les cinq titres « Right to Optimal… » deviennent « Right to Adequate… » (adresses inchangées) ; entrée de glossaire `subclinical-deficiency` réécrite (schéma fonction par fonction, triage d'Ames) ; citations, catégories des sources et termes médicaux laissés tels quels. Build vérifié.
