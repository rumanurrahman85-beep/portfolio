# Md Rumanur Rahman — Portfolio

Immersive chronological 3D portfolio. One pinned stage, one particle scene
that morphs per stop; scrolling travels through the career from 2017 to
Saarland 2027. Procedural 3D, modelled in code — no build step.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Publish with GitHub Pages

1. Repo **Settings → Pages**
2. Source: **Deploy from a branch**
3. Branch: **main**, folder: **/ (root)**
4. Save — the site appears at `https://<username>.github.io/portfolio/`

## Structure

- `index.html` — content, accessible text version, case drawer markup
- `styles.css` — stage layout, rails, timeline, drawer, mobile layout
- `app.js` — stops/cases data, navigation, Three.js particle morphs

Three.js and fonts load from CDN, so an internet connection is needed
for the 3D scene; the full text version remains readable without it.
