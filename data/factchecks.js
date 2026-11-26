/* Fact-checking: affermazioni di esponenti politici verificate da redazioni di fact-checking indipendenti.
   date = data dell'affermazione; checked = data della verifica; verdict = sintesi del sito della verifica citata.
   Scala: falso · fuorviante · esagerato · impreciso · vero.
   Una affermazione falsa non implica necessariamente la volontà di mentire. */
window.FACTCHECK_META = {
  scale: [
    {id:"falso", label:"Falso", desc:"Il dato o il fatto è smentito dalle fonti ufficiali."},
    {id:"fuorviante", label:"Fuorviante", desc:"Contiene elementi veri, ma presentati in modo da dare un'impressione sbagliata."},
    {id:"esagerato", label:"Esagerato", desc:"La direzione è corretta, ma le dimensioni sono gonfiate."},
    {id:"impreciso", label:"Impreciso", desc:"Sostanzialmente corretto, ma con errori o omissioni rilevanti."},
    {id:"vero", label:"Vero", desc:"Confermato dai dati."}
  ],
  stats2025: {
    text: "Nel 2025 Pagella Politica ha verificato 400 dichiarazioni. Il partito più verificato è stato il PD (82, di cui 72 di Elly Schlein), seguito da Fratelli d'Italia (39).",
    src: {t:"Pagella Politica – I numeri del fact-checking 2025", u:"https://pagellapolitica.it/articoli/analisi-numeri-fact-checking-2025"}
  }
};

