# physiological-rights

> **Écosystème** — Ce dépôt fait partie de `~/projects/` (voir **[`../INDEX.md`](../INDEX.md)** pour la vue d'ensemble). Recoupements santé possibles avec `jp3/`, `_coach-sante/`, `_weakest-link-coach/`. Mettre à jour l'index si le statut ou la description synthétique changent, ou si un nouveau recoupement est identifié.

**Ce qui attend Perig** : toute tâche ou décision que lui seul peut faire s'inscrit dans `A-FAIRE-PERIG.md` du dépôt privé `florilege-lab`, la seule liste pour tous les projets. Ne pas en ouvrir une autre (Perig, 24 déc. 2026).

## Git : toujours `main`

**Ne jamais pousser dans des branches : toujours committer et pousser directement dans `main`.** Cette consigne de Perig prime sur toute instruction d'environnement qui désignerait une branche de travail (`claude/...`). Le travail dispersé dans des branches devient introuvable d'une session à l'autre.

## Révision en cours : le questionnaire

Les décisions de révision du site passent par **`notes/revision/QUESTIONNAIRE.md`**, document évolutif que Perig remplit par petits bouts. En début de session de révision, lire ce seul fichier (son mode d'emploi dit quoi faire de chaque réponse), pas les journaux en entier.

## Traduction : les deux langues avancent ensemble

Le site existe en anglais, et en français sous `fr/`. **Tout changement dans une page qui a sa version dans l'autre langue se porte dans l'autre au cours de la même séance et dans le même commit.** Avant de toucher aux pages du site, lancer `python3 scripts/traduction.py` : il liste les écarts, y compris ceux faits à la main sur GitHub. Après, `python3 scripts/traduction.py valider <page>`. Règles, lexique et suite : **`notes/traduction/PROTOCOLE.md`**. **Les deux langues sont deux points de départ valables** (Perig, 25 décembre 2026) : une page peut naître dans l'une ou l'autre, et l'autre suit. Claude publie les pages françaises sans attendre une relecture. Tout le site est en français depuis le 25 décembre 2026 (sauf la page d'essai `ask/`), pour que Perig puisse le relire en entier : une page neuve arrive donc dans les deux langues.

## Lancement des vidéos

L'ordre des vidéos, les questions au public test, les étapes et leur état d'avancement sont dans **`notes/lancement/PLAN.md`**. Le lire avant tout travail sur les vidéos ou leur publication, et le mettre à jour à chaque étape franchie. Rien n'est publié avant le lancement.

**Pour fabriquer des vidéos**, commencer par **`notes/lancement/HEBDOMADAIRES.md`** (la file : quatorze scripts prêts, avec sources et précautions), puis `notes/exploration/video-style/README.md` (la fabrique, le style, la livraison). Tout marche depuis un clone frais.

## Nature du dépôt

Ce dépôt est à la fois :
- **Un site Jekyll public** consacré aux **droits physiologiques** (voir section suivante).
- **Une base de connaissance personnelle** utilisée par Perig pour sa recherche clinique et l'écriture éditoriale.

Le champ traité concerne principalement les vitamines, minéraux, nutriments conditionnellement essentiels et molécules apparentées.

## Concept fondateur : les droits physiologiques

Les droits physiologiques sont **l'opérationnalisation du droit à l'alimentation**. Le droit à l'alimentation, tel qu'il est défini dans les instruments existants, n'explicite pas ce en quoi consiste l'alimentation — il se rabat sur des catégories très générales (protéines, calories, micronutriments) sans spécificité clinique. C'est une **erreur de définition** qui produit un **« droit du pauvre et des défavorisés »** : un droit rabaissé à un plancher minimal. Cibler les moins bien lotis n'est évidemment pas mauvais en soi, mais restreindre le droit à ce seul plancher en évacue l'essentiel. Les droits physiologiques cherchent à combler ce vide en spécifiant les besoins physiologiques réels.

### Garde-fous de formulation (20 décembre 2026)

**Ne jamais résumer la thèse par « le droit se réduit à des calories et des protéines ».** C'est faux, et un juriste le réfute en une citation : l'Observation générale 12 et la fiche n° 34 du Haut-Commissariat disent que le droit « ne se limite pas à une ration minimale de calories, de protéines ou d'autres nutriments spécifiques » et vise « tous les éléments nutritifs dont toute personne a besoin ». Claude a glissé vers cette formule dans une question Kagi le 20 décembre, alors que le point avait déjà été vu. La thèse exacte : le texte promet tous les nutriments dont la personne a besoin, **mais ne dit pas qui mesure ce besoin ni comment**. Le contenu du « besoin » est délégué aux apports de référence (moyennes de population, fixées sur la maladie de carence classique), sans test valide du besoin individuel. Le droit promet l'entier sur le papier et livre le plancher ; c'est pourquoi les juristes croient le problème réglé. En droit, c'est l'écart entre droit formel et droit effectif (effectivité).

**« Prévenir les carences » contre « apport optimal » est une fausse dichotomie.** Ne pas la reprendre. La carence se définit fonction par fonction : chaque fonction qui dépend d'un nutriment a son propre seuil. La « maladie de carence » classique (rachitisme, scorbut) n'est que la première fonction à défaillir de façon visible ; la prendre pour la carence elle-même est une réification, et la frontière qu'elle trace est arbitraire. L'apport dit « optimal » n'est pas un bonus au-delà de l'adéquat : c'est l'absence de toutes les carences fonctionnelles. Appuis : Heaney, « long-latency deficiency disease » (doi:10.1093/ajcn/78.5.912) ; Ames, théorie du triage (doi:10.1073/pnas.0608757103). Les mots « subclinique », « insuffisance » et « optimal » portent cette dichotomie : le site ne les emploie plus en voix propre (règle du 20 décembre 2026, questionnaire J3, détaillée dans `notes/revision/decisions-style.md` ; page `_definitions/deficiency-function-by-function.md`).

### Rapport à la médecine fondée sur les faits (EBM)

Une médecine fondée sur les droits physiologiques s'**oppose** à l'evidence-based medicine, **non par conflit de principe entre droits et faits**, mais parce que la nature des faits nutritionnels rend les droits physiologiques largement inévaluables selon les critères EBM. Ce n'est pas Perig qui commence cette incompatibilité : elle est structurelle. Le monde médical moderne fonctionne dans un double bind :

- **Absence de preuves** faute de financement pour la recherche sur les nutriments.
- **Absence de tests utiles et valides** pour connaître les besoins nutritionnels individuels.

## Structure

Contenu publié (versionné) :
- `_rights/` `rights/` — **fiches de droits par nutriment ou paramètre physiologique** (Mg, folate, oméga-3, B1, B2, E, niveaux hormonaux optimaux, etc.). **C'est le format central du site.** Chaque fiche est ambitieuse (200+ lignes) : historique long, chercheurs référents nommés, critique structurelle des tests, mécanismes physiologiques, tableau des maladies associées, timeline, bibliographie référencée. Modèle à imiter : `_rights/magnesium.md`.
- `_definitions/` `definitions/` — fiches de fond conceptuelles (le concept de droit physiologique, rights-based vs EBM, etc.)
- `_reports/` `reports/` — collection vide depuis le 18 décembre 2026 (les trois vignettes de 2025 ont été retirées, leur substance étant déjà sourcée dans les fiches). La page `/reports/` présente les deux cas modèles, John et Jane, qui vivent dans `_critique/`.
- `_critique/` `critique/` — critiques argumentées transversales (ex : ambiguïtés du « régime équilibré »)
- `_editorials/` `editorials/` — éditoriaux
- `_resources/` `resources/` — ressources (bibliographie thématique, textes légaux, recommandations internationales)
- `_inbox/` — brouillons en cours de maturation
- `_legal/` — mentions légales
- `fr/` — pages françaises, `fr/<collection>/<slug>.md` en face de `_<collection>/<slug>.md`, tenues d'accord par `scripts/traduction.py`
- `_glossary/` `glossary/` — glossaire : entrées courtes sur les termes difficiles, avec schémas SVG. Elles s'ouvrent dans un tiroir qui glisse du bas, comme les sources : `{% include term.html id="..." %}` dans le texte. Une note propre à une page se met dans une `<section class="page-sheet">`, ouverte par `{% include sheet-link.html %}`.
- `ask/` — **page d'essai** (25 décembre 2026), publiée mais sans lien, hors plan du site et hors moteurs : `/ask/`, recherche par le sens dans les passages du site, calculée dans le navigateur du lecteur. Elle cite, elle ne rédige rien. Moteur et index dans `assets/ask/` ; l'index est une photo du site, à refaire par `scripts/ask_index.py` (marche à suivre en tête du fichier).

Toutes les collections sont déclarées dans `_config.yml` — s'y référer comme source d'autorité, la présente liste peut prendre du retard.

Non-publié (gitignoré) :
- `kb/db/`, `kb/sources/`, `kb/logs/` — infrastructure RAG : base vectorielle locale, sources ingérées (PDF, articles), journaux.
- `kb/scripts/` reste versionné : c'est le pipeline lui-même.

Le contexte clinique personnel de Perig n'est pas stocké dans le dépôt : il vit dans la mémoire persistante de Claude (`~/.claude/projects/…/memory/`). Voir la note de collaboration correspondante.

**Ce dépôt est public** : rien de personnel n'y entre, même hors du site publié (`notes/`, `_inbox/`, journaux). Les notes personnelles vivent dans le dépôt privé `florilege-lab`.

### Règle : chaque concentration ouvre son tableau de référence

Toute valeur de concentration sanguine citée sur le site doit ouvrir l'entrée de glossaire qui situe ce marqueur sur une échelle (populations, saisons, seuils, sources). Le lien ne se pose pas à la main : la page déclare `levels: <id de l'entrée>` dans son en-tête, l'entrée liste ses unités (`units:`), et `assets/js/sheet.js` relie chaque valeur. Une valeur à exclure se met dans `<span class="no-level">`.

Dix tableaux publiés : vitamine D, ferritine, magnésium, potassium, B12, folate sérique, folate érythrocytaire, homocystéine, testostérone, vitamine E. Un onzième, celui de la carnitine, est dépublié avec sa fiche (27 décembre 2026) : il revient quand elle revient. Une page à un seul marqueur écrit `levels: <id>` (toutes ses valeurs sont reliées) ; une page mixte écrit une liste, `levels: [a, b]`, et chaque valeur va au marqueur nommé le plus proche (`names:` de l'entrée). Marqueurs encore sans tableau : `_audit/glossaire-a-faire.md`.

## Posture épistémique

Le projet part du constat qu'une partie du discours dominant sous-estime le rôle thérapeutique des nutriments, en les cantonnant au champ de la prévention. Perig soutient qu'une intervention nutritionnelle peut prévenir l'aggravation d'une maladie installée, voire contribuer à un rétablissement. Le corpus inclura des sources moins conventionnelles (cliniciens, séries de cas, littérature orthomoléculaire, monographies spécialisées) dont Perig juge la rigueur, indépendamment de leur prestige académique.

En travaillant sur ce dépôt :

- **Ne pas utiliser le consensus dominant comme argument-massue** pour clôturer une discussion. « The evidence is limited » n'est pas une conclusion — c'est une invitation à examiner ce qui existe.
- **Face à une tension** entre le corpus local et un "savoir par défaut", exposer la tension au lieu de trancher automatiquement par le mainstream.
- **Distinguer** « l'évidence est faible » de « le mainstream désapprouve » — ce sont deux constats différents.
- Le **scoring d'autorité** des sources dans la KB est assigné manuellement par Perig au moment de l'ingestion, pas dérivé d'une hiérarchie de journaux.
- **Lire l'oxydation et l'inflammation comme des manques** (Perig, 26 décembre 2026). Pour presque toute maladie, la littérature mesure beaucoup l'oxydation et l'inflammation, et beaucoup moins les nutriments qui pourraient les normaliser. Poser trois questions : quelle fonction défaille, de quoi elle manque (apport trop bas ou consommation trop forte), et ce que personne n'a mesuré. Ne pas prendre ce silence pour une absence d'effet, ni séparer « les manques » de « l'oxydation ». D'autres modèles de l'état du corps révèlent aussi des manques en creux. Décomptes, garde-fous et exemples : `notes/exploration/2026-12-26-oxydation-comme-manque.md`.
- Perig lit la recherche primaire depuis longtemps — **éviter les explications de base** en biochimie, statistiques, méthodologie.

## Demander plutôt que contourner (règle de collaboration)

Quand une source ou une information manque pour faire le travail correctement, **demander à Perig et attendre** — il l'a peut-être (PDF, souvenir de première main, témoignage, accès). Ne pas :

- écrire une prose qui dépasse ce qui a été réellement lu, ni présenter une connaissance de seconde main (résumé, résultat de recherche) comme une lecture de première main ;
- traiter un document comme inexistant parce qu'on ne l'a pas sous la main (« non trouvé » ≠ « n'existe pas ») ;
- contourner le manque par une approximation quand une demande le lèverait.

Dire explicitement ce qui est lu en entier, ce qui est vérifié au résumé, ce qui est secondaire, et ce qui manque encore. Cette règle prime sur l'envie de « rendre une réponse complète » tout de suite.

## Numéroter tout ce qui peut recevoir un commentaire (consigne de Perig, 22 déc. 2026)

Toujours donner un numéro à chaque paragraphe et à chaque partie que Perig pourrait vouloir commenter (1, 2, 2a, 2b, etc.), dans les réponses de conversation comme dans les notes de travail. Il répond par numéro. Les pages publiées du site ne sont pas concernées.

## Questions à Kagi et demandes de documents (consignes de Perig, 10 déc. 2026)

**Plus de questions Kagi : tout se fait ici (Perig, 25 décembre 2026).** Cette règle remplace toutes les consignes ci-dessous qui demandent d'écrire une question Kagi ou de lui confier une recherche ; elles ne restent que pour mémoire. Claude cherche lui-même, et si une source lui est inaccessible, il le dit et demande à Perig le document ou l'accès. Restent en vigueur : le DOI pour chaque document demandé, les blocs de code pour ce qui se copie, pas de tableaux dans les réponses, et aucun chiffre venu de Kagi sans relecture à la source.

- **Si la KB est indisponible (session cloud), ne pas tenter de l'interroger.** Pour la littérature scientifique, Claude cherche lui-même à la source (voir la sous-section suivante). Pour le reste (Reddit et autres forums, cliniciens hors revues, littérature orthomoléculaire hors PubMed), rédiger une recherche Kagi.
- **Demander à Kagi sans retenue** des réponses documentées et sourcées : Perig les transmet.
- **Les questions Kagi s'écrivent entièrement en anglais**, consignes comprises. Aucun mot de français.
- **Lire les dossiers du dépôt sur le sujet avant d'écrire une question Kagi** (`_inbox/`, `_lab/`, `_sources/`, `_rights/`). La question reprend les définitions et les enjeux du projet, pas ceux de la mémoire générale. Exemple d'échec : une « mégadose » définie comme 2 g/j, alors que le projet entend le régime de Cathcart et de Hickey (de nombreux grammes par jour en prises fréquentes, jusqu'à la tolérance intestinale).
- **Dans une question Kagi sur des témoignages, faire parler les gens, ne pas les classer.** Ne jamais demander d'étiquette (bénéfice, échec, etc.), de résumé ni de décompte par résultat. Demander le texte intégral du message, cité mot pour mot, et les mises à jour ultérieures de la même personne. Échec du 10 déc. 2026 : un champ « Outcome » à quatre cases et des citations limitées à quatre phrases.
- **Chaque demande de document donne son DOI** (à défaut, le PMID ou l'URL).
- **Tout ce que Perig doit copier va dans un bloc de code**, un bloc par élément.
- **Pas de tableaux** dans les réponses de conversation ni dans le format de sortie demandé à Kagi : ils sont illisibles sur téléphone. Utiliser des listes, ou une fiche par élément avec un champ par ligne. (Les tableaux des pages du site ne sont pas concernés.)

### Kagi ou Claude : répartition provisoire (22 décembre 2026)

Conclusions tirées de la première exploration (`notes/exploration/2026-12-21-exces-qui-contrecarrent.md`, section 10). Elles sont provisoires et seront révisées au vu des mesures de quota.

- **Ce qu'on a constaté avec Kagi.** Il atteint ce que Claude ne peut pas atteindre depuis une session cloud : Reddit, les forums, X, Substack, le web en général. Il a trouvé de bons cas, et toutes ses citations se sont vérifiées au résumé. Mais il invente des chiffres quand il ne peut pas rouvrir la source : sur Lim 2011, le pourcentage de graisse hépatique à 7 jours, les valeurs de sensibilité musculaire, le suivi « à 6 mois » et l'absence de clamp à 4 semaines étaient faux, alors que la conclusion qualitative était juste. Il a aussi rendu un tableau malgré la consigne. Et son quota est limité : Perig l'a presque épuisé.
- **Ce qu'on a constaté avec Claude.** Depuis une session cloud, il interroge directement PubMed (API eutils), lit les textes intégraux de PMC et cherche dans Europe PMC, Crossref, doi.org et archive.org. Il lit donc le texte primaire lui-même. Il n'atteint ni Reddit, ni X, ni Substack, ni le web en général.
- **Règle : aucun chiffre venu de Kagi n'entre dans une note ou une page sans avoir été relu à la source**, même quand sa conclusion qualitative est juste.
- **Répartition.** La littérature (articles, essais, revues) : Claude, directement à la source. Les témoignages, les forums, les déclarations publiques sur les réseaux, le web général : Kagi, puis Claude vérifie ce qui est vérifiable.
- **Par étapes, avec une pause après chacune** : cadrage (Claude avec Perig) ; repérage par scripts PubMed et Europe PMC, qui ne rapportent que des titres ; tri des résumés par un agent sur un modèle moins cher (Haiku ou Sonnet), qui rend des fiches avec citations mot pour mot et PMID ; vérification et lecture en texte intégral (Opus) ; écriture (Opus).
- **Quota.** Ce qui coûte, c'est ce que le modèle lit : préférer les extractions par script, compactes, à la lecture de pages entières. Il n'existe pas de compteur par tâche. On mesure avec la page Utilisation des paramètres de claude.ai (barres de 5 heures et hebdomadaire), lue avant et après chaque étape, une étape par session, sans autre usage de Claude entre les deux. Noter l'étape, le modèle et l'écart dans la note d'exploration.

## Priorités cliniques

Quand Perig pose une question qui concerne sa santé, il est prioritaire de :
1. Utiliser la KB (`kb/`) plutôt que de raisonner uniquement de mémoire.
2. Croiser plusieurs sources du corpus, en particulier quand une catégorie de nutriments touche à plusieurs systèmes (effets synergiques, cofacteurs, erreurs de catégorie).
3. Distinguer clairement dans la réponse : ce qui vient du corpus, ce qui vient de connaissances générales, ce qui reste conjectural.

## Utilisation de la base de connaissance

> **KB hors ligne (depuis le 16 décembre 2026, durée indéterminée).** Le serveur MCP `physiological-rights-kb` et la CLI de secours ne sont pas disponibles. Ne pas tenter de les appeler ni vérifier leur état tant que Perig n'a pas dit que la KB est revenue. Travailler à partir des fichiers du dépôt, et signaler quand une réponse aurait demandé la KB.

La KB est exposée à Claude Code via un **serveur MCP** déclaré dans `.mcp.json` à la racine. **Quatre outils** sont disponibles automatiquement dans les conversations sur ce dépôt, répartis en deux canaux distincts : la **base vectorielle** (contenu du site + PDFs curés) et le **corpus Reddit** (témoignages lived-experience).

### Canal 1 — Base vectorielle

Recherche hybride dense (embeddings Voyage `voyage-3`) + BM25 sur FTS5, reranking pondéré par `authority_score`, MMR pour diversité.

- **`kb_query(query, k, types, mmr_lambda)`** — recherche sur le site et les PDFs ingérés. À invoquer dès qu'une question de Perig touche à un sujet potentiellement documenté dans le corpus.
- **`kb_list_sources()`** — inventaire (chunks, fichiers, autorité) pour savoir ce qui est indexé avant de requêter.

### Canal 2 — Corpus Reddit

**Disponible sans la KB depuis le 25 décembre 2026** : les posts et tous les commentaires des subs suppléments et nutriments (`kb/reddit-subs.txt`) sont dans le dépôt privé `physiological-rights-reddit`, allégés. Le cloner à côté de celui-ci, limité aux subs utiles (plusieurs Go en entier), puis chercher (marche à suivre : `kb/README.md`) : **par le sens** avec `python3 ../physiological-rights-reddit/scripts/sens.py "<phrase en anglais, comme l'écrirait la personne>" --subs ...` ; **par les mots** avec `python3 kb/scripts/reddit_search.py "<regex>" --subs ... --kinds posts,comments` (sans `--kinds`, seuls les posts sont lus). Commencer par le sens, avec trois ou quatre phrases concrètes à la première personne (un nutriment, un chiffre, un symptôme), pas une idée abstraite ; prendre les mots pour un terme précis ou un décompte. Les subs de pathologie se prennent à la demande. L'ancien corpus (66 subreddits, 3,3 Go, `kb/reddit/`) était sur l'ordinateur de Perig ; les outils MCP ci-dessous en dépendent. C'est la voix des patients et des auto-expérimentateurs — leur façon de décrire une carence, un symptôme, une réponse (ou une absence de réponse) à la supplémentation, et ce que leur médecin leur a répondu.

- **`kb_reddit_search(pattern, subs, kinds, limit, ...)`** — grep à la volée dans les dumps. Toujours passer `subs` (sinon scan complet des 3,3 Go, plusieurs minutes). Traiter les hits comme **leads et témoignages**, pas comme evidence.
- **`kb_reddit_sources()`** — inventaire des subs téléchargés (taille, dernière modification) avant de choisir `subs`.

### Consignes d'usage

- Face à une question clinique ou biologique, appeler `kb_query` **avant** de répondre — même si la réponse « de mémoire » semble évidente. La KB peut contenir des détails, des séries de cas, ou des rappels d'auteurs de référence que Perig a jugés importants.
- Si la question touche la **phénoménologie** d'une carence ou d'un supplément (ce que les gens ressentent, décrivent, racontent à leur médecin, se font répondre par leur médecin), doubler avec `kb_reddit_search`. C'est la couche de témoignage que l'EBM efface et que le projet cherche à documenter. Subs souvent utiles selon le sujet : `B12_Deficiency`, `AdrenalFatigue`, `AdrenalInsufficiency`, `CFS`, `ChronicFatigueSyndrome`, `Choline`, `Boron`, `Copper`, `Anemic`, `MTHFR`, `AskDocs`, `DiagnoseMe`, `Biohackers`, `CarnivoreDiet`, `bodybuilding`, `AdvancedFitness`, `Anxiety`, `depression` (liste complète via `kb_reddit_sources`).
- Signaler explicitement dans la réponse ce qui vient de la KB (avec `source_path`) vs. ce qui vient de connaissances générales. Pour les hits Reddit, citer le `permalink` et le sub.
- Si un résultat vectoriel semble marginal ou dominé par un seul texte long, retenter avec `mmr_lambda=0.5` pour forcer plus de diversité.
- Si Perig cherche à écrire ou raffiner un article public, croiser la KB pour trouver les fils argumentatifs déjà présents dans les autres sections (`_definitions`, `_critique`, `_editorials`).

CLI de secours (identique fonctionnellement) : `kb/.venv/bin/python kb/scripts/query.py "..."` et `kb/.venv/bin/python kb/scripts/reddit_search.py "..."`
