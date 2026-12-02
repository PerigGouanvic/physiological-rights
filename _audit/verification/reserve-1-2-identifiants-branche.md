# Tâches de réserve 1 et 2 (2 décembre 2026)

## 1. Liens PubMed et DOI

- `scripts/check_pmids.py` ne trouve plus aucun lien PubMed dans les pages publiées : tout passe par les fiches. Le contrôle a donc porté sur `_sources/` : 488 fiches, 457 avec PMID.
- Comparaison avec les notices PubMed (titre, DOI, année, rétractation) : un seul écart, l'année de `hoy-2022` (2022 ici, 2010 dans PubMed, qui date la série). PMID 36630549 : le titre correspond. Aucun titre discordant, aucun DOI discordant, aucune publication marquée rétractée.
- 30 fiches n'ont ni PMID ni DOI (textes légaux, rapports, pages web, livres) : non contrôlables ainsi. Une fiche a un DOI sans PMID : non contrôlée.
- `_currents/` : neuf DOI, contrôlés dans Crossref. **Un faux** : `_currents/vienna-declaration-nutritional-care.md`, ligne 63, attribue 10.1002/ncp.10852 à Cárdenas (« Nutritional care is a human right ») ; ce DOI est « Energy requirements for critically ill patients with COVID-19 ». Corrigé : 10.1002/ncp.10864 (*Nutr Clin Pract* 2022;37(4):743-751), confirmé par PubMed (35599586) et Crossref, qui datent la parution en ligne du 23 mai 2022 (la page disait janvier). Publié aussi dans *Clinical Nutrition* (10.1016/j.clnu.2022.03.021).
- `_inbox/`, `notes/`, `facts/` contiennent des liens non contrôlés (hors collections publiées).

## 2. Branche `audit/references-2026-11`

Trois dossiers seulement y ont du contenu : `magnesium-serum-test` (terminé), `rights-magnesium` (en cours), `sources/rights-magnesium` (cahier d'extraits). Son registre liste 117 fichiers, presque tous « À faire ».

- **Bibliographie** : 19 notices. 18 ont une fiche sur `main`. Manque : Olerich et Rude 1994 (PMID 7922443, revue : moitié des patients de soins intensifs). `main` cite la source primaire, Ryzen 1986.
- **Constats déjà appliqués sur `main`** (vérifié par recherche dans les pages) : revue du *European Journal of Nutrition*, formule « nobody », « No major laboratory », « published in 2010 » et « 200 additional » ne figurent plus ; Whang et Ryder est en fiche (`whang-1990`).
- **Utile et absent de `main`** : la grille de lecture de langue (`language-research.md`, quatre articles de 2026), les signalements `LANG-RMG-01` à `03` (titres de révélation, martèlement, métaphores), la réserve de Workinger sur les tests érythrocytaires (`REF-RMG-08`), l'inventaire de 117 pages (dont celles hors `_rights`), et les extraits longs du cahier de sources. Rien n'a été fusionné.
- Non comparé ligne à ligne : les 577 lignes du dossier pilote ont été lues en partie (REF-MGS-01 à 09).
