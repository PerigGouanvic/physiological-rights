---
title: "Vitamine D : vérification du rapport Kagi du 2026-12-10"
status: internal
created: 2026-12-10
---

# Vérification du rapport Kagi (2026-12-10)

Rapport brut : `kagi-rapport-2026-12-10.md`. Rien de ce qu'il contient n'entre dans une page publiée avant d'avoir été relu dans la source elle-même, comme ci-dessous.

## Lu dans la source et versé dans `_sources/`

| Source | Fiche | Ce qui est vérifié |
|---|---|---|
| Heaney 2014, *Nutrition Reviews* (PDF éditeur) | `heaney-2014` | Les cinq règles pour un essai et les six pour une méta-analyse, mot pour mot. Kagi les donnait « NOT FOUND ». |
| HAS 2013, rapport « Utilité clinique du dosage de la vitamine D » (95 p.) | `has-2013` | Citations Kagi exactes. En plus : 8,1 millions de dosages en 2012 (144 M€), volume multiplié par 10 depuis 2005 ; toxicité « peu probable » sous 10 000 UI/j (d'après l'IOM) ; aucune donnée comparant supplémentation avec ou sans dosage ; chutes : effet « indépendamment de la concentration initiale », pas de dosage systématique pour débuter ; en institution, supplémentation « pragmatique, sans dosage préalable ». |
| HAS 2014, avis n° 2014.0056 et référentiel CNAMTS annexé | `has-2014-referentiel` | Voir la mise en garde ci-dessous. |
| ENNS, Vernay et al., BEH 2012 | `vernay-2012` | Citations Kagi exactes (80,1 %, 42,5 %, 4,8 %). En plus : le résumé anglais des auteurs ; le déficit sévère est 10,7 fois plus fréquent chez les adultes nés hors d'Europe ; la conclusion mise sur l'activité physique, pas sur la supplémentation. |

**Mise en garde sur le référentiel de 2014.** L'annexe publiée par la HAS est le projet de la CNAMTS, avec les corrections de la HAS en marques de révision. Kagi a cité le texte d'avant correction pour la phrase sur la NABM, sans le signaler. La fiche donne le texte corrigé, transcrit d'après l'image de la page. Deux phrases comptent pour la réplique au Journal des Femmes :
- « il semble peu probable d'observer des signes de toxicité avec des apports journaliers inférieurs à 10 000 UI » (texte de la CNAMTS, non modifié par la HAS) ;
- « Une supplémentation en vitamine D peut ainsi être instaurée et suivie sans dosage de la vitamine D » (ajout de la HAS elle-même).

Attention à la portée : la HAS dit « sans dosage », pas « sans avis médical ». La version finale du référentiel diffusée par l'Assurance maladie (ameli) n'a pas été lue.

## Bloqué : à demander à Perig

Ces sites renvoient une page anti-robot (Cloudflare, CrowdSec). On ne contourne pas.

- **Légifrance** : arrêté du 11 octobre 2001 (lait, produits laitiers frais) ; arrêté du 9 mai 2006, annexe III (dose maximale dans les compléments) et ses versions successives.
- **ANSES** : la page « Vitamine D : pourquoi et comment assurer un apport suffisant ? » (RNP de 15 µg/j, apport INCA 3 de 3,1 µg/j), ou mieux l'avis et le rapport INCA 3.
- **HAS** : le communiqué du 30 octobre 2013 (page web ; les PDF, eux, passent).

## Déjà réglé chez nous alors que Kagi le donnait « NOT FOUND »

Veugelers et Ekwaru 2014 (`veugelers-2014`), Heaney 2015 (`heaney-2015`), Hyppönen 2001 complet (`hypponen-2001`), Schlingmann 2011 et le mécanisme CYP24A1 (`schlingmann-2011`). Nielson 2016 est téléchargé mais pas encore lu.

## Nouvelles pistes à vérifier avant usage

- Pilz et al. 2026, *Nutrients* 18(9):1472, PMID 42124073 : critique de Demay 2024.
- Jääskeläinen et al. 2017, *AJCN*, PMID 28490516 : Finlande, 25(OH)D moyenne de 48 à 65 nmol/L après l'enrichissement de 2003.
- Amon et al. 2022, *Nutrients* (protocole Coimbra, 319 patients) ; Lemke et al. 2021 (cas de toxicité).
- Gominak et Stumpf 2012 (PMID 22583560) ; Gominak 2016 (PMID 27515213).
- GrassrootsHealth, « Scientists' Call to D*action » (cible 40-60 ng/mL, 48 signataires dans la révision de 2015).
- Holick 2015, *Mayo Clin Proc* : apports de 1 500 à 1 725 UI/j dans l'épisode britannique, lu par Kagi en extrait seulement.

## Élargir au-delà de la France : Québec, Canada, Afrique francophone

La francophonie ne se réduit pas à la France. Sondage PubMed du 2026-12-10, par affiliation des auteurs, sur « vitamin D », « 25-hydroxyvitamin D » ou « rickets » dans le titre ou le résumé. C'est grossier : « Guinea » attrape la Guinée-Bissau, « Niger » une partie du Nigeria. Les noms ci-dessous sont des pistes, pas des référents validés.

| Zone | Articles | Auteurs les plus fréquents (premier ou dernier auteur) |
|---|---|---|
| Québec / Montréal | 677 / 810 | White JH, Weiler HA, Richards JB, Goltzman D, Ducharme FM, Manousaki D |
| Sherbrooke, Laval | 67, 52 | Fraser WD ; Morisset AS, Gagnon C |
| Tunisie | 129 | Kaabachi N, Hamzaoui K, Feki M |
| Maroc | 80 | Hajjaj-Hassouni N, El Maghraoui A |
| Algérie | 45 | Aribi M, Touil-Boukoffa C, Bennouar S |
| Afrique subsaharienne francophone | 2 à 14 par pays | Rien de structuré. Mogire RM et Atkinson SH (Kenya) reviennent pour l'Afrique en général. |

À faire : une passe Kagi dédiée, avec ces questions.
- Les politiques canadienne et québécoise : enrichissement obligatoire du lait et de la margarine, recommandations de Santé Canada et de l'INSPQ, statut mesuré par l'Enquête canadienne sur les mesures de la santé.
- Le paradoxe du soleil au Maghreb et en Afrique de l'Ouest et centrale : rachitisme, vêtements, urbanisation, peau foncée.
- Les revues francophones africaines.
- Le déficit sévère chez les adultes nés hors d'Europe (ENNS : ORa 10,7 ; le résumé ne précise pas les régions de naissance).

Décision de Perig (2026-12-10) : la francophonie, et plus largement la localisation, relèvent d'un plan à plus long terme pour toute la ressource. Rien de cette section n'est à intégrer dans la fiche vitamine D pour l'instant.
