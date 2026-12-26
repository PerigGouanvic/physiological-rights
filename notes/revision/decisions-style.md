# Décisions de style (valables pour tous les textes)

Ce fichier note ce que Perig a tranché une fois pour toutes. Une décision n'y entre que lorsqu'il la valide pour l'ensemble des textes.

## Décisions prises

- Méthode : révision dialoguée fragment par fragment (voir `.claude/skills/revision-dialoguee/SKILL.md`). Le format « rapport en marge » est abandonné (27 novembre 2026).
- Longueur des phrases : règle 10 du guide (phrase longue construite vers la droite, phrase courte réservée au contraste, pas de comma splice) (27 novembre 2026).
- Le fond est hors périmètre de cette révision, une autre révision est en cours (27 novembre 2026).
- ~~La version française des éditoriaux doit être publiée (27 novembre 2026).~~ Remplacée le 16 décembre 2026 : pas de version française publiée pour l'instant (questionnaire A2). Les traductions déjà faites restent dans les journaux.
- Traduction (25 décembre 2026) : on n'attend plus que le site soit stable, il ne le sera jamais. Les pages se traduisent une à une, et tout changement dans une langue se porte dans l'autre dans la même séance (`notes/traduction/PROTOCOLE.md`). Remplace la décision du 16 décembre (questionnaire A2).
- Mode chaîne (27 novembre 2026), confirmé le 16 décembre 2026 avec trois points au plus remontés par page (questionnaire A1). La passe se fait en anglais seulement tant que A2 tient.
- Pages françaises, le jour où il y en aura : fichier `fr/<collection>/<slug>.md`, adresse `/fr/<collection>/<slug>/`, lien croisé entre les deux versions ; le lien FR du sélecteur de langue pointe vers elles quand elles existent (16 décembre 2026, questionnaire A3).
- Sécurité : une page transversale sur la réplétion sûre, pas d'encadré standard sur chaque fiche Rights (16 décembre 2026, questionnaire A5).
- Pas de règle générale imposant de citer la prudence des sources telle quelle (16 décembre 2026, questionnaire A6).
- La page fondatrice de la médecine fondée sur les droits (RBM) s'écrit après le lot 1 des éditoriaux (16 décembre 2026, questionnaire A4).
- Vocabulaire de la carence (20 décembre 2026, questionnaire J3) : la carence se définit fonction par fonction. « Subclinical deficiency/insufficiency » et « insufficiency » au sens d'un stade atténué deviennent « deficiency », en nommant ce qui la montre (« biochemical deficiency », « deficiency that serum tests miss ») ou la fonction touchée ; « classic deficiency disease » est réservé au scorbut, au béribéri, au rachitisme, etc. « Optimal » devient « adequate », au sens de « suffisant pour chaque fonction qui en dépend » (le mot de l'article 11 du Pacte et de l'Observation générale 12). Titres des fiches : « Right to Adequate… » partout, adresses inchangées. On ne touche ni aux citations, ni aux catégories nommées par une source (seuils d'une étude, terme de Pauling), ni aux termes médicaux (« pancreatic insufficiency », « subclinical hypothyroidism », « subclinical inflammation »), ni aux sens ordinaires (« insufficient evidence »).
- Chutes (24 décembre 2026, sur *God Does Not Fund Research*) : une chute reste si elle porte la thèse ou une image forte, une seule fois. Elle part si elle répète ou si elle annonce son propre effet. Les suites de phrases courtes en chaîne se fondent en une phrase.
- Évidences (24 décembre 2026) : ne pas prémâcher la pensée. Mots de Perig : « Il y a vraiment un truc avec les évidences, qui va plus loin que ces trois points. Le fait qu'on prémâche la pensée, ça a un effet soporifique. »
  Test, accepté le même jour : arrivé à cette phrase, le lecteur l'a-t-il déjà pensée ? Si oui, elle part. Elle reste si un lecteur de bonne foi pourrait la contester, ou s'il lui manque un fait pour y arriver seul.
- Le prix (26 décembre 2026) : le site n'écrit jamais qu'une chose est due *parce qu'* elle coûte peu. Perig, devant « se corrige à peu de frais » : « où trace-t-on la ligne ? » La ligne est la fonction : là où l'on sait la rendre, le résultat est dû. Le coût décide seulement de ce que l'État peut invoquer, et c'est à lui de le prouver (Observation générale no 14, § 47). Dire qu'une chose coûte peu reste permis comme fait, ou pour écarter une excuse.
- Le texte et le travail préparatoire restent séparés (26 décembre 2026, sur *J'ai tout essayé*). Perig : « Je t'ai fait une observation et tu l'as transformée en un ordre d'insérer le contenu tel quel. Ça fait plusieurs fois que tu fais ça : tes textes combinent le texte planifié et le texte de planification dans un seul amalgame d'énoncés disjoints. »
  Une remarque de Perig sert à revoir le raisonnement, elle n'est pas un passage à insérer. Avant d'envoyer un texte neuf : écrire son fil en une question, et vérifier que chaque section répond à ce que la précédente laisse ouvert. Une trouvaille qui n'a pas de place dans ce fil attend dans la note, même si elle est belle. Test : un lecteur qui n'a pas suivi la conversation comprend-il pourquoi ce paragraphe est là ?

## À trancher


- Contractions (it's, you're, don't) ou formes pleines.
- Nombres en chiffres (95%) ou en lettres (ninety-five percent), et espacement à l'anglaise (4,700 mg, 97.6%).
- Point de vue « you » : à partir d'où l'assumer, et comment rendre le début cohérent.

## Chantier technique lié

- ✅ Fait le 25 décembre 2026. Le sélecteur de langue de `_layouts/default.html` (lignes ~193 et ~274) envoie vers Google Traduction pour FR, ES, PT, DE, IT. Quand une version française révisée existe, le lien FR doit pointer vers elle et non vers la traduction automatique. À faire par l'agent du dépôt, une fois la structure des pages françaises décidée.
