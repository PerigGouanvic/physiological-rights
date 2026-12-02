# Brief de reprise : vérification des références (déposé le 2 décembre 2026)

Tu reprends le chantier de vérification des références de physiological-rights.org, interrompu le 19 novembre 2026, parce que le serveur où il tournait est hors service. Tu travailles sur le portable de Perig, sans lui, toute la nuit.

## Avant toute chose, lis dans cet ordre

1. `CLAUDE.md`
2. `_audit/verification/ETAT.md`, qui donne le bilan et la suite et qui est ton point d'entrée
3. `_audit/AUDIT-CHARTER.md`
4. `_audit/verification/magnesium.md`, un exemple de dossier terminé

## Différences avec le serveur

- Les chemins `~/prbuild/` et la build Docker n'existent pas ici. Vérifie le rendu par un build Jekyll local seulement s'il est déjà installé. Sinon, note dans `ETAT.md` que le rendu n'a pas été vérifié.
- Les textes déjà téléchargés pour le folate (`kb/sources/texts/`, exclu de Git) sont perdus. Retélécharge-les avec `scripts/fetch_source.py` ou `scripts/auto_cite.py --fetch`.
- La base KB et les outils MCP `kb_*` ne sont pas sur ce portable. Travaille sans eux.

## Tâche

Reprends la suite dans l'ordre d'`ETAT.md`, en commençant par `_rights/folate.md`. La page a 73 notes, et ses références suspectes sont déjà signalées dans `ETAT.md`. Applique la même méthode que pour les fiches terminées : pop-ups de sources avec extraits mot pour mot, corrections tirées des sources primaires, et retrait de ce qui ne peut pas être vérifié. Quand le folate est fini, passe à la page suivante de la liste, et ainsi de suite.

## Règles

- Une page à la fois. Après chaque page, fais un commit et un push sur `main`, puis mets à jour `ETAT.md` (ce qui est fait, ce qui reste, les blocages) pour qu'une autre séance puisse reprendre sans toi.
- Une erreur de fait se corrige directement. Un changement de sens ou de portée ne s'applique pas : il va dans une liste numérotée de décisions pour Perig, dans le dossier de la page.
- N'écris aucun tiret long « — ».
- Ne pose pas de questions, car Perig dort. Si une décision ne peut pas être prise, note-la et passe à la suite.
- Si la limite d'usage est atteinte, ne fais rien de spécial : la séance reprendra seule après la réinitialisation.
- Au matin, Perig lira en premier `ETAT.md` et les listes de décisions.
