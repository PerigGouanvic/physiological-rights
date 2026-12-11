---
layout: default
title: Répliques
lang: fr
permalink: /fr/repliques/
description: "Réponses, sources à l'appui, aux articles de presse santé qui ferment la porte à un nutriment : vitamine D, magnésium, et les suivants."
---

# Répliques

Quand un article de presse santé ferme la porte à un nutriment, nous répondons, sources à l'appui. Une réplique par article, même quand l'argument se répète : chacune attend le lecteur qui, après avoir lu l'article, cherche à en savoir plus.

{% assign repliques = site.repliques | sort: "date" | reverse %}
{% for item in repliques %}
<div class="card" lang="fr">
  <h3><a href="{{ item.url | relative_url }}">{{ item.title }}</a></h3>
  {% if item.description %}<p>{{ item.description }}</p>{% endif %}
</div>
{% endfor %}
