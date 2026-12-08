---
layout: default
title: Drugs and Physiological Rights
description: "What common prescription drugs take from the body: the nutrients they deplete, block or waste, the adverse effects a nutrient can modify, and the tests nobody orders to find out."
---

# Drugs and Physiological Rights

A prescription changes the body's needs. A drug that blocks stomach acid changes what can be absorbed; a diuretic changes what the kidney lets go; a drug that inhibits an enzyme can inhibit, along the way, the synthesis of a molecule the body cannot do without. The patient who takes the drug for years inherits a new requirement, and in most cases nobody tells them.

Each page in this section follows one drug class. It documents what the class depletes or blocks, which of its adverse effects respond to a nutrient, what is never measured in routine follow-up, and which [physiological rights](/definitions/physiological-rights/) are engaged. The principle is simple: when a treatment creates a need, meeting that need is part of the treatment. Why that principle is so rarely applied is the subject of [Recognised When It Hinders, Granted When It Rescues](/critique/recognised-when-it-hinders/).

These pages describe drug classes, not individual prescriptions. Stopping or changing a prescribed drug is a decision to take with the prescriber.

<div class="rights-grid">
{% for d in site.drugs %}
<div class="card">
  <h3><a href="{{ d.url | relative_url }}">{{ d.title }}</a></h3>
  {% if d.description %}<p>{{ d.description }}</p>{% endif %}
</div>
{% endfor %}
</div>