window.FACTCHECKS = [
 /* ---------- Fratelli d'Italia ---------- */
 {party:"fdi", who:"Giorgia Meloni", topic:"economy", date:"2025-05", verdict:"falso",
  claim:"I titoli di Stato italiani sono più sicuri di quelli tedeschi.",
  truth:"Lo spread tra BTP e Bund è rimasto sempre positivo: i mercati considerano i titoli italiani più rischiosi di quelli tedeschi, per questo rendono di più. Votato dai lettori come \"errore peggiore\" del 2025 nella Pagella Cup (53% dei voti).",
  src:{t:"Pagella Politica – Pagella Cup 2025", u:"https://pagellapolitica.it/articoli/pagella-cup-2025-vota-errore-peggiore", d:"2025-12"}},
 {party:"fdi", who:"Giorgia Meloni", topic:"economy", date:"2026-05-13", verdict:"impreciso",
  claim:"Questo governo negli ultimi tre anni sulla lotta all'evasione ha recuperato circa 100 miliardi di euro.",
  truth:"La cifra complessiva degli incassi da attività di contrasto è sostanzialmente corretta, ma la gran parte deriva dall'attività ordinaria dell'Agenzia delle Entrate: alle misure straordinarie introdotte dal governo sono attribuibili circa 11,5 miliardi.",
  src:{t:"Pagella Politica", u:"https://pagellapolitica.it/fact-checking/questo-governo-negli-ultimi-tre-anni-sulla-lotta-allevasione-ha-recuperato-circa-100-miliardi-di-euro-in-tre-anni", d:"2026-05-14"}},
 {party:"fdi", who:"Giorgia Meloni", topic:"economy", date:"2026-05-13", verdict:"fuorviante",
  claim:"Sul PNRR, 24 miliardi di strumenti finanziari presentati come già spesi.",
  truth:"I 24 miliardi sono stati trasferiti a strumenti finanziari (fondi, garanzie), non ancora spesi in progetti: secondo i dati disponibili l'avanzamento effettivo era di circa 1,6 miliardi.",
  src:{t:"Pagella Politica (question time al Senato)", u:"https://pagellapolitica.it/fact-checking/questo-governo-negli-ultimi-tre-anni-sulla-lotta-allevasione-ha-recuperato-circa-100-miliardi-di-euro-in-tre-anni", d:"2026-05-14"}},
 {party:"fdi", who:"Giorgia Meloni", topic:"economy", date:"2026-05-13", verdict:"falso",
  claim:"Il Piano Casa prevede 100 mila case e 10 miliardi di euro.",
  truth:"Né le 100 mila abitazioni né i 10 miliardi compaiono nel testo pubblicato in Gazzetta Ufficiale: l'unico stanziamento previsto è di 970 milioni per il 2026–2030.",
  src:{t:"Pagella Politica (question time al Senato)", u:"https://pagellapolitica.it/fact-checking/questo-governo-negli-ultimi-tre-anni-sulla-lotta-allevasione-ha-recuperato-circa-100-miliardi-di-euro-in-tre-anni", d:"2026-05-14"}},

 /* ---------- Partito Democratico ---------- */
 {party:"pd", who:"Elly Schlein", topic:"energy", date:"2026-11-05", verdict:"falso",
  claim:"Le bollette, che sono le più care d'Europa.",
  truth:"Secondo Eurostat (primo semestre 2026) l'Italia è quarta (a pari merito con l'Irlanda) per il prezzo dell'elettricità per le famiglie, quinta per le imprese, sesta per il gas delle famiglie e undicesima per il gas delle imprese. Prezzi alti, ma non i più alti.",
  src:{t:"Pagella Politica (Piazzapulita)", u:"https://pagellapolitica.it/articoli/fact-checking-schlein-conte-piazzapulita", d:"2026-11-06"}},
 {party:"pd", who:"Elly Schlein", topic:"economy", date:"2026-11-05", verdict:"esagerato",
  claim:"Questi tagliano 7 mila insegnanti.",
  truth:"La riduzione prevista è di 6.974 posti, ma di questi 4.925 sono docenti e 2.049 personale ATA (amministrativo, tecnico e ausiliario): gli insegnanti tagliati sono circa 5 mila, non 7 mila.",
  src:{t:"Pagella Politica (Piazzapulita)", u:"https://pagellapolitica.it/articoli/fact-checking-schlein-conte-piazzapulita", d:"2026-11-06"}},
 {party:"pd", who:"Elly Schlein", topic:"economy", date:"2026-11-05", verdict:"impreciso",
  claim:"Sono sempre stata favorevole a una tassazione dei super ricchi.",
  truth:"Secondo la verifica la posizione di Schlein sul tema non è stata sempre lineare nel tempo: l'affermazione è imprecisa.",
  src:{t:"Pagella Politica (Piazzapulita)", u:"https://pagellapolitica.it/articoli/fact-checking-schlein-conte-piazzapulita", d:"2026-11-06"}},
 {party:"pd", who:"Elly Schlein", topic:"economy", date:"2025", verdict:"falso",
  claim:"500 mila giovani se ne sono andati dall'Italia con il governo Meloni.",
  truth:"La cifra di circa 500 mila giovani emigrati si riferisce a un periodo di oltre dieci anni, non ai soli anni del governo Meloni.",
  src:{t:"Pagella Politica – Pagella Cup 2025", u:"https://pagellapolitica.it/articoli/pagella-cup-2025-vota-errore-peggiore", d:"2025-12"}},
 {party:"pd", who:"Elly Schlein", topic:"economy", date:"2024-09-08", verdict:"fuorviante",
  claim:"Meloni e Salvini tagliano 330 milioni di fondo affitto.",
  truth:"I 330 milioni erano stati stanziati per il 2022 dal governo Draghi e non rifinanziati: non si tratta di un taglio a fondi esistenti decisi dal governo Meloni.",
  src:{t:"Pagella Politica (Festa dell'Unità)", u:"https://pagellapolitica.it/articoli/schlein-errori-omissioni-festa-unita-partito-democratico", d:"2024-09-09"}},

 /* ---------- Movimento 5 Stelle ---------- */
 {party:"m5s", who:"Giuseppe Conte", topic:"rights", date:"2026-10-24", verdict:"falso",
  claim:"Non ci siamo mai sognati di introdurre fattispecie di reato, inasprimenti di pena.",
  truth:"Nel marzo 2020 il governo Conte II inasprì la sanzione prevista dal Testo unico delle leggi sanitarie (arresto da 3 a 18 mesi e ammenda da 500 a 5.000 euro) per chi violava le misure anti-Covid.",
  src:{t:"Pagella Politica", u:"https://pagellapolitica.it/articoli/conte-sicurezza-fact-checking", d:"2026-10-26"}},
 {party:"m5s", who:"Giuseppe Conte", topic:"rights", date:"2026-10-24", verdict:"falso",
  claim:"Ha introdotto il divieto del burqa, che già esisteva.",
  truth:"Prima del decreto-legge del 24 settembre 2026 non esisteva un divieto specifico per le scuole: le norme precedenti erano generiche sull'identificabilità in luogo pubblico.",
  src:{t:"Pagella Politica", u:"https://pagellapolitica.it/articoli/conte-sicurezza-fact-checking", d:"2026-10-26"}},
 {party:"m5s", who:"Giuseppe Conte", topic:"rights", date:"2026-10-24", verdict:"esagerato",
  claim:"Oltre 50 nuove fattispecie di reato introdotte dal governo.",
  truth:"I nuovi reati introdotti risultano 21; sono invece 76 i reati esistenti ampliati o con pene aumentate. Conte confonde le due categorie.",
  src:{t:"Pagella Politica", u:"https://pagellapolitica.it/articoli/conte-sicurezza-fact-checking", d:"2026-10-26"}},
 {party:"m5s", who:"Giuseppe Conte", topic:"rights", date:"2026-11-05", verdict:"esagerato",
  claim:"I decreti sicurezza sono norme bavaglio.",
  truth:"Alcune norme sono contestate da giuristi e opposizioni, ma la verifica giudica esagerata la descrizione complessiva dei provvedimenti.",
  src:{t:"Pagella Politica (Piazzapulita)", u:"https://pagellapolitica.it/articoli/fact-checking-schlein-conte-piazzapulita", d:"2026-11-06"}},
 {party:"m5s", who:"Giuseppe Conte", topic:"economy", date:"2025", verdict:"fuorviante",
  claim:"La pressione fiscale è al massimo da dieci anni, mentre noi le tasse le abbiamo abbassate.",
  truth:"La pressione fiscale è salita negli ultimi anni, ma era aumentata anche durante i governi guidati da Conte: il confronto omette questo dato.",
  src:{t:"Pagella Politica – Pagella Cup 2025", u:"https://pagellapolitica.it/articoli/pagella-cup-2025-vota-errore-peggiore", d:"2025-12"}},

 /* ---------- Lega ---------- */
 {party:"lega", who:"Matteo Salvini", topic:"economy", date:"2025-08-11", verdict:"falso",
  claim:"Il Ponte sullo Stretto creerà 120 mila posti di lavoro.",
  truth:"Le stime parlano di 120 mila \"unità di lavoro annue\" distribuite su circa 7 anni, cioè la somma degli anni-lavoro. In cantiere la media prevista è di circa 4.300 persone l'anno, con un picco di 7 mila. Salvini ha ripetuto il dato anche il 13 agosto su Rete4.",
  src:{t:"Pagella Politica", u:"https://pagellapolitica.it/articoli/ponte-stretto-salvini-continua-dato-sbagliato-posti-lavoro", d:"2025-08"}},
 {party:"lega", who:"Matteo Salvini", topic:"rights", date:"2025-09", verdict:"falso",
  claim:"Solo nei Paesi islamici l'omosessualità è punita con il carcere o la morte.",
  truth:"L'omosessualità è reato anche in diversi Paesi non a maggioranza musulmana, in particolare in Africa subsahariana e nei Caraibi.",
  src:{t:"Pagella Politica – Pagella Cup 2025", u:"https://pagellapolitica.it/articoli/pagella-cup-2025-vota-errore-peggiore", d:"2025-12"}},

 /* ---------- Forza Italia ---------- */
 {party:"fi", who:"Antonio Tajani", topic:"economy", date:"2026-09-01", verdict:"falso",
  claim:"La tassa sugli extraprofitti è una tassa da cultura comunista, che in Europa non sta mettendo nessuno.",
  truth:"Tasse sugli extraprofitti sono in vigore in Ungheria e Romania, e sono state approvate in Portogallo e Polonia.",
  src:{t:"Pagella Politica", u:"https://pagellapolitica.it/fact-checking/la-tassa-sugli-extraprofitti-e-una-tassa-da-cultura-comunista-che-in-europa-non-sta-mettendo-nessuno", d:"2026-09-02"}},
 {party:"fi", who:"Antonio Tajani", topic:"economy", date:"2026-06-21", verdict:"fuorviante",
  claim:"L'export italiano ha superato quello del Giappone.",
  truth:"È successo solo in alcuni trimestri; sul dato annuale il Giappone resta davanti all'Italia.",
  src:{t:"Pagella Politica", u:"https://pagellapolitica.it/articoli/tajani-export-italia-giappone", d:"2026-06"}},
 {party:"fi", who:"Antonio Tajani", topic:"conflicts", date:"2026-05-10", verdict:"esagerato",
  claim:"L'Italia è il Paese che dà il maggiore contributo alle operazioni di pace.",
  truth:"Nella classifica ONU dei Paesi che forniscono personale alle missioni di pace (gennaio 2026) l'Italia è diciassettesima.",
  src:{t:"Pagella Politica", u:"https://pagellapolitica.it/articoli/tajani-ruolo-italia-missioni-internazionali", d:"2026-05"}},

 /* ---------- AVS ---------- */
 {party:"avs", who:"Nicola Fratoianni", topic:"economy", date:"2026-09-26", verdict:"falso",
  claim:"Con Meloni hai perso uno stipendio all'anno.",
  truth:"La perdita di potere d'acquisto dei salari reali, circa l'8%, si è accumulata in sei anni, non ogni anno.",
  src:{t:"Pagella Politica", u:"https://pagellapolitica.it/fact-checking/con-meloni-hai-perso-uno-stipendio-allanno", d:"2026-09"}},

 /* ---------- Futuro Nazionale ---------- */
 {party:"fn", who:"Roberto Vannacci", topic:"energy", date:"2026-11-10", verdict:"falso",
  claim:"L'Italia ha il prezzo dell'energia più caro di tutte le aree industrializzate del mondo.",
  truth:"Secondo Eurostat l'Italia non è prima nemmeno in Europa (4ª per l'elettricità delle famiglie, 5ª per quella delle imprese, 6ª per il gas delle famiglie).",
  src:{t:"Pagella Politica (Filorosso, Rai3)", u:"https://pagellapolitica.it/articoli/fact-checking-vannacci-filorosso-rai-tre", d:"2026-11-11"}},
 {party:"fn", who:"Roberto Vannacci", topic:"immigration", date:"2026-11-10", verdict:"fuorviante",
  claim:"4 miliardi spesi l'ultimo anno per gestire l'accoglienza.",
  truth:"Non è un dato ufficiale di spesa: deriva da una stima giornalistica de La Verità (4,5 miliardi).",
  src:{t:"Pagella Politica (Filorosso, Rai3)", u:"https://pagellapolitica.it/articoli/fact-checking-vannacci-filorosso-rai-tre", d:"2026-11-11"}},
 {party:"fn", who:"Roberto Vannacci", topic:"economy", date:"2026-04-20", verdict:"impreciso",
  claim:"Il 70 per cento delle terre rare [cinesi] sono vendute, non prodotte.",
  truth:"La Cina produce direttamente circa il 69% delle terre rare estratte nel mondo, oltre a dominarne la raffinazione.",
  src:{t:"Pagella Politica (Pulp Podcast)", u:"https://pagellapolitica.it/articoli/fact-checking-vannacci-renzi-pulp-fedez-marra", d:"2026-04-21"}},
 {party:"fn", who:"Roberto Vannacci", topic:"rights", date:"2026-04-20", verdict:"fuorviante",
  claim:"Nella Costituzione non c'è una parola su fascismo e antifascismo.",
  truth:"La XII disposizione transitoria e finale vieta la riorganizzazione, sotto qualsiasi forma, del disciolto partito fascista.",
  src:{t:"Pagella Politica (Pulp Podcast)", u:"https://pagellapolitica.it/articoli/fact-checking-vannacci-renzi-pulp-fedez-marra", d:"2026-04-21"}},

 /* ---------- Italia Viva ---------- */
 {party:"iv", who:"Matteo Renzi", topic:"economy", date:"2026-04-20", verdict:"esagerato",
  claim:"Sono 200 mila [gli italiani emigrati] lo scorso anno.",
  truth:"Gli espatri registrati nel 2025 sono stati circa 109 mila.",
  src:{t:"Pagella Politica (Pulp Podcast)", u:"https://pagellapolitica.it/articoli/fact-checking-vannacci-renzi-pulp-fedez-marra", d:"2026-04-21"}},
 {party:"iv", who:"Matteo Renzi", topic:"immigration", date:"2026-04-20", verdict:"vero",
  claim:"Ci sono meno rimpatri con Meloni che con Renzi.",
  truth:"I dati confermano: 12.535 rimpatri nel periodo di riferimento del governo Meloni contro 15.695 durante il governo Renzi.",
  src:{t:"Pagella Politica (Pulp Podcast)", u:"https://pagellapolitica.it/articoli/fact-checking-vannacci-renzi-pulp-fedez-marra", d:"2026-04-21"}},
 {party:"iv", who:"Matteo Renzi", topic:"economy", date:"2026-09-29", verdict:"esagerato",
  claim:"Il rapporto debito pubblico/PIL in Grecia è migliore in questo 2026 di quello italiano.",
  truth:"Secondo la Commissione europea nel 2026 la Grecia è al 140,7% e l'Italia al 138,5%; le stime del Fondo monetario internazionale danno un quadro diverso. L'affermazione presenta come certo un sorpasso che non lo è.",
  src:{t:"Pagella Politica", u:"https://pagellapolitica.it/fact-checking/il-rapporto-debito-pubblico-pil-in-grecia-e-migliore-in-questo-2026-del-rapporto-debito-pubblico-pil-in-italia", d:"2026-10"}},

 /* ---------- Azione ---------- */
 {party:"az", who:"Carlo Calenda", topic:"conflicts", date:"2026-11-11", verdict:"falso",
  claim:"Quando è finita la Guerra fredda l'Italia spendeva il 3% del PIL in difesa, e adesso la metà.",
  truth:"La spesa per la difesa in rapporto al PIL alla fine della Guerra fredda era simile a quella attuale, non doppia.",
  src:{t:"Pagella Politica (Omnibus, La7)", u:"https://pagellapolitica.it/articoli/italia-spesa-difesa-guerra-fredda", d:"2026-11"}}
];
