# Deux langues, un seul texte : le protocole

Écrit le 25 décembre 2026. Le site change sans arrêt, donc la traduction n'attend pas qu'il soit fini. Ce qui compte, c'est qu'un changement fait dans une langue arrive dans l'autre.

## 1. Le principe

1. **Aucune des deux langues n'est l'original.** L'anglais et le français sont deux points de départ valables, pour une page comme pour une correction. Il n'y a pas de politique linguistique pour la création (Perig, 25 décembre 2026).
2. **Une page traduite ne prend jamais de retard.** Un changement dans une langue se porte dans l'autre au cours de la même séance, et dans le même commit.
3. **Une page pas encore traduite ne bloque rien.** On la traduit quand son tour vient, dans l'état où elle est.
4. **Les deux pages se répondent bloc par bloc** : un paragraphe, un intertitre, une puce, une ligne de tableau ou une figure en face de l'autre. À l'intérieur d'un paragraphe, les phrases sont libres : on peut en fondre, en couper, en changer l'ordre.

## 2. En pratique, pour Claude

L'outil est `scripts/traduction.py`. Il ne demande rien à installer. `<page>` s'écrit `editorials/ethical-limits-of-rcts`.

1. **En début de séance, si on touche aux pages du site** : `python3 scripts/traduction.py`. Il liste les pages où une langue a bougé sans l'autre, y compris les changements faits à la main sur GitHub. Les porter d'abord.
2. **Pour voir un écart** : `python3 scripts/traduction.py voir <page>`. Il montre le changement mot à mot et le bloc en face.
3. **Pour porter un changement** : retoucher seulement le bloc en face, sans retraduire la page. Ce que Perig a écrit ou corrigé reste tel quel.
4. **Pour déclarer l'accord** : `python3 scripts/traduction.py valider <page>`. L'outil refuse si :
   - 4a. les chiffres, les appels de source, les termes du glossaire ou les liens diffèrent ;
   - 4b. les blocs ne se répondent plus ;
   - 4c. un bloc a changé dans une langue et pas dans l'autre.
5. **Si l'écart est voulu**, le dire : `--motif 7 "nuance de style, déjà rendue en français"`. Le numéro est celui du bloc. Un écart de contenu justifié reste noté dans l'état de la page, et il redevient à justifier si le bloc change.
6. **Commit** : les deux pages et le fichier d'état (`notes/traduction/etat/`) ensemble.
7. **Pour créer la page qui manque** : `python3 scripts/traduction.py nouveau <page>`.
   - 7a. La page existe en anglais : il prépare la française, non publiée, avec les ancres anglaises.
   - 7b. La page existe en français : il prépare l'anglaise, non publiée.
   - 7c. Elle n'existe dans aucune langue : il ouvre une page française vide. L'adresse reste en anglais, elle est commune aux deux langues.

## 2 bis. Quand une page est restructurée dans une langue

1. **La page bouge librement** : paragraphes déplacés, fondus, coupés, ajoutés. La correspondance bloc par bloc se rétablit après, pas pendant.
2. **Quand la structure tient**, refaire la même dans l'autre langue. `voir` dit quels blocs ont été déplacés : les déplacer aussi, sans les retraduire, pour garder le texte déjà revu.
3. **Relire l'autre page en entier** après une restructuration, pas seulement les blocs touchés : les transitions (« this », « as above », « de même », « ci-dessus ») cassent quand l'ordre change.
4. **Chaque langue suit la pensée, pas la phrase de l'autre.** La page doit se lire comme écrite dans sa langue (`notes/revision/guide-revision.md`).

Dans une correction en série sur tout le site, porter les blocs touchés des pages traduites avant de passer au lot suivant.

## 3. Ce qui se porte, et ce qui ne se porte pas

1. **Toujours, sans demander** : un chiffre, une source, un lien, une citation, une erreur de fait, une phrase retirée ou ajoutée, une nuance de sens.
2. **À adapter** : un exemple local, un jeu de mots, une étymologie, un argument tiré du droit d'un pays. Le bloc en face existe, il ne dit pas forcément la même chose. Le justifier par un motif si l'outil le signale.
3. **Pas forcément** : un tic corrigé, une virgule, un rythme. Se demander quand même si l'autre langue y gagne, puis valider avec un motif.
4. **À Perig** : quand les deux langues ont changé le même bloc dans des sens différents, ou quand porter le changement ferait dire autre chose à la page.

