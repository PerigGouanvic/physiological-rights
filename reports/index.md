---
layout: default
title: Case Reports
description: "Two composite model cases, drawn from documented practice, that walk a specific claim through a specific consultation."
---

# Case Reports

Two composite patients, each drawn from documented practice. Each walks a specific claim through a specific consultation: what was measured, what was not, and what the person was owed.

{% assign john = site.critique | where_exp: "i", "i.url contains 'john-68-a-model-case'" | first %}
{% assign jane = site.critique | where_exp: "i", "i.url contains 'ferritin-24-a-model-case'" | first %}
{% assign cases = "" | split: "" | push: john | push: jane %}
{% for item in cases %}
<div class="card">
  <h3><a href="{{ item.url | relative_url }}">{{ item.title }}</a></h3>
  {% if item.description %}<p>{{ item.description }}</p>{% endif %}
</div>
{% endfor %}
