# Vidéo vitamine C (V55) : script, version 2 (23 décembre 2026)

Validé par Perig, avec sa phrase de fin (9). Vidéo fabriquée, code dans `vitamine-c/`. Deuxième montage : 2 min 53. Remarques de Perig intégrées : ce que le foie fabrique arrive directement dans le sang ; les grands singes (Milton) ; l'apport continu limite les pertes.

1. Almost every mammal makes its own vitamin C. (*Did you know*, l. 17)
2. The liver sends it straight into the blood, like a slow drip. (idée de Perig)
3. An animal our size makes grams of it every day. (Chatterjee 1973 ; Marik 2018)
4. Monkeys, apes, and humans lost that ability. (Milton 1999, p. 492)
5. Wild apes eat theirs: 2 to 6 grams a day. (Milton 1999, p. 492)
6. They eat it leaf by leaf, so it is always in their body. (Milton : « generous amounts of fresh vitamin C continuously present in the body »)
7. Swallowed all at once, much of a dose is lost. In small portions, more gets in. (Yung 1981 : 1 g en une fois 40 %, en 8 portions 66 %, trois adultes)
8. Our recommended intake is 75 to 90 milligrams. (*Did you know*, l. 17)
9. It is calibrated to prevent scurvy, not to match what the body would produce on its own, or what our ancestors ate, and our cousins still eat. (*Did you know*, l. 17 ; fin de Perig ; Milton p. 492 pour les ancêtres)
10. physiological-rights.org

## Ajout du 23 décembre : le foie et l'intestin

Remarque de Perig : l'image qui aligne la chèvre, le grand singe et nous laissait croire qu'un gramme fabriqué et un gramme mangé se valent. Trois changements :

- Scène « cross » : « What the liver makes goes straight into the blood. What we swallow must first cross the gut. »
- Scène « peak » : « The same dose peaks 6 times higher when it skips the gut. » Padayatty 2004, résumé : 1,25 g, 885 µmol/L par la veine, 135 par la bouche.
- Scène « ours » : « A gram from the liver is not a gram from the plate. » Une ligne sépare « into the blood » de « through the gut ». La part perdue dessinée (un tiers) vient de Yung 1981, chez l'humain ; personne ne l'a mesurée chez le gorille, à notre connaissance.

Musique : Mo-Tune, « Infinite Climax », de 2:42 à 5:35. Première montée (3:30) sur PRIMATES / INCAPABLE ; deuxième (4:19) sur « What we swallow must first cross the gut ».

## Chiffres relus dans les textes

- Chatterjee 1973, texte intégral, note 10, en mg/kg/jour : souris 275, lapin 226, chèvre 190, rat 150, chien 40, chat 40. Synthèse mesurée in vitro, multipliée par le poids de l'organe et par 24 h : « a hypothetical net synthesis ». Pour 70 kg, à proportion : chèvre 13,3 g ; rat 10,5 g ; chien et chat 2,8 g ; souris 19 g.
- Marik 2018, manuscrit accepté, section 3 : chèvre de 70 kg, environ 2 à 4 g par jour, d'après Chatterjee 1975 (non lu). Il juge faux le chiffre de 13 g.
- Milton 1999, texte intégral, p. 492 et tableau V : grands singes, de 2 à 6 g ou plus par jour. Gorille de montagne, 20 à 30 mg/kg, 2 à 4 g pour 100 à 160 kg. Hurleur 88 mg/kg, singe-araignée 106 mg/kg.
- Rat 26 à 58 mg/kg/jour (page *Did you know*) : source encore à trouver.

## Fabrication

- `vitamine-c/pages.py` tire les pages des PDF et calcule la position de chaque passage surligné ; `stills.mjs` fait des images de contrôle ; `export-mp4.mjs` dessine toutes les images.
- Les images des pages d'articles (`assets/*.jpg`) et le MP4 ne sont pas dans le dépôt (droits d'auteur).
- Silhouettes : game-icons.net, licence CC BY 3.0. **Crédit obligatoire dans la description** : « Animal silhouettes: game-icons.net, CC BY 3.0 ».

## Corrigé sur le site le 23 décembre

- Fiche vitamine C, doses des grands singes (2 à 6 g ou plus) et des mammifères (calcul de Chatterjee, estimation de Marik).
- *Did you know* : source des 13 g de la chèvre, avec l'estimation de Marik.
- `_sources/` : Chatterjee 1973 et Milton 1999 en texte intégral, Marik 2018 ajouté.

## Encore ouvert

- Rat, 26 à 58 mg/kg/jour (d'où viennent les « 2 to 3 grams ») : source à trouver, peut-être Burns 1954 (doi:10.1016/s0021-9258(18)65685-6), non lu.
- *Did you know*, paragraphe sur les calculs rénaux : il compare la production des animaux à « 10 to 100 g/day », ce qui dépasse les chiffres de Chatterjee et de Marik pour la plupart des espèces.
