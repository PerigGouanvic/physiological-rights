---
layout: default
title: Neighbours
description: "A daily feed of what is being said, near this resource, about nutrition, metabolic and nutritional psychiatry, patient-led research and the right to food: newsletters, videos, press and new papers."
permalink: /neighbours/
---

# Neighbours

What is being said, near this resource, by people who write about nutrition and health for the public: newsletters, videos, press mentions and new papers. The feed is gathered automatically once a day; nothing here is endorsed, and nothing has been read before it appears.

The people were chosen because their work touches the questions of this resource: the funding of nutrition research, the gap between reference intakes and the needs of a given person, patients' knowledge, the right to food. Opponents of vaccination are not included, whatever else they say.

{% assign items = site.data.veille.items %}
{% assign status = site.data.veille.status %}
{% if items and items.size > 0 %}
<p class="neighbours-filter" aria-label="Filter by kind">
  Show:
  <button type="button" data-kind="all" aria-pressed="true">all</button>
  <button type="button" data-kind="web" aria-pressed="false">newsletters &amp; blogs</button>
  <button type="button" data-kind="video" aria-pressed="false">videos</button>
  <button type="button" data-kind="news" aria-pressed="false">press</button>
  <button type="button" data-kind="paper" aria-pressed="false">papers</button>
</p>

{% assign by_date = items | group_by: "date" %}
<div class="neighbours-feed">
{% for day in by_date %}
<h2 class="neighbours-day">{{ day.name | date: "%-d %B %Y" }}</h2>
<ul class="neighbours-list">
{% for it in day.items %}
  <li class="neighbours-item" data-kind="{{ it.kind }}"{% if it.lang != "en" %} lang="{{ it.lang }}"{% endif %}>
    <span class="neighbours-who">{{ it.who }}</span>
    <span class="neighbours-kind">{% case it.kind %}{% when "web" %}newsletter{% when "video" %}video{% when "news" %}press{% when "paper" %}paper{% endcase %}</span><br>
    <a href="{{ it.link }}" rel="noopener nofollow">{{ it.title }}</a>{% if it.origin != "" and it.kind == "news" %} <span class="neighbours-origin">({{ it.origin }})</span>{% endif %}
    {% if it.summary != "" %}<br><span class="neighbours-summary">{{ it.summary }}</span>{% endif %}
  </li>
{% endfor %}
</ul>
{% endfor %}
</div>
{% else %}
<p><em>The first collection has not run yet.</em></p>
{% endif %}

---

## On Substack

Substack does not let automated readers collect its newsletters, so these are not in the feed above. They are read in Substack itself, where subscribing is also how one takes part.

{% for p in site.data.veille.sources.people %}{% if p.substack %}
- **{{ p.name }}**: <a href="{{ p.substack }}" rel="noopener">{{ p.substack | remove: "https://" }}</a>
{%- endif %}{% endfor %}

## Who is followed

{% for p in site.data.veille.sources.people %}
- **{{ p.name }}**{% if p.lang == "fr" %} (FR){% endif %}: {{ p.note }}
{%- endfor %}

Topics followed in the press: {% for t in site.data.veille.sources.topics %}{{ t.name }}{% unless forloop.last %}; {% endunless %}{% endfor %}.

{% if status %}
<details class="neighbours-status">
<summary>Feed status (last collection {{ status.updated }})</summary>
<ul>
{% for f in status.feeds %}
  <li>{% if f.ok %}✓{% else %}✗{% endif %} {{ f.who }}, {{ f.source }}{% if f.ok %}: {{ f.count }} recent{% else %}: {{ f.error }}{% endif %}</li>
{% endfor %}
</ul>
</details>
{% endif %}

<style>
.neighbours-filter button { font: inherit; font-size: .85em; margin: 0 .2em .3em 0; padding: .15em .6em; border: 1px solid currentColor; border-radius: 1em; background: none; cursor: pointer; opacity: .6; }
.neighbours-filter button[aria-pressed="true"] { opacity: 1; font-weight: 600; }
.neighbours-day { font-size: 1.05em; margin-top: 1.6em; }
.neighbours-list { list-style: none; padding-left: 0; }
.neighbours-item { margin: 0 0 1em; }
.neighbours-who { font-weight: 600; }
.neighbours-kind, .neighbours-origin { font-size: .8em; opacity: .7; }
.neighbours-kind { margin-left: .4em; text-transform: uppercase; letter-spacing: .04em; }
.neighbours-summary { font-size: .9em; opacity: .85; }
.neighbours-status { font-size: .85em; margin-top: 2em; }
</style>
<script>
(function () {
  var btns = document.querySelectorAll('.neighbours-filter button');
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.dataset.kind;
      btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      document.querySelectorAll('.neighbours-item').forEach(function (li) {
        li.hidden = !(k === 'all' || li.dataset.kind === k);
      });
      document.querySelectorAll('.neighbours-list').forEach(function (ul) {
        var any = ul.querySelector('.neighbours-item:not([hidden])');
        ul.hidden = !any; ul.previousElementSibling.hidden = !any;
      });
    });
  });
})();
</script>
