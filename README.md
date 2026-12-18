# HIMALAYAS Study site

Static site (no build step) for GitHub Pages.

## Deploy
1. Create a repo and push these files to the root of the `main` branch.
2. Settings > Pages > Build and deployment > Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site goes live at `https://<user>.github.io/<repo>/`. All links are relative, so a project URL works.

## Adding a newsletter
1. Copy `newsletter-2026-12.html` to e.g. `newsletter-2027-02.html` and edit the content.
2. Add a card at the top of `newsletters.html` (move the "Latest" badge) and update the featured story in `index.html`.

## Editing
- Styles: `assets/style.css` (colours are CSS variables at the top).
- The About text on `index.html` is a placeholder built from the newsletter. Replace it with the official study description.
