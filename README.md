# Reskin

One demo page, sixteen design languages. Pick a preview and the whole page — nav, hero, buttons, cards, quote, footer — re-skins live.

![Preview](docs/preview.png)

## Styles

Swiss / International, Bauhaus, Art Deco, Y2K, Memphis, Neo-brutalist, Bento grid, Gradient / Aurora, Monochrome, Collage, Hand-drawn, Pixel art, Organic / Liquid, Maximalist, Brutalist web, Parallax / Immersive.

## Run

```bash
cd frontend
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
cd frontend
npm run build
npm run preview
```

The production build goes to `frontend/dist/`.

## Deploy on Render

Static site, root directory `frontend`:

- Build command: `npm install && npm run build`
- Publish directory: `dist`

## Stack

React 19, Vite 8, plain CSS. Styles are applied with a `data-theme` attribute on the demo canvas; every theme is a CSS variable/override block. Deep links work via the hash, e.g. `#y2k`.

## Structure

```
frontend/src/App.jsx      layout, theme state, tiles, live canvas
frontend/src/themes.js    style names, numbers, descriptions
frontend/src/styles.css   shared canvas layout plus all 16 skins
```
