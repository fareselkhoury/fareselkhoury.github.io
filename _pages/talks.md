---
layout: page
permalink: /talks/
title: talks
description: Talks, oral presentations, and posters.
nav: true
nav_order: 4
---

<div class="talks">
{% assign talks_by_year = site.data.talks | group_by: "year" %}
{% for group in talks_by_year %}
  <h2 class="talks-year">{{ group.name }}</h2>
  <ul class="talk-list">
  {% for talk in group.items %}
    <li class="talk">
      <div class="talk-meta">
        <span class="talk-type talk-type-{{ talk.type | downcase }}">{{ talk.type }}</span>
        <span class="talk-date">{{ talk.date }}</span>
      </div>
      <div class="talk-body">
        <div class="talk-title">
          {% if talk.link %}<a href="{{ talk.link }}" target="_blank" rel="noopener noreferrer">{{ talk.title }}</a>{% else %}{{ talk.title }}{% endif %}
        </div>
        <div class="talk-venue">{{ talk.venue }}</div>
        <div class="talk-location"><i class="fa-solid fa-location-dot"></i> {{ talk.location }}</div>
      </div>
    </li>
  {% endfor %}
  </ul>
{% endfor %}
</div>
