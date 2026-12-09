# MLG FAMILY Esports Website

A responsive static homepage for the MLG FAMILY Free Fire community.

## Files
- `index.html` — page structure
- `style.css` — design and responsive layout
- `app.js` — example tournament cards and mobile navigation

## Preview locally
Open `index.html` in a browser.

## Publish with GitHub Pages
1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, and `app.js` to the repository root.
3. Open repository **Settings → Pages**.
4. Under Build and deployment, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site. The URL appears in Settings → Pages.

## Customize
Edit the `tournaments` array in `app.js` to change the sample tournament cards.
Replace the `#` community link in `index.html` with your real community URL.

## Important
This package is a static frontend only. It does not yet include real registration,
live slot reservations, admin authentication, a database, or payment processing.
Do not collect payments using this demo. Those features require a secure backend,
database rules, and an approved payment provider integration.
