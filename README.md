# HerStory — Women Who Changed the World

A responsive GitHub Pages website with **208 concise biographies**, search, category and country filters, public portrait lookups, and a separate full biography page for every woman. The collection includes Palestinian and Afghan women, including Meena Keshwar Kamal, alongside women from around the world.

## Upload to GitHub Pages
1. Extract this ZIP.
2. Upload **all seven files** directly into the root of your GitHub repository, replacing older files when prompted.
3. Commit the changes to the branch configured in **Settings → Pages** (commonly `main`, folder `/(root)`).
4. Wait for GitHub Pages to deploy, then hard-refresh the site with `Ctrl + Shift + R`.

## Files
- `index.html` — collection home page
- `styles.css` — responsive home-page design
- `script.js` — search, filters, cards, and portrait loading
- `women.js` — all 208 biography records
- `profile.html` — separate biography page template
- `profile.css` — biography page styling
- `profile.js` — loads the selected biography and portrait

## Portraits
Portraits are looked up from Wikipedia's public API as cards enter the screen. If a suitable public portrait is not available, the card displays its initials as a fallback. The portrait source is linked on each biography page. An internet connection is needed for portraits and web fonts.

Every story card links to `profile.html?name=...`, so selecting a woman opens her own biography page rather than a pop-up.
