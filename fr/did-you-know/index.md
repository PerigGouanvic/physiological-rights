---
lang: fr
permalink: /fr/did-you-know/
en_url: /did-you-know/
layout: default
title: "Le saviez-vous…"
description: "Des faits brefs de physiologie et de nutrition clinique. Chacun se tient seul, assez court pour un aimant de réfrigérateur, et chacun renvoie à l'argument plus complet d'où il vient."
---

# Le saviez-vous…

Une collection de faits physiologiques brefs, qui grandit. Chacun est assez court pour se tenir seul et assez précis pour être vérifié. Ensemble, ils forment le sol sur lequel se bâtissent les arguments plus longs de ce site.

La liste s'allonge à mesure que s'écrivent de nouvelles pages. Beaucoup d'articles de ce site y apportent une entrée.

---

<ul class="dyk-list">
{% assign fr_toutes = site.pages | where_exp: "p", "p.en_url" %}
{% assign dyk = site.did-you-know | sort: "date" | reverse %}
{% for item in dyk %}
{% assign f = fr_toutes | where: "en_url", item.url | first %}{% assign c = f | default: item %}
  <li class="dyk-item"{% unless f %} lang="en"{% endunless %}>
    <a href="{{ c.url | relative_url }}">
      <strong>{{ c.title }}</strong>
    </a>
    {% if c.short_form %}
    <p class="dyk-short">{{ c.short_form }}</p>
    {% endif %}
  </li>
{% endfor %}
</ul>
