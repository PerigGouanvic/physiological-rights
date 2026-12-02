# Brief de reprise : vérification des références (déposé le 2 décembre 2026)

Tu reprends le chantier de vérification des références de physiological-rights.org, interrompu le 19 novembre 2026, parce que le serveur où il tournait est hors service. Tu travailles sur le portable de Perig, sans lui, toute la nuit.

## Étape 0 : préparer la nuit, pendant que Perig est encore là

Perig va dormir et ne répondra à rien. Tout ce qui demanderait son intervention pendant la nuit doit être réglé maintenant, avec lui. Vérifie chacun des points suivants et règle-le, puis fais-lui un compte rendu court.

1. **La reprise après la limite d'usage.** Elle exige Claude Code 2.1.234 ou plus récent (vérifie avec `claude --version`). Le réglage « Continue automatically at usage limit » doit être actif dans `/config`, ou la clé `"autoContinueAtUsageLimit": true` doit figurer dans `~/.claude/settings.json`. Ce réglage n'est lu que dans les réglages utilisateur : s'il apparaît dans `.claude/settings.json` ou `settings.local.json` de ce projet, il peut désactiver la reprise, alors vérifie-les. La reprise est perdue dans plusieurs cas : si le terminal est fermé, si le portable dort plus de 30 minutes au moment de la réinitialisation, ou si la limite est atteinte plus de deux fois de suite. Elle ne fonctionne pas non plus pour la limite hebdomadaire. Si la version est trop ancienne, propose la mise à jour à Perig avant de commencer.
2. **Les autorisations.** Pendant la nuit, aucune commande ne doit attendre une approbation. Repère toutes les commandes dont tu auras besoin : `python3 scripts/...`, `git add`, `git commit`, `git push`, `git pull`, le téléchargement des sources, et un build Jekyll s'il y en a un. Ajoute-les aux règles `allow` de `.claude/settings.local.json`, ou choisis avec Perig un mode de permissions adéquat. Fais-le approuver maintenant, puis teste une commande de chaque sorte (un `fetch_source.py` et un commit suivi d'un push) pour confirmer que plus rien ne bloque.
3. **La veille du portable (Linux Mint).** Regarde les réglages d'alimentation (`gsettings` pour Cinnamon, ou `systemd-inhibit`) et empêche la mise en veille et la suspension pendant la nuit, par exemple avec un `systemd-inhibit --what=sleep:idle` lancé en arrière-plan avec `nohup` pour une dizaine d'heures. Vérifie aussi que le portable est branché sur le secteur, et préviens Perig sinon.
4. **Le terminal.** Rappelle à Perig de ne pas fermer le terminal ni la session graphique.
5. **Les ressources.** Vérifie qu'il reste assez d'espace disque pour les textes téléchargés et que l'accès au réseau (PubMed, PMC, doi.org) fonctionne.

Ne commence la tâche qu'après ce compte rendu.

## Ensuite, lis dans cet ordre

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

## Si tu finis la liste d'ETAT.md avant le matin

La liste couvre tout le site (`_did-you-know/`, `_critique/`, `_editorials/`, `_definitions/`) et devrait suffire. Si tu l'épuises, ou si toutes les pages qui restent sont bloquées, enchaîne sur les tâches suivantes, dans cet ordre. Chacune donne un rapport dans `_audit/verification/` et ne modifie pas le sens des pages.

1. **Liens PubMed et DOI sur tout le site.** Lance `scripts/check_pmids.py` sur l'ensemble des collections. Corrige les identifiants qui pointent vers une autre publication quand la bonne se retrouve sans ambiguïté, et liste les autres.
2. **Rapprochement avec la branche `audit/references-2026-11`** (la tentative du 13 novembre, faite avec Perplexity, jamais fusionnée). Compare son registre `_audit/references/pages.md`, ses dossiers `pages/` et `bibliography.csl.json` avec ce qui a été fait sur `main` depuis. Liste ce qu'elle contient d'utile qui manque à `main`, sans la fusionner.
3. **Chiffres sans source.** Dans les pages déjà vérifiées et dans `where-to-start/`, `faq/` et `index.md`, relève tout chiffre de prévalence, de dose ou de seuil qui n'ouvre pas de source, ainsi que les écarts entre pages pour un même chiffre. Exemple déjà connu : Vitamin E donne 84 % dans le résumé et 93 % dans le tableau.
4. **Sections 2 et 3 de `AUDIT-CHARTER.md`.** Fais l'inventaire par grep et lecture : tirets longs, « this site », statut et dates incohérents dans les en-têtes des pages, pages de `_rights/` qui ne renvoient pas à `_definitions/physiological-rights.md`, et glissements de l'association vers la causalité dans les tableaux de conditions associées. C'est un inventaire seulement : pas de correction.
5. **Sécurité des fiches de `_rights/`.** Pour chaque fiche, vérifie si les contre-indications, les interactions et les seuils de toxicité sont mentionnés et sourcés (par exemple l'hyperkaliémie et l'insuffisance rénale pour le potassium). Liste les manques avec des sources lues, sans réécrire les pages.

## Règles

- Une page à la fois. Après chaque page, fais un commit et un push sur `main`, puis mets à jour `ETAT.md` (ce qui est fait, ce qui reste, les blocages) pour qu'une autre séance puisse reprendre sans toi.
- Une erreur de fait se corrige directement. Un changement de sens ou de portée ne s'applique pas : il va dans une liste numérotée de décisions pour Perig, dans le dossier de la page.
- N'écris aucun tiret long « — ».
- Après l'étape 0, ne pose plus de questions, car Perig dort. Si une décision ne peut pas être prise, note-la et passe à la suite.
- Si la limite d'usage est atteinte, ne fais rien de spécial : la séance reprendra seule après la réinitialisation.
- Au matin, Perig lira en premier `ETAT.md` et les listes de décisions.
