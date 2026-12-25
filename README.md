# Politica Italiana Spiegata

Sito statico e apartitico che riassume la politica italiana in vista delle elezioni politiche del 2027:

- **Panoramica** – dati chiave, i due schieramenti, la nuova legge elettorale "Stabilicum", cronologia del 2026
- **Partiti** – scheda di ogni partito (leader, coalizione, gruppo europeo, risultato 2022, media dei sondaggi, novità del 2026)
- **Posizioni per tema** – Ucraina, Israele–Palestina, altri conflitti e difesa, immigrazione, diritti, economia, pensioni, energia
- **Dichiarazioni** – citazioni rappresentative dei leader, ciascuna con data, contesto e link alla fonte (filtrabili)
- **Sondaggi** – andamento interattivo della Supermedia YouTrend/AGI, coalizioni, ultimi sondaggi, risultati di riferimento, tabella completa

Nessuna compilazione e nessuna dipendenza esterna: HTML/CSS/JS puri, con i dati in `data/*.js`.

## Pubblicazione su GitHub Pages

Su GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / root**.
Il sito sarà su `https://caosowl.github.io/italian-politics/`.

## Anteprima in locale

Apri `index.html` nel browser, oppure esegui `python3 -m http.server` e vai su http://localhost:8000.

## Aggiornamento

Vedi la pagina "Metodo e fonti". In breve: aggiungi una riga in `data/polls.js` per ogni nuova media dei sondaggi e nuove dichiarazioni in `data/declarations.js`; le verifiche dei fatti vanno in `data/factchecks.js` e i dati dei grafici tematici in `data/charts.js`. Ogni voce deve avere una data e un link alla fonte.

Fotografia aggiornata al 26 novembre 2026; sezione Ucraina aggiornata al 25 dicembre 2026.
