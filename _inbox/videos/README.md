# Page « Videos » : brouillon du 23 décembre 2026

Rien ici n'est en ligne. Construit et regardé avec Jekyll, à 1200 et à 390 pixels de large. La lecture par YouTube n'a pas été essayée, faute de vidéo en ligne.

## Installer

1. `videos.yml` va dans `_data/`, `video.html` dans `_includes/`, `index.md` dans `videos/`, `posters/*.jpg` dans `assets/videos/`, et `videos.css` à la fin de `assets/css/style.css`.
2. Mettre dans `videos.yml` l'identifiant YouTube de chaque vidéo. Une vidéo sans identifiant reste invisible partout.
3. En tête d'une fiche, sous le titre : `{% include video.html id="magnesium" %}`.
4. Ajouter « Videos » au menu (`_layouts/default.html`) et une phrase sur YouTube dans `_legal/legal-notice.md`.

Pour voir la page avant d'avoir les identifiants, construire avec `videos_preview: true` dans `_config.yml`, sur une copie.

## À relire

- Les phrases sous les titres sont de Claude.
- Le texte de chaque film est copié de ses scènes ; les extraits d'articles montrés à l'écran n'y sont pas repris.
- *Where Is the List?* renvoie à *Beyond the Right to Food* en attendant l'article.
