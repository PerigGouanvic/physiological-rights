# Deux langues, un seul texte : le protocole

Écrit le 25 décembre 2026. Le site change sans arrêt, donc la traduction n'attend pas qu'il soit fini. Ce qui compte, c'est qu'un changement fait dans une langue arrive dans l'autre.

## 1. Le principe

1. **Aucune des deux langues n'est l'original.** Une correction peut naître en français ou en anglais. En pratique, elle naîtra surtout en français : le site a été écrit en anglais parce que ses lecteurs sont surtout anglophones, mais c'est en français que Perig écrit avec sa propre voix et corrige le plus facilement la structure de ses arguments (Perig, 25 décembre 2026).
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

## 2 bis. Quand Perig retravaille un argument en français

1. **Le français bouge librement** : paragraphes déplacés, fondus, coupés, ajoutés. La correspondance bloc par bloc se rétablit après, pas pendant. Ne pas l'interrompre avec l'anglais.
2. **Quand la structure tient**, refaire la même en anglais. `voir` dit quels blocs ont été déplacés : les déplacer aussi, sans les retraduire, pour garder l'anglais déjà revu.
3. **Relire l'anglais en entier** après une restructuration, pas seulement les blocs touchés : les transitions (« this », « the same », « as above ») cassent quand l'ordre change.
4. **L'anglais suit la pensée, pas la phrase.** Il doit se lire comme écrit en anglais (`notes/revision/guide-revision.md`).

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
3. Un changement dans le glossaire ou dans une fiche de source, tant que ces pages n'existent qu'en anglais.

## 6. État et suite

1. **Page d'essai** : *Les limites éthiques des essais contrôlés randomisés*, remise d'accord avec l'anglais du 25 décembre. Elle est dans `fr/editorials/`, avec `published: false`. Perig ne l'a pas relue.
2. **Ordre des pages** : commencer par celles dont Perig veut retravailler l'argument, puisque le français sert à cela. À défaut, **premier lot proposé** : *Rights-Based Medicine*, *Deficiency, Function by Function*, *God Does Not Fund Research*, *The Tragedy of Diagnosis* (français du 27 novembre dans le journal, à remettre à jour), *The Textbook Body*. *Deficiency as a Rights Violation* suit, avec sa version de `_audit/archive/`.
3. **Avant la première publication** : le cadre de la page en français (menu, « On this page », tiroirs de source et de glossaire), et une page d'accueil française.
4. **Plus tard** : les entrées de glossaire en français, et les noms français des marqueurs dans les tableaux de concentration (`names:`), nécessaires aux pages qui en citent plusieurs.

## 7. À trancher par Perig

1. Publier les pages françaises au fur et à mesure avec la mention « traduction pas encore relue », ou attendre sa lecture pour chacune ? Avis de Claude, changé le 25 décembre : attendre. Le français est la langue où la voix de Perig s'entend, une version qu'il n'a pas relue ne devrait pas y parler à sa place.
2. Une tâche programmée qui lance l'outil chaque jour et porte les écarts, pour les changements faits à la main entre deux séances ?
