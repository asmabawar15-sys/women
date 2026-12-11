# HerStory — Women Who Changed the World

A responsive, static website featuring **208 short biographies** of remarkable women from around the world. It includes search, category filters, biography pop-ups, and a mobile navigation menu.

## Preview locally
1. Download and unzip the project.
2. Open `index.html` in a web browser.
3. For the best local development experience, use Visual Studio Code with the Live Server extension.

## Publish free with GitHub Pages
1. Sign in to [GitHub](https://github.com/) or create a free account.
2. Click **New repository**. Name it `herstory` and choose **Public**.
3. Upload all five project files (`index.html`, `styles.css`, `script.js`, `women.js`, `README.md`) to the repository's main page. You can drag the files into **Add file → Upload files**.
4. Click **Commit changes**.
5. Open the repository's **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch **main** and folder **/(root)**, then click **Save**.
8. Wait a minute or two. GitHub will show your public website address in the Pages section. It will look like `https://YOUR-USERNAME.github.io/herstory/`.

If your repository is named `YOUR-USERNAME.github.io`, the website address will instead be `https://YOUR-USERNAME.github.io/`.

## Edit the biographies
Open `women.js`. Each woman is an object with `name`, `category`, `origin`, `years`, `role`, and `bio` fields. Add another object to the array to add a story. Categories currently used: `Science`, `Leadership`, `Arts`, `Activism`, `Sports`, and `Literature`.

## Notes
- This project is static HTML, CSS, and JavaScript. No paid hosting or build tools are required.
- Google Fonts are loaded from Google Fonts when internet access is available; system fallbacks are included.
- The artwork is CSS-generated, so no external portrait images are required.
- Biographies are concise introductions, not exhaustive historical accounts. Please fact-check and expand entries before using the site as a formal educational publication.

## New collection and portraits
The site now includes 100 additional women, bringing the collection to 208 profiles. The new group gives a majority of its places to Palestinian and Afghan women, including Meena Keshwar Kamal, alongside anti-colonial, anti-apartheid, Indigenous-rights, democracy, and social-justice figures from around the world.

Portrait thumbnails are looked up from English Wikipedia when a story is displayed. Where a public portrait is available, it appears on the card and in the biography pop-up, with a link to its Wikipedia page. If no suitable portrait is available or the visitor is offline, the initials artwork remains as a fallback. Photos are fetched at viewing time and are not bundled into the ZIP.
