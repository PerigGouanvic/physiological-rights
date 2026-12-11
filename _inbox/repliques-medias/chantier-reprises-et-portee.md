# Chantier : reprises et portée de chaque article répliqué

Ouvert le 11 décembre 2026. Pas d'échéance.

## L'idée

Chaque réplique se termine par l'inventaire de **tous les endroits où l'article fautif a été publié**, et par une **estimation du nombre de personnes qu'il a pu toucher**. La réplique cesse d'être une course contre l'actualité (répondre en 48 heures) et devient une **chronique de la désinformation** : un relevé durable de ce qui a circulé, où, et auprès de combien de gens.

Selon Perig, c'est une contribution éditoriale majeure. Les réfutations nomment rarement toute la diffusion d'un article, et presque jamais sa portée chiffrée.

## 1. Tableau des reprises

- En fin de réplique (bandeau ou tableau).
- Colonnes : média, pays, date, titre tel que publié, lien, copie archivée (Wayback Machine ou autre). Les pages syndiquées disparaissent : l'archive garde la preuve.
- Les données vivent dans l'en-tête de la page (`reprises:`), et un modèle commun (`_includes/`) affiche le tableau et calcule les totaux. Ajouter une reprise = ajouter une ligne, sans toucher au texte.
- Référencement : les titres exacts de chaque reprise correspondent à ce que les gens cherchent après avoir lu l'article.
- Liens sortants en `rel="nofollow"` : ne pas transmettre de crédit de référencement aux articles réfutés.
- Chaque reprise est **vérifiée sur pièce** (page lue, crédit de l'agence, texte identique ou retitré). Une reprise repérée seulement par moteur de recherche est marquée comme telle.

## 2. Estimation de la portée

Le point délicat. Un chiffre gonflé serait la première cible des contradicteurs : méthode exposée, prudente, sourcée.

- Aucune donnée publique ne donne les lecteurs d'un article. On estime par des indicateurs indirects.
- Deux chiffres distincts :
  - **audience potentielle** : audience mensuelle cumulée des médias qui ont publié l'article, chaque chiffre avec sa source et sa date ;
  - **lecteurs probables** : une fourchette, obtenue en appliquant une part de lecture à cette audience, avec hypothèse basse et haute écrites en clair.
- Une **note de méthode** unique (page du site), commune à toutes les répliques, à laquelle chacune renvoie.
- Sources d'audience à évaluer : estimations commerciales (Similarweb, Comscore), données publiées par les médias eux-mêmes, mesures officielles (Alliance pour les chiffres de la presse et des médias en France, Vividata ou Numeris au Canada, etc.). Voir ce qui est accessible et citable.

## 3. Infographie

Un gabarit graphique réutilisable, chiffre en gros. Exemple de forme (le chiffre est fictif) :

> **4 millions**
> de lecteurs par mois cumulés pour les médias qui ont publié cet article

La formulation doit dire ce que mesure le chiffre (audience des médias, indicateur indirect) et non « 4 millions de personnes ont lu l'article ». La fourchette de lecteurs probables peut figurer en second chiffre, plus petit.

**Globe** (idée de Perig) : un globe terrestre qui place chaque média qui a publié l'article, avec un cercle proportionnel à son audience. Points de méthode :
- la **surface** du cercle est proportionnelle à l'audience, pas le rayon (sinon les gros médias paraissent démesurés) ;
- sur le site, un globe en projection orthographique (SVG, D3) qu'on peut faire tourner ; pour les réseaux, une image fixe centrée sur la zone principale ;
- le globe se dessine à partir des mêmes données `reprises:` que le tableau (coordonnées de la ville du média, audience, source).

Usages : en tête ou en fin de réplique, et comme image de partage sur les réseaux le jour où Perig décidera de publier.

## Premiers pas

1. Magnésium : vérifier sur pièce les reprises repérées dans `noovo-2026-12-09-magnesium-sommeil/reprises-ap.md` (il faut l'original AP et quelques pages de reprises, inaccessibles depuis la session de travail).
2. Vitamine D : chercher les reprises de l'article du *Journal des Femmes* (sites du même groupe, MSN, agrégateurs).
3. Rédiger la note de méthode, puis le modèle `_includes/` et l'infographie.

## Contexte

Perig ne souhaite pas se rendre public dans l'immédiat. Les répliques restent en ligne et ne trouvent leurs lecteurs que par la recherche. Ce chantier se prépare comme si la publication sur les réseaux allait suivre, sans date.
