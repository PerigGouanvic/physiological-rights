# État du chantier de vérification (mis à jour 2026-11-19, 7h45)

**Seconde lecture en cours : `SECONDE-LECTURE-2026-12-24.md` (décisions G1 à G7, suite en section 5).**

**À lire en premier : `DECISIONS-2026-12-23.md` (ce qui attend Perig), puis `BILAN-2026-12-23.md` (section 8, état du soir). Rapports détaillés : `rapports-2026-12-23/`.**

## Fait (sources en pop-up, corrections appliquées et poussées)
- `_did-you-know/magnesium-serum-test-misses-99-percent.md` (pilote)
- `_rights/magnesium.md` (40 marqueurs) — dossier `magnesium.md`
- `_rights/potassium.md` (38 marqueurs)
- `_rights/omega-3.md` (67 marqueurs) — table d'appariement `omega-3-matches.md`
- `_editorials/the-textbook-body.md` : arithmétique vérifiée, oméga-3 mis à jour (Powers 2026)

## Outils
- `scripts/fetch_source.py <sid> pmid:|pmc:|doi:|url:|pdf:` → `kb/sources/texts/` (gitignoré). Cloudflare : passer par `url:https://web.archive.org/web/2025id_/<url>`.
- `scripts/make_source.py _audit/source-specs/<sid>.json` → `_sources/<sid>.md` (extraits mécaniques ; options anchor/until/from/to/marks).
- `scripts/check_refs.py <page>` (listes numérotées) ; `scripts/auto_cite.py <page> --fetch` (notes kramdown `[^n]`, table d'appariement à relire).
- Test : build Docker `jekyll/jekyll:4.2.2` avec `.local-build.yml`, captures `~/prbuild/tools/shot3.js`.

- `_rights/choline.md` (18), `_rights/vitamin-e.md` (65) — 2026-11-19 matin
- *The Textbook Body* : les sept puces ouvrent leur source. Reste : le fer (« ferritine < 30 chez un tiers des femmes réglées ») — Weyand 2023 (JAMA) n'est accessible qu'en PDF verrouillé ; vitamine D < 75 nmol/L standardisé introuvable (Ginde 2009 non standardisé, Herrick 2019 seuils IOM).

- `_rights/riboflavin-b2.md` (37), `_rights/thiamine-b1.md` (36), `_rights/iron.md` (38) + DYK fer (6) — 2026-11-19 matin
- `scripts/check_pmids.py` : contrôle site entier des liens PubMed (fer : 10/15 faux ; Prior 1990 corrigé dans optimal-hormonal-levels)

## Suite, dans l'ordre
1. `_rights/folate.md` : fait le 2 décembre 2026 (voir `folate.md`, neuf décisions pour Perig).
2. `_rights/optimal-hormonal-levels.md` : fait le 2 décembre 2026 (huit décisions). `insulin` : fait le 2 décembre 2026 (sept décisions). `coenzyme-q10` : fait le 2 décembre 2026 (sept décisions). `glutathione` : fait le 2 décembre 2026 (six décisions). `muscle-mass` : fait le 2 décembre 2026 (six décisions).
3. `_rights/vitamin-c.md` : fait le 2 décembre 2026 (huit décisions ; page toujours en draft).
3. Recopies (trois pages de `_critique/`) : faites le 2 décembre 2026, dossier `recopies.md` (cinq décisions).
4. Puis `_did-you-know/`, `_critique/`, `_editorials/`, `_definitions/`.

## Reprise sur le portable (2 décembre 2026)
- Étape 0 du `BRIEF-REPRISE.md` faite : clone dans `~/physiological-rights`, réseau et téléchargement de source testés. Pas de build Jekyll local : rendu non vérifié sur ce poste.
- **Folate fait** (environ 90 pop-ups, 45 fiches de sources). Rendu non vérifié. Les textes téléchargés restent dans `kb/sources/texts/` de ce portable (hors Git).
- Attention : vérifier que `_sources/<sid>.md` n'existe pas déjà avant de créer une fiche (`passarelli-2024` a failli être écrasée, restaurée).
- Europe PMC est très lent : `FAST=1`, textes intégraux par efetch PMC ou `web.archive.org`.
- **Hormones faites** (37 marqueurs).
- **Insuline faite.**
- **Coenzyme Q10 faite.**
- **Glutathion fait.**
- **Masse musculaire faite.**
- **Vitamine C faite.**
- **Recopies faites.**
- **`_did-you-know/` faite** (25 fiches, dossier `did-you-know.md`, dix décisions).
- **`_critique/` faite** (dossier `critique.md`, sept décisions ; les pages argumentatives n'ont pas été modifiées).
- **`_editorials/` et `_definitions/` faites** (dossier `editorials-definitions.md`, neuf décisions ; lecture intégrale de dix pages seulement, les autres par repérage).
- **Tâches de réserve 1 à 5 : rapports rendus** (`reserve-1-2-identifiants-branche.md`, `reserve-3-chiffres.md`, `reserve-4-charte.md`, `reserve-5-securite.md`), avec leurs limites écrites. Plus urgent : sécurité du potassium et de `interventions-that-show-themselves` ; un DOI faux corrigé dans `_currents/vienna-declaration-nutritional-care`.
- **Travail de nuit terminé. À lire par Perig : ce fichier, puis les listes de décisions de chaque dossier.**
