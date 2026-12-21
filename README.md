# Vijayapura (Bijapur) Heritage Portal
HTML, CSS, JavaScript. Data: `places.csv`, `database.sql` (MySQL), `data.js` (used by the site).

## Publish on GitHub Pages
1. Create a public repository and upload everything inside this folder (index.html at the top level).
2. Settings > Pages > Source: "Deploy from a branch" > `main`, `/ (root)` > Save.
3. Your link: https://USERNAME.github.io/REPOSITORY/

## Notes
- Login is a demo stored in the visitor's browser, not Google sign-in. Do not use real Gmail passwords.
- To add a temple, add an entry to `data.js` with the next `id` (keep ids in order).
- The list is a starter set, not every temple. Verify facts with the source links.
- The `.sql` file is for a future server version; GitHub Pages cannot run MySQL.
