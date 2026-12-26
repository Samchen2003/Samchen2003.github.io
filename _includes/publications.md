## Publications

<div class="pubs scroll-window" data-visible="3">
{%- for link in site.data.publications.main %}
{%- assign primary = link.pdf | default: link.page | default: link.code %}
<article class="pub">
  {%- if link.image %}
  {%- assign img_stem = link.image | split: '/' | last | split: '.' | pop | join: '.' %}
  {%- assign thumb_path = '/assets/img/thumbs/' | append: img_stem | append: '.webp' %}
  {%- assign thumb = site.static_files | where: 'path', thumb_path | first %}
  <a class="pub-figure" href="{{ primary }}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
    <img src="{% if thumb %}{{ thumb_path | relative_url }}{% else %}{{ link.image }}{% endif %}" alt="" loading="lazy" decoding="async">
  </a>
  {%- endif %}
  <div class="pub-body">
    <div class="pub-meta">
      {%- if link.conference_short %}
      <span class="venue" data-venue="{{ link.conference_short | downcase | replace: ' ', '-' }}">{{ link.conference_short }}</span>
      {%- endif %}
      {%- if link.notes %}
      <span class="pub-note">{{ link.notes }}</span>
      {%- endif %}
    </div>
    <h3 class="pub-title"><a href="{{ primary }}" target="_blank" rel="noopener">{{ link.title }}</a></h3>
    <p class="pub-authors">{{ link.authors }}</p>
    <p class="pub-venue">{{ link.conference }}</p>
    <div class="pub-links">
      {%- if link.pdf %}
      <a href="{{ link.pdf }}" target="_blank" rel="noopener"><i class="fa-regular fa-file-lines" aria-hidden="true"></i>Paper</a>
      {%- endif %}
      {%- if link.code %}
      <a href="{{ link.code }}" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i>Code</a>
      {%- endif %}
      {%- if link.page %}
      <a href="{{ link.page }}" target="_blank" rel="noopener"><i class="fa-solid fa-globe" aria-hidden="true"></i>Project</a>
      {%- endif %}
      {%- if link.bibtex %}
      <a href="{{ link.bibtex }}" target="_blank" rel="noopener"><i class="fa-solid fa-quote-right" aria-hidden="true"></i>BibTeX</a>
      {%- endif %}
      {%- if link.others %}
      {{ link.others }}
      {%- endif %}
    </div>
  </div>
</article>
{%- endfor %}
</div>
