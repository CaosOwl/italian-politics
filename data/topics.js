/* Positions by topic. Each party entry: stance (short label), text, sources [{t,u,d}].
   Sources are the articles used to write the entry; dates are publication dates. */
window.TOPICS = [
{
 id: "ukraine", name: "Ukraine war", icon: "🇺🇦",
 context: "Russia's full-scale invasion is in its fifth year. US-mediated Russia–Ukraine talks resumed in Abu Dhabi on 10–11 November 2026 after a nine-month pause, producing a prisoner exchange but no ceasefire. In Italy, Ukraine is the deepest fault line inside the opposition: the campo largo parties have split on all four Chamber votes this legislature extending military aid to Kyiv. The right is split too, with the Lega and Futuro Nazionale calling for a stop to arms.",
 contextSources: [
  {t:"Al Jazeera – Ukraine holds peace talks with US, Europe", u:"https://aljazeera.com/news/2026/11/17/ukraine-holds-peace-talks-with-us-europe-as-conflict-escalates", d:"2026-11-17"},
  {t:"PRIO – Russia–Ukraine–U.S. talks in Abu Dhabi yield little progress", u:"https://www.prio.org/comments/1933", d:"2026-11-17"},
  {t:"Pagella Politica – Breve storia di come il campo largo si è diviso sull'Ucraina", u:"https://pagellapolitica.it/articoli/campo-largo-divisioni-ucraina", d:"2026-08"}
 ],
 positions: {
  fdi: {stance:"Support Kyiv, push diplomacy", text:"The government keeps backing Ukraine, including the yearly military-aid decrees, and rules out sending Italian troops. Meloni has asked for European diplomatic leverage and criticised the number of negotiating formats. The June 2026 majority resolution was a joint text of FdI, Lega, FI and NM, which needed some mediation.", src:[
   {t:"Il Foglio – Cosa pensano i partiti sull'Ucraina e sul suo ingresso in Ue", u:"https://www.ilfoglio.it/politica/2026/06/11/news/cosa-pensano-i-partiti-su-ucraina-e-sul-suo-ingresso-in-ue-le-risoluzioni-dei-partiti--400412", d:"2026-06-11"},
   {t:"La Sicilia – Meloni: Italia pronta a riconoscere la Palestina… non invieremo truppe in Ucraina", u:"https://www.lasicilia.it/news/italia-mondo/3002946/meloni-e-le-guerre-italia-pronta-a-riconoscere-la-palestina-ma-senza-hamas-non-invieremo-truppe-in-ucraina.html", d:"2025-10-22"},
   {t:"Avvenire – Ucraina, la bussola di Meloni tra sostegno e diplomazia europea", u:"https://www.avvenire.it/politica/ucraina-la-bussola-di-meloni-tra-sostegno-e-diplomazia-europea-e-il-centrosinistra-resta-diviso_114269", d:"2026"}]},
  pd: {stance:"Military & civil support; yes to EU accession", text:"The PD leadership supports aid to Ukraine, including military aid, and Ukraine's EU accession (June 2026 resolution). There is internal dissent: some figures, such as Goffredo Bettini, take positions closer to Conte's. Schlein rejected Conte's idea of letting the primaries settle the coalition's line on weapons.", src:[
   {t:"Il Foglio – risoluzioni dei partiti sull'Ucraina", u:"https://www.ilfoglio.it/politica/2026/06/11/news/cosa-pensano-i-partiti-su-ucraina-e-sul-suo-ingresso-in-ue-le-risoluzioni-dei-partiti--400412", d:"2026-06-11"},
   {t:"Open – L'Ucraina nell'Ue e il dilemma del Campo Largo", u:"https://www.open.online/2026/06/10/ucraina-unione-europea-m5s-pd-risoluzioni-tensioni/", d:"2026-06-10"},
   {t:"Sky TG24 – Scontro Pd-M5s su Ucraina", u:"https://tg24.sky.it/politica/2026/08/03/armi-ucraina-scontro-pd-m5s-conte-schlein", d:"2026-08-03"}]},
  m5s: {stance:"Stop military aid", text:"M5S has voted against every extension of military aid this legislature. It supports economic and humanitarian aid and sanctions, but asks the government to \"interrupt military aid\" to the Ukrainian authorities. It is cautious on EU accession, asking the government to verify the criteria. In September 2026 Conte called the stop to military aid non-negotiable.", src:[
   {t:"AGI – Conte: nodo politica estera lo scioglieremo con le primarie", u:"https://www.agi.it/politica/news/2026-08-02/conte-pd-ucraina-38352488/", d:"2026-08-02"},
   {t:"Il Foglio – risoluzioni dei partiti sull'Ucraina", u:"https://www.ilfoglio.it/politica/2026/06/11/news/cosa-pensano-i-partiti-su-ucraina-e-sul-suo-ingresso-in-ue-le-risoluzioni-dei-partiti--400412", d:"2026-06-11"},
   {t:"La Sicilia – Lo strappo della Versiliana: ultimatum sulle armi all'Ucraina", u:"https://www.lasicilia.it/news/politica/3073171/lo-strappo-della-versiliana-giuseppe-conte-lancia-l-ultimatum-sulle-armi-all-ucraina-e-scuote-la-coalizione.html", d:"2026-09-14"}]},
  fi: {stance:"Firm support", text:"FI is the most consistently pro-Kyiv party of the coalition, in line with the EPP. Tajani, as Foreign Minister, defends Italy's support and a \"just peace\" with security guarantees.", src:[
   {t:"Il Foglio – risoluzioni dei partiti sull'Ucraina", u:"https://www.ilfoglio.it/politica/2026/06/11/news/cosa-pensano-i-partiti-su-ucraina-e-sul-suo-ingresso-in-ue-le-risoluzioni-dei-partiti--400412", d:"2026-06-11"}]},
  lega: {stance:"Stop money and arms", text:"At the October 2026 congress Salvini asked for a mandate to tell the Council of Ministers that Italy \"cannot keep sending money and weapons to Ukraine\". He still says the Lega has \"always supported the attacked people\" but now wants to invest in diplomacy. This is an open tension with FdI and FI.", src:[
   {t:"Sky TG24 – Congresso Lega, Salvini rieletto: \"Chiederò stop dei fondi a Kiev\"", u:"https://tg24.sky.it/politica/2026/10/25/salvini-congresso-lega", d:"2026-10-25"}]},
  fn: {stance:"No arms, no Ukraine in EU", text:"FN's June 2026 resolution asked the government not to favour Ukraine's EU accession and to stop aid. Its programme calls for a \"realist and multipolar\" foreign policy, ending arms deliveries and reopening economic relations with Russia, especially in energy.", src:[
   {t:"Open – «No all'Ucraina in Europa, sì alla remigrazione coatta»", u:"https://www.open.online/2026/06/11/roberto-vannacci-remigrazione-no-ucraina-programma-risoluzione-camera/", d:"2026-06-11"},
   {t:"Open – programma di FN (prima parte)", u:"https://www.open.online/2026/08/11/vannacci-programma-futuro-nazionale-violenza-donne-prima-parte/", d:"2026-08-11"},
   {t:"Pagella Politica – Che cosa c'è nel programma di Futuro Nazionale", u:"https://pagellapolitica.it/articoli/programma-futuro-nazionale-vannacci-elezioni-2027", d:"2026"}]},
  avs: {stance:"No arms, diplomacy", text:"AVS opposes sending weapons and Italian participation in military missions in Ukraine. Of the coalition partners, its line is the closest to M5S's.", src:[
   {t:"Quotidiano.net – Il campo largo e l'Ucraina", u:"https://www.quotidiano.net/cronaca/il-campo-largo-e-lucraina-09454730", d:"2026-06-11"},
   {t:"Il Foglio – risoluzioni (convergenza M5S-Avs)", u:"https://www.ilfoglio.it/politica/2026/06/11/news/cosa-pensano-i-partiti-su-ucraina-e-sul-suo-ingresso-in-ue-le-risoluzioni-dei-partiti--400412", d:"2026-06-11"}]},
  az: {stance:"Strongly pro-Ukraine", text:"For Calenda, foreign policy, \"Ukraine first of all\", cannot be negotiated with \"pro-Russian populists\". This is the main reason Azione stays outside the campo largo.", src:[
   {t:"Il Giornale – Calenda su Picierno e Ucraina", u:"https://www.ilgiornale.it/news/interni/coraggio-lasciare-non-rinunciare-ai-propri-valori-ha-merito-2674001.html", d:"2026-06-04"}]},
  iv: {stance:"Strongly pro-Ukraine", text:"Renzi: \"Ukraine is not to be sold off, Ukraine is to be defended\". IV votes for the aid decrees and is the coalition partner most distant from M5S on this issue.", src:[
   {t:"Domani – Renzi alla Leopolda", u:"https://www.editorialedomani.it/politica/italia/renzi-leopolda-tenta-forza-italia-riformisti-vengano-con-noi-sfida-conte-mai-con-trump-o0xd0nao", d:"2026"}]},
  pe: {stance:"Strongly pro-Ukraine", text:"+Europa supports military aid and European defence; it presented its own resolutions alongside IV and Azione.", src:[
   {t:"Il Foglio – L'Ucraina spacca ancora il campo largo", u:"https://www.ilfoglio.it/politica/2026/01/23/news/le-orecchie-di-schlein-pd-dilaniato-sull-antisemitismo-e-lei-lancia-la-campagna-d-ascolto--8563635/", d:"2026-01-23"}]},
  nm: {stance:"Pro-Ukraine", text:"Carfagna criticised Conte's \"yes to economic aid, no to military aid\" line, saying it weakens Ukraine and pushes a just peace further away.", src:[
   {t:"Sky TG24 – Scontro Pd-M5s su Ucraina", u:"https://tg24.sky.it/politica/2026/08/03/armi-ucraina-scontro-pd-m5s-conte-schlein", d:"2026-08-03"}]}
 }
},
{
 id: "palestine", name: "Israel–Palestine & Gaza", icon: "🕊️",
 context: "After the October 2025 ceasefire and Trump's peace plan, a US-chaired \"Board of Peace\" with a UN mandate oversees Gaza's transition. In November 2026 it blamed both Israel and Hamas for failing to end the war. Italy does not recognise the State of Palestine. In April 2026 it suspended the automatic five-year renewal of its 2003 defence memorandum with Israel. Divisions over the IHRA definition of antisemitism, made law on 17 November 2026, reopened the debate.",
 contextSources: [
  {t:"Reuters via Internazionale – Trump's Board of Peace faults Israel and Hamas", u:"https://www.internazionale.it/ultime-notizie-reuters/2026/11/18/trump-s-board-of-peace-faults-israel-and-hamas-for-failure-to-end-gaza-war", d:"2026-11-18"},
  {t:"Amnesty – Italy: suspension of defence cooperation with Israel long overdue", u:"https://www.amnesty.org/en/latest/news/2026/04/italy-suspension-of-defence-cooperation-with-israel-long-overdue/", d:"2026-04"},
  {t:"Sky TG24 – Ddl antisemitismo, cosa prevede", u:"https://tg24.sky.it/politica/approfondimenti/ddl-antisemitismo-cosa-prevede", d:"2026-11-17"}
 ],
 positions: {
  fdi: {stance:"Conditional recognition; memorandum suspended", text:"Meloni says she wants a Palestinian State, but recognition must wait for the conditions set by Parliament: release of the hostages and the exclusion of Hamas from any government role. Italy joined the Board of Peace as an observer (Feb 2026). On 14 April 2026 Meloni announced the suspension of the automatic renewal of the defence agreement with Israel \"in view of the current situation\".", src:[
   {t:"Sky TG24 – Tregua Gaza, Meloni", u:"https://tg24.sky.it/politica/video/2025/10/13/tregua-gaza-meloni-disponibili-per-forza-stabilizzazione-1043014", d:"2025-10-13"},
   {t:"L'Espresso – Accordo Italia-Israele, sospensione", u:"https://lespresso.it/c/politica/2026/04/14/accordo-italia-israele-sospensione-meloni/61310", d:"2026-04-14"},
   {t:"Il Sole 24 Ore – Board of Peace: Italy an observer country", u:"https://en.ilsole24ore.com/art/board-of-peace-tajani-italy-will-be-an-observer-country-AIsEYCTB", d:"2026-02-17"}]},
  fi: {stance:"Two states; recognise when a State exists", text:"Tajani: Italy favours recognising a Palestinian State, \"but first it has to exist\", which cannot happen while Hamas is armed. Italy wants to work with the UN, which it calls the only alternative.", src:[
   {t:"AGI – Tajani: Italia favorevole al riconoscimento, ma prima deve esserci", u:"https://www.agi.it/estero/video/2026-07-29/tajani-roma-gaza-pace-38285178/amp/", d:"2026-07-29"},
   {t:"Adnkronos – 'No alternative to United Nations' in Gaza", u:"https://english.adnkronos.com/2026/02/17/no-alternative-to-united-nations-in-gaza-italy/", d:"2026-02-17"}]},
  lega: {stance:"With the government line; promoted IHRA law", text:"The Lega backs the government line. The antisemitism law adopting the IHRA definition, approved on 17 Nov 2026, started as a bill by Lega senators Romeo, Pirovano and Bergesio.", src:[
   {t:"Senato – testo approvato il 4 marzo 2026", u:"https://www.senato.it/service/PDF/PDFServer/BGT/01496686.pdf", d:"2026-03-04"}]},
  pd: {stance:"Recognise Palestine; suspend EU–Israel agreement", text:"The PD has long backed immediate recognition of the State of Palestine. Together with M5S and AVS it asked for the defence memorandum to be suspended and for EU sanctions. After the suspension, Schlein asked Italy to stop obstructing suspension of the EU–Israel Association Agreement. It opposed Italy's participation in the Board of Peace. It voted against the IHRA law; its reformist wing abstained.", src:[
   {t:"Pagella Politica – Le posizioni dei partiti sul riconoscimento della Palestina", u:"https://pagellapolitica.it/articoli/posizioni-partiti-riconoscimento-palestina", d:"2025"},
   {t:"LaPresse – Meloni sospende accordo di difesa con Israele. Schlein: «Ci voleva tanto?»", u:"https://www.lapresse.it/politica/2026/04/15/meloni-sospende-accordo-di-difesa-con-israele-schlein-ci-voleva-tanto/", d:"2026-04-15"},
   {t:"Avvenire – Il ddl antisemitismo, l'addio di Fiano", u:"https://www.avvenire.it/politica/ddl-antisemitismo-addio-di-fiano-al-pd-lamarezza-senza-strappi-dei-riformisti_116015", d:"2026-11-18"}]},
  m5s: {stance:"Recognise Palestine; arms moratorium", text:"M5S calls the war in Gaza a genocide and asked for a total moratorium on arms trade with Israel. Conte accused Meloni of complicity in a \"real-estate speculation project\" by joining the Board of Peace. It voted against the IHRA law.", src:[
   {t:"Fanpage – M5S: \"Finanziamo il genocidio in corso a Gaza\"", u:"https://www.fanpage.it/politica/il-governo-continua-a-finanziare-genocidio-a-gaza-ok-allacquisto-di-nuove-tecnologie-militari-da-israele/", d:"2025"},
   {t:"Avvenire – Board of peace per Gaza, divide la presenza italiana", u:"https://www.avvenire.it/politica/board-of-peace-per-gaza-divide-la-presenza-italiana_104672", d:"2026-02-16"}]},
  avs: {stance:"Sanctions, full break of military ties", text:"AVS called the suspension of the memorandum \"a first step, but not enough\". It wants an end to all arms trade and transit, sanctions on Israel, and recognition of Palestine. It opposed the IHRA law, preferring the Jerusalem Declaration definition and noting that the Mancino law (1993) already punishes antisemitic acts.", src:[
   {t:"LaPresse – Bonelli e Fratoianni: \"un primo passo, ma non basta\"", u:"https://www.lapresse.it/politica/2026/04/15/meloni-sospende-accordo-di-difesa-con-israele-schlein-ci-voleva-tanto/", d:"2026-04-15"},
   {t:"L'Espresso – Ddl antisemitismo, discussione alla Camera", u:"https://www.lespresso.it/c/politica/2026/11/17/ddl-antisemitismo-camera-discussione-video/65959", d:"2026-11-17"}]},
  az: {stance:"Two states; voted for IHRA law", text:"Azione joined the opposition's joint motion on the Board of Peace (Feb 2026) but voted with the majority for the antisemitism (IHRA) law.", src:[
   {t:"Open – Italia nel Board of peace, il sì della Camera", u:"https://www.open.online/2026/02/17/board-of-peace-gaza-governo-meloni-tajani-dibattito-parlamento/", d:"2026-02-17"},
   {t:"Avvenire – ddl antisemitismo approvato con il sostegno di Azione e IV", u:"https://www.avvenire.it/politica/ddl-antisemitismo-addio-di-fiano-al-pd-lamarezza-senza-strappi-dei-riformisti_116015", d:"2026-11-18"}]},
  iv: {stance:"Two states; voted for IHRA law", text:"IV voted for the antisemitism law with the centre-right. In 2025 its own motion on cooperation with Israel was approved in a version reworded by the government.", src:[
   {t:"Unione Sarda – IV votes with the centre-right, PD splits", u:"https://www.unionesarda.it/en/the-anti-semitism-bill-becomes-law-italia-viva-votes-with-the-center-right-the-democratic-party-splits-ru7lb16p?amp=1", d:"2026-11-18"},
   {t:"La Notizia – La cooperazione militare con Israele non si ferma", u:"https://www.lanotiziagiornale.it/?p=381896", d:"2025"}]}
 }
},
{
 id: "conflicts", name: "Other conflicts & defence (Iran, NATO)", icon: "🛡️",
 context: "In March 2026 a war between the United States, Israel and Iran broke out, with disruption around the Strait of Hormuz. It triggered the energy crisis that pushed European gas above €100/MWh in late October 2026. In Italy, the political fight was over whether US bases on Italian soil could be used, and over higher defence spending.",
 contextSources: [
  {t:"Il Post – Perché governo e opposizione non sanno bene che fare, sulla guerra", u:"https://www.ilpost.it/2026/03/17/meloni-sigonella-aviano-hormuz-basi-americane/", d:"2026-03-17"},
  {t:"Il Fatto Quotidiano – Meloni in Parlamento: \"L'Italia non entra in guerra\"", u:"https://www.ilfattoquotidiano.it/politica-palazzo/live-post/2026/03/11/guerra-in-iran-la-premier-giorgia-meloni-oggi-in-aula/8320078/9/", d:"2026-03-11"}
 ],
 positions: {
  fdi: {stance:"Not at war; no nuclear Iran", text:"Meloni described the US-Israeli strike as unilateral and \"outside the perimeter of international law\", but added that \"we cannot allow Iran to have a nuclear weapon\". Italy is \"not involved\" and does not want to enter the war. On the bases, the government says it sticks to the 1954 bilateral agreements, that no request has come and that no US military aircraft left Italian bases for Iran. Defence Minister Crosetto (FdI) also called the attack outside international law. Italy says it is honouring its NATO spending commitments.", src:[
   {t:"Il Fatto Quotidiano – live 11 marzo 2026", u:"https://www.ilfattoquotidiano.it/politica-palazzo/live-post/2026/03/11/guerra-in-iran-la-premier-giorgia-meloni-oggi-in-aula/8320078/9/", d:"2026-03-11"},
   {t:"Il Fatto Quotidiano – Crosetto: \"Attacco Usa fuori dal diritto internazionale\"", u:"https://www.ilfattoquotidiano.it/2026/03/05/risoluzione-maggioranza-iran-crosetto-attacco-usa-fuori-diritto-internazionale-conte-attacca-meloni-schlein-no-basi/8314799/", d:"2026-03-05"},
   {t:"Domani – Meloni alla Camera, ambiguità sulle basi", u:"https://www.editorialedomani.it/politica/italia/meloni-camera-ambiguita-basi-militari-usa-italia-comunicazioni-consiglio-europeo-vertice-nato-fsxc462e", d:"2026"}]},
  pd: {stance:"No use of bases", text:"Schlein asked the government to say \"no\" now to authorising the bases for a war that \"violates international law\", citing Spain's stance. She accused Meloni of being unable to say no to Trump.", src:[
   {t:"Open – Schlein attacca il governo sulle basi", u:"https://www.open.online/2026/03/05/guerra-usa-iran-basi-italiane-ruolo-governo-schlein-camera/", d:"2026-03-05"}]},
  m5s: {stance:"Condemn attack; no bases; no rearmament", text:"The M5S resolution condemned the US attack on Iran and opposed use of Italian bases. Conte linked the war to rising bills and inflation. M5S is also the main opponent of EU/NATO rearmament.", src:[
   {t:"QuiFinanza – Guerra in Iran, come si schierano i partiti", u:"https://quifinanza.it/politica/guerra-iran-partiti-posizione/916308/amp/", d:"2026"},
   {t:"Il Fatto Quotidiano – risoluzione Iran, Conte", u:"https://www.ilfattoquotidiano.it/2026/03/05/risoluzione-maggioranza-iran-crosetto-attacco-usa-fuori-diritto-internazionale-conte-attacca-meloni-schlein-no-basi/8314799/", d:"2026-03-05"}]},
  avs: {stance:"Illegal war: no bases, now or later", text:"Fratoianni: if the war is illegal, Italy should refuse the bases \"neither now nor tomorrow\"; Conte shared this line.", src:[
   {t:"Domani – Meloni alla Camera, ambiguità sulle basi", u:"https://www.editorialedomani.it/politica/italia/meloni-camera-ambiguita-basi-militari-usa-italia-comunicazioni-consiglio-europeo-vertice-nato-fsxc462e", d:"2026"}]},
  fn: {stance:"Stay out; no 5% NATO target", text:"The FN programme calls for staying out of the Iranian conflict and rejects raising defence spending to 5% of GDP, the EU SAFE defence loans and military interventions to \"export democracy\".", src:[
   {t:"Open – programma FN", u:"https://www.open.online/2026/08/11/vannacci-programma-futuro-nazionale-violenza-donne-prima-parte/", d:"2026-08-11"},
   {t:"Tecnica della Scuola – programma Vannacci", u:"https://www.tecnicadellascuola.it/vannacci-programma", d:"2026-08-24"}]},
  nm: {stance:"National unity on foreign policy", text:"Lupi asked the opposition to work with the government on the Iran war, criticising Spain's Sánchez for \"demagoguery\".", src:[
   {t:"Quotidiano.net – Noi Moderati", u:"https://www.quotidiano.net/organization/noi-moderati", d:"2026"}]}
 }
},
{
 id: "immigration", name: "Immigration & citizenship", icon: "🧭",
 context: "The EU Pact on Migration and Asylum entered into application in June 2026, together with EU rules on \"safe countries\" and return hubs in third countries. The government presents its centres in Albania (Shëngjin, Gjadër) as the template. The Interior Ministry reported a 55% fall in irregular landings in early August 2026 compared with 2025. Citizenship rules (\"ius scholae\") divide both coalitions.",
 contextSources: [
  {t:"Avvenire – La linea del Governo sugli hub e le cifre sui rimpatri", u:"https://www.avvenire.it/politica/dopo-ceuta-ecco-la-linea-proclamata-dal-governo-sui-return-hubs-che-cozza-con-le-cifre-sui-rimpatri-effettivi_111645", d:"2026-08-04"},
  {t:"Sky TG24 – Migranti, Ue e centri rimpatri", u:"https://tg24.sky.it/mondo/2026/07/11/migranti-ue-centri-rimpatri", d:"2026-07-11"},
  {t:"Avvenire – Accordo Italia-Albania, parere avvocato generale Corte Ue", u:"https://www.avvenire.it/accordo-italia-albania-emiliou-corte-ue-protocollo-compatibile-ma-tutelare-i-diritti-dei-migranti_107493", d:"2026-04-23"}
 ],
 positions: {
  fdi: {stance:"Albania model, EU return hubs", text:"The government aims to have the Albanian centres fully running and to open EU-funded return centres outside the EU by 2027. It sees the new EU rules as validation of its approach. Courts have repeatedly blocked detentions in Albania. In August 2025 the EU Court of Justice ruled that a country of origin must be safe for its whole population. An April 2026 Advocate General's opinion found the protocol compatible with EU law if migrants' rights are fully protected.", src:[
   {t:"Open – Modello Albania a Bruxelles", u:"https://www.open.online/2026/08/03/governo-meloni-centri-migranti-extra-unione-europea/", d:"2026-08-03"},
   {t:"Pagella Politica – sentenza Corte Ue paesi sicuri", u:"https://pagellapolitica.it/articoli/sentenza-corte-giustizia-ue-paesi-sicuri-albania", d:"2025-08"},
   {t:"Euronews – avvocato Corte Ue: Cpr in Albania conformi", u:"https://it.euronews.com/2026/04/23/migranti-avvocato-corte-ue-afferma-che-i-cpr-in-albania-sono-conformi-al-diritto-europeo", d:"2026-04-23"}]},
  lega: {stance:"Hard line; no citizenship reform", text:"The Lega backs the security and border measures and has repeatedly rejected FI's ius scholae, saying citizenship reform is not in the coalition programme.", src:[
   {t:"Fanpage – Tajani e lo Ius scholae", u:"https://www.fanpage.it/politica/tajani-dice-che-proporra-lo-ius-scholae-a-meloni-e-salvini-ma-il-governo-non-rischia-di-cadere/", d:"2024"},
   {t:"Quotidiano.net – Lo ius scholae agita la maggioranza", u:"https://www.quotidiano.net/politica/lo-ius-scholae-agita-la-b66bd577", d:"2025"}]},
  fi: {stance:"Firm on borders, open on ius scholae", text:"FI supports the government's migration policy but proposes \"Ius Italiae\": citizenship for regularly resident minors who complete ten years of schooling. Tajani calls it right but not a priority; FdI and the Lega oppose it.", src:[
   {t:"ItaliaOggi – Ius scholae: le posizioni dei partiti", u:"https://www.italiaoggi.it/economia-e-politica/attualita/ius-scholae-cose-e-come-funziona-le-posizioni-dei-partiti-tajani-spacca-la-maggioranza-vv9qgtmq", d:"2025"},
   {t:"Il Foglio – Tajani: Ius scholae non è una priorità", u:"https://www.ilfoglio.it/politica/2025/07/09/news/la-giravolta-di-tajani-ius-scholae-neanche-per-me-e-una-priorita-sintonia-con-pier-silvio-berlusconi--7906185/", d:"2025-07-09"}]},
  fn: {stance:"\"Remigration\"", text:"Vannacci: \"We don't have an immigration programme but a remigration programme.\" FN's June 2026 resolution supported forced remigration. Its statute rejects \"citizenship as a gift\".", src:[
   {t:"L'Indipendente – Cosa abbiamo capito del programma di FN", u:"https://www.lindipendente.online/2026/06/16/cosa-abbiamo-capito-del-programma-di-futuro-nazionale-seguendone-il-primo-congresso/?pdf=194166", d:"2026-06-16"},
   {t:"Open – risoluzione FN alla Camera", u:"https://www.open.online/2026/06/11/roberto-vannacci-remigrazione-no-ucraina-programma-risoluzione-camera/", d:"2026-06-11"},
   {t:"LaPresse – Statuto FN: no a ideologia gender e cittadinanza in regalo", u:"https://www.lapresse.it/politica/2026/02/16/futuro-nazionale-vannacci-presenta-lo-statuto-no-a-ideologia-gender-e-cittadinanza-in-regalo/", d:"2026-02-16"}]},
  pd: {stance:"Stop the Albania model; ius scholae", text:"The PD calls the Albanian centres a failure and asked to stop the \"Albania model\" after the 2025 EU Court ruling. It supports easier citizenship for children who grow up in Italy. Citizenship rules are one of the open points in the campo largo programme.", src:[
   {t:"Deputati PD – scheda: Corte Ue certifica il fallimento dei centri in Albania", u:"https://deputatipd.it/files/documenti/Centri_in_Albania_scheda_di_aggiornamento.pdf", d:"2025-08-05"},
   {t:"La Capitale News – campo largo: su patrimoniale, Ucraina e cittadinanza è scontro", u:"https://www.lacapitalenews.it/primopiano/campo-largo-la-promessa-dei-10-euro-lora/", d:"2026-11-02"}]},
  avs: {stance:"Against offshore centres", text:"Fratoianni called the EU Court ruling on safe countries \"a boulder\" on the government's ambitions, accusing it of trampling on international law.", src:[
   {t:"Avvenire – La Corte Ue: definizione di Paese sicuro va verificata dai giudici", u:"https://www.avvenire.it/attualita/pagine/sentenza-corte-ue-su-albania", d:"2025-08-01"}]},
  m5s: {stance:"Critical of the Albania model", text:"M5S votes against the Albania protocol measures. It is more cautious than the PD on citizenship reform, which remains a point to negotiate in the coalition.", src:[
   {t:"La Capitale News – campo largo: nodi del programma", u:"https://www.lacapitalenews.it/primopiano/campo-largo-la-promessa-dei-10-euro-lora/", d:"2026-11-02"}]},
  az: {stance:"Ius scholae, like FI", text:"Azione announced a citizenship proposal identical to FI's ten-years-of-school model.", src:[
   {t:"Affaritaliani – Ius Italiae, Azione presenterà proposta uguale a FI", u:"https://www.affaritaliani.it/politica/ius-italiae-cittadinanza-forza-italia-azione-978809.html", d:"2025"}]}
 }
},
{
 id: "rights", name: "Rights & civil liberties", icon: "⚖️",
 context: "The main rights debates of 2026: end-of-life law (assisted suicide), still blocked nationally while regions legislate; the antisemitism law adopting the IHRA definition (passed 17 Nov 2026); the justice reform rejected by referendum (23 Mar 2026); citizenship; and family and LGBT rights. The Constitutional Court has defined the conditions for non-punishable assisted suicide, but Parliament has not legislated.",
 contextSources: [
  {t:"Il Post – Il No ha vinto al referendum costituzionale sulla giustizia", u:"https://www.ilpost.it/2026/03/23/referendum-costituzionale-giustizia-chi-ha-vinto-no/", d:"2026-03-23"},
  {t:"L'Espresso – Fine vita, il governo impugna la legge del Veneto", u:"https://lespresso.it/c/politica/2026/11/9/fine-vita-legge-veneto-consiglio-dei-ministri-governo-impugna-corte-costituzionale/65785", d:"2026-11-09"}
 ],
 positions: {
  fdi: {stance:"Cautious on end-of-life; IHRA law; justice reform", text:"On 3 June 2026 FdI's suspensive motion sent the national end-of-life bill back to committee (88–59). The government has challenged before the Constitutional Court the end-of-life laws of Tuscany (2025), Emilia-Romagna (Sep 2026) and Veneto (Nov 2026), arguing the matter is a national competence. FdI championed the separation of careers of judges and prosecutors, which voters rejected. It backed the IHRA antisemitism law.", src:[
   {t:"L'Espresso – CdM impugna la legge dell'Emilia-Romagna", u:"https://lespresso.it/c/politica/2026/09/24/legge-fine-vita-emilia-romagna-cdm-impugna-competenze-statali/64913", d:"2026-09-24"},
   {t:"Open – Fine vita, il Senato ferma il ddl Bazoli", u:"https://www.open.online/2026/06/03/fine-vita-senato-stop-ddl-bazoli-fdi-torna-commissione-forza-italia-no-strategia/", d:"2026-06-03"},
   {t:"AGI – Fine vita, governo impugna legge Veneto", u:"https://www.agi.it/politica/news/2026-11-05/fine-vita-governo-impugna-legge-veneto-39901166/", d:"2026-11-05"}]},
  lega: {stance:"Divided on end-of-life", text:"Lega-led Veneto passed the first centre-right regional end-of-life law (8 Sep 2026). Lega minister Calderoli voted against challenging it and Salvini skipped the vote. Luca Zaia accepted the government's decision but defended the law.", src:[
   {t:"Avvenire – Il Governo impugna la legge veneta, la Lega non ci sta", u:"https://www.avvenire.it/politica/il-governo-impugna-la-legge-veneta-sul-fine-vita-la-lega-non-ci-sta-salvini-diserta-e-zaia-rivendica_115369", d:"2026-11-05"}]},
  fi: {stance:"Wants a national end-of-life law", text:"FI, with Marina Berlusconi's backing, wants a centre-right national law that follows the Constitutional Court's principles. Its line is centred on palliative care and denies a general \"right to suicide\". It also backs ius scholae.", src:[
   {t:"Il Foglio – La legge sul fine vita, frattura nel governo", u:"https://ilfoglio.it/politica/2026/04/23/news/la-legge-sul-fine-vita-e-lennesima-frattura-nel-governo-fdi-contro-marina--287226", d:"2026-04-23"},
   {t:"Panorama – Tajani: «Non esiste un diritto al suicidio»", u:"https://www.panorama.it/attualita/politica/fine-vita-antonio-tajani-non-esiste-un-diritto-al-suicidio-ora-la-legge-del-centrodestra", d:"2025"}]},
  pd: {stance:"End-of-life law now; against IHRA law", text:"The Bazoli bill (PD), shared by all oppositions, would legalise medically assisted death within the Court's criteria. Schlein accused the right of not wanting a dignified end-of-life law. The PD campaigned for No in the justice referendum and voted against the IHRA law, fearing limits on criticism of the Israeli government.", src:[
   {t:"Avvenire – Suicidio assistito: la legge torna ai box", u:"https://www.avvenire.it/vita-e-cura/suicidio-assistito-la-legge-torna-ai-box-ma-unintesa-e-ancora-lontana_109272", d:"2026-06-04"},
   {t:"L'Espresso – Ddl antisemitismo alla Camera", u:"https://www.lespresso.it/c/politica/2026/11/17/ddl-antisemitismo-camera-discussione-video/65959", d:"2026-11-17"}]},
  m5s: {stance:"For end-of-life law; against IHRA law", text:"M5S supports the opposition's end-of-life text and opposed the IHRA antisemitism law. It campaigned for No in the justice referendum.", src:[
   {t:"QuiFinanza – antisemitismo: PD, M5S e AVS contrari", u:"https://quifinanza.it/politica/sondaggi-politici-18-novembre-2026/1024783/", d:"2026-11-18"}]},
  avs: {stance:"Civil rights, legal cannabis", text:"AVS backs an end-of-life law and, with +Europa, wants legal cannabis in the centre-left programme. It opposed the IHRA law.", src:[
   {t:"Avvenire – Schlein apre alla patrimoniale; Avs e Più Europa chiedono la cannabis legale", u:"https://www.avvenire.it/politica/ora-elly-schlein-apre-alla-patrimoniale_115203", d:"2026-11-03"}]},
  fn: {stance:"Traditional family; roll back laws", text:"FN's statute rejects \"gender ideology\". Its programme proposes ending civil unions, abolishing the crime of femicide and the Mancino anti-hate law, and restricting abortion and LGBT content. Critics call it a \"patriarchal\" programme.", src:[
   {t:"Open – Stop alle unioni civili… cosa c'è nel programma di Vannacci", u:"https://www.open.online/2026/08/24/vannacci-programma-futuro-nazionale-scuola-unioni-civili-natalita/", d:"2026-08-24"},
   {t:"Avvenire – «Abolire femminicidio e legge Mancino»", u:"https://www.avvenire.it/politica/abolire-femminicidio-e-legge-mancino-cosa-dice-il-programma-di-vannacci_111922", d:"2026-08-11"},
   {t:"Quotidiano.net – programma FN, stretta su aborto e Lgbt", u:"https://www.quotidiano.net/cronaca/litalia-di-vannacci-educazione-militare-8f4ba4a2", d:"2026-08-25"}]},
  pe: {stance:"Civil liberties, legal cannabis", text:"+Europa pushes cannabis legalisation and civil-rights reforms within the centre-left programme.", src:[
   {t:"Avvenire – Avs e Più Europa chiedono la cannabis legale", u:"https://www.avvenire.it/politica/ora-elly-schlein-apre-alla-patrimoniale_115203", d:"2026-11-03"}]},
  az: {stance:"Voted for IHRA law", text:"Azione and IV voted with the majority for the antisemitism law.", src:[
   {t:"Avvenire – ddl antisemitismo", u:"https://www.avvenire.it/politica/ddl-antisemitismo-addio-di-fiano-al-pd-lamarezza-senza-strappi-dei-riformisti_116015", d:"2026-11-18"}]}
 }
},
{
 id: "economy", name: "Economy & taxes", icon: "💶",
 context: "The 2027 budget bill (approved by the Council of Ministers on 28 Oct 2026, about €26bn) cuts IRPEF for middle incomes: the 33% bracket is extended up to €55,000, against €60,000 initially floated. It also raises the flat-rate regime for the self-employed from €85k to €100k, makes the abolition of the car tax permanent for cars up to 80 kW, adds tax breaks for young workers and asks banks, insurers and energy companies for a contribution. Polls found the car-tax measure the most popular and the cut in school staff hiring the least popular. In the opposition the big open question is a wealth tax (\"patrimoniale\").",
 contextSources: [
  {t:"ItaliaOggi – Legge di bilancio 2027 punto per punto", u:"https://www.italiaoggi.it/economia-e-politica/legge-di-bilancio-2027-il-testo-punto-per-punto-irpef-bollo-auto-pensioni-e-forfettari-jsgt9n7s", d:"2026-10-30"},
  {t:"Quotidiano.net – tutte le misure della manovra 2027", u:"https://www.quotidiano.net/economia/irpef-flat-tax-bollo-auto-congedi-parentali-misure-manovra-2027-vk0pfqyy", d:"2026-10-28"},
  {t:"AGI – Supermedia 12 novembre (gradimento misure manovra)", u:"https://www.agi.it/politica/news/2026-11-12/supermedia-sondaggi-campo-largo-centrodestra-40000549/", d:"2026-11-12"}
 ],
 positions: {
  fdi: {stance:"Middle-class tax cuts; no wealth tax", text:"Meloni frames the budget around protecting the middle class and those who \"create wealth and jobs\", and points to record employment. She has pledged that a wealth tax \"will never see the light\" with the right in government.", src:[
   {t:"Open – Meloni contro la patrimoniale", u:"https://www.open.online/2025/11/08/meloni-patrimoniale-con-destra-mai-luce-landini-opposizioni/", d:"2025-11-08"},
   {t:"AP via WDBO – Italy weighs the results as Meloni's government sets a longevity record", u:"https://www.wdbo.com/news/world/italy-weighs-results/HVCCTRHYDY3EHPL4RUVQ3TIW2A/", d:"2026-09"}]},
  fi: {stance:"No new taxes; IRPEF cut", text:"Tajani: \"new taxes certainly cannot be introduced\"; the priority is more money in middle-class pay packets. FI has long pushed the 33% rate up to €60,000 and higher minimum pensions.", src:[
   {t:"Esteri.it – Tajani: «così metteremo più soldi nelle buste paga» (Libero)", u:"https://www.esteri.it/it/sala_stampa/archivionotizie/interviste/2026/06/tajani-cosi-metteremo-piu-soldi-nelle-buste-paga-degli-italiani-libero/", d:"2026-06"}]},
  lega: {stance:"Flat tax, tax amnesty, windfall taxes", text:"The Lega asked for a new tax settlement scheme (rottamazione), a 5% flat tax for hiring young people, appliance bonuses against energy costs and contributions from energy \"extra-profits\".", src:[
   {t:"Avvenire – una manovra con vista sulle elezioni", u:"https://www.avvenire.it/politica/manovra-con-vista-sulle-elezioni_112891", d:"2026"},
   {t:"L'Espresso – Lega: pensioni ed extraprofitti per recuperare consensi", u:"https://lespresso.it/c/politica/2026/11/6/lega-cosa-succede-ora-manovra-garavaglia-giorgetti-vannacci/65729", d:"2026-11-06"}]},
  pd: {stance:"Tax the super-rich; €10 minimum wage", text:"Schlein: taxing super-rich and large fortunes \"cannot be a taboo\", since it concerns about 1% of the population, to fund public services for the other 99%. She rules out higher taxes on the middle class. The campo largo's first flagship is a €10/hour minimum wage.", src:[
   {t:"Il Fatto Quotidiano – Schlein: \"Tassare i super-ricchi non deve essere un tabù\"", u:"https://www.ilfattoquotidiano.it/2026/06/01/schlein-tassa-super-ricchi-patrimoniale-notizie/8405615/", d:"2026-06-01"},
   {t:"La Capitale News – salario minimo a 10 euro", u:"https://www.lacapitalenews.it/primopiano/campo-largo-la-promessa-dei-10-euro-lora/", d:"2026-11-02"}]},
  m5s: {stance:"\"Reddito 2.0\"; sceptical on wealth tax", text:"M5S's \"Reddito 2.0\" is a revised citizenship income, estimated at €9–10bn a year, partly meant to support people who lose their jobs (including to AI). It entered the coalition programme as a \"guaranteed minimum income\". Conte says wealth taxes \"did not work in many European countries\" and prefers to target financial wealth and speculation.", src:[
   {t:"QuiFinanza – Reddito 2.0, quanto costa e cosa cambia", u:"https://quifinanza.it/politica/reddito-cittadinanza-2-0-m5s-proposta-costi/1022498/amp/", d:"2026-11"},
   {t:"Affaritaliani – Conte: «No alla patrimoniale»", u:"https://www.affaritaliani.it/politica/campo-largo-nuovo-scontro-conte-no-alla-patrimoniale-due-cose-in-passato-non-hanno-funzionato-ma-schlein-la-vuole.html", d:"2026-11-05"},
   {t:"La Notizia – accordo sul reddito minimo garantito", u:"https://www.lanotiziagiornale.it/?p=433326", d:"2026-11"}]},
  avs: {stance:"Wealth tax is a condition", text:"AVS proposed a progressive tax on the super-rich. Bonelli and Fratoianni said that without a wealth tax in the programme there is no point in primaries or a coalition.", src:[
   {t:"Libero – Avs detta la linea economica al Campo largo", u:"https://www.liberoquotidiano.it/news/politica/49475836/avs-detta-linea-economica-campo-largo/", d:"2026-10-28"},
   {t:"QuiFinanza – sondaggi 18 novembre (contesto)", u:"https://quifinanza.it/politica/sondaggi-politici-18-novembre-2026/1024783/", d:"2026-11-18"}]},
  fn: {stance:"Tax cuts, family allowance, euro ambiguity", text:"FN's programme promises tax cuts, a family allowance and stronger \"golden power\". It asks the EU for a structural exemption from the Stability Pact for demographic spending, and does not rule out leaving the euro: Italy must be able to stay in the euro area \"or opt to leave\".", src:[
   {t:"Il Sole 24 Ore – Tax cuts, family allowance and golden power: the Vannacci programme", u:"https://en.ilsole24ore.com/art/tax-cuts-family-allowance-and-golden-power-the-vannacci-programme-plus-remigration-AJLnKBk", d:"2026-08"},
   {t:"Open – Vannacci e l'uscita dall'euro nel manifesto", u:"https://www.open.online/2026/08/11/roberto-vannacci-telefonata-giorgia-meloni/", d:"2026-08-11"},
   {t:"Il Post – Sull'economia Vannacci ricicla le proposte di Meloni e Salvini", u:"https://www.ilpost.it/2026/08/18/vannacci-futuro-nazionale-programma-economia-euro/", d:"2026-08-18"}]},
  az: {stance:"Liberal, against \"bipopulism\"", text:"Azione positions itself as the pro-market, pro-EU alternative to both the government and the campo largo, opposing both the Reddito di cittadinanza and a wealth tax.", src:[
   {t:"L'Espresso – Picierno e Calenda, Spazio Pubblico", u:"https://lespresso.it/c/politica/2026/6/7/picierno-spazio-pubblico-critica-schlein-pd-movimento-5-stelle-conte/62618", d:"2026-06-07"}]},
  pld: {stance:"Liberal reforms", text:"Marattin campaigns against the \"bipopulism\" of right and left and for supply-side reforms. He is now considering an agreement with the centre-right.", src:[
   {t:"QuiFinanza – sondaggi 3 ottobre (Marattin)", u:"https://quifinanza.it/politica/sondaggi-politici-3-ottobre-2026/1018153/", d:"2026-10-03"}]}
 }
},
{
 id: "pensions", name: "Pensions", icon: "👵",
 context: "Under current law the retirement age rises with life expectancy: from 67 to 67 years and 1 month on 1 January 2027, and to 67 and 3 months from 2028, with exemptions only for arduous and strenuous jobs. Quota 103 and Opzione Donna apply only to people who met the requirements by the end of 2025. The 2027 budget adds a fund for exit at 64, an INPS savings fund for newborns (about €850m) and a tighter indexation of higher pensions.",
 contextSources: [
  {t:"Fanpage – Pensioni, l'aumento di tre mesi dei requisiti", u:"https://www.fanpage.it/politica/pensioni-la-lega-dice-che-laumento-di-tre-mesi-dei-requisiti-sara-cancellato-nel-2026-cosa-cambia/", d:"2025"},
  {t:"PMI.it – Riforma pensioni 2027 in Manovra: fondo per uscita a 64 anni", u:"https://www.pmi.it/economia/lavoro/498653/riforma-pensioni-manovra.html", d:"2026-10-28"},
  {t:"Sky TG24 – Manovra 2027, le misure sulle pensioni", u:"https://tg24.sky.it/economia/approfondimenti/manovra-2027-pensioni-misure", d:"2026-10"}
 ],
 positions: {
  fdi: {stance:"Gradual, budget-constrained", text:"The government (Economy Minister Giorgetti, Lega) spread the 3-month increase over two years instead of blocking it, citing costs (about €3bn a year at full rate). The 2027 budget adds the fund for exit at 64 and the newborns' fund. Giorgetti says any addition to the budget must be funded.", src:[
   {t:"Informazione Fiscale – Giorgetti: \"per uno stop vedremo nel 2026\"", u:"https://www.informazionefiscale.it/Aumento-eta-pensione-stop-giorgetti-novita", d:"2025"},
   {t:"Quotidiano.net – Pensioni, fondo da 850 milioni per i nuovi nati", u:"https://www.quotidiano.net/economia/pensioni-fondo-da-850-milioni-salvadanaio-per-i-nuovi-nati-pqb6sxhd", d:"2026-10"}]},
  lega: {stance:"Block age rise; exit at 64; Quota 41", text:"The Lega (Undersecretary Durigon) wants to stop the 2027 age increase, said to cost about €1bn and affect 44,000 workers. It proposes exit at about 64 and a new Quota 41 (retirement after 41 years of contributions), with the stated goal of finally scrapping the Fornero law.", src:[
   {t:"Orizzonte Scuola – La Lega: \"Stop all'aumento dell'età\"", u:"https://www.orizzontescuola.it/pensioni-da-gennaio-2027-aumento-di-tre-mesi-nei-requisiti-la-lega-allattacco-stop-allaumento-delleta-scontro-sul-blocco-che-vale-1-miliardo-e-salva-44-000-lavoratori/", d:"2026"},
   {t:"PMI.it – Partiti divisi tra età e Quota 41", u:"https://www.pmi.it/?p=498653", d:"2026-08-31"},
   {t:"L'Espresso – Lega: uscita anticipata a 64 anni", u:"https://lespresso.it/c/politica/2026/11/6/lega-cosa-succede-ora-manovra-garavaglia-giorgetti-vannacci/65729", d:"2026-11-06"}]},
  fi: {stance:"Raise minimum pensions", text:"FI's historic flag is raising minimum pensions; Tajani has asked for minimum pensions above €600 and has pushed this in every budget.", src:[
   {t:"Esteri.it – Tajani: pensioni minime sopra i 600 euro (Il Messaggero)", u:"https://www.esteri.it/it/sala_stampa/archivionotizie/interviste/2024/09/tajani-tasse-giu-al-ceto-medio-portiamo-lirpef-al-33-per-i-redditi-sotto-i-60mila-euro-pensioni-minime-sopra-i-600-euro-il-messaggero/", d:"2024-09"}]},
  pd: {stance:"Critical; no detailed 2027 plan yet", text:"The opposition calls the failed block of the age increase one of the government's main broken promises. As of late November 2026, the campo largo programme talks had settled work and anti-poverty measures first (minimum wage, guaranteed minimum income), with no detailed shared pension plan published.", src:[
   {t:"Fanpage – Pensioni, aumenta l'età pensionabile in Manovra", u:"https://www.fanpage.it/politica/pensioni-aumenta-leta-pensionabile-in-manovra-quali-lavori-sono-esclusi-e-quando-arrivera-a-70-anni/", d:"2025"},
   {t:"La Notizia – accordo campo largo su lavoro e reddito minimo", u:"https://www.lanotiziagiornale.it/?p=433326", d:"2026-11"}]},
  m5s: {stance:"Welfare focus (Reddito 2.0)", text:"M5S's welfare priority is the Reddito 2.0 rather than pension reform; it has historically defended Quota 100, introduced by the 2019 Conte I government.", src:[
   {t:"Sky TG24 – com'è aumentata l'età pensionabile in 20 anni (Quota 100)", u:"https://tg24.sky.it/economia/2025/10/16/eta-pensioni-addio-67-anni", d:"2025-10-16"}]}
 }
},
{
 id: "energy", name: "Energy", icon: "⚡",
 context: "Europe is in a new energy crisis linked to the 2026 Iran war: the TTF gas benchmark broke €100/MWh on 28 October 2026 for the first time since 2022. Italian wholesale gas went from about €111/MWh in October 2025 to an estimated €231 in October 2026. The government passed two \"bollette\" (bills) decrees, the second with an EU-agreed cap on gas used for power generation. On 23 Sep 2026 Parliament gave final approval to the law that lets Italy return to nuclear power, with first plants expected in 2033–34.",
 contextSources: [
  {t:"Il Foglio – In agguato una nuova fiammata dei prezzi del gas", u:"https://www.ilfoglio.it/economia/2026/11/02/news/in-agguato-una-nuova-fiammata-dei-prezzi-del-gas--412354", d:"2026-11-02"},
  {t:"Open – Torna il nucleare in Italia, cosa prevede la nuova legge", u:"https://www.open.online/2026/09/23/legge-nucleare-voto-definitivo-senato-cosa-prevede/", d:"2026-09-23"},
  {t:"Avvenire – Il decreto bollette-bis taglia il prezzo del gas", u:"https://www.avvenire.it/economia/il-decreto-bollette-bis-taglia-il-prezzo-del-gas-ma-sul-risparmio-effettivo-e-scontro-sui-numeri_115544", d:"2026-11-10"}
 ],
 positions: {
  fdi: {stance:"Nuclear + renewables; bill caps", text:"Meloni hailed the nuclear law as \"another commitment kept\", saying it will make bills more stable. The government relies on targeted decrees and an EU-agreed gas price cap for power generation.", src:[
   {t:"LaPresse – Nucleare sostenibile, via libera definitivo", u:"https://www.lapresse.it/politica/2026/09/23/nucleare-sostenibile-via-libera-definitivo-al-ddl-del-governo-pichetto-prime-centrali-nel-2033-34/", d:"2026-09-23"},
   {t:"Open – Meloni esulta: «Così bollette più stabili»", u:"https://www.open.online/2026/09/23/legge-nucleare-voto-definitivo-senato-cosa-prevede/", d:"2026-09-23"}]},
  fi: {stance:"Nuclear author", text:"Energy Minister Pichetto Fratin (FI) called the law \"a historic day\": sustainable nuclear plus renewables will make Italy \"secure, independent and competitive\". He says renewables and nuclear must coexist because of intermittency and limited storage. He estimates a 4–5% cut in energy prices from the November decree.", src:[
   {t:"Il Fatto Quotidiano – Nucleare, via libera alla legge", u:"https://www.ilfattoquotidiano.it/2026/09/23/legge-nucleare-senato-approvazione-notizie/8516069/", d:"2026-09-23"},
   {t:"La Sicilia – Pichetto Fratin sfida l'Europa sul prezzo del gas", u:"https://www.lasicilia.it/news/economia/3074938/energia-pichetto-fratin-sfida-l-europa-sul-prezzo-del-gas-pronti-ad-agire-per-l-interesse-nazionale.html", d:"2026-09-20"}]},
  lega: {stance:"Pro-nuclear; windfall levies", text:"Salvini has long campaigned for nuclear power and the Lega voted for the law. It also asks for contributions from energy companies' extra-profits and appliance bonuses for families.", src:[
   {t:"Camera – stenografico (Bonelli su Salvini e nucleare)", u:"https://documenti.camera.it/leg19/resoconti/assemblea/html/sed0467/stenografico.htm", d:"2025"},
   {t:"Avvenire – manovra con vista sulle elezioni", u:"https://www.avvenire.it/politica/manovra-con-vista-sulle-elezioni_112891", d:"2026"}]},
  nm: {stance:"Nuclear–renewables mix", text:"Lupi called the November decree \"another concrete support against high energy costs\" and asked to speed up the nuclear–renewables mix for energy autonomy. A nuclear bill by Lupi was merged with the government's.", src:[
   {t:"Avvenire – Il decreto bollette-bis", u:"https://www.avvenire.it/economia/il-decreto-bollette-bis-taglia-il-prezzo-del-gas-ma-sul-risparmio-effettivo-e-scontro-sui-numeri_115544", d:"2026-11-10"},
   {t:"PMI.it – DDL nucleare abbinato alla proposta Lupi", u:"https://www.pmi.it/impresa/normativa/491902/ddl-nucleare-pichetto-decreti-attuativi-entro-fine-2026.html", d:"2026-06-05"}]},
  pd: {stance:"No to nuclear law; renewables & decoupling", text:"The PD voted against the nuclear law. It calls the bill decrees a \"pannicello caldo\" (a band-aid) and proposes faster renewables, inverse contracts-for-difference, and a structural fix to the gas-linked price mechanism that, Schlein says, gives energy firms extra-profits.", src:[
   {t:"Il Fatto Quotidiano – Pd, M5S e Avs contro la legge sul nucleare", u:"https://www.ilfattoquotidiano.it/2026/09/23/legge-nucleare-senato-approvazione-notizie/8516069/", d:"2026-09-23"},
   {t:"Deputati PD – Nota sul DL bollette", u:"https://deputatipd.it/files/documenti/Nota%20sul%20DL%20bollette.pdf", d:"2026-03-20"},
   {t:"QuiFinanza – Decreto bollette: le proposte di Schlein", u:"https://quifinanza.it/economia/decreto-bollette-rinvio/884030/amp/", d:"2025"}]},
  m5s: {stance:"No to nuclear; decouple power from gas", text:"M5S voted against the nuclear law, arguing nuclear costs about €170/MWh, more than renewables. It proposes decoupling electricity prices from gas, a public single buyer and a solidarity fund financed by energy companies' extra-profits.", src:[
   {t:"Blitz Quotidiano – Turco (M5s): decreto bollette \"una presa in giro\"", u:"https://blitzquotidiano.it/politica/decreto-bollette-turco-m5s-una-presa-in-giro-renzi-meloni-scappa-codacons-provvedimento-annacquato-3694912", d:"2026"},
   {t:"Trend Online – Caro bollette: la proposta del M5S", u:"https://www.trend-online.com/mercati/enel-bollette-btp-spread-m5s-mozione/", d:"2026"}]},
  avs: {stance:"Anti-nuclear; \"social bill\"", text:"AVS displayed placards in the Chamber against the nuclear law. It proposes a \"bolletta sociale\" for families and businesses and says the November decree saves just €1.40 a month.", src:[
   {t:"La Nazione – via libera alla Camera al ddl sui mini reattori", u:"https://www.lanazione.it/economia/nucleare-in-italia-via-libera-alla-camera-al-ddl-sui-mini-reattori-fnl6rym7", d:"2026-06-04"},
   {t:"Libero – Avs presenta la \"bolletta sociale\"", u:"https://www.liberoquotidiano.it/news/politica/49475836/avs-detta-linea-economica-campo-largo/", d:"2026-10-28"},
   {t:"Avvenire – bollette-bis, scontro sui numeri", u:"https://www.avvenire.it/economia/il-decreto-bollette-bis-taglia-il-prezzo-del-gas-ma-sul-risparmio-effettivo-e-scontro-sui-numeri_115544", d:"2026-11-10"}]},
  az: {stance:"Pro-nuclear (voted yes)", text:"Azione voted for the nuclear law, having long been one of the parties most active in asking for a return to nuclear power.", src:[
   {t:"Open – legge nucleare, voto di Azione", u:"https://www.open.online/2026/09/23/legge-nucleare-voto-definitivo-senato-cosa-prevede/", d:"2026-09-23"}]},
  iv: {stance:"Abstained", text:"Italia Viva abstained on the final vote of the nuclear law.", src:[
   {t:"Il Fatto Quotidiano – Italia Viva si è astenuta", u:"https://www.ilfattoquotidiano.it/2026/09/23/legge-nucleare-senato-approvazione-notizie/8516069/", d:"2026-09-23"}]},
  fn: {stance:"No Green Deal; Russian gas; new nuclear", text:"FN says no to the Green Deal and to the 2035 ban on combustion engines, would reopen purchases of Russian gas and bets on new-generation nuclear.", src:[
   {t:"Open – programma FN, energia", u:"https://www.open.online/2026/08/11/vannacci-programma-futuro-nazionale-violenza-donne-prima-parte/", d:"2026-08-11"}]}
 }
}
];
