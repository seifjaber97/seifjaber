# seifjaber.com

My personal site: research, work and writing.

## What each file is

- `index.html` – the homepage
- `research/ai-exposure/index.html` – the thesis project page
- `assets/site.css` – the dark design: header, footer, homepage, cards, pop-ups
- `assets/style.css` – extra styles for the research pages (job lookup, findings)
- `assets/home.js` – homepage: the project list (edit `PROJECTS` at the top to add a card), the live network, search (Ctrl+K)
- `assets/explorer.js` – the job lookup on the thesis page
- `research/ai-exposure/network.json` – the network data, made by Step 24 of the notebook
- `favicon.svg` – the little icon in the browser tab
- `404.html` – the page people see if a link is broken
- `CNAME` – tells GitHub Pages to use the domain seifjaber.com
- `robots.txt` and `sitemap.xml` – help Google find and index the pages

## Adding a new research project

1. Copy the folder `research/ai-exposure` and rename the copy, e.g. `research/my-new-question`.
2. Change the text in the new `index.html`.
3. Add it to the `PROJECTS` list at the top of `assets/home.js`.
4. Add its address to `sitemap.xml`.

After changing a .css or .js file, raise the `?v=` number where the pages load it (e.g. `?v=3` → `?v=4`) so visitors get the new version.

## Company logos (Experience page)

Save each logo as a square PNG in `assets/logos/` with these names:
ef.png, corvinus.png, altibbi.png, publicis.png, coalition.png, dbseer.png, jumshat.png.
Until a file is there, the page shows the company's coloured initials instead.

## Jobs and projects

Both live in `assets/portfolio.js`: `PORTFOLIO_ITEMS` (project cards) and `CAREER_SPINE` (roles and milestones).

## research/italian-academics/
Applied Network Science project: network position and h-index in Italian academia.
- `index.html` — the page
- `fields.js` — the field network explorer
- `data/` — one small file per field (64 fields) plus `index.json`; made from Coauthorship_Network_AGG.graphml (no names or universities)
- `img/` — figures from the report

## Experience page extras
- `assets/Seif_Jaber-CV.pdf` — the CV behind every "Download CV" button. Replace this file (same name) to update it.
- `assets/aura/` — AURA screenshots (demo data). The list and captions are at the bottom of `experience/index.html` (AURA_SHOTS).
