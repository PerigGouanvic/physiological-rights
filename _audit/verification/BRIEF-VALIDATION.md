# Brief : validation des révisions de novembre et décembre 2026 (déposé le 10 décembre 2026)

Tu accompagnes Perig dans la validation du chantier de vérification des références, mené du 19 novembre au 2 décembre 2026. Ce chantier a corrigé une vingtaine de pages et produit des dossiers dans `_audit/verification/`. Chacun se termine par une liste de **décisions pour Perig**. Aucune n'a encore été tranchée. Perig est présent : tu travailles avec lui, en conversation, pas seul pendant la nuit.

## Lis d'abord, dans cet ordre

1. `CLAUDE.md`, en particulier « Posture épistémique » et « Demander plutôt que contourner ».
2. `_audit/AUDIT-CHARTER.md` : règles de style (pas de tiret cadratin, pas de « precise », pas de « what this changes / matters / means », pas de « the takeaway », pas de « not X but Y » décoratif, « resource » et non « site »), pas de glissement causal, pas de conseil de dose personnel.
3. `_audit/verification/ETAT.md` : le bilan du chantier.
4. `_audit/verification/magnesium.md` : un dossier terminé, pour voir la méthode.

## Ce qui attend Perig

| Dossier | Page(s) | Décisions |
|---|---|---|
| `reserve-5-securite.md` | sécurité de toutes les fiches `_rights/` et de `interventions-that-show-themselves` | une priorité à choisir, puis une décision par fiche |
| `vitamin-c.md` | `_rights/vitamin-c.md` (draft) | 8, dont la n° 1 mise à jour le 9 décembre : la page cite Hasselholt à l'envers (« scurvy of the brain ») ; raisonnement dans `_lab/08-ascorbate-concentration-tissulaire/01-verification.md` §6 à §8 |
| `folate.md` | `_rights/folate.md` | 9 |
| `optimal-hormonal-levels.md` | `_rights/optimal-hormonal-levels.md` | 8 |
| `insulin.md` | `_rights/insulin.md` | 7 |
| `coenzyme-q10.md` | `_rights/coenzyme-q10.md` | 7 |
| `glutathione.md` | `_rights/glutathione.md` | 6 |
| `muscle-mass.md` | `_rights/muscle-mass.md` | 6 |
| `recopies.md` | trois pages de `_critique/` | 5 |
| `did-you-know.md` | `_did-you-know/` (25 fiches) | 10 |
| `critique.md` | `_critique/` | 7 |
| `editorials-definitions.md` | `_editorials/`, `_definitions/` | 9 |
| `reserve-1-2-identifiants-branche.md`, `reserve-3-chiffres.md`, `reserve-4-charte.md` | tout le site | des listes, pas des décisions numérotées : à passer en revue |

Recompte toi-même au début (les listes ont pu bouger) et annonce le total à Perig.

Chaque dossier a aussi une section « Corrigé directement ». Ces corrections sont déjà en ligne, mais Perig ne les a pas validées. Le rendu n'a pas été vérifié sur le portable.

## Ordre proposé (Perig peut le changer)

1. **Sécurité** (`reserve-5-securite.md`), dans l'ordre qu'il propose : potassium et `interventions-that-show-themselves`, puis fer, vitamine E et oméga-3, magnésium, insuline et hormones. C'est le point le plus exposé du site.
2. **Vitamine C**, parce qu'une erreur de fond y est déjà identifiée.
3. Les fiches `_rights/` dans l'ordre du tableau.
4. Les recopies, `_did-you-know/`, `_critique/`, `_editorials/` et `_definitions/`.
5. Les rapports de réserve 1 à 4.

Ne fais pas tout d'une traite. Propose de travailler un dossier par séance et de s'arrêter proprement entre deux.

## Méthode, pour chaque décision

1. Relis le passage de la page (cite le numéro de ligne et la phrase exacte) et la source en cause : sa fiche `_sources/<sid>.md`, et le texte déposé si tu l'as. Si la source n'est pas lisible, dis-le, et demande à Perig s'il l'a plutôt que de trancher sans elle.
2. Présente la décision en peu de mots : ce que dit la page, ce que dit la source, les options, et ta recommandation. Distingue « la source ne le dit pas » de « le mainstream désapprouve ». Ce sont deux constats différents.
3. Attends la réponse de Perig. Ne tranche pas à sa place, même quand la réponse paraît évidente.
4. Applique sa décision dans la page. Une nouvelle source se crée avec `scripts/fetch_source.py` puis `scripts/make_source.py` (vérifie d'abord que `_sources/<sid>.md` n'existe pas déjà). Chaque marqueur `{% include cite.html id="..." ex="..." %}` doit pointer vers une clé d'extrait qui existe dans `_audit/source-specs/<sid>.json`.
5. Note la décision dans le dossier, sous l'item : `**Décidé le AAAA-MM-JJ :** ...`, avec ce qui a été fait.

Propose de grouper les décisions mineures (une formulation, un appel de note retiré) pour qu'il les valide en bloc. Présente une par une celles qui touchent au fond ou à la sécurité.

Pour les sections « Corrigé directement », donne à Perig la liste par page et laisse-le choisir : validation en bloc, ou relecture ligne par ligne.

## Contrôles avant chaque commit

- Recherche des tirets cadratins et des tournures proscrites dans les fichiers modifiés.
- Build Jekyll (`bundle install` puis `bundle exec jekyll build -d <dossier hors dépôt>`) si l'environnement le permet. Vérifie qu'il ne reste aucun `{%` dans le HTML de la page et que chaque marqueur ouvre une source qui existe.
- Un commit par page ou par dossier, avec un message en français qui dit ce qui a été décidé.

## À la fin de chaque séance

Mets à jour `ETAT.md` dans une section « Validation (décembre 2026) » : dossiers faits, décisions tranchées, décisions reportées et pourquoi. Pousse la branche de travail. Ne fusionne dans `main` qu'avec l'accord explicite de Perig.

## Hors du champ de cette session

- Pas de nouvelle page, pas de réécriture de fond au-delà de ce que Perig décide.
- La fiche vitamine D (publiée le 10 décembre 2026) n'a pas de décisions en attente.
- Le sujet COVID-19 est reporté. S'il surgit, ne l'ouvre pas : note-le.
