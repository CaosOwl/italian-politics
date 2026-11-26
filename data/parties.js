/* Party profiles. Figures: 2022 = Chamber proportional vote (25 Sep 2022);
   poll = Supermedia YouTrend/AGI of 12 Nov 2026 (latest available at time of writing). */
window.PARTIES = [
  {
    id: "fdi", name: "Fratelli d'Italia", short: "FdI", color: 1,
    leader: "Giorgia Meloni (President of the Council of Ministers)",
    coalition: "Centre-right (governing)", euGroup: "ECR",
    r2022: 26.0, r2024eu: 28.8, poll: 27.5,
    summary: "National-conservative party and the largest force in Parliament. Leads the government in office since October 2022, which on 4 September 2026 became the longest-lasting of the Italian Republic. Still first in every poll, but down from ~30% at the start of 2026 after the defeat in the March justice referendum and the rise of Roberto Vannacci's Futuro Nazionale on its right.",
    developments: [
      "23 Mar 2026 – The constitutional justice reform (separation of judges' and prosecutors' careers) is rejected in the referendum: No 53.7%, turnout about 59%.",
      "14 Apr 2026 – The government suspends the automatic renewal of the Italy–Israel defence memorandum.",
      "23 Sep 2026 – Final approval of the nuclear-energy delegation law.",
      "8 Oct 2026 – Final approval of the new electoral law (\"Stabilicum\"), proposed by FdI group leader Galeazzo Bignami.",
      "28 Oct 2026 – Council of Ministers approves the 2027 budget bill (about €26bn)."
    ]
  },
  {
    id: "pd", name: "Partito Democratico", short: "PD", color: 2,
    leader: "Elly Schlein (Secretary)",
    coalition: "Centre-left \"campo largo\" (opposition)", euGroup: "S&D",
    r2022: 19.1, r2024eu: 24.1, poll: 20.4,
    summary: "Main centre-left party and pillar of the \"campo largo\" with M5S and AVS. Schlein is a candidate for the coalition primaries planned for February 2027. The party is internally split between the leadership and a reformist minority, especially on Ukraine and Israel; two prominent figures left in 2026.",
    developments: [
      "4 Jun 2026 – MEP and EP Vice-President Pina Picierno leaves the PD and founds \"Spazio Pubblico\", allied with Azione.",
      "30 Oct 2026 – PD, M5S and AVS agree a roadmap: common programme by end of November, primaries in February 2027.",
      "17 Nov 2026 – PD votes against the antisemitism (IHRA) law; five reformists abstain. On 18 Nov former MP Emanuele Fiano leaves the party in protest."
    ]
  },
  {
    id: "m5s", name: "Movimento 5 Stelle", short: "M5S", color: 3,
    leader: "Giuseppe Conte (President)",
    coalition: "Centre-left \"campo largo\" (opposition)", euGroup: "The Left",
    r2022: 15.4, r2024eu: 10.0, poll: 13.0,
    summary: "Populist-progressive movement led by former PM Giuseppe Conte. Part of the campo largo but with the sharpest differences from the PD on foreign policy: it opposes further military aid to Ukraine. Its relaunched \"Reddito 2.0\" (new citizenship income) entered the coalition programme in November 2026, and it gained about a point in the polls that month.",
    developments: [
      "19–20 Sep 2026 – \"Nova\" programme assembly in Milan votes the 20 points to bring to the coalition table, including the Reddito 2.0.",
      "Aug–Sep 2026 – Conte says M5S will not vote new military aid to Kyiv and that the issue can be settled by the coalition primaries.",
      "Nov 2026 – Agreement in the campo largo on a guaranteed minimum income replacing the old Reddito di cittadinanza."
    ]
  },
  {
    id: "fi", name: "Forza Italia", short: "FI", color: 4,
    leader: "Antonio Tajani (Secretary, Deputy PM and Foreign Minister)",
    coalition: "Centre-right (governing)", euGroup: "EPP",
    r2022: 8.1, r2024eu: 9.6, poll: 7.2,
    summary: "Liberal-conservative, pro-European party founded by Silvio Berlusconi. The most moderate member of the coalition: it pushes for a citizenship reform for children who complete ten years of school (\"Ius scholae / Ius Italiae\"), backs a national end-of-life law and firmly supports Ukraine. Firmly opposed to an alliance with Vannacci.",
    developments: [
      "Feb 2026 – Tajani represents Italy as an observer at the first meeting of Trump's Board of Peace for Gaza.",
      "Jun 2026 – FI (Sen. Stefania Craxi) sends the end-of-life bill back to committee in search of a shared text.",
      "Energy minister Gilberto Pichetto Fratin (FI) authored the nuclear law approved on 23 Sep 2026."
    ]
  },
  {
    id: "fn", name: "Futuro Nazionale", short: "FN", color: 5,
    leader: "Roberto Vannacci (President)",
    coalition: "Outside both coalitions (talks with centre-right)", euGroup: "Europe of Sovereign Nations",
    r2022: null, r2024eu: null, poll: 6.6,
    summary: "Hard-right party founded in February 2026 by retired general and MEP Roberto Vannacci after he left the Lega. Peaked at 7.7% in the September 2026 averages, then fell back. Its programme centres on \"remigration\", a sovereigntist stance towards the EU, ending arms to Ukraine and traditional family values. Vannacci says he will join Meloni only with a written agreement.",
    developments: [
      "3–10 Feb 2026 – Vannacci leaves the Lega; the party statute is registered with a notary.",
      "13–14 Jun 2026 – Constituent assembly in Rome.",
      "11–24 Aug 2026 – First two parts of the programme (\"Base Ideologica e Programmatica 2027–2037\") published.",
      "8 Oct 2026 – FN MPs abstain on the final vote of the electoral law."
    ]
  },
  {
    id: "avs", name: "Alleanza Verdi e Sinistra", short: "AVS", color: 6,
    leader: "Angelo Bonelli (Europa Verde) & Nicola Fratoianni (Sinistra Italiana)",
    coalition: "Centre-left \"campo largo\" (opposition)", euGroup: "Greens/EFA & The Left",
    r2022: 3.6, r2024eu: 6.8, poll: 6.2,
    summary: "Green-left alliance and the most left-wing component of the campo largo. Pushes for a wealth tax on the very rich, a \"social bill\" for energy, opposes nuclear power and military aid to Ukraine, and has been the most outspoken party on Gaza.",
    developments: [
      "Oct 2026 – Presents the \"bolletta sociale\" energy package and a proposal for a progressive tax on the super-rich.",
      "Nov 2026 – Bonelli and Fratoianni say that without a wealth tax in the programme there is no point in primaries or a coalition."
    ]
  },
  {
    id: "lega", name: "Lega", short: "Lega", color: 7,
    leader: "Matteo Salvini (Federal Secretary, Deputy PM and Infrastructure Minister)",
    coalition: "Centre-right (governing)", euGroup: "Patriots for Europe",
    r2022: 8.8, r2024eu: 9.0, poll: 5.8,
    summary: "Right-wing populist party with roots in northern autonomism. Hit hardest by Vannacci's split, it dropped below 6% and was overtaken by FN in July 2026. Salvini was re-elected at an extraordinary congress in October 2026 on a platform of stopping money and arms to Ukraine and blocking the rise in the pension age.",
    developments: [
      "Feb 2026 – Vannacci, a Lega vice-secretary, leaves to found Futuro Nazionale.",
      "23–25 Oct 2026 – Extraordinary congress in Milan: Salvini re-elected (4th time) against Massimo Garavaglia; new symbol \"Lega Italia federale\".",
      "5 Nov 2026 – Lega minister Calderoli votes against the government's challenge to Veneto's end-of-life law; Salvini does not take part in the vote.",
      "17 Nov 2026 – Senate group leader Massimiliano Romeo replaced by Marco Dreosto."
    ]
  },
  {
    id: "az", name: "Azione", short: "Azione", color: 8,
    leader: "Carlo Calenda (Secretary)",
    coalition: "Independent centre (outside both coalitions)", euGroup: "Renew Europe",
    r2022: 7.8, r2022note: "joint list with Italia Viva", r2024eu: 3.4, poll: 3.1,
    summary: "Liberal, pro-European centrist party running against what Calenda calls \"bipopulismo\" (populists on both sides). Allied since summer 2026 with Pina Picierno's Spazio Pubblico; polled jointly as \"Azione con Spazio Pubblico\". Pro-nuclear (it voted for the nuclear law) and strongly pro-Ukraine. (The 2022 figure is the joint Azione–Italia Viva list.)",
    developments: [
      "Jun–Jul 2026 – Partnership with Spazio Pubblico.",
      "23 Sep 2026 – Votes in favour of the nuclear law.",
      "17 Nov 2026 – Votes in favour of the antisemitism law."
    ]
  },
  {
    id: "iv", name: "Italia Viva – Casa Riformista", short: "IV", color: null,
    leader: "Matteo Renzi",
    coalition: "Centre-left (reformist wing, outside the M5S-PD-AVS core)", euGroup: "Renew Europe",
    r2022: null, r2024eu: null, poll: 2.3,
    summary: "Centrist party of former PM Matteo Renzi, organising a wider \"Casa Riformista\" list. Renzi says he is \"not part of the campo largo\" but that the centre-left cannot win without a reformist component. Conte (M5S) has repeatedly objected to his inclusion.",
    developments: [
      "Jul 2026 – Parliamentary groups renamed \"Italia Viva – Casa Riformista\".",
      "23 Sep 2026 – Abstains on the nuclear law. 17 Nov 2026 – votes for the antisemitism law."
    ]
  },
  {
    id: "pe", name: "+Europa", short: "+Europa", color: null,
    leader: "Riccardo Magi (Secretary)",
    coalition: "Centre-left", euGroup: "Renew Europe",
    r2022: 2.8, r2024eu: null, poll: 1.4,
    summary: "Liberal-radical, federalist party. Strongly pro-Ukraine and pro-EU; with AVS it is pushing for cannabis legalisation in the centre-left programme. Called the new electoral law a \"torsione antidemocratica\"."
  },
  {
    id: "nm", name: "Noi Moderati", short: "NM", color: null,
    leader: "Maurizio Lupi (President), Mara Carfagna (Secretary)",
    coalition: "Centre-right (governing)", euGroup: "EPP (affiliated)",
    r2022: 0.9, r2024eu: null, poll: 1.1,
    summary: "Christian-democratic centrist component of the centre-right, enlarged by the \"Centro popolare\" of Carfagna and Mariastella Gelmini. Pro-Ukraine, pro-nuclear, and focused on winning back moderate voters who abstain."
  },
  {
    id: "pld", name: "Partito Liberaldemocratico", short: "PLD", color: null,
    leader: "Luigi Marattin (Secretary)",
    coalition: "Undecided – talks with the centre-right", euGroup: "—",
    r2022: null, r2024eu: null, poll: 1.2,
    summary: "Liberal party founded in March 2025 by economist Luigi Marattin (ex-PD, ex-IV). On 3 Nov 2026 its national direction voted 26–21 to open talks with the centre-right; a minority led by president Andrea Marcucci wants to stay in the independent centre, so a split is possible."
  },
  {
    id: "scn", name: "Sud chiama Nord – Sindaci d'Italia", short: "ScN", color: null,
    leader: "Cateno De Luca (spokesperson; mayor of Taormina)",
    coalition: "Centre-right (joined Oct 2026)", euGroup: "—",
    r2022: null, r2024eu: null, poll: 1.0,
    summary: "Sicilian civic/autonomist movement which, together with the new \"Sindaci d'Italia\" network of mayors, joined the centre-right in October 2026. Meloni welcomed the alliance by video message to its convention in Rome."
  }
];