## 4. Règles d'écriture de la page française

1. **Liens internes** : écrire l'adresse anglaise (`/critique/otherwise-healthy/`). Le gabarit la remplace par la page française dès qu'elle est publiée, et prend son titre dans les « pages liées ».
2. **Intertitres** : garder l'ancre anglaise, `## Le problème du groupe placebo {#the-placebo-group-problem}`.
3. **Nombres** : 4 700 mg, 97,6 %, 1,5 milliard. Un nombre écrit en chiffres l'est dans les deux langues, sinon l'outil ne peut pas le contrôler.
4. **Textes officiels** : citer la version française officielle (Pacte, Observations générales, droit européen), jamais une retraduction.
5. **Sources** : mêmes appels, mêmes extraits. Les extraits restent dans la langue de l'article.
6. **Vocabulaire** : `notes/traduction/LEXIQUE.md`. **Style** : `notes/revision/guide-revision.md` et `notes/revision/decisions-style.md`.

## 5. Ce que l'outil ne voit pas

1. Un contresens, ou une nuance perdue, si les chiffres et les sources concordent.
2. Un nombre écrit en lettres (« four in ten »).
3. Un changement dans `_data/` (menus, veille) : ces fichiers portent les deux langues ensemble, à tenir à la main. Dans les fiches de source (`_sources/`), les extraits restent dans la langue de l'article, mais le commentaire a ses deux langues, `note` et `note_fr`, à changer ensemble.
4. Un schéma français dont le texte déborde de son cadre : le regarder à l'écran après l'avoir touché.

## 6. État et suite

1. **Fait le 25 décembre 2026** : tout le site est en français, glossaire, Courants, Ressources, annexes et mentions légales compris. Seule la page d'essai `ask/` n'a pas de version française. Perig avait constaté que ce qui bloquait la relecture intégrale de son site, c'était l'absence de traduction (25 décembre 2026).
2. **La suite** : le site change tous les jours, donc une page neuve naît dans une langue et l'autre suit au cours de la même séance.
3. **Publication** : au fur et à mesure, sans relecture préalable et sans mention « pas encore relue » (tranché par Perig le 25 décembre 2026). Ce que Perig corrige ensuite se porte dans l'autre langue.
4. **Le cadre** (menus, tiroirs, recherche) est en français depuis le 25 décembre : ses mots sont dans `_data/ui.yml`. Sur une page française, un lien vers une page pas encore traduite porte la marque « (en) », qui disparaît d'elle-même quand la page française est publiée.
5. **Titres** : `notes/traduction/titres.txt` fixe le titre français de chaque page avant sa traduction, pour que les renvois ne changent pas.
6. **Retenue** : *La carence, violation de droit* est traduite mais non publiée, en attendant la décision 116 de `notes/revision/A-DECIDER.md` (une phrase attribuée à une personne réelle, à vérifier).
7. **Cas particuliers** :
   - 7a. *Glossaire* : `fr/glossary/<slug>.md`, gabarit `term` ; `kicker`, `short` et `groups` se traduisent dans l'en-tête, et l'outil les compare.
   - 7b. *Allocution de Jean Mayer* (`resources/01f26f96`) : le texte est né en français et s'imprime dans la page anglaise à côté de sa traduction. L'outil compare la page française à cet original, pas à la traduction.
   - 7c. *Annexes de Terra incognita* : les listes de titres ne se traduisent pas. Quand une liste anglaise change, lancer `python3 scripts/annexes_fr.py`, qui refait la française, puis valider.
8. **Textes officiels français** : les Observations générales sont dans la bibliothèque numérique de l'ONU (no 12 : https://digitallibrary.un.org/record/1491194 ; no 14 : https://digitallibrary.un.org/record/425041, fichiers en -FR.pdf), comme le rapport A/78/185 sur l'alimentation et le droit à la santé (https://digitallibrary.un.org/record/4019492). Vérifier chaque citation mot pour mot, la mémoire se trompe.

Pour savoir où on en est : `python3 scripts/traduction.py`.

## 7. À trancher par Perig

1. Une tâche programmée qui lance l'outil chaque jour et porte les écarts, pour les changements faits à la main entre deux séances ?
