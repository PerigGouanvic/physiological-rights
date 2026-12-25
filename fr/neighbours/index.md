---
lang: fr
permalink: /fr/neighbours/
en_url: /neighbours/
layout: default
title: "Voisins"
description: "Un fil quotidien de ce qui se dit, dans le voisinage de ce site, sur la nutrition, la psychiatrie métabolique et nutritionnelle, la recherche menée par les patients et le droit à l'alimentation : infolettres, vidéos, presse et nouveaux articles."
---

# Voisins

Ce qui se dit, dans le voisinage de ce site, chez des gens qui écrivent pour le public sur la nutrition et la santé : infolettres, vidéos, mentions dans la presse et nouveaux articles. Le fil est recueilli automatiquement une fois par jour ; rien de ce qui s'y trouve n'est cautionné, et rien n'a été lu avant d'y paraître.

On a choisi ces personnes parce que leur travail touche aux questions de ce site : le financement de la recherche en nutrition, l'écart entre les apports de référence et les besoins d'une personne donnée, le savoir des patients, le droit à l'alimentation. Les opposants à la vaccination n'y figurent pas, quoi qu'ils disent par ailleurs.

{% assign items = site.data.veille.items %}
{% assign status = site.data.veille.status %}
{% if items and items.size > 0 %}
<p class="neighbours-filter" aria-label="Filtrer par genre">
  Afficher :
  <button type="button" data-kind="all" aria-pressed="true">tout</button>
  <button type="button" data-kind="web" aria-pressed="false">infolettres et blogues</button>
  <button type="button" data-kind="video" aria-pressed="false">vidéos</button>
  <button type="button" data-kind="news" aria-pressed="false">presse</button>
  <button type="button" data-kind="paper" aria-pressed="false">articles</button>
</p>

{% assign by_date = items | group_by: "date" %}
<div class="neighbours-feed">
{% for day in by_date %}
<h2 class="neighbours-day">{% assign mois = day.name | date: "%-m" | minus: 1 %}{{ day.name | date: "%-d" }} {{ "janvier,février,mars,avril,mai,juin,juillet,août,septembre,octobre,novembre,décembre" | split: "," | slice: mois | first }} {{ day.name | date: "%Y" }}</h2>
<ul class="neighbours-list">
{% for it in day.items %}
  <li class="neighbours-item" data-kind="{{ it.kind }}"{% if it.lang != "fr" %} lang="{{ it.lang }}"{% endif %}>
    <span class="neighbours-who">{{ it.who }}</span>
    <span class="neighbours-kind">{% case it.kind %}{% when "web" %}infolettre{% when "video" %}vidéo{% when "news" %}presse{% when "paper" %}article{% endcase %}</span><br>
    <a href="{{ it.link }}" rel="noopener nofollow">{{ it.title }}</a>{% if it.origin != "" and it.kind == "news" %} <span class="neighbours-origin">({{ it.origin }})</span>{% endif %}
    {% if it.summary != "" %}<br><span class="neighbours-summary">{{ it.summary }}</span>{% endif %}
  </li>
{% endfor %}
</ul>
{% endfor %}
</div>
{% else %}
<p><em>La première collecte n'a pas encore eu lieu.</em></p>
{% endif %}

---

## Sur Substack {#on-substack}

Substack ne laisse pas les lecteurs automatiques recueillir ses infolettres ; celles-ci ne sont donc pas dans le fil ci-dessus. On les lit dans Substack même, où s'abonner est aussi la façon de prendre part.

{% for p in site.data.veille.sources.people %}{% if p.substack %}
- **{{ p.name }}** : <a href="{{ p.substack }}" rel="noopener">{{ p.substack | remove: "https://" }}</a>
{%- endif %}{% endfor %}

## Qui l'on suit {#who-is-followed}

{% for p in site.data.veille.sources.people %}
- **{{ p.name }}**{% if p.lang == "fr" %} (en français){% endif %} : {{ p.note_fr | default: p.note }}
{%- endfor %}

Sujets suivis dans la presse : {% for t in site.data.veille.sources.topics %}{{ t.name_fr | default: t.name }}{% unless forloop.last %} ; {% endunless %}{% endfor %}.

{% if status %}
<details class="neighbours-status">
<summary>État du fil (dernière collecte : {{ status.updated }})</summary>
<ul>
{% for f in status.feeds %}
  <li>{% if f.ok %}✓{% else %}✗{% endif %} {{ f.who }}, {{ f.source }}{% if f.ok %} : {{ f.count }} récents{% else %} : {{ f.error }}{% endif %}</li>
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
