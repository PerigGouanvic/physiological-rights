---
layout: default
title: Videos
description: "Short films without a voice, drawn and set to music. Each one carries a single idea from this resource and leads back to the page that argues it in full."
permalink: /videos/
---

# Videos

Each film carries one idea, without a voice, in ink and music. The page behind it gives the full argument and the sources. The text shown on screen is written out under each film.

{% for v in site.data.videos %}{% if v.youtube != "" or site.videos_preview %}
<section class="film" id="{{ v.id }}">
  {% include video.html id=v.id %}
  <div class="film-body">
    <h2>{{ v.title }}</h2>
    <p>{{ v.line }}</p>
    <p class="film-more"><a href="{{ v.page | relative_url }}">Read {{ v.page_title }} →</a></p>
    <details>
      <summary>Text of the film</summary>
      {% for t in v.text %}<p>{{ t }}</p>
      {% endfor %}
    </details>
    <details>
      <summary>Sources and credits</summary>
      {% if v.note %}<p>{{ v.note }}</p>{% endif %}
      {% if v.sources.size > 0 %}<ul>{% for s in v.sources %}{% assign src = site.sources | where: "sid", s | first %}<li><a href="{{ '/sources/' | append: s | append: '/' | relative_url }}">{{ src.short | default: s }}</a>. {{ src.title }}</li>{% endfor %}</ul>{% endif %}
      <p>Music: {{ v.music }}. Animal and human silhouettes: <a href="https://game-icons.net/">game-icons.net</a>, CC BY 3.0, modified.</p>
    </details>
  </div>
</section>
{% endif %}{% endfor %}

Nothing is loaded from YouTube until you press play.
{:.film-privacy}
