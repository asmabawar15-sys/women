# HerStory — Women Who Changed the World

A responsive static website featuring **208 biographies**, including **30 Palestinian women, 30 Afghan women, and 148 other women** from around the world. It includes search, country and category filters, biography pop-ups, portrait lookups, and mobile navigation.

## IMPORTANT: Upload files at the repository root
This ZIP is packaged with the five files at the top level (not inside an extra folder).
1. Extract this ZIP on your computer.
2. Open your GitHub repository.
3. Replace the existing files by uploading `index.html`, `styles.css`, `script.js`, `women.js`, and `README.md` directly into the repository main/root page.
4. Commit the changes to the branch configured in **Settings → Pages** (usually `main`, folder `/(root)`).
5. Wait for GitHub Pages to finish deploying, then hard-refresh with **Ctrl + Shift + R**.

## Run locally
Open `index.html` in a browser. Internet access is needed for Google Fonts and Wikipedia portrait lookups.

## Portraits
Portrait thumbnails are requested from Wikipedia when a profile card scrolls into view. Some people do not have a suitable freely available portrait; those cards keep the initials fallback. Each displayed portrait links to its Wikipedia source in the biography dialog.

## Contents
- `index.html` — website structure
- `styles.css` — responsive styling
- `script.js` — search, filters, biography dialog, and portrait loading
- `women.js` — the 208 biography records
- `README.md` — publishing instructions

Biographies are concise introductions and should be fact-checked before formal educational publication.
