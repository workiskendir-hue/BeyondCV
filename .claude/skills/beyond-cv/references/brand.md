# Brand

## Wordmark and favicon
- `site.wordmark`: the name people use, in lowercase. The site adds a dot in the accent colour: `nurkhan.`, `maya.`, `alex.k.`
- `site.initials`: two letters for the favicon (black rounded square, white letters, accent dot). To use your own favicon, put `favicon.svg` in `me/public/`.

## Accent colour
One colour for links on hover, the dot, metric highlights and the animation. Default `#315cff`. It must read on white (contrast ≥ 3:1 for large text). Avoid the brand colour of a past employer.

## Company logos
- Official sources only: the company website header or favicon (often SVG), its press kit, or Wikimedia Commons.
- Save as `me/logos/<slug>.svg` (or `.png`, at least 128 px). Do not recolour or redraw.
- Used in the hero popovers (`industries.<slug>.logo`), company list and case pages (`companies[].logo`).

## Photo
4:5 portrait, face in the upper third, plain background, at least 1000 px wide, under 400 KB (JPG). Save as `me/img/portrait.jpg` and set `person.photo`.

## Hero animation (`site.animation`)
Six scenes that loop in about 15 seconds; people can click a step. Pick the one that matches the person’s real work:
- `product`: research → roadmap → sprint → release with A/B test → metrics → support.
- `engineering`: design doc → sprint → code review → CI/CD → monitoring → incident.
- `design`: research → wireframe → prototype → usability test → handoff → impact.
- `data`: question → SQL → dashboard → experiment → model → decision memo.
- `investment`: market → pipeline → due diligence → committee → deal → portfolio.
- `none`: no animation.
The labels follow the page language (English and Russian are built in; other languages fall back to English).
