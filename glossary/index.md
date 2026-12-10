---
layout: default
title: Glossary
description: "Short entries that explain the difficult terms used on this resource, with diagrams where a picture helps."
---

# Glossary

Short entries for the difficult terms used on this resource. On any page, a word underlined with dots opens its entry.

<div class="rights-grid no-term">
{% assign entries = site.glossary | sort: "title" %}
{% for t in entries %}
<div class="card">
  <h3><a href="{{ t.url | relative_url }}">{{ t.title }}</a></h3>
  {% if t.short %}<p>{{ t.short }}</p>{% endif %}
</div>
{% endfor %}
</div>
