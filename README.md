# Italian Politics Explained

A non-partisan static website summarising Italian politics ahead of the 2027 general election:

- **Overview** – key facts, the two coalitions, the new "Stabilicum" electoral law, a 2026 timeline
- **Parties** – profile of each party (leader, coalition, EU group, 2022 result, poll average, 2026 developments)
- **Positions by topic** – Ukraine, Israel–Palestine, other conflicts & defence, immigration, rights, economy, pensions, energy
- **Key statements** – representative quotes from leaders, original Italian + English, each with date and source link (filterable)
- **Polls** – interactive trend of the Supermedia YouTrend/AGI average, coalition trend, latest polls, reference results, full data table

No build step and no external dependencies: plain HTML/CSS/JS, with data in `data/*.js`.

## Publish on GitHub Pages

```bash
git remote add origin https://github.com/<your-user>/italian-politics.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / root**.
The site will be at `https://<your-user>.github.io/italian-politics/`.

## Preview locally

Open `index.html` directly in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

## Updating

See `about.html` ("How to update the site"). In short: add a row to `data/polls.js` for each new poll average, and add statements to `data/declarations.js`. Every entry must have a date and a source link.

Content snapshot: 26 November 2026.
