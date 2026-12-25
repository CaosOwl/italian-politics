/* Schede dei partiti. Dati: 2022 = voto proporzionale Camera (25 set 2022);
   sondaggio = Supermedia YouTrend/AGI del 12 nov 2026 (l'ultima disponibile al momento della stesura). */
window.PARTIES = [
  {
    id: "fdi", name: "Fratelli d'Italia", short: "FdI", color: 1,
    leader: "Giorgia Meloni (Presidente del Consiglio)",
    coalition: "Centrodestra (al governo)", euGroup: "ECR",
    r2022: 26.0, r2024eu: 28.8, poll: 27.5,
    summary: "Partito nazional-conservatore e prima forza in Parlamento. Guida il governo in carica dall'ottobre 2022, che il 4 settembre 2026 è diventato il più longevo della storia della Repubblica. È primo in tutti i sondaggi, ma è sceso dal 30% circa di inizio 2026 dopo la sconfitta al referendum sulla giustizia di marzo e la crescita, alla sua destra, di Futuro Nazionale di Roberto Vannacci.",
    developments: [
      "23 mar 2026 – La riforma costituzionale della giustizia (separazione delle carriere) è bocciata al referendum: No 53,7%, affluenza circa 59%.",
      "14 apr 2026 – Il governo sospende il rinnovo automatico del memorandum di difesa Italia–Israele.",
      "23 set 2026 – Approvazione definitiva della legge delega sul nucleare.",
      "8 ott 2026 – Approvazione definitiva della nuova legge elettorale (\"Stabilicum\"), primo firmatario il capogruppo FdI Galeazzo Bignami.",
      "28 ott 2026 – Il Consiglio dei ministri approva il disegno di legge di bilancio 2027 (circa 26 miliardi)."
    ]
  },
  {
    id: "pd", name: "Partito Democratico", short: "PD", color: 2,
    leader: "Elly Schlein (Segretaria)",
    coalition: "Centrosinistra \"campo largo\" (opposizione)", euGroup: "S&D",
    r2022: 19.1, r2024eu: 24.1, poll: 20.4,
    summary: "Principale partito del centrosinistra e pilastro del \"campo largo\" con M5S e AVS. Schlein è candidata alle primarie di coalizione previste per febbraio 2027. Il partito è diviso tra la segreteria e una minoranza riformista, soprattutto su Ucraina e Israele; nel 2026 lo hanno lasciato due figure di rilievo.",
    developments: [
      "4 giu 2026 – L'eurodeputata e vicepresidente del Parlamento europeo Pina Picierno lascia il PD e fonda \"Spazio Pubblico\", alleata di Azione.",
      "30 ott 2026 – PD, M5S e AVS fissano la tabella di marcia: programma comune entro fine novembre, primarie a febbraio 2027.",
      "17 nov 2026 – Il PD vota contro la legge sull'antisemitismo (definizione IHRA); cinque riformisti si astengono. Il 18 novembre l'ex deputato Emanuele Fiano lascia il partito in segno di protesta."
    ]
  },
  {
    id: "m5s", name: "Movimento 5 Stelle", short: "M5S", color: 3,
    leader: "Giuseppe Conte (Presidente)",
    coalition: "Centrosinistra \"campo largo\" (opposizione)", euGroup: "The Left",
    r2022: 15.4, r2024eu: 10.0, poll: 13.0,
    summary: "Movimento populista-progressista guidato dall'ex presidente del Consiglio Giuseppe Conte. Fa parte del campo largo ma è il partito più distante dal PD in politica estera: è contrario a nuovi aiuti militari all'Ucraina. Il suo \"Reddito 2.0\" (nuovo reddito di cittadinanza) è entrato nel programma di coalizione a novembre 2026, mese in cui il Movimento ha guadagnato circa un punto nei sondaggi.",
    developments: [
      "19–20 set 2026 – L'assemblea di programma \"Nova\" a Milano vota i 20 punti da portare al tavolo della coalizione, tra cui il Reddito 2.0.",
      "Ago–set 2026 – Conte dice che il M5S non voterà nuovi aiuti militari a Kiev e che la questione può essere decisa dalle primarie.",
      "Nov 2026 – Accordo nel campo largo su un reddito minimo garantito che sostituisce il vecchio Reddito di cittadinanza."
    ]
  },
  {
    id: "fi", name: "Forza Italia", short: "FI", color: 4,
    leader: "Antonio Tajani (Segretario, vicepresidente del Consiglio e ministro degli Esteri)",
    coalition: "Centrodestra (al governo)", euGroup: "PPE",
    r2022: 8.1, r2024eu: 9.6, poll: 7.2,
    summary: "Partito liberal-conservatore ed europeista fondato da Silvio Berlusconi. È il membro più moderato della coalizione: propone la cittadinanza per i minori che completano dieci anni di scuola (\"Ius scholae / Ius Italiae\"), sostiene una legge nazionale sul fine vita e appoggia con decisione l'Ucraina. Contrario a un'alleanza con Vannacci.",
    developments: [
      "Feb 2026 – Tajani rappresenta l'Italia come osservatore alla prima riunione del Board of Peace di Trump per Gaza.",
      "Giu 2026 – FI (sen. Stefania Craxi) rimanda in commissione il ddl sul fine vita per cercare un testo condiviso.",
      "Il ministro dell'Ambiente e della Sicurezza energetica Gilberto Pichetto Fratin (FI) è l'autore della legge sul nucleare approvata il 23 set 2026."
    ]
  },
  {
    id: "fn", name: "Futuro Nazionale", short: "FN", color: 5,
    leader: "Roberto Vannacci (Presidente)",
    coalition: "Fuori da entrambe le coalizioni (dialogo con il centrodestra)", euGroup: "Europa delle Nazioni Sovrane",
    r2022: null, r2024eu: null, poll: 6.6,
    summary: "Partito di destra radicale fondato a febbraio 2026 dal generale in congedo ed eurodeputato Roberto Vannacci dopo l'uscita dalla Lega. Ha toccato il 7,7% nelle medie di settembre 2026, per poi calare. Il programma ruota attorno alla \"remigrazione\", a una linea sovranista verso l'UE, allo stop alle armi all'Ucraina e ai valori della famiglia tradizionale. Vannacci dice che si alleerà con Meloni solo con un accordo scritto.",
    developments: [
      "3–10 feb 2026 – Vannacci lascia la Lega; lo statuto del partito viene depositato dal notaio.",
      "13–14 giu 2026 – Assemblea costituente a Roma.",
      "11–24 ago 2026 – Pubblicate le prime due parti del programma (\"Base Ideologica e Programmatica 2027–2037\").",
      "8 ott 2026 – I parlamentari di FN si astengono nel voto finale sulla legge elettorale."
    ]
  },
  {
    id: "avs", name: "Alleanza Verdi e Sinistra", short: "AVS", color: 6,
    leader: "Angelo Bonelli (Europa Verde) e Nicola Fratoianni (Sinistra Italiana)",
    coalition: "Centrosinistra \"campo largo\" (opposizione)", euGroup: "Verdi/ALE e The Left",
    r2022: 3.6, r2024eu: 6.8, poll: 6.2,
    summary: "Alleanza rosso-verde e componente più a sinistra del campo largo. Chiede una patrimoniale sui super-ricchi e una \"bolletta sociale\" per l'energia, è contraria al nucleare, ha finora votato contro gli aiuti militari all'Ucraina (a dicembre 2026 ha aperto ad armi solo difensive) ed è stata la forza più netta su Gaza.",
    developments: [
      "Ott 2026 – Presenta il pacchetto energia \"bolletta sociale\" e una proposta di imposta progressiva sui super-ricchi.",
      "Nov 2026 – Bonelli e Fratoianni affermano che senza patrimoniale nel programma non ha senso fare primarie né coalizione."
    ]
  },
  {
    id: "lega", name: "Lega", short: "Lega", color: 7,
    leader: "Matteo Salvini (Segretario federale, vicepresidente del Consiglio e ministro delle Infrastrutture)",
    coalition: "Centrodestra (al governo)", euGroup: "Patrioti per l'Europa",
    r2022: 8.8, r2024eu: 9.0, poll: 5.8,
    summary: "Partito della destra populista con radici nell'autonomismo del Nord. È il più colpito dalla scissione di Vannacci: è sceso sotto il 6% ed è stato superato da FN a luglio 2026. Salvini è stato rieletto in un congresso straordinario a ottobre 2026 con la linea dello stop a soldi e armi all'Ucraina e del blocco dell'aumento dell'età pensionabile.",
    developments: [
      "Feb 2026 – Vannacci, vicesegretario della Lega, esce per fondare Futuro Nazionale.",
      "23–25 ott 2026 – Congresso straordinario a Milano: Salvini rieletto (quarta volta) contro Massimo Garavaglia; nuovo simbolo \"Lega Italia federale\".",
      "5 nov 2026 – Il ministro leghista Calderoli vota contro l'impugnazione della legge veneta sul fine vita; Salvini non partecipa al voto.",
      "17 nov 2026 – Il capogruppo al Senato Massimiliano Romeo è sostituito da Marco Dreosto."
    ]
  },
  {
    id: "az", name: "Azione", short: "Azione", color: 8,
    leader: "Carlo Calenda (Segretario)",
    coalition: "Centro indipendente (fuori da entrambe le coalizioni)", euGroup: "Renew Europe",
    r2022: 7.8, r2022note: "lista unica con Italia Viva", r2024eu: 3.4, poll: 3.1,
    summary: "Partito centrista, liberale ed europeista che si propone contro quello che Calenda chiama \"bipopulismo\". Dall'estate 2026 è alleato con Spazio Pubblico di Pina Picierno; nei sondaggi compare come \"Azione con Spazio Pubblico\". Favorevole al nucleare (ha votato la legge) e nettamente pro-Ucraina. (Il dato 2022 è quello della lista unica Azione–Italia Viva.)",
    developments: [
      "Giu–lug 2026 – Alleanza con Spazio Pubblico.",
      "23 set 2026 – Vota a favore della legge sul nucleare.",
      "17 nov 2026 – Vota a favore della legge sull'antisemitismo."
    ]
  },
  {
    id: "iv", name: "Italia Viva – Casa Riformista", short: "IV", color: null,
    leader: "Matteo Renzi",
    coalition: "Centrosinistra (ala riformista, fuori dal nucleo PD-M5S-AVS)", euGroup: "Renew Europe",
    r2022: null, r2024eu: null, poll: 2.3,
    summary: "Partito centrista dell'ex presidente del Consiglio Matteo Renzi, che sta organizzando una lista più ampia, \"Casa Riformista\". Renzi dice di \"non far parte del campo largo\" ma che il centrosinistra non può vincere senza una componente riformista. Conte (M5S) si è più volte opposto al suo ingresso.",
    developments: [
      "Lug 2026 – I gruppi parlamentari diventano \"Italia Viva – Casa Riformista\".",
      "23 set 2026 – Si astiene sulla legge sul nucleare. 17 nov 2026 – vota a favore della legge sull'antisemitismo."
    ]
  },
  {
    id: "pe", name: "+Europa", short: "+Europa", color: null,
    leader: "Riccardo Magi (Segretario)",
    coalition: "Centrosinistra", euGroup: "Renew Europe",
    r2022: 2.8, r2024eu: null, poll: 1.4,
    summary: "Partito liberale, radicale e federalista. Nettamente pro-Ucraina ed europeista; insieme ad AVS chiede la legalizzazione della cannabis nel programma del centrosinistra. Ha definito la nuova legge elettorale una \"torsione antidemocratica\"."
  },
  {
    id: "nm", name: "Noi Moderati", short: "NM", color: null,
    leader: "Maurizio Lupi (Presidente), Mara Carfagna (Segretaria)",
    coalition: "Centrodestra (al governo)", euGroup: "PPE (affiliato)",
    r2022: 0.9, r2024eu: null, poll: 1.1,
    summary: "Componente centrista e di ispirazione cristiano-democratica del centrodestra, allargata al \"Centro popolare\" di Carfagna e Mariastella Gelmini. Pro-Ucraina, favorevole al nucleare, punta a riconquistare gli elettori moderati che si astengono."
  },
  {
    id: "pld", name: "Partito Liberaldemocratico", short: "PLD", color: null,
    leader: "Luigi Marattin (Segretario)",
    coalition: "Indeciso – dialogo con il centrodestra", euGroup: "—",
    r2022: null, r2024eu: null, poll: 1.2,
    summary: "Partito liberale fondato a marzo 2025 dall'economista Luigi Marattin (ex PD, ex IV). Il 3 nov 2026 la direzione nazionale ha votato 26 a 21 per aprire interlocuzioni con il centrodestra; una minoranza guidata dal presidente Andrea Marcucci vuole restare nel centro indipendente, ed è possibile una scissione."
  },
  {
    id: "scn", name: "Sud chiama Nord – Sindaci d'Italia", short: "ScN", color: null,
    leader: "Cateno De Luca (portavoce; sindaco di Taormina)",
    coalition: "Centrodestra (dall'ottobre 2026)", euGroup: "—",
    r2022: null, r2024eu: null, poll: 1.0,
    summary: "Movimento civico-autonomista siciliano che, insieme alla nuova rete di sindaci \"Sindaci d'Italia\", è entrato nel centrodestra a ottobre 2026. Meloni ha salutato l'alleanza con un videomessaggio alla convention di Roma."
  }
];
