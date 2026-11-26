/* Dati per i grafici tematici. Ogni serie riporta fonte e data. */
window.CHARTS = {
  landings: {
    title: "Sbarchi di migranti via mare in Italia, per anno",
    unit: "persone",
    rows: [["2014",170100],["2015",153842],["2016",181436],["2017",119369],["2018",23370],["2019",11471],["2020",34154],["2021",67477],["2022",105131],["2023",157651],["2024",66617],["2025",66316],["2026*",27381]],
    note: "* 2026: dal 1° gennaio all'8 novembre. Nello stesso periodo del 2025 gli sbarchi erano stati 61.353 (−55,4%).",
    src: [{t:"Ministero dell'Interno – Cruscotto statistico giornaliero", u:"https://libertaciviliimmigrazione.dlci.interno.gov.it/sites/default/files/2026-02/Cruscotto%20statistico%20giornaliero%2027-02-2026.pdf", d:"2026-02-27"},
          {t:"Notizie.it – serie storica sbarchi (dati Viminale/UNHCR)", u:"https://www.notizie.it/sbarchi-migranti/", d:"2026-11"}]
  },
  ttf: {
    title: "Prezzo del gas TTF (Amsterdam) nel 2026",
    unit: "€/MWh",
    rows: [
      {d:"2026-03-06", v:69, t:"Chiusura ai massimi da tre anni dopo il blocco di Hormuz", s:{t:"bne IntelliNews", u:"https://www.intellinews.com/european-gas-prices-surge-further-on-hormuz-crisis-430255/"}},
      {d:"2026-03-09", v:64, t:"Futures di aprile, +20% in apertura", s:{t:"QuiFinanza", u:"https://quifinanza.it/economia/gas-prezzi-bollette-aumento/961086/"}},
      {d:"2026-03-13", v:50.1, t:"Ritracciamento a fine settimana", s:{t:"La Sicilia", u:"https://en.lasicilia.it/news/economy/3023584/the-price-of-gas-is-skyrocketing-and-now-the-cold-is-also-arriving-the-war-is-hitting-the-pockets-of-italians.html"}},
      {d:"2026-03-19", v:68, t:"Attacchi iraniani a infrastrutture energetiche", s:{t:"AGI", u:"https://www.agi.it/economia/news/2026-03-19/gas-aumento-prezzo-36181359/"}},
      {d:"2026-08-04", v:54.7, t:"Minimo estivo", s:{t:"SoldiOnline (ANSA)", u:"https://www.soldionline.it/?p=165814"}},
      {d:"2026-08-19", v:63.3, t:"Nuovo rialzo", s:{t:"SoldiOnline (ANSA)", u:"https://www.soldionline.it/?p=167638"}},
      {d:"2026-08-31", v:70.9, t:"Nuovi scontri USA–Iran (massimo intraday)", s:{t:"Euronews", u:"https://it.euronews.com/business/2026/08/31/gas-europeo-in-rialzo-per-la-nuova-escalation-in-medio-oriente"}},
      {d:"2026-10-19", v:88.2, t:"Scorte europee basse in vista dell'inverno", s:{t:"SoldiOnline (ANSA)", u:"https://www.soldionline.it/notizie/forex-commodities/gas-sopra-88-euro-cosa-sta-spingendo-i-contratti-ttf-07"}},
      {d:"2026-10-26", v:97.3, t:"Livello più alto dal 2022", s:{t:"QuiFinanza", u:"https://quifinanza.it/economia/prezzo-gas-stoccaggi-ue/1021399/amp/"}},
      {d:"2026-10-28", v:100.04, t:"Sopra quota 100 per la prima volta da dicembre 2022", s:{t:"SoldiOnline (ANSA)", u:"https://www.soldionline.it/?p=179907"}}
    ],
    note: "Quotazioni riportate dalla stampa nelle date indicate (contratto a scadenza più vicina, chiusura o valore di seduta), non una serie giornaliera completa. Nel 2022, al culmine della crisi energetica, il TTF aveva superato i 300 €/MWh."
  },
  seats: {
    title: "Simulazione dei seggi alla Camera con lo Stabilicum",
    src: {t:"YouTrend per Sky TG24, via L'Espresso", u:"https://lespresso.it/c/politica/2026/9/15/nuova-legge-elettorale-sondaggi-come-andrebbero-le-elezioni-se-si-votasse-oggi-youtrend/64720", d:"2026-09-15"},
    total: 400, majority: 201,
    scenarios: [
      {name:"Futuro Nazionale nel centrodestra", camera:{cdx:226, cl:157}, senato:{cdx:117, cl:74}},
      {name:"Futuro Nazionale da solo", camera:{cdx:139, cl:221}, senato:{cdx:69, cl:110}}
    ],
    parties: {fdi:[125,91], fi:[35,26], fn:[35,25], pd:[79,110], avs:[25,34]},
    note: "I seggi restanti vanno agli altri partiti e liste. Il premio di maggioranza va alla coalizione che supera il 42%: per questo l'ingresso o meno di FN nel centrodestra ribalta il risultato."
  },
  scenarios: {
    title: "Coalizioni secondo il candidato premier del campo largo",
    src: {t:"Only Numbers (Ghisleri) per Porta a Porta, via QN", u:"https://www.quotidiano.net/politica/ultimo-sondaggio-elettorale-ghisleri-e5a7e19b", d:"2026-11-14"},
    rows: [
      {name:"Senza candidato indicato", cl:42.9, cdx:43.7},
      {name:"Con Giuseppe Conte", cl:41.0, cdx:42.7},
      {name:"Con Elly Schlein", cl:40.2, cdx:43.8}
    ],
    note: "Indecisi e astenuti: 41%. Lo stesso istituto stima FdI 28,2%, PD 20,4%, M5S 11,6%, FI 7,6%, FN 6,5%, Lega 6,0%, AVS 6,0%, Azione 3,3%."
  },
  primaries: {
    title: "Primarie del campo largo: simulazione",
    src: {t:"YouTrend per Sky TG24, via Open", u:"https://www.open.online/2026/09/24/sondaggi-politici-governo-meloni-primarie-schlein-vannacci/", d:"2026-09-24"},
    cands: ["Elly Schlein","Giuseppe Conte","Silvia Salis"],
    rows: [{name:"Alta affluenza", v:[31,27,17]}, {name:"Bassa affluenza (solo elettori più motivati)", v:[38.6,22.3,20.7]}],
    note: "Le percentuali non arrivano a 100: la parte restante non è attribuita ai tre candidati nella fonte."
  },
  approval: {
    title: "Giudizio sul governo Meloni",
    rows: [
      {d:"2026-09-04", pos:36, neg:59, s:{t:"YouTrend per Sky TG24, via Open", u:"https://www.open.online/2026/09/24/sondaggi-politici-governo-meloni-primarie-schlein-vannacci/"}},
      {d:"2026-09-24", pos:33, neg:59, s:{t:"YouTrend per Sky TG24, via Open", u:"https://www.open.online/2026/09/24/sondaggi-politici-governo-meloni-primarie-schlein-vannacci/"}}
    ],
    fnAlliance: {yes:51, no:31, na:18, text:"Elettori di centrodestra favorevoli a un'alleanza con Futuro Nazionale", s:{t:"YouTrend per Sky TG24, via Open", u:"https://www.open.online/2026/09/24/sondaggi-politici-governo-meloni-primarie-schlein-vannacci/", d:"2026-09-24"}}
  },
  leaders: {
    title: "Indici di gradimento (Ipsos)",
    src: {t:"Ipsos/Pagnoncelli per il Corriere, via Open", u:"https://www.open.online/2026/10/31/sondaggi-politici-pagnoncelli-fdi-meloni-pd-vannacci-lega/", d:"2026-10-31"},
    rows: [{name:"Giorgia Meloni", v:42, prev:41}, {name:"Governo", v:41, prev:40}, {name:"Matteo Salvini", v:22, prev:20}],
    note: "Indice di gradimento su 100 (quota di giudizi positivi, esclusi i non so). Tra parentesi il dato del mese precedente."
  },
  oppLeaders: {
    title: "Gradimento tra gli elettori di opposizione",
    src: {t:"Eumetra per Piazzapulita, via L'Espresso", u:"https://lespresso.it/c/politica/2026/4/10/sondaggi-eumetra-la7-intenzioni-voto-italiani-fratelli-d-italia-partito-democratico-conte-schlein/61234", d:"2026-04-10"},
    rows: [{name:"Giuseppe Conte", v:69.3}, {name:"Pier Luigi Bersani", v:61.7}, {name:"Elly Schlein", v:60.3}],
    note: "Nel confronto diretto Conte prevaleva su Schlein 55,5% a 44,5%. In una rilevazione Eumetra di ottobre 2026 sulle primarie, tra gli elettori del campo largo, il rapporto era 56,7% a 43,3% (Libero, 21 ott 2026)."
  }
};
