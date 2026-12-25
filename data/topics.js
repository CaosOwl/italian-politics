/* Posizioni per tema. Per ogni partito: stance (sintesi), text, src [{t,u,d}].
   Le fonti sono gli articoli usati per scrivere la voce; le date sono quelle di pubblicazione. */
window.TOPICS = [
{
 id: "ukraine", name: "Guerra in Ucraina", icon: "🇺🇦",
 context: "L'invasione russa su larga scala è al quinto anno. Il 23 dicembre 2026 è iniziata la prima di tre tregue di 48 ore (Natale, Capodanno, Natale ortodosso) concordate con la mediazione USA. In Italia il 31 dicembre scade l'autorizzazione a cedere materiali militari a Kiev: il Consiglio dei ministri del 29 dicembre è chiamato a prorogarla al 2027, poi il Parlamento avrà 60 giorni per convertire il decreto. La Lega chiede in cambio l'impegno a non inviare nuove armi fino a fine legislatura. Il 22 dicembre il campo largo ha trovato un'intesa sul programma che parla di \"sostegno al popolo ucraino\" e \"pace negoziata\" senza citare le armi.",
 contextSources: [
  {t:"Euronews – Il decreto Ucraina arriva in Cdm", u:"https://it.euronews.com/2026/12/24/ucraina-il-decreto-arriva-in-cdm-maggioranza-e-opposizioni-divise-sulle-armi", d:"2026-12-24"},
  {t:"Il Post – Il campo largo ha trovato un accordo sul programma", u:"https://www.ilpost.it/2026/12/22/campo-largo-accordo-programma-elezioni-politiche-2027/", d:"2026-12-22"},
  {t:"Al Jazeera – Ukraine holds peace talks with US, Europe", u:"https://aljazeera.com/news/2026/11/17/ukraine-holds-peace-talks-with-us-europe-as-conflict-escalates", d:"2026-11-17"},
  {t:"PRIO – Russia–Ukraine–U.S. talks in Abu Dhabi yield little progress", u:"https://www.prio.org/comments/1933", d:"2026-11-17"},
  {t:"Pagella Politica – Breve storia di come il campo largo si è diviso sull'Ucraina", u:"https://pagellapolitica.it/articoli/campo-largo-divisioni-ucraina", d:"2026-08"}
 ],
 positions: {
  fdi: {stance:"Sostegno a Kiev, spinta sulla diplomazia", text:"Meloni conferma il sostegno a Kiev: al G20 di Miami (15 dicembre) ha indicato in Putin chi ostacola la pace e ha detto che avrebbe invitato Zelensky. A inizio mese, con Merz, si era detta pronta a sedersi al tavolo dei negoziati. Il governo intende prorogare al 2027 l'autorizzazione sugli aiuti militari; per Crosetto autorizzare non significa inviare. Esclude truppe italiane.", src:[
   {t:"Quotidiano.net – Meloni al G20 di Miami", u:"https://www.quotidiano.net/politica/meloni-al-g20-avrei-invitato-zelensky-putin-pace-jfin3n80", d:"2026-12-15"},
   {t:"L'Espresso – Meloni e i negoziati di pace", u:"https://lespresso.it/c/mondo/2026/12/1/russia-ucraina-meloni-putin-trattative-pace-europa/66190", d:"2026-12-01"},
   {t:"La Sicilia – Armi all'Ucraina, tensioni nella maggioranza", u:"https://www.lasicilia.it/news/italia-mondo/3098797/armi-allucraina-fibrillazioni-nella-maggioranza-sul-nuovo-decreto-crosetto-e-fontana-cercano-la-sintesi-con-salvini-vannacci-attacca.html", d:"2026-12-17"},
   {t:"Il Foglio – Cosa pensano i partiti sull'Ucraina e sul suo ingresso in Ue", u:"https://www.ilfoglio.it/politica/2026/06/11/news/cosa-pensano-i-partiti-su-ucraina-e-sul-suo-ingresso-in-ue-le-risoluzioni-dei-partiti--400412", d:"2026-06-11"},
   {t:"La Sicilia – Meloni: Italia pronta a riconoscere la Palestina… non invieremo truppe in Ucraina", u:"https://www.lasicilia.it/news/italia-mondo/3002946/meloni-e-le-guerre-italia-pronta-a-riconoscere-la-palestina-ma-senza-hamas-non-invieremo-truppe-in-ucraina.html", d:"2025-10-22"},
   {t:"Avvenire – Ucraina, la bussola di Meloni tra sostegno e diplomazia europea", u:"https://www.avvenire.it/politica/ucraina-la-bussola-di-meloni-tra-sostegno-e-diplomazia-europea-e-il-centrosinistra-resta-diviso_114269", d:"2026"}]},
  pd: {stance:"Sostegno a Kiev; intesa di coalizione senza riferimenti alle armi", text:"La segreteria del PD sostiene l'Ucraina, anche militarmente, e la sua adesione all'UE. Il 22 dicembre ha accettato per il programma del campo largo una formula che parla di \"sostegno al popolo ucraino\" e \"pace negoziata\" senza citare le armi. L'area riformista chiede che il compromesso non faccia venir meno gli impegni presi.", src:[
   {t:"Il Post – Il campo largo ha trovato un accordo sul programma", u:"https://www.ilpost.it/2026/12/22/campo-largo-accordo-programma-elezioni-politiche-2027/", d:"2026-12-22"},
   {t:"Il Politico Web – Le posizioni del campo largo sulle armi", u:"https://www.ilpoliticoweb.it/decreto-ucraina-campo-largo-armi-kiev/", d:"2026-12-23"},
   {t:"Il Foglio – risoluzioni dei partiti sull'Ucraina", u:"https://www.ilfoglio.it/politica/2026/06/11/news/cosa-pensano-i-partiti-su-ucraina-e-sul-suo-ingresso-in-ue-le-risoluzioni-dei-partiti--400412", d:"2026-06-11"},
   {t:"Open – L'Ucraina nell'Ue e il dilemma del Campo Largo", u:"https://www.open.online/2026/06/10/ucraina-unione-europea-m5s-pd-risoluzioni-tensioni/", d:"2026-06-10"},
   {t:"Sky TG24 – Scontro Pd-M5s su Ucraina", u:"https://tg24.sky.it/politica/2026/08/03/armi-ucraina-scontro-pd-m5s-conte-schlein", d:"2026-08-03"}]},
  m5s: {stance:"Stop agli aiuti militari", text:"Il M5S ha votato contro le proroghe degli aiuti militari. Il 10 dicembre Conte ha chiesto di inviare solo aiuti umanitari. Sull'intesa di coalizione ha assicurato che il sostegno all'Ucraina proseguirà, ma non nelle stesse forme.", src:[
   {t:"Il Foglio – L'intesa sul programma", u:"https://www.ilfoglio.it/politica/2026/12/22/news/schlein-festeggia-lintesa-sul-programma-ma-non-cita-mai-lucraina--417440", d:"2026-12-22"},
   {t:"Quotidiano.net – I tormenti del campo largo", u:"https://www.quotidiano.net/politica/i-tormenti-del-campo-largo-b63f3c6d", d:"2026-12-11"},
   {t:"Il Politico Web – Le posizioni del campo largo sulle armi", u:"https://www.ilpoliticoweb.it/decreto-ucraina-campo-largo-armi-kiev/", d:"2026-12-23"},
   {t:"AGI – Conte: nodo politica estera lo scioglieremo con le primarie", u:"https://www.agi.it/politica/news/2026-08-02/conte-pd-ucraina-38352488/", d:"2026-08-02"},
   {t:"Il Foglio – risoluzioni dei partiti sull'Ucraina", u:"https://www.ilfoglio.it/politica/2026/06/11/news/cosa-pensano-i-partiti-su-ucraina-e-sul-suo-ingresso-in-ue-le-risoluzioni-dei-partiti--400412", d:"2026-06-11"},
   {t:"La Sicilia – Lo strappo della Versiliana: ultimatum sulle armi all'Ucraina", u:"https://www.lasicilia.it/news/politica/3073171/lo-strappo-della-versiliana-giuseppe-conte-lancia-l-ultimatum-sulle-armi-all-ucraina-e-scuote-la-coalizione.html", d:"2026-09-14"}]},
  fi: {stance:"Sostegno convinto, anche militare", text:"FI è tra le forze più costantemente a favore di Kiev. Il 23 dicembre Tajani ha detto che il sostegno continuerà, aiuti militari compresi finché necessari, augurandosi che nel 2027 non siano più militari. Sostiene l'ingresso dell'Ucraina nell'UE nel rispetto dei criteri.", src:[
   {t:"Sky TG24 – Tajani: aiuti militari finché sarà necessario", u:"https://tg24.sky.it/politica/2026/12/23/antonio-tajani-intervista", d:"2026-12-23"},
   {t:"Il Foglio – risoluzioni dei partiti sull'Ucraina", u:"https://www.ilfoglio.it/politica/2026/06/11/news/cosa-pensano-i-partiti-su-ucraina-e-sul-suo-ingresso-in-ue-le-risoluzioni-dei-partiti--400412", d:"2026-06-11"}]},
  lega: {stance:"Stop a soldi e armi; condizioni sul decreto", text:"Dal congresso di ottobre la linea è lo stop a soldi e armi. Il 24 dicembre Salvini si è detto disponibile a votare il decreto Ucraina solo con l'impegno della maggioranza a non inviare nuove armi fino alla fine della legislatura. È una tensione aperta con FdI e FI.", src:[
   {t:"Italpress/Primaradio – Salvini: no a nuove armi fino a fine legislatura", u:"https://www.primaradio.net/ucraina-salvini-no-a-invio-nuove-armi-fino-a-fine-legislatura-4/", d:"2026-12-24"},
   {t:"Il Dubbio – La Lega chiederà lo stop alle armi", u:"https://www.ildubbio.news/news/politica/53850/salvini-torna-il-bluff-sullucraina-la-lega-chiedera-stop-armi.html", d:"2026-12-16"},
   {t:"Euronews – Il decreto Ucraina arriva in Cdm", u:"https://it.euronews.com/2026/12/24/ucraina-il-decreto-arriva-in-cdm-maggioranza-e-opposizioni-divise-sulle-armi", d:"2026-12-24"},
   {t:"Sky TG24 – Congresso Lega, Salvini rieletto: \"Chiederò stop dei fondi a Kiev\"", u:"https://tg24.sky.it/politica/2026/10/25/salvini-congresso-lega", d:"2026-10-25"}]},
  fn: {stance:"No alle armi, no all'Ucraina nell'UE", text:"La risoluzione di FN di giugno 2026 chiedeva al governo di non favorire l'adesione dell'Ucraina all'UE e di fermare gli aiuti. Il programma chiede una politica estera \"realista e multipolare\", lo stop all'invio di armi e la riapertura dei rapporti economici con la Russia, soprattutto in campo energetico.", src:[
   {t:"Open – «No all'Ucraina in Europa, sì alla remigrazione coatta»", u:"https://www.open.online/2026/06/11/roberto-vannacci-remigrazione-no-ucraina-programma-risoluzione-camera/", d:"2026-06-11"},
   {t:"Open – programma di FN (prima parte)", u:"https://www.open.online/2026/08/11/vannacci-programma-futuro-nazionale-violenza-donne-prima-parte/", d:"2026-08-11"},
   {t:"Pagella Politica – Che cosa c'è nel programma di Futuro Nazionale", u:"https://pagellapolitica.it/articoli/programma-futuro-nazionale-vannacci-elezioni-2027", d:"2026"}]},
  avs: {stance:"Diplomazia; apertura ad armi solo difensive", text:"AVS ha finora votato contro l'invio di armi. A dicembre 2026 Bonelli e Fratoianni hanno proposto, come mediazione di coalizione, di ammettere solo armi difensive contro i missili, prive di carica esplosiva e autorizzate dal Parlamento. Conte ha respinto la proposta.", src:[
   {t:"The Social Post – Bonelli apre alle armi difensive", u:"https://www.thesocialpost.it/2026/12/20/ucraina-bonelli-apre-allinvio-di-armi-a-kiev-senza-carica-esplosiva-il-compromesso-che-divide-il-campo-largo/", d:"2026-12-20"},
   {t:"Quotidiano.net – Il campo largo e l'Ucraina", u:"https://www.quotidiano.net/cronaca/il-campo-largo-e-lucraina-09454730", d:"2026-06-11"},
   {t:"Il Foglio – risoluzioni (convergenza M5S-Avs)", u:"https://www.ilfoglio.it/politica/2026/06/11/news/cosa-pensano-i-partiti-su-ucraina-e-sul-suo-ingresso-in-ue-le-risoluzioni-dei-partiti--400412", d:"2026-06-11"}]},
  az: {stance:"Nettamente pro-Ucraina", text:"Per Calenda la politica estera, \"Ucraina in primis\", non può essere oggetto di negoziato con i \"populisti filorussi\": è il motivo principale per cui Azione resta fuori dal campo largo. Il 10 dicembre, ad Atreju, ha criticato l'assenza di un dibattito sull'Ucraina; il 22 ha accusato Conte di aver piegato il PD.", src:[
   {t:"Agenzia Vista – Calenda ad Atreju", u:"https://www.agenziavista.it/tempo-reale/2026/1130671_calenda-ad-atreju-gli-ucraini-gli-unici-patrioti-che-stanno-combattendo/", d:"2026-12-10"},
   {t:"Il Politico Web – Le posizioni del campo largo sulle armi", u:"https://www.ilpoliticoweb.it/decreto-ucraina-campo-largo-armi-kiev/", d:"2026-12-23"},
   {t:"Il Giornale – Calenda su Picierno e Ucraina", u:"https://www.ilgiornale.it/news/interni/coraggio-lasciare-non-rinunciare-ai-propri-valori-ha-merito-2674001.html", d:"2026-06-04"}]},
  iv: {stance:"Nettamente pro-Ucraina", text:"Renzi: \"L'Ucraina non si svende, l'Ucraina si difende\". IV vota i decreti sugli aiuti. Ha accettato l'intesa del campo largo, definita piena di compromessi ma un grande passo avanti.", src:[
   {t:"ANSA – Kiev incrina l'intesa nel campo largo", u:"https://www.ansa.it/sito/notizie/politica/2026/12/22/kiev-incrina-lintesa-nel-campo-largo-europa-minaccia-di-sfilarsi_9c8d3a70-3295-47a0-ac40-a5d7a9e63129.html", d:"2026-12-22"},
   {t:"Domani – Renzi alla Leopolda", u:"https://www.editorialedomani.it/politica/italia/renzi-leopolda-tenta-forza-italia-riformisti-vengano-con-noi-sfida-conte-mai-con-trump-o0xd0nao", d:"2026"}]},
  pe: {stance:"Pro aiuti militari; contraria all'intesa su Kiev", text:"+Europa sostiene gli aiuti militari e la difesa europea. Ha giudicato inaccettabile la parte sull'Ucraina dell'intesa del campo largo: deciderà dopo le primarie se e come partecipare alla coalizione.", src:[
   {t:"Avvenire – Strappo di +Europa sull'Ucraina", u:"https://www.avvenire.it/politica/campo-largo-la-tassa-sui-super-ricchi-per-blindare-lintesa_117499", d:"2026-12-22"},
   {t:"ANSA – Kiev incrina l'intesa nel campo largo", u:"https://www.ansa.it/sito/notizie/politica/2026/12/22/kiev-incrina-lintesa-nel-campo-largo-europa-minaccia-di-sfilarsi_9c8d3a70-3295-47a0-ac40-a5d7a9e63129.html", d:"2026-12-22"},
   {t:"Il Foglio – L'Ucraina spacca ancora il campo largo", u:"https://www.ilfoglio.it/politica/2026/01/23/news/le-orecchie-di-schlein-pd-dilaniato-sull-antisemitismo-e-lei-lancia-la-campagna-d-ascolto--8563635/", d:"2026-01-23"}]},
  nm: {stance:"Pro-Ucraina", text:"Carfagna ha criticato la linea di Conte \"sì agli aiuti economici, no a quelli militari\", sostenendo che indebolisce l'Ucraina e allontana una pace giusta.", src:[
   {t:"Sky TG24 – Scontro Pd-M5s su Ucraina", u:"https://tg24.sky.it/politica/2026/08/03/armi-ucraina-scontro-pd-m5s-conte-schlein", d:"2026-08-03"}]}
 }
},
{
 id: "palestine", name: "Israele–Palestina e Gaza", icon: "🕊️",
 context: "Dopo la tregua di ottobre 2025 e il piano di pace di Trump, un \"Board of Peace\" presieduto dagli USA e con mandato ONU supervisiona la transizione a Gaza. A novembre 2026 il Board ha attribuito sia a Israele sia a Hamas la responsabilità del mancato fine della guerra. L'Italia non riconosce lo Stato di Palestina. Ad aprile 2026 ha sospeso il rinnovo automatico quinquennale del memorandum di difesa con Israele del 2003. Le divisioni sulla definizione di antisemitismo dell'IHRA, diventata legge il 17 novembre 2026, hanno riaperto il dibattito.",
 contextSources: [
  {t:"Reuters via Internazionale – Il Board of Peace di Trump accusa Israele e Hamas", u:"https://www.internazionale.it/ultime-notizie-reuters/2026/11/18/trump-s-board-of-peace-faults-israel-and-hamas-for-failure-to-end-gaza-war", d:"2026-11-18"},
  {t:"Amnesty – Italy: suspension of defence cooperation with Israel long overdue", u:"https://www.amnesty.org/en/latest/news/2026/04/italy-suspension-of-defence-cooperation-with-israel-long-overdue/", d:"2026-04"},
  {t:"Sky TG24 – Ddl antisemitismo, cosa prevede", u:"https://tg24.sky.it/politica/approfondimenti/ddl-antisemitismo-cosa-prevede", d:"2026-11-17"}
 ],
 positions: {
  fdi: {stance:"Riconoscimento condizionato; memorandum sospeso", text:"Meloni dice di volere uno Stato palestinese, ma il riconoscimento deve attendere le condizioni poste dal Parlamento: liberazione degli ostaggi ed esclusione di Hamas da qualsiasi ruolo di governo. L'Italia partecipa al Board of Peace come osservatore (feb 2026). Il 14 aprile 2026 Meloni ha annunciato la sospensione del rinnovo automatico dell'accordo di difesa con Israele \"in considerazione della situazione attuale\".", src:[
   {t:"Sky TG24 – Tregua Gaza, Meloni", u:"https://tg24.sky.it/politica/video/2025/10/13/tregua-gaza-meloni-disponibili-per-forza-stabilizzazione-1043014", d:"2025-10-13"},
   {t:"L'Espresso – Accordo Italia-Israele, sospensione", u:"https://lespresso.it/c/politica/2026/04/14/accordo-italia-israele-sospensione-meloni/61310", d:"2026-04-14"},
   {t:"Il Sole 24 Ore – Board of Peace, l'Italia paese osservatore", u:"https://en.ilsole24ore.com/art/board-of-peace-tajani-italy-will-be-an-observer-country-AIsEYCTB", d:"2026-02-17"}]},
  fi: {stance:"Due Stati; riconoscere quando lo Stato esisterà", text:"Tajani: l'Italia è favorevole al riconoscimento di uno Stato palestinese, \"ma prima deve esserci\", e ciò non è possibile finché Hamas è armata. L'Italia vuole lavorare con l'ONU, per la quale \"non c'è alternativa\".", src:[
   {t:"AGI – Tajani: Italia favorevole al riconoscimento, ma prima deve esserci", u:"https://www.agi.it/estero/video/2026-07-29/tajani-roma-gaza-pace-38285178/amp/", d:"2026-07-29"},
   {t:"Adnkronos – 'No alternative to United Nations' in Gaza", u:"https://english.adnkronos.com/2026/02/17/no-alternative-to-united-nations-in-gaza-italy/", d:"2026-02-17"}]},
  lega: {stance:"In linea con il governo; ha promosso la legge IHRA", text:"La Lega sostiene la linea del governo. La legge sull'antisemitismo che adotta la definizione IHRA, approvata il 17 nov 2026, nasce da un ddl dei senatori leghisti Romeo, Pirovano e Bergesio.", src:[
   {t:"Senato – testo approvato il 4 marzo 2026", u:"https://www.senato.it/service/PDF/PDFServer/BGT/01496686.pdf", d:"2026-03-04"}]},
  pd: {stance:"Riconoscere la Palestina; sospendere l'accordo UE–Israele", text:"Il PD sostiene da tempo il riconoscimento immediato dello Stato di Palestina. Con M5S e AVS ha chiesto la sospensione del memorandum di difesa e sanzioni UE. Dopo la sospensione, Schlein ha chiesto all'Italia di smettere di ostacolare la sospensione dell'accordo di associazione UE–Israele. Si è opposto alla partecipazione italiana al Board of Peace. Ha votato contro la legge IHRA; l'ala riformista si è astenuta.", src:[
   {t:"Pagella Politica – Le posizioni dei partiti sul riconoscimento della Palestina", u:"https://pagellapolitica.it/articoli/posizioni-partiti-riconoscimento-palestina", d:"2025"},
   {t:"LaPresse – Meloni sospende accordo di difesa con Israele. Schlein: «Ci voleva tanto?»", u:"https://www.lapresse.it/politica/2026/04/15/meloni-sospende-accordo-di-difesa-con-israele-schlein-ci-voleva-tanto/", d:"2026-04-15"},
   {t:"Avvenire – Il ddl antisemitismo, l'addio di Fiano", u:"https://www.avvenire.it/politica/ddl-antisemitismo-addio-di-fiano-al-pd-lamarezza-senza-strappi-dei-riformisti_116015", d:"2026-11-18"}]},
  m5s: {stance:"Riconoscere la Palestina; moratoria sulle armi", text:"Il M5S definisce genocidio la guerra a Gaza e ha chiesto una moratoria totale sulla compravendita di armi con Israele. Conte ha accusato Meloni di rendersi complice di un \"progetto di speculazione immobiliare\" aderendo al Board of Peace. Ha votato contro la legge IHRA.", src:[
   {t:"Fanpage – M5S: \"Finanziamo il genocidio in corso a Gaza\"", u:"https://www.fanpage.it/politica/il-governo-continua-a-finanziare-genocidio-a-gaza-ok-allacquisto-di-nuove-tecnologie-militari-da-israele/", d:"2025"},
   {t:"Avvenire – Board of peace per Gaza, divide la presenza italiana", u:"https://www.avvenire.it/politica/board-of-peace-per-gaza-divide-la-presenza-italiana_104672", d:"2026-02-16"}]},
  avs: {stance:"Sanzioni e rottura totale dei rapporti militari", text:"AVS ha definito la sospensione del memorandum \"un primo passo, ma non basta\". Chiede lo stop a ogni compravendita e transito di armi, sanzioni contro Israele e il riconoscimento della Palestina. Ha votato contro la legge IHRA, preferendo la definizione della Dichiarazione di Gerusalemme e ricordando che la legge Mancino (1993) punisce già gli atti antisemiti.", src:[
   {t:"LaPresse – Bonelli e Fratoianni: \"un primo passo, ma non basta\"", u:"https://www.lapresse.it/politica/2026/04/15/meloni-sospende-accordo-di-difesa-con-israele-schlein-ci-voleva-tanto/", d:"2026-04-15"},
   {t:"L'Espresso – Ddl antisemitismo, discussione alla Camera", u:"https://www.lespresso.it/c/politica/2026/11/17/ddl-antisemitismo-camera-discussione-video/65959", d:"2026-11-17"}]},
  az: {stance:"Due Stati; ha votato la legge IHRA", text:"Azione ha aderito alla mozione unitaria delle opposizioni sul Board of Peace (feb 2026), ma ha votato con la maggioranza la legge sull'antisemitismo (IHRA).", src:[
   {t:"Open – Italia nel Board of peace, il sì della Camera", u:"https://www.open.online/2026/02/17/board-of-peace-gaza-governo-meloni-tajani-dibattito-parlamento/", d:"2026-02-17"},
   {t:"Avvenire – ddl antisemitismo approvato con il sostegno di Azione e IV", u:"https://www.avvenire.it/politica/ddl-antisemitismo-addio-di-fiano-al-pd-lamarezza-senza-strappi-dei-riformisti_116015", d:"2026-11-18"}]},
  iv: {stance:"Due Stati; ha votato la legge IHRA", text:"IV ha votato la legge sull'antisemitismo con il centrodestra. Nel 2025 una sua mozione sulla cooperazione con Israele è stata approvata nella versione riformulata dal governo.", src:[
   {t:"Unione Sarda – IV vota con il centrodestra, il PD si divide", u:"https://www.unionesarda.it/en/the-anti-semitism-bill-becomes-law-italia-viva-votes-with-the-center-right-the-democratic-party-splits-ru7lb16p?amp=1", d:"2026-11-18"},
   {t:"La Notizia – La cooperazione militare con Israele non si ferma", u:"https://www.lanotiziagiornale.it/?p=381896", d:"2025"}]}
 }
},
{
 id: "conflicts", name: "Altri conflitti e difesa (Iran, NATO)", icon: "🛡️",
 context: "A marzo 2026 è scoppiata una guerra tra Stati Uniti, Israele e Iran, con interruzioni nello Stretto di Hormuz. Ha innescato la crisi energetica che a fine ottobre 2026 ha portato il gas europeo oltre i 100 €/MWh. In Italia lo scontro politico ha riguardato l'eventuale uso delle basi USA sul territorio italiano e l'aumento della spesa per la difesa.",
 contextSources: [
  {t:"Il Post – Perché governo e opposizione non sanno bene che fare, sulla guerra", u:"https://www.ilpost.it/2026/03/17/meloni-sigonella-aviano-hormuz-basi-americane/", d:"2026-03-17"},
  {t:"Il Fatto Quotidiano – Meloni in Parlamento: \"L'Italia non entra in guerra\"", u:"https://www.ilfattoquotidiano.it/politica-palazzo/live-post/2026/03/11/guerra-in-iran-la-premier-giorgia-meloni-oggi-in-aula/8320078/9/", d:"2026-03-11"}
 ],
 positions: {
  fdi: {stance:"Non in guerra; no all'Iran nucleare", text:"Meloni ha definito l'attacco USA-Israele un intervento unilaterale \"fuori dal perimetro del diritto internazionale\", aggiungendo però che \"non possiamo permetterci l'Iran con l'arma nucleare\". L'Italia \"non è coinvolta\" e non vuole entrare in guerra. Sulle basi, il governo dice di attenersi agli accordi bilaterali del 1954, che nessuna richiesta è arrivata e che nessun aereo militare USA è partito da basi italiane verso l'Iran. Anche il ministro della Difesa Crosetto (FdI) ha definito l'attacco fuori dal diritto internazionale. L'Italia afferma di rispettare gli impegni di spesa NATO.", src:[
   {t:"Il Fatto Quotidiano – diretta 11 marzo 2026", u:"https://www.ilfattoquotidiano.it/politica-palazzo/live-post/2026/03/11/guerra-in-iran-la-premier-giorgia-meloni-oggi-in-aula/8320078/9/", d:"2026-03-11"},
   {t:"Il Fatto Quotidiano – Crosetto: \"Attacco Usa fuori dal diritto internazionale\"", u:"https://www.ilfattoquotidiano.it/2026/03/05/risoluzione-maggioranza-iran-crosetto-attacco-usa-fuori-diritto-internazionale-conte-attacca-meloni-schlein-no-basi/8314799/", d:"2026-03-05"},
   {t:"Domani – Meloni alla Camera, ambiguità sulle basi", u:"https://www.editorialedomani.it/politica/italia/meloni-camera-ambiguita-basi-militari-usa-italia-comunicazioni-consiglio-europeo-vertice-nato-fsxc462e", d:"2026"}]},
  pd: {stance:"No all'uso delle basi", text:"Schlein ha chiesto al governo di dire subito \"no\" all'autorizzazione delle basi per una guerra che \"viola il diritto internazionale\", citando la posizione della Spagna, e ha accusato Meloni di non saper dire di no a Trump.", src:[
   {t:"Open – Schlein attacca il governo sulle basi", u:"https://www.open.online/2026/03/05/guerra-usa-iran-basi-italiane-ruolo-governo-schlein-camera/", d:"2026-03-05"}]},
  m5s: {stance:"Condanna dell'attacco; no basi; no riarmo", text:"La risoluzione del M5S condannava l'attacco USA all'Iran e si opponeva all'uso delle basi italiane. Conte ha legato la guerra al caro bollette e all'inflazione. Il M5S è anche il principale oppositore del riarmo UE/NATO.", src:[
   {t:"QuiFinanza – Guerra in Iran, come si schierano i partiti", u:"https://quifinanza.it/politica/guerra-iran-partiti-posizione/916308/amp/", d:"2026"},
   {t:"Il Fatto Quotidiano – risoluzione Iran, Conte", u:"https://www.ilfattoquotidiano.it/2026/03/05/risoluzione-maggioranza-iran-crosetto-attacco-usa-fuori-diritto-internazionale-conte-attacca-meloni-schlein-no-basi/8314799/", d:"2026-03-05"}]},
  avs: {stance:"Guerra illegale: niente basi, né ora né dopo", text:"Fratoianni: se la guerra è illegale, l'Italia deve negare le basi \"né ora né domani\"; Conte ha condiviso questa linea.", src:[
   {t:"Domani – Meloni alla Camera, ambiguità sulle basi", u:"https://www.editorialedomani.it/politica/italia/meloni-camera-ambiguita-basi-militari-usa-italia-comunicazioni-consiglio-europeo-vertice-nato-fsxc462e", d:"2026"}]},
  fn: {stance:"Restare fuori; no al 5% NATO", text:"Il programma di FN chiede di astenersi dal conflitto iraniano e respinge l'aumento della spesa militare al 5% del PIL, i prestiti europei SAFE per la difesa e gli interventi militari per \"esportare la democrazia\".", src:[
   {t:"Open – programma FN", u:"https://www.open.online/2026/08/11/vannacci-programma-futuro-nazionale-violenza-donne-prima-parte/", d:"2026-08-11"},
   {t:"Tecnica della Scuola – programma Vannacci", u:"https://www.tecnicadellascuola.it/vannacci-programma", d:"2026-08-24"}]},
  nm: {stance:"Unità nazionale in politica estera", text:"Lupi ha chiesto all'opposizione di lavorare con il governo sulla guerra in Iran, accusando lo spagnolo Sánchez di \"demagogia\".", src:[
   {t:"Quotidiano.net – Noi Moderati", u:"https://www.quotidiano.net/organization/noi-moderati", d:"2026"}]}
 }
},
{
 id: "immigration", name: "Immigrazione e cittadinanza", icon: "🧭",
 context: "Il Patto UE su migrazione e asilo è applicabile da giugno 2026, insieme alle nuove regole UE su \"Paesi sicuri\" e centri di rimpatrio in Paesi terzi (return hubs). Il governo presenta i suoi centri in Albania (Shëngjin, Gjadër) come modello. Il Viminale ha segnalato a inizio agosto 2026 un calo del 55% degli sbarchi irregolari rispetto al 2025. Le regole sulla cittadinanza (\"ius scholae\") dividono entrambe le coalizioni.",
 contextSources: [
  {t:"Avvenire – La linea del Governo sugli hub e le cifre sui rimpatri", u:"https://www.avvenire.it/politica/dopo-ceuta-ecco-la-linea-proclamata-dal-governo-sui-return-hubs-che-cozza-con-le-cifre-sui-rimpatri-effettivi_111645", d:"2026-08-04"},
  {t:"Sky TG24 – Migranti, Ue e centri rimpatri", u:"https://tg24.sky.it/mondo/2026/07/11/migranti-ue-centri-rimpatri", d:"2026-07-11"},
  {t:"Avvenire – Accordo Italia-Albania, parere avvocato generale Corte Ue", u:"https://www.avvenire.it/accordo-italia-albania-emiliou-corte-ue-protocollo-compatibile-ma-tutelare-i-diritti-dei-migranti_107493", d:"2026-04-23"}
 ],
 positions: {
  fdi: {stance:"Modello Albania, return hubs UE", text:"Il governo punta a far funzionare a pieno regime i centri in Albania e ad aprire entro il 2027 centri di rimpatrio fuori dall'UE finanziati da Bruxelles. Considera le nuove regole UE una conferma della sua impostazione. I tribunali hanno più volte bloccato i trattenimenti in Albania. Ad agosto 2025 la Corte di giustizia UE ha stabilito che un Paese d'origine deve essere sicuro per tutta la popolazione. Ad aprile 2026 il parere di un avvocato generale ha ritenuto il protocollo compatibile con il diritto UE se i diritti dei migranti sono pienamente tutelati.", src:[
   {t:"Open – Modello Albania a Bruxelles", u:"https://www.open.online/2026/08/03/governo-meloni-centri-migranti-extra-unione-europea/", d:"2026-08-03"},
   {t:"Pagella Politica – sentenza Corte Ue paesi sicuri", u:"https://pagellapolitica.it/articoli/sentenza-corte-giustizia-ue-paesi-sicuri-albania", d:"2025-08"},
   {t:"Euronews – avvocato Corte Ue: Cpr in Albania conformi", u:"https://it.euronews.com/2026/04/23/migranti-avvocato-corte-ue-afferma-che-i-cpr-in-albania-sono-conformi-al-diritto-europeo", d:"2026-04-23"}]},
  lega: {stance:"Linea dura; no alla riforma della cittadinanza", text:"La Lega sostiene le misure su sicurezza e confini e ha più volte respinto lo ius scholae di FI, sostenendo che la riforma della cittadinanza non è nel programma di coalizione.", src:[
   {t:"Fanpage – Tajani e lo Ius scholae", u:"https://www.fanpage.it/politica/tajani-dice-che-proporra-lo-ius-scholae-a-meloni-e-salvini-ma-il-governo-non-rischia-di-cadere/", d:"2024"},
   {t:"Quotidiano.net – Lo ius scholae agita la maggioranza", u:"https://www.quotidiano.net/politica/lo-ius-scholae-agita-la-b66bd577", d:"2025"}]},
  fi: {stance:"Fermezza sui confini, apertura sullo ius scholae", text:"FI sostiene la politica migratoria del governo ma propone lo \"Ius Italiae\": cittadinanza ai minori regolarmente residenti che completano dieci anni di scuola. Tajani la considera giusta ma non prioritaria; FdI e Lega sono contrari.", src:[
   {t:"ItaliaOggi – Ius scholae: le posizioni dei partiti", u:"https://www.italiaoggi.it/economia-e-politica/attualita/ius-scholae-cose-e-come-funziona-le-posizioni-dei-partiti-tajani-spacca-la-maggioranza-vv9qgtmq", d:"2025"},
   {t:"Il Foglio – Tajani: Ius scholae non è una priorità", u:"https://www.ilfoglio.it/politica/2025/07/09/news/la-giravolta-di-tajani-ius-scholae-neanche-per-me-e-una-priorita-sintonia-con-pier-silvio-berlusconi--7906185/", d:"2025-07-09"}]},
  fn: {stance:"\"Remigrazione\"", text:"Vannacci: \"Noi non abbiamo un programma di immigrazione, ma di remigrazione.\" La risoluzione di FN di giugno 2026 sosteneva la remigrazione coatta. Lo statuto respinge la \"cittadinanza in regalo\".", src:[
   {t:"L'Indipendente – Cosa abbiamo capito del programma di FN", u:"https://www.lindipendente.online/2026/06/16/cosa-abbiamo-capito-del-programma-di-futuro-nazionale-seguendone-il-primo-congresso/?pdf=194166", d:"2026-06-16"},
   {t:"Open – risoluzione FN alla Camera", u:"https://www.open.online/2026/06/11/roberto-vannacci-remigrazione-no-ucraina-programma-risoluzione-camera/", d:"2026-06-11"},
   {t:"LaPresse – Statuto FN: no a ideologia gender e cittadinanza in regalo", u:"https://www.lapresse.it/politica/2026/02/16/futuro-nazionale-vannacci-presenta-lo-statuto-no-a-ideologia-gender-e-cittadinanza-in-regalo/", d:"2026-02-16"}]},
  pd: {stance:"Stop al modello Albania; ius scholae", text:"Il PD definisce un fallimento i centri in Albania e ha chiesto di fermare il \"modello Albania\" dopo la sentenza della Corte UE del 2025. Sostiene una cittadinanza più accessibile per i minori cresciuti in Italia. Le regole sulla cittadinanza sono uno dei punti aperti del programma del campo largo.", src:[
   {t:"Deputati PD – scheda: Corte Ue certifica il fallimento dei centri in Albania", u:"https://deputatipd.it/files/documenti/Centri_in_Albania_scheda_di_aggiornamento.pdf", d:"2025-08-05"},
   {t:"La Capitale News – campo largo: su patrimoniale, Ucraina e cittadinanza è scontro", u:"https://www.lacapitalenews.it/primopiano/campo-largo-la-promessa-dei-10-euro-lora/", d:"2026-11-02"}]},
  avs: {stance:"Contro i centri all'estero", text:"Fratoianni ha definito la sentenza della Corte UE sui Paesi sicuri \"un macigno\" sulle ambizioni del governo, accusandolo di calpestare il diritto internazionale.", src:[
   {t:"Avvenire – La Corte Ue: definizione di Paese sicuro va verificata dai giudici", u:"https://www.avvenire.it/attualita/pagine/sentenza-corte-ue-su-albania", d:"2025-08-01"}]},
  m5s: {stance:"Critico sul modello Albania", text:"Il M5S vota contro le misure del protocollo Albania. Sulla riforma della cittadinanza è più cauto del PD: resta un punto da negoziare nella coalizione.", src:[
   {t:"La Capitale News – campo largo: nodi del programma", u:"https://www.lacapitalenews.it/primopiano/campo-largo-la-promessa-dei-10-euro-lora/", d:"2026-11-02"}]},
  az: {stance:"Ius scholae, come FI", text:"Azione ha annunciato una proposta sulla cittadinanza identica al modello dei dieci anni di scuola di FI.", src:[
   {t:"Affaritaliani – Ius Italiae, Azione presenterà proposta uguale a FI", u:"https://www.affaritaliani.it/politica/ius-italiae-cittadinanza-forza-italia-azione-978809.html", d:"2025"}]}
 }
},
{
 id: "rights", name: "Diritti e libertà civili", icon: "⚖️",
 context: "I principali temi sui diritti nel 2026: il fine vita (suicidio assistito), ancora bloccato a livello nazionale mentre le Regioni legiferano; la legge sull'antisemitismo che adotta la definizione IHRA (approvata il 17 nov 2026); la riforma della giustizia bocciata al referendum (23 mar 2026); la cittadinanza; i diritti delle famiglie e delle persone LGBT. La Corte costituzionale ha fissato le condizioni di non punibilità dell'aiuto al suicidio, ma il Parlamento non ha ancora legiferato.",
 contextSources: [
  {t:"Il Post – Il No ha vinto al referendum costituzionale sulla giustizia", u:"https://www.ilpost.it/2026/03/23/referendum-costituzionale-giustizia-chi-ha-vinto-no/", d:"2026-03-23"},
  {t:"L'Espresso – Fine vita, il governo impugna la legge del Veneto", u:"https://lespresso.it/c/politica/2026/11/9/fine-vita-legge-veneto-consiglio-dei-ministri-governo-impugna-corte-costituzionale/65785", d:"2026-11-09"}
 ],
 positions: {
  fdi: {stance:"Prudenza sul fine vita; legge IHRA; riforma della giustizia", text:"Il 3 giugno 2026 la questione sospensiva di FdI ha rimandato in commissione il ddl nazionale sul fine vita (88 voti contro 59). Il governo ha impugnato davanti alla Corte costituzionale le leggi sul fine vita di Toscana (2025), Emilia-Romagna (set 2026) e Veneto (nov 2026), sostenendo che la materia è di competenza statale. FdI ha sostenuto la separazione delle carriere tra giudici e pm, bocciata dagli elettori, e la legge IHRA sull'antisemitismo.", src:[
   {t:"L'Espresso – CdM impugna la legge dell'Emilia-Romagna", u:"https://lespresso.it/c/politica/2026/09/24/legge-fine-vita-emilia-romagna-cdm-impugna-competenze-statali/64913", d:"2026-09-24"},
   {t:"Open – Fine vita, il Senato ferma il ddl Bazoli", u:"https://www.open.online/2026/06/03/fine-vita-senato-stop-ddl-bazoli-fdi-torna-commissione-forza-italia-no-strategia/", d:"2026-06-03"},
   {t:"AGI – Fine vita, governo impugna legge Veneto", u:"https://www.agi.it/politica/news/2026-11-05/fine-vita-governo-impugna-legge-veneto-39901166/", d:"2026-11-05"}]},
  lega: {stance:"Divisa sul fine vita", text:"Il Veneto a guida leghista ha approvato la prima legge regionale sul fine vita di una Regione di centrodestra (8 set 2026). Il ministro leghista Calderoli ha votato contro l'impugnazione e Salvini non ha partecipato al voto. Luca Zaia ha accettato la decisione del governo ma ha rivendicato la legge.", src:[
   {t:"Avvenire – Il Governo impugna la legge veneta, la Lega non ci sta", u:"https://www.avvenire.it/politica/il-governo-impugna-la-legge-veneta-sul-fine-vita-la-lega-non-ci-sta-salvini-diserta-e-zaia-rivendica_115369", d:"2026-11-05"}]},
  fi: {stance:"Vuole una legge nazionale sul fine vita", text:"FI, con il sostegno di Marina Berlusconi, vuole una legge nazionale del centrodestra che segua i principi della Corte costituzionale. La sua linea punta sulle cure palliative e nega un generale \"diritto al suicidio\". Sostiene anche lo ius scholae.", src:[
   {t:"Il Foglio – La legge sul fine vita, frattura nel governo", u:"https://ilfoglio.it/politica/2026/04/23/news/la-legge-sul-fine-vita-e-lennesima-frattura-nel-governo-fdi-contro-marina--287226", d:"2026-04-23"},
   {t:"Panorama – Tajani: «Non esiste un diritto al suicidio»", u:"https://www.panorama.it/attualita/politica/fine-vita-antonio-tajani-non-esiste-un-diritto-al-suicidio-ora-la-legge-del-centrodestra", d:"2025"}]},
  pd: {stance:"Legge sul fine vita subito; contro la legge IHRA", text:"Il ddl Bazoli (PD), condiviso da tutte le opposizioni, legalizzerebbe la morte medicalmente assistita entro i criteri della Corte. Schlein ha accusato la destra di non volere una legge per un fine vita dignitoso. Il PD ha fatto campagna per il No al referendum sulla giustizia e ha votato contro la legge IHRA, temendo limiti alla critica del governo israeliano.", src:[
   {t:"Avvenire – Suicidio assistito: la legge torna ai box", u:"https://www.avvenire.it/vita-e-cura/suicidio-assistito-la-legge-torna-ai-box-ma-unintesa-e-ancora-lontana_109272", d:"2026-06-04"},
   {t:"L'Espresso – Ddl antisemitismo alla Camera", u:"https://www.lespresso.it/c/politica/2026/11/17/ddl-antisemitismo-camera-discussione-video/65959", d:"2026-11-17"}]},
  m5s: {stance:"A favore della legge sul fine vita; contro la legge IHRA", text:"Il M5S sostiene il testo delle opposizioni sul fine vita e si è opposto alla legge IHRA sull'antisemitismo. Ha fatto campagna per il No al referendum sulla giustizia.", src:[
   {t:"QuiFinanza – antisemitismo: PD, M5S e AVS contrari", u:"https://quifinanza.it/politica/sondaggi-politici-18-novembre-2026/1024783/", d:"2026-11-18"}]},
  avs: {stance:"Diritti civili, cannabis legale", text:"AVS sostiene una legge sul fine vita e, con +Europa, chiede la cannabis legale nel programma del centrosinistra. Si è opposta alla legge IHRA.", src:[
   {t:"Avvenire – Schlein apre alla patrimoniale; Avs e Più Europa chiedono la cannabis legale", u:"https://www.avvenire.it/politica/ora-elly-schlein-apre-alla-patrimoniale_115203", d:"2026-11-03"}]},
  fn: {stance:"Famiglia tradizionale; abrogare alcune leggi", text:"Lo statuto di FN respinge l'\"ideologia gender\". Il programma propone lo stop alle unioni civili, l'abolizione del reato di femminicidio e della legge Mancino contro i crimini d'odio, e una stretta su aborto e contenuti LGBT. I critici lo definiscono un programma \"patriarcale\".", src:[
   {t:"Open – Stop alle unioni civili… cosa c'è nel programma di Vannacci", u:"https://www.open.online/2026/08/24/vannacci-programma-futuro-nazionale-scuola-unioni-civili-natalita/", d:"2026-08-24"},
   {t:"Avvenire – «Abolire femminicidio e legge Mancino»", u:"https://www.avvenire.it/politica/abolire-femminicidio-e-legge-mancino-cosa-dice-il-programma-di-vannacci_111922", d:"2026-08-11"},
   {t:"Quotidiano.net – programma FN, stretta su aborto e Lgbt", u:"https://www.quotidiano.net/cronaca/litalia-di-vannacci-educazione-militare-8f4ba4a2", d:"2026-08-25"}]},
  pe: {stance:"Libertà civili, cannabis legale", text:"+Europa spinge per la legalizzazione della cannabis e per riforme sui diritti civili nel programma del centrosinistra.", src:[
   {t:"Avvenire – Avs e Più Europa chiedono la cannabis legale", u:"https://www.avvenire.it/politica/ora-elly-schlein-apre-alla-patrimoniale_115203", d:"2026-11-03"}]},
  az: {stance:"Ha votato la legge IHRA", text:"Azione e IV hanno votato con la maggioranza la legge sull'antisemitismo.", src:[
   {t:"Avvenire – ddl antisemitismo", u:"https://www.avvenire.it/politica/ddl-antisemitismo-addio-di-fiano-al-pd-lamarezza-senza-strappi-dei-riformisti_116015", d:"2026-11-18"}]}
 }
},
{
 id: "economy", name: "Economia e tasse", icon: "💶",
 context: "Il disegno di legge di bilancio 2027 (approvato dal Consiglio dei ministri il 28 ott 2026, circa 26 miliardi) taglia l'IRPEF per i redditi medi: lo scaglione al 33% è esteso fino a 55.000 euro, contro i 60.000 ipotizzati inizialmente. Alza la soglia del regime forfettario da 85.000 a 100.000 euro, rende permanente l'abolizione del bollo per le auto fino a 80 kW, introduce agevolazioni fiscali per i giovani e chiede un contributo a banche, assicurazioni e società energetiche. Nei sondaggi la misura più apprezzata è lo stop al bollo, la meno apprezzata il taglio delle assunzioni nella scuola. Nell'opposizione la grande questione aperta è la patrimoniale.",
 contextSources: [
  {t:"ItaliaOggi – Legge di bilancio 2027 punto per punto", u:"https://www.italiaoggi.it/economia-e-politica/legge-di-bilancio-2027-il-testo-punto-per-punto-irpef-bollo-auto-pensioni-e-forfettari-jsgt9n7s", d:"2026-10-30"},
  {t:"Quotidiano.net – tutte le misure della manovra 2027", u:"https://www.quotidiano.net/economia/irpef-flat-tax-bollo-auto-congedi-parentali-misure-manovra-2027-vk0pfqyy", d:"2026-10-28"},
  {t:"AGI – Supermedia 12 novembre (gradimento misure manovra)", u:"https://www.agi.it/politica/news/2026-11-12/supermedia-sondaggi-campo-largo-centrodestra-40000549/", d:"2026-11-12"}
 ],
 positions: {
  fdi: {stance:"Tagli fiscali al ceto medio; no alla patrimoniale", text:"Meloni presenta la manovra come una difesa del ceto medio e di chi \"crea ricchezza e lavoro\", e rivendica il record di occupazione. Ha promesso che con la destra al governo la patrimoniale \"non vedrà mai la luce\".", src:[
   {t:"Open – Meloni contro la patrimoniale", u:"https://www.open.online/2025/11/08/meloni-patrimoniale-con-destra-mai-luce-landini-opposizioni/", d:"2025-11-08"},
   {t:"AP via WDBO – Italy weighs the results as Meloni's government sets a longevity record", u:"https://www.wdbo.com/news/world/italy-weighs-results/HVCCTRHYDY3EHPL4RUVQ3TIW2A/", d:"2026-09"}]},
  fi: {stance:"Nessuna nuova tassa; taglio IRPEF", text:"Tajani: \"di certo non si possono mettere nuove tasse\"; la priorità è più soldi in busta paga per il ceto medio. FI chiede da tempo il 33% fino a 60.000 euro e l'aumento delle pensioni minime.", src:[
   {t:"Esteri.it – Tajani: «così metteremo più soldi nelle buste paga» (Libero)", u:"https://www.esteri.it/it/sala_stampa/archivionotizie/interviste/2026/06/tajani-cosi-metteremo-piu-soldi-nelle-buste-paga-degli-italiani-libero/", d:"2026-06"}]},
  lega: {stance:"Flat tax, rottamazione, extraprofitti", text:"La Lega ha chiesto una nuova rottamazione delle cartelle, una flat tax al 5% per le assunzioni di giovani, bonus elettrodomestici contro il caro energia e un contributo dagli \"extraprofitti\" delle società energetiche.", src:[
   {t:"Avvenire – una manovra con vista sulle elezioni", u:"https://www.avvenire.it/politica/manovra-con-vista-sulle-elezioni_112891", d:"2026"},
   {t:"L'Espresso – Lega: pensioni ed extraprofitti per recuperare consensi", u:"https://lespresso.it/c/politica/2026/11/6/lega-cosa-succede-ora-manovra-garavaglia-giorgetti-vannacci/65729", d:"2026-11-06"}]},
  pd: {stance:"Tassare i super-ricchi; salario minimo a 10 euro", text:"Schlein: tassare super-ricchi e grandi patrimoni \"non può essere un tabù\", perché riguarda circa l'1% della popolazione, per finanziare i servizi pubblici per il restante 99%. Esclude aumenti di tasse per il ceto medio. La prima bandiera del campo largo è un salario minimo di 10 euro l'ora.", src:[
   {t:"Il Fatto Quotidiano – Schlein: \"Tassare i super-ricchi non deve essere un tabù\"", u:"https://www.ilfattoquotidiano.it/2026/06/01/schlein-tassa-super-ricchi-patrimoniale-notizie/8405615/", d:"2026-06-01"},
   {t:"La Capitale News – salario minimo a 10 euro", u:"https://www.lacapitalenews.it/primopiano/campo-largo-la-promessa-dei-10-euro-lora/", d:"2026-11-02"}]},
  m5s: {stance:"\"Reddito 2.0\"; scettico sulla patrimoniale", text:"Il \"Reddito 2.0\" del M5S è un reddito di cittadinanza rivisto, dal costo stimato di 9–10 miliardi l'anno, pensato anche per chi perde il lavoro (anche a causa dell'intelligenza artificiale). È entrato nel programma di coalizione come \"reddito minimo garantito\". Conte sostiene che le patrimoniali \"non hanno funzionato in tanti paesi europei\" e preferisce colpire grandi ricchezze finanziarie e speculazione.", src:[
   {t:"QuiFinanza – Reddito 2.0, quanto costa e cosa cambia", u:"https://quifinanza.it/politica/reddito-cittadinanza-2-0-m5s-proposta-costi/1022498/amp/", d:"2026-11"},
   {t:"Affaritaliani – Conte: «No alla patrimoniale»", u:"https://www.affaritaliani.it/politica/campo-largo-nuovo-scontro-conte-no-alla-patrimoniale-due-cose-in-passato-non-hanno-funzionato-ma-schlein-la-vuole.html", d:"2026-11-05"},
   {t:"La Notizia – accordo sul reddito minimo garantito", u:"https://www.lanotiziagiornale.it/?p=433326", d:"2026-11"}]},
  avs: {stance:"La patrimoniale è una condizione", text:"AVS ha proposto un'imposta progressiva sui super-ricchi. Bonelli e Fratoianni hanno detto che senza patrimoniale nel programma non ha senso fare primarie né coalizione.", src:[
   {t:"Libero – Avs detta la linea economica al Campo largo", u:"https://www.liberoquotidiano.it/news/politica/49475836/avs-detta-linea-economica-campo-largo/", d:"2026-10-28"},
   {t:"QuiFinanza – sondaggi 18 novembre (contesto)", u:"https://quifinanza.it/politica/sondaggi-politici-18-novembre-2026/1024783/", d:"2026-11-18"}]},
  fn: {stance:"Meno tasse, assegno familiare, ambiguità sull'euro", text:"Il programma di FN promette tagli alle tasse, un assegno per le famiglie e un \"golden power\" più forte. Chiede all'UE una deroga strutturale al Patto di stabilità per la spesa demografica e non esclude l'uscita dall'euro: l'Italia deve essere capace di restare nell'euro \"quanto di opzionare l'uscita\".", src:[
   {t:"Il Sole 24 Ore – Tagli fiscali, assegno familiare e golden power: il programma Vannacci", u:"https://en.ilsole24ore.com/art/tax-cuts-family-allowance-and-golden-power-the-vannacci-programme-plus-remigration-AJLnKBk", d:"2026-08"},
   {t:"Open – Vannacci e l'uscita dall'euro nel manifesto", u:"https://www.open.online/2026/08/11/roberto-vannacci-telefonata-giorgia-meloni/", d:"2026-08-11"},
   {t:"Il Post – Sull'economia Vannacci ricicla le proposte di Meloni e Salvini", u:"https://www.ilpost.it/2026/08/18/vannacci-futuro-nazionale-programma-economia-euro/", d:"2026-08-18"}]},
  az: {stance:"Liberale, contro il \"bipopulismo\"", text:"Azione si propone come alternativa liberale ed europeista sia al governo sia al campo largo, contraria tanto al reddito di cittadinanza quanto alla patrimoniale.", src:[
   {t:"L'Espresso – Picierno e Calenda, Spazio Pubblico", u:"https://lespresso.it/c/politica/2026/6/7/picierno-spazio-pubblico-critica-schlein-pd-movimento-5-stelle-conte/62618", d:"2026-06-07"}]},
  pld: {stance:"Riforme liberali", text:"Marattin si batte contro il \"bipopulismo\" di destra e sinistra e per riforme dal lato dell'offerta. Ora valuta un accordo con il centrodestra.", src:[
   {t:"QuiFinanza – sondaggi 3 ottobre (Marattin)", u:"https://quifinanza.it/politica/sondaggi-politici-3-ottobre-2026/1018153/", d:"2026-10-03"}]}
 }
},
{
 id: "pensions", name: "Pensioni", icon: "👵",
 context: "Con le regole vigenti l'età pensionabile cresce con la speranza di vita: da 67 anni a 67 anni e 1 mese dal 1° gennaio 2027, e a 67 anni e 3 mesi dal 2028, con esenzioni solo per lavori gravosi e usuranti. Quota 103 e Opzione Donna valgono solo per chi ha maturato i requisiti entro fine 2025. La manovra 2027 aggiunge un fondo per l'uscita a 64 anni, un fondo INPS per i nuovi nati (circa 850 milioni) e una stretta sulla rivalutazione delle pensioni più alte.",
 contextSources: [
  {t:"Fanpage – Pensioni, l'aumento di tre mesi dei requisiti", u:"https://www.fanpage.it/politica/pensioni-la-lega-dice-che-laumento-di-tre-mesi-dei-requisiti-sara-cancellato-nel-2026-cosa-cambia/", d:"2025"},
  {t:"PMI.it – Riforma pensioni 2027 in Manovra: fondo per uscita a 64 anni", u:"https://www.pmi.it/economia/lavoro/498653/riforma-pensioni-manovra.html", d:"2026-10-28"},
  {t:"Sky TG24 – Manovra 2027, le misure sulle pensioni", u:"https://tg24.sky.it/economia/approfondimenti/manovra-2027-pensioni-misure", d:"2026-10"}
 ],
 positions: {
  fdi: {stance:"Gradualità, nei limiti di bilancio", text:"Il governo (ministro dell'Economia Giorgetti, Lega) ha diluito l'aumento di tre mesi su due anni invece di bloccarlo, per i costi (circa 3 miliardi l'anno a regime). La manovra 2027 aggiunge il fondo per l'uscita a 64 anni e il fondo per i nuovi nati. Giorgetti dice che ogni aggiunta alla manovra deve avere copertura.", src:[
   {t:"Informazione Fiscale – Giorgetti: \"per uno stop vedremo nel 2026\"", u:"https://www.informazionefiscale.it/Aumento-eta-pensione-stop-giorgetti-novita", d:"2025"},
   {t:"Quotidiano.net – Pensioni, fondo da 850 milioni per i nuovi nati", u:"https://www.quotidiano.net/economia/pensioni-fondo-da-850-milioni-salvadanaio-per-i-nuovi-nati-pqb6sxhd", d:"2026-10"}]},
  lega: {stance:"Bloccare l'aumento dell'età; uscita a 64 anni; Quota 41", text:"La Lega (sottosegretario Durigon) vuole fermare l'aumento dell'età del 2027, che costerebbe circa 1 miliardo e riguarderebbe 44.000 lavoratori. Propone l'uscita intorno ai 64 anni e una nuova Quota 41 (pensione con 41 anni di contributi), con l'obiettivo dichiarato di superare definitivamente la legge Fornero.", src:[
   {t:"Orizzonte Scuola – La Lega: \"Stop all'aumento dell'età\"", u:"https://www.orizzontescuola.it/pensioni-da-gennaio-2027-aumento-di-tre-mesi-nei-requisiti-la-lega-allattacco-stop-allaumento-delleta-scontro-sul-blocco-che-vale-1-miliardo-e-salva-44-000-lavoratori/", d:"2026"},
   {t:"PMI.it – Partiti divisi tra età e Quota 41", u:"https://www.pmi.it/?p=498653", d:"2026-08-31"},
   {t:"L'Espresso – Lega: uscita anticipata a 64 anni", u:"https://lespresso.it/c/politica/2026/11/6/lega-cosa-succede-ora-manovra-garavaglia-giorgetti-vannacci/65729", d:"2026-11-06"}]},
  fi: {stance:"Alzare le pensioni minime", text:"La bandiera storica di FI è l'aumento delle pensioni minime; Tajani ha chiesto minime sopra i 600 euro e lo ripropone in ogni manovra.", src:[
   {t:"Esteri.it – Tajani: pensioni minime sopra i 600 euro (Il Messaggero)", u:"https://www.esteri.it/it/sala_stampa/archivionotizie/interviste/2024/09/tajani-tasse-giu-al-ceto-medio-portiamo-lirpef-al-33-per-i-redditi-sotto-i-60mila-euro-pensioni-minime-sopra-i-600-euro-il-messaggero/", d:"2024-09"}]},
  pd: {stance:"Critico; nessun piano dettagliato per il 2027", text:"Le opposizioni considerano il mancato blocco dell'aumento dell'età una delle principali promesse mancate del governo. A fine novembre 2026 il tavolo del campo largo aveva definito prima lavoro e contrasto alla povertà (salario minimo, reddito minimo garantito), senza un piano pensionistico condiviso e dettagliato.", src:[
   {t:"Fanpage – Pensioni, aumenta l'età pensionabile in Manovra", u:"https://www.fanpage.it/politica/pensioni-aumenta-leta-pensionabile-in-manovra-quali-lavori-sono-esclusi-e-quando-arrivera-a-70-anni/", d:"2025"},
   {t:"La Notizia – accordo campo largo su lavoro e reddito minimo", u:"https://www.lanotiziagiornale.it/?p=433326", d:"2026-11"}]},
  m5s: {stance:"Priorità al welfare (Reddito 2.0)", text:"La priorità del M5S in campo sociale è il Reddito 2.0 più che una riforma delle pensioni; storicamente ha difeso Quota 100, introdotta nel 2019 dal governo Conte I.", src:[
   {t:"Sky TG24 – com'è aumentata l'età pensionabile in 20 anni (Quota 100)", u:"https://tg24.sky.it/economia/2025/10/16/eta-pensioni-addio-67-anni", d:"2025-10-16"}]}
 }
},
{
 id: "energy", name: "Energia", icon: "⚡",
 context: "L'Europa è in una nuova crisi energetica legata alla guerra con l'Iran del 2026: il 28 ottobre 2026 il TTF ha superato i 100 €/MWh per la prima volta dal 2022. Il prezzo all'ingrosso del gas in Italia è passato da circa 111 €/MWh a ottobre 2025 a una stima di 231 a ottobre 2026. Il governo ha varato due decreti \"bollette\", il secondo con un tetto al prezzo del gas usato per produrre elettricità concordato con l'UE. Il 23 set 2026 il Parlamento ha approvato in via definitiva la legge per il ritorno al nucleare, con i primi impianti attesi nel 2033–34.",
 contextSources: [
  {t:"Il Foglio – In agguato una nuova fiammata dei prezzi del gas", u:"https://www.ilfoglio.it/economia/2026/11/02/news/in-agguato-una-nuova-fiammata-dei-prezzi-del-gas--412354", d:"2026-11-02"},
  {t:"Open – Torna il nucleare in Italia, cosa prevede la nuova legge", u:"https://www.open.online/2026/09/23/legge-nucleare-voto-definitivo-senato-cosa-prevede/", d:"2026-09-23"},
  {t:"Avvenire – Il decreto bollette-bis taglia il prezzo del gas", u:"https://www.avvenire.it/economia/il-decreto-bollette-bis-taglia-il-prezzo-del-gas-ma-sul-risparmio-effettivo-e-scontro-sui-numeri_115544", d:"2026-11-10"}
 ],
 positions: {
  fdi: {stance:"Nucleare + rinnovabili; tetto alle bollette", text:"Meloni ha salutato la legge sul nucleare come \"un altro impegno mantenuto\", sostenendo che renderà le bollette più stabili. Il governo punta su decreti mirati e su un tetto al prezzo del gas per la produzione elettrica concordato con l'UE.", src:[
   {t:"LaPresse – Nucleare sostenibile, via libera definitivo", u:"https://www.lapresse.it/politica/2026/09/23/nucleare-sostenibile-via-libera-definitivo-al-ddl-del-governo-pichetto-prime-centrali-nel-2033-34/", d:"2026-09-23"},
   {t:"Open – Meloni esulta: «Così bollette più stabili»", u:"https://www.open.online/2026/09/23/legge-nucleare-voto-definitivo-senato-cosa-prevede/", d:"2026-09-23"}]},
  fi: {stance:"Autore della legge sul nucleare", text:"Il ministro Pichetto Fratin (FI) ha definito l'approvazione \"una giornata storica\": nucleare sostenibile e rinnovabili renderanno l'Italia \"sicura, indipendente e competitiva\". Sostiene che rinnovabili e nucleare devono coesistere per l'intermittenza di sole e vento e i limiti degli accumuli. Stima un taglio del 4–5% dei prezzi dell'energia con il decreto di novembre.", src:[
   {t:"Il Fatto Quotidiano – Nucleare, via libera alla legge", u:"https://www.ilfattoquotidiano.it/2026/09/23/legge-nucleare-senato-approvazione-notizie/8516069/", d:"2026-09-23"},
   {t:"La Sicilia – Pichetto Fratin sfida l'Europa sul prezzo del gas", u:"https://www.lasicilia.it/news/economia/3074938/energia-pichetto-fratin-sfida-l-europa-sul-prezzo-del-gas-pronti-ad-agire-per-l-interesse-nazionale.html", d:"2026-09-20"}]},
  lega: {stance:"Pro-nucleare; prelievo sugli extraprofitti", text:"Salvini si batte da tempo per il nucleare e la Lega ha votato la legge. Chiede anche un contributo dagli extraprofitti delle società energetiche e bonus elettrodomestici per le famiglie.", src:[
   {t:"Camera – stenografico (Bonelli su Salvini e nucleare)", u:"https://documenti.camera.it/leg19/resoconti/assemblea/html/sed0467/stenografico.htm", d:"2025"},
   {t:"Avvenire – manovra con vista sulle elezioni", u:"https://www.avvenire.it/politica/manovra-con-vista-sulle-elezioni_112891", d:"2026"}]},
  nm: {stance:"Mix nucleare–rinnovabili", text:"Lupi ha definito il decreto di novembre \"un altro sostegno concreto contro il caro-energia\" e ha chiesto di accelerare il mix nucleare–rinnovabili per l'autonomia energetica. Una sua proposta di legge sul nucleare è stata abbinata a quella del governo.", src:[
   {t:"Avvenire – Il decreto bollette-bis", u:"https://www.avvenire.it/economia/il-decreto-bollette-bis-taglia-il-prezzo-del-gas-ma-sul-risparmio-effettivo-e-scontro-sui-numeri_115544", d:"2026-11-10"},
   {t:"PMI.it – DDL nucleare abbinato alla proposta Lupi", u:"https://www.pmi.it/impresa/normativa/491902/ddl-nucleare-pichetto-decreti-attuativi-entro-fine-2026.html", d:"2026-06-05"}]},
  pd: {stance:"No alla legge sul nucleare; rinnovabili e disaccoppiamento", text:"Il PD ha votato contro la legge sul nucleare. Definisce i decreti bollette un \"pannicello caldo\" e propone più rinnovabili, contratti per differenza inversi e una correzione strutturale del meccanismo di prezzo legato al gas che, secondo Schlein, genera extraprofitti per le imprese energetiche.", src:[
   {t:"Il Fatto Quotidiano – Pd, M5S e Avs contro la legge sul nucleare", u:"https://www.ilfattoquotidiano.it/2026/09/23/legge-nucleare-senato-approvazione-notizie/8516069/", d:"2026-09-23"},
   {t:"Deputati PD – Nota sul DL bollette", u:"https://deputatipd.it/files/documenti/Nota%20sul%20DL%20bollette.pdf", d:"2026-03-20"},
   {t:"QuiFinanza – Decreto bollette: le proposte di Schlein", u:"https://quifinanza.it/economia/decreto-bollette-rinvio/884030/amp/", d:"2025"}]},
  m5s: {stance:"No al nucleare; separare il prezzo dell'elettricità dal gas", text:"Il M5S ha votato contro la legge sul nucleare, sostenendo che il nucleare costa circa 170 €/MWh, più delle rinnovabili. Propone di disaccoppiare il prezzo dell'elettricità da quello del gas, un acquirente unico pubblico e un fondo di solidarietà alimentato dagli extraprofitti delle società energetiche.", src:[
   {t:"Blitz Quotidiano – Turco (M5s): decreto bollette \"una presa in giro\"", u:"https://blitzquotidiano.it/politica/decreto-bollette-turco-m5s-una-presa-in-giro-renzi-meloni-scappa-codacons-provvedimento-annacquato-3694912", d:"2026"},
   {t:"Trend Online – Caro bollette: la proposta del M5S", u:"https://www.trend-online.com/mercati/enel-bollette-btp-spread-m5s-mozione/", d:"2026"}]},
  avs: {stance:"Anti-nucleare; \"bolletta sociale\"", text:"AVS ha esposto cartelli in Aula contro la legge sul nucleare. Propone una \"bolletta sociale\" per famiglie e imprese e sostiene che il decreto di novembre fa risparmiare appena 1,40 euro al mese.", src:[
   {t:"La Nazione – via libera alla Camera al ddl sui mini reattori", u:"https://www.lanazione.it/economia/nucleare-in-italia-via-libera-alla-camera-al-ddl-sui-mini-reattori-fnl6rym7", d:"2026-06-04"},
   {t:"Libero – Avs presenta la \"bolletta sociale\"", u:"https://www.liberoquotidiano.it/news/politica/49475836/avs-detta-linea-economica-campo-largo/", d:"2026-10-28"},
   {t:"Avvenire – bollette-bis, scontro sui numeri", u:"https://www.avvenire.it/economia/il-decreto-bollette-bis-taglia-il-prezzo-del-gas-ma-sul-risparmio-effettivo-e-scontro-sui-numeri_115544", d:"2026-11-10"}]},
  az: {stance:"Pro-nucleare (ha votato sì)", text:"Azione ha votato la legge sul nucleare: da tempo è tra i partiti più attivi nel chiedere il ritorno all'atomo.", src:[
   {t:"Open – legge nucleare, voto di Azione", u:"https://www.open.online/2026/09/23/legge-nucleare-voto-definitivo-senato-cosa-prevede/", d:"2026-09-23"}]},
  iv: {stance:"Astenuta", text:"Italia Viva si è astenuta nel voto finale sulla legge sul nucleare.", src:[
   {t:"Il Fatto Quotidiano – Italia Viva si è astenuta", u:"https://www.ilfattoquotidiano.it/2026/09/23/legge-nucleare-senato-approvazione-notizie/8516069/", d:"2026-09-23"}]},
  fn: {stance:"No al Green Deal; gas russo; nucleare di nuova generazione", text:"FN dice no al Green Deal e allo stop ai motori endotermici del 2035, vorrebbe tornare ad acquistare gas russo e punta sul nucleare di nuova generazione.", src:[
   {t:"Open – programma FN, energia", u:"https://www.open.online/2026/08/11/vannacci-programma-futuro-nazionale-violenza-donne-prima-parte/", d:"2026-08-11"}]}
 }
}
];
