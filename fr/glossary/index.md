---
lang: fr
permalink: /fr/glossary/
en_url: /glossary/
layout: default
title: "Glossaire"
description: "De courtes entrées qui expliquent les termes difficiles employés sur ce site, avec un schéma là où une image aide."
---

# Glossaire

De courtes entrées sur les termes difficiles employés sur ce site. Dans une page, un mot souligné de points ouvre son entrée.

<div class="rights-grid no-term">
{%- comment -%} Ordre alphabétique : les majuscules accentuées se rangent avec leur lettre. {%- endcomment -%}
{%- assign fr_termes = site.pages | where: "layout", "term" | where: "lang", "fr" -%}
{%- capture cles -%}{%- for t in fr_termes -%}{{ t.title | replace: "É", "E" | replace: "Î", "I" | downcase }}¦{{ t.url }}{%- unless forloop.last -%}¶{%- endunless -%}{%- endfor -%}{%- endcapture -%}
{%- assign lignes = cles | split: "¶" | sort -%}
{%- for l in lignes -%}
{%- assign u = l | split: "¦" | last -%}
{%- assign t = fr_termes | where: "url", u | first %}
<div class="card">
  <h3><a href="{{ t.url | relative_url }}">{{ t.title }}</a></h3>
  {% if t.short %}<p>{{ t.short }}</p>{% endif %}
</div>
{%- endfor %}
</div>
