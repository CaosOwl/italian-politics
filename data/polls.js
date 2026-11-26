/* Intenzioni di voto.
   series: Supermedia YouTrend/AGI (media ponderata dei sondaggi nazionali), per data di pubblicazione.
   Valore assente = non riportato in quell'edizione / partito non ancora rilevato.
   Le righe con derived:true hanno alcuni valori ricostruiti dalla variazione indicata nell'edizione successiva. */
window.POLLS = {
  updated: "2026-11-26",
  source: {t:"Supermedia YouTrend/AGI", u:"https://www.agi.it/tag/supermedia-agi-youtrend/"},
  elections: [
    {label:"Elezioni politiche 2022 (Camera, proporzionale)", date:"2022-09-25",
     v:{fdi:26.0, pd:19.1, m5s:15.4, lega:8.8, fi:8.1, az:7.8, avs:3.6, pe:2.8, nm:0.9},
     note:"Azione e Italia Viva si presentarono in lista unica (7,8%). Coalizioni: centrodestra 43,8%, centrosinistra 26,1%.",
     src:{t:"Wikipedia – sondaggi per le prossime elezioni politiche", u:"https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_Italian_general_election"}},
    {label:"Elezioni europee 2024", date:"2024-06-09",
     v:{fdi:28.8, pd:24.1, m5s:10.0, fi:9.6, lega:9.0, avs:6.8, az:3.4},
     note:"FI si presentò con Noi Moderati; Italia Viva e +Europa insieme come Stati Uniti d'Europa (3,8%)."}
  ],
  series: [
    {d:"2025-10-30", fdi:30.5, pd:21.8, m5s:12.2, fi:9.2, lega:8.5, avs:6.6, az:3.3, iv:2.5, pe:1.8, nm:0.8, src:"https://www.agi.it/politica/news/2025-10-30/sondaggi-fratelli-italia-pd-lega-m5s-33931333/"},
    {d:"2025-12-18", fdi:29.8, pd:22.2, m5s:12.2, fi:8.8, lega:8.4, avs:6.4, az:3.5, iv:2.5, pe:1.7, nm:1.1, src:"https://quifinanza.it/politica/sondaggi-politici-3-gennaio-2026/951887/"},
    {d:"2026-01-15", fdi:30.2, pd:22.4, m5s:12.0, fi:8.9, lega:8.4, avs:6.3, az:3.2, iv:2.5, src:"https://www.agi.it/politica/news/2026-01-15/supermedia-agi-youtrend-fdi-pd-m5s-35104730/"},
    {d:"2026-01-22", fdi:30.0, pd:22.2, m5s:12.3, fi:8.6, lega:8.2, avs:6.4, az:3.2, iv:2.3, pe:1.7, nm:1.1, src:"https://quifinanza.it/politica/sondaggi-politici-24-gennaio-2026/954702/amp/"},
    {d:"2026-02-12", fdi:29.7, pd:22.1, m5s:12.0, fi:9.1, lega:7.4, avs:6.3, fn:2.9, az:3.2, iv:2.3, src:"https://quifinanza.it/politica/sondaggi-politici-14-febbraio-2026/957813/"},
    {d:"2026-02-19", fdi:29.3, pd:22.1, m5s:11.8, fi:9.1, lega:7.1, avs:6.4, fn:3.0, az:3.4, iv:2.4, pe:1.6, nm:1.0, src:"https://www.agi.it/politica/news/2026-02-19/supermedia-vannacci-referendum-35693129/"},
    {d:"2026-02-26", fdi:29.1, pd:22.1, m5s:11.8, fi:8.9, lega:7.0, avs:6.7, fn:3.0, az:3.4, iv:2.2, pe:1.6, src:"https://www.agi.it/politica/news/2026-02-26/supermedia-agi-youtrend-c-destra-scende-anche-su-referendum-35809687/"},
    {d:"2026-03-05", fdi:28.8, pd:21.6, m5s:12.4, fi:8.7, lega:6.5, avs:6.7, fn:3.2, az:3.3, iv:2.2, pe:1.6, nm:1.1, derived:true, src:"https://quifinanza.it/politica/sondaggi-politici-7-marzo-2026/960605/amp/"},
    {d:"2026-03-26", fdi:28.2, pd:21.8, m5s:13.2, fi:8.9, lega:6.3, avs:6.7, fn:3.6, az:3.0, iv:2.2, pe:1.5, nm:1.2, cl:45.4, cdx:44.6, src:"https://www.agi.it/politica/news/2026-03-26/supermedia-sondaggi-campo-largo-fdi-36311992/"},
    {d:"2026-04-23", fdi:28.2, pd:22.4, m5s:12.8, fi:8.3, lega:7.3, avs:6.2, fn:3.5, az:3.0, iv:2.6, pe:1.5, nm:1.1, cl:45.3, cdx:44.9, src:"https://www.agi.it/politica/news/2026-04-23/supermedia-sondaggi-centrodestra-campo-largo-36718756/"},
    {d:"2026-05-07", fdi:27.8, pd:22.3, m5s:13.2, fi:8.2, lega:6.6, avs:6.5, fn:3.6, az:3.0, iv:2.4, pe:1.4, nm:1.2, cl:45.8, cdx:43.9, src:"https://www.quotidiano.net/politica/sondaggi-politici-supermedia-yveh1xe1"},
    {d:"2026-06-04", fdi:28.2, pd:21.8, m5s:13.0, fi:8.2, lega:6.7, avs:6.6, fn:4.3, az:3.0, cl:45.1, cdx:44.1, src:"https://www.agi.it/politica/news/2026-06-04/supermedia-agi-youtrend-sondaggi-politici-37384535/"},
    {d:"2026-06-18", fdi:28.2, pd:21.7, m5s:12.7, fi:7.9, lega:6.5, avs:6.4, fn:4.9, az:3.0, iv:2.3, pe:1.4, nm:1.2, cl:44.6, cdx:43.8, src:"https://www.agi.it/politica/news/2026-06-18/supermedia-nuovo-record-vannacci-fnv-37624032/"},
    {d:"2026-06-25", fdi:27.8, pd:21.4, m5s:12.8, fi:8.0, lega:6.2, avs:6.6, fn:5.3, az:3.2, iv:2.3, pe:1.4, nm:1.1, pld:1.4, cl:44.5, cdx:43.2, src:"https://www.agi.it/politica/news/2026-06-25/supermedia-centrodestra-pld-37728694/"},
    {d:"2026-07-02", fdi:27.6, pd:21.3, m5s:13.4, fi:7.9, lega:6.2, avs:6.3, fn:5.9, az:3.0, iv:2.3, pld:1.5, cl:44.8, cdx:42.8, src:"https://www.quotidiano.net/politica/sondaggi-politici-supermedia-agi-youtrend-dko1uqdn"},
    {d:"2026-07-09", fdi:27.7, pd:21.5, m5s:13.0, fi:7.8, lega:5.8, avs:6.5, fn:6.2, az:3.0, iv:2.3, pe:1.3, nm:1.0, cl:44.7, cdx:42.3, src:"https://www.agi.it/politica/news/2026-07-09/supermedia-fn-sorpassa-lega-37937536/"},
    {d:"2026-07-16", fdi:27.0, pd:21.3, m5s:12.8, fi:8.1, lega:5.9, avs:6.5, fn:6.5, az:3.1, iv:2.4, pe:1.3, nm:1.2, cl:44.3, cdx:42.2, src:"https://www.agi.it/politica/news/2026-07-16/supermedia-fn-fdi-38062634/"},
    {d:"2026-07-23", fdi:26.3, pd:21.0, m5s:12.9, fi:8.0, lega:6.2, avs:6.2, fn:6.8, az:3.1, iv:2.5, pe:1.3, nm:1.3, cl:44.0, cdx:41.8, src:"https://www.agi.it/politica/news/2026-07-23/supermedia-fdi-38193910/"},
    {d:"2026-07-30", fdi:26.7, pd:21.2, m5s:13.0, fi:8.0, lega:5.9, avs:6.4, fn:7.1, az:3.1, iv:2.3, pe:1.4, nm:1.0, cl:44.3, cdx:41.6, src:"https://www.agi.it/politica/news/2026-07-30/supermedia-fdi-fn-38303316/"},
    {d:"2026-09-10", fdi:26.9, pd:21.0, m5s:12.1, fi:7.6, lega:5.6, avs:6.3, fn:7.6, az:3.7, iv:2.4, pe:1.4, nm:1.0, cl:43.2, cdx:41.1, derived:true, src:"https://lespresso.it/c/politica/2026/09/10/youtrend-sondaggio-futuro-nazionale-vannacci-forza-italia-tajani-meloni/64646"},
    {d:"2026-09-17", fdi:26.6, pd:21.1, m5s:12.5, fi:7.4, lega:5.6, avs:6.4, fn:7.7, az:3.3, iv:2.3, pe:1.5, nm:1.1, cl:43.9, cdx:40.7, src:"https://www.agi.it/agiprima/supermedia-agiyoutrend-prima-volta-cdestra-sotto-41percent-agi:sur:39116693/"},
    {d:"2026-10-01", fdi:26.8, pd:20.4, m5s:12.8, fi:7.4, lega:5.7, avs:6.3, fn:7.7, az:3.2, iv:2.2, pe:1.7, nm:1.1, pld:1.3, cl:43.4, cdx:41.1, src:"https://www.agi.it/agiprima/supermedia-agiyoutrend-vannacci-si-ferma-pd-al-204percent-2-agi:sur:39341534/"},
    {d:"2026-10-15", fdi:27.2, pd:20.1, m5s:12.4, fi:7.4, lega:6.0, avs:6.4, fn:7.2, az:3.2, iv:2.4, pe:1.7, nm:1.2, pld:1.4, scn:1.1, cl:43.1, cdx:42.9, src:"https://www.agi.it/politica/news/2026-10-15/supermedia-vannacci-calo-centrodestra-tallona-campo-largo-39544900/"},
    {d:"2026-10-29", fdi:27.9, pd:20.2, m5s:11.9, fi:7.4, lega:6.1, avs:6.2, fn:6.1, az:3.3, iv:2.4, pe:1.5, nm:1.1, pld:1.3, scn:1.1, cl:43.8, cdx:43.7, derived:true, src:"https://www.agi.it/politica/news/2026-10-29/supermedia-pari-centrodestra-centrosinistra-vannacci-scende-39764231/"},
    {d:"2026-11-12", fdi:27.5, pd:20.4, m5s:13.0, fi:7.2, lega:5.8, avs:6.2, fn:6.6, az:3.1, iv:2.3, pe:1.4, nm:1.1, pld:1.2, scn:1.0, src:"https://quifinanza.it/politica/sondaggi-politici-14-novembre-2026/1024271/amp/"}
  ],
  latest: [
    {pollster:"SWG for TG La7", field:"11–16 nov 2026", pub:"2026-11-16", n:1200,
     v:{fdi:28.6, pd:20.7, m5s:12.5, fi:7.1, avs:6.2, fn:5.8, lega:5.7, az:3.1, iv:2.4, pe:1.3, nm:1.1, scn:1.1},
     coal:"Centrosinistra 44,9% · Centrodestra 43,6% (28% indecisi/non si esprimono)",
     src:"https://quifinanza.it/politica/sondaggi-politici-18-novembre-2026/1024783/"},
    {pollster:"Supermedia YouTrend/AGI (media di 12 sondaggi)", field:"29 ott – 11 nov 2026", pub:"2026-11-12", n:null,
     v:{fdi:27.5, pd:20.4, m5s:13.0, fi:7.2, fn:6.6, avs:6.2, lega:5.8, az:3.1, iv:2.3, pe:1.4, pld:1.2, nm:1.1, scn:1.0},
     coal:"Somme riportate da QuiFinanza: centrosinistra (PD, M5S, AVS, IV, +E) 43,3% · centrodestra (FdI, FI, Lega, NM, ScN) 42,6%, oppure 43,8% con il PLD",
     src:"https://quifinanza.it/politica/sondaggi-politici-14-novembre-2026/1024271/amp/"},
    {pollster:"SWG for TG La7", field:"28 ott – 2 nov 2026", pub:"2026-11-02", n:1200,
     v:{fdi:29.0, pd:20.6, m5s:12.6, fi:7.2, avs:6.2, fn:5.8, lega:5.5, az:3.1, iv:2.2, pe:1.3},
     coal:"", src:"https://quifinanza.it/politica/sondaggi-politici-4-novembre-2026/1022610/amp/"},
    {pollster:"Ipsos (Corriere della Sera)", field:"26–29 ott 2026", pub:"2026-10-31", n:1000,
     v:{fdi:26.7, pd:19.9, m5s:14.9, fn:7.9, fi:6.3, avs:6.3, lega:5.6, az:3.0, iv:2.0, pe:1.8, nm:0.8},
     coal:"Centrosinistra 44,9% · Centrodestra 39,4% (come riportato su Wikipedia)",
     src:"https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_Italian_general_election"}
  ],
  referendum: {date:"2026-03-23", title:"Referendum costituzionale sulla riforma della giustizia (separazione delle carriere)", no:53.7, yes:46.3, turnout:"≈58,9%",
    src:"https://www.ilgiorno.it/politica/referendum-risultati-no-si-bocciata-riforma-nordio-kpvukuhu"}
};
