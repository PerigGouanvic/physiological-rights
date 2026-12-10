# Bilan de session — vitamine D, tiroirs, glossaire (2026-12-10)

## En ligne (fusionné dans main)

**Fiche vitamine D**
- Publiée.
- La « Note on the state of this page » s'ouvre dans un tiroir.
- Un tableau de référence des concentrations sanguines s'ouvre aussi dans un tiroir (`_glossary/vitamin-d-blood-levels.md`). Il va des enfants des villes aux Masaï, avec des rangées été/hiver.
- Chaque concentration citée sur la fiche ouvre ce tableau automatiquement (`levels:` dans l'en-tête, `units:` dans l'entrée, relié par `assets/js/sheet.js`).

**Rangées ajoutées au tableau, depuis les résumés PubMed seulement**
- Travailleurs en plein air d'Omaha (Barger-Lux 2002).
- Inuits et non-Inuits du nord du Groenland (Andersen 2013).
- Groupe « peu de soleil sur la peau » : Glerup 2000, Meyer 2004, Weisman 1981.
- Groupe « lit de bronzage » : Tangpricha 2004.
- Le relevé est dans `_audit/vitamin-d-saisons-releve.md`.

**Glossaire : 58 entrées, dont 53 nouvelles**
- Chaque entrée a un schéma SVG, des citations tirées des sources existantes et des liens vers les pages qui développent l'argument.
- Liage automatique : la première occurrence de chaque terme, sur chaque page, ouvre l'entrée dans un tiroir. Cela donne environ 865 liens sur 140 pages.
- Les motifs sont dans le champ `match:` de chaque entrée. Pour exclure un passage, l'entourer de `class="no-term"`.
- Vérifications faites :
  - construction du site ;
  - citations et clés d'extrait ;
  - liens internes ;
  - lexique (charte) ;
  - débordement des schémas sur téléphone ;
  - absence d'erreur JavaScript ;
  - ouverture des tiroirs au clic.

## Limites à garder en tête

- Les citations du glossaire reposent sur des **résumés**, jamais sur des textes intégraux.
- Les entrées ont été rédigées par des agents, à partir d'un même cahier des charges, puis vérifiées par script et par échantillonnage visuel. **Elles n'ont pas été relues une à une par un humain.**
- Certains motifs restent larges (« receptor », « intracellular », « prevalence », « incidence », « subgroup »). À resserrer si un lien tombe mal.

## À faire plus tard (rien d'urgent)

Tout est consigné dans `_audit/glossaire-a-faire.md` :

1. **Étendre la règle « chaque concentration ouvre son tableau »** aux autres marqueurs : ferritine, magnésium, potassium, folates, B12/MMA, homocystéine, testostérone, vitamine E.
2. **Sourcer les chiffres qui circulent sans citation** sur certaines pages, et que le glossaire a donc laissés de côté :
   - doses hospitalières de réplétion ;
   - « 99 % du Mg intracellulaire » ;
   - fréquence de MTHFR 677C>T ;
   - effets K2 de Rotterdam ;
   - transporteur de thiamine ;
   - et d'autres, listés dans le fichier.
3. **Points de sources** :
   - marque de 30 µg/L manquante pour Pasricha 2021 ;
   - marque EGRAC pour KCL ;
   - tension sur le « masquage » chez Wald 2018 ;
   - sarcopénie, masse contre force ;
   - sources sans marques (Pauling 1968, Lonsdale 2006, Zimmermann-Köhrle 2002, Workinger 2018).
4. **Session de validation de la fiche vitamine D** : le prompt est prêt dans le dépôt, à lancer quand tu veux.
5. **Ajouter « Glossary » au menu** du site.
6. **Chantiers anciens remis à plus tard** :
   - textes en français ;
   - liens avec l'industrie ;
   - cofacteurs ;
   - nielson-2016 / powe-2013.
7. **COVID** : reporté.

## Pour reprendre

Branche de travail : `claude/zen-fermat-5z37rv`, à jour avec main.

Pour reprendre, ouvrir ce fichier puis `_audit/glossaire-a-faire.md`.
