---
lang: fr
permalink: /fr/reports/
en_url: /reports/
layout: default
title: "Cas modèles"
description: "Deux cas modèles, composés à partir de pratiques documentées, qui suivent une affirmation précise à travers une consultation précise."
---

# Cas modèles

Deux patients composés, tirés l'un et l'autre de pratiques documentées. Chacun suit une affirmation précise à travers une consultation précise : ce qu'on a mesuré, ce qu'on n'a pas mesuré, et ce qui était dû à la personne.

{% assign john = site.critique | where_exp: "i", "i.url contains 'john-68-a-model-case'" | first %}
{% assign jane = site.critique | where_exp: "i", "i.url contains 'ferritin-24-a-model-case'" | first %}
{% assign cases = "" | split: "" | push: john | push: jane %}
{% include liste-fr.html items=cases %}
