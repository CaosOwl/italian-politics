/* Italian Politics Explained – rendering (no build step, no external libraries). */
(function(){
"use strict";
const $ = (s, r=document) => r.querySelector(s);
const el = (tag, attrs={}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k,v] of Object.entries(attrs||{})) {
    if (v == null || v === false) continue;
    if (k === "class") n.className = v;
    else if (k === "style") n.setAttribute("style", v);
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) n.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return n;
};
const P = Object.fromEntries((window.PARTIES||[]).map(p => [p.id, p]));
const color = id => { const p = P[id]; return p && p.color ? `var(--s${p.color})` : "var(--s0)"; };
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fmtDate = s => { if(!s) return ""; const [y,m,d] = s.split("-"); if(!m) return y; if(!d) return `${MONTHS[+m-1]} ${y}`; return `${+d} ${MONTHS[+m-1]} ${y}`; };
const TOPIC_NAMES = {ukraine:"Ukraine", palestine:"Israel–Palestine", conflicts:"Conflicts & defence", immigration:"Immigration", rights:"Rights", economy:"Economy", pensions:"Pensions", energy:"Energy", institutions:"Institutions & elections"};
const partyDot = id => el("span", {class:"dot", style:`background:${color(id)}`, "aria-hidden":"true"});
const srcList = arr => el("ul", {class:"sources clean"}, (arr||[]).map(s => el("li", {}, "Source: ", el("a", {href:s.u, target:"_blank", rel:"noopener"}, s.t), s.d ? ` — ${fmtDate(s.d)}` : "")));

/* ---------- shell ---------- */
const NAV = [["index.html","Overview"],["parties.html","Parties"],["topics.html","Positions by topic"],["declarations.html","Key statements"],["polls.html","Polls"],["about.html","Method & sources"]];
function shell(){
  const page = document.body.dataset.page;
  const header = el("header", {class:"site"},
    el("div", {class:"tricolore"}),
    el("div", {class:"wrap"},
      el("div", {class:"brand"},
        el("a", {class:"logo", href:"index.html"}, "Italian Politics ", el("span", {}, "Explained")),
        el("button", {class:"theme-btn", type:"button", onclick:toggleTheme, "aria-label":"Toggle dark mode"}, "◐ Theme")),
      el("nav", {class:"main", "aria-label":"Main"}, NAV.map(([h,t]) => el("a", {href:h, class: h.startsWith(page) ? "active" : null}, t)))));
  document.body.prepend(header);
  document.body.append(el("footer", {class:"site"}, el("div", {class:"wrap"},
    el("p", {}, `Last updated ${window.CONTEXT ? window.CONTEXT.updated : ""}. An independent, non-partisan summary built from public reporting; every position and statement links to its source. `,
      el("a", {href:"about.html"}, "Method, corrections and sources"), "."),
    el("p", {}, "Poll figures are estimates with a margin of error of about ±2–3 points; they are not predictions."))));
}
function toggleTheme(){
  const r = document.documentElement;
  const dark = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  r.dataset.theme = dark ? "light" : "dark";
  try{ localStorage.setItem("theme", r.dataset.theme); }catch(e){}
  document.dispatchEvent(new Event("themechange"));
}
try{ const t = localStorage.getItem("theme"); if(t) document.documentElement.dataset.theme = t; }catch(e){}

/* ---------- overview ---------- */
function renderOverview(){
  const C = window.CONTEXT, root = $("#app");
  root.append(el("div", {class:"grid g4"}, C.keyFacts.map(f => el("div", {class:"card fact"}, el("div", {class:"k"}, f.k), el("div", {class:"v"}, f.v)))));

  const last = POLLS.series[POLLS.series.length-1];
  const ranked = PARTIES.filter(p => last[p.id] != null).sort((a,b) => last[b.id]-last[a.id]);
  const max = ranked[0] ? last[ranked[0].id] : 30;
  root.append(el("h2", {}, "Where the parties stand in the polls"),
    el("p", {class:"muted small"}, `Supermedia YouTrend/AGI, ${fmtDate(last.d)}. `, el("a", {href:"polls.html"}, "Full history and methodology →"), " * Azione ran with Italia Viva in 2022."),
    el("div", {class:"card"}, el("table", {"aria-label":"Latest poll average"},
      el("thead", {}, el("tr", {}, el("th", {}, "Party"), el("th", {style:"width:45%"}, ""), el("th", {}, "Poll avg."), el("th", {}, "2022 result"))),
      el("tbody", {}, ranked.map(p => el("tr", {},
        el("td", {}, partyDot(p.id), el("a", {href:`party.html?id=${p.id}`}, p.name)),
        el("td", {}, el("div", {class:"bar"}, el("i", {style:`width:${(last[p.id]/max*100).toFixed(1)}%;background:${color(p.id)}`}))),
        el("td", {}, `${last[p.id].toFixed(1)}%`),
        el("td", {class:"muted", title:p.r2022note||null}, p.r2022 != null ? `${p.r2022.toFixed(1)}%${p.r2022note?"*":""}` : "—")))))));

  root.append(el("h2", {}, "The two camps"), el("div", {class:"grid g3"},
    camp("Centre-right (government)", ["fdi","fi","lega","nm","scn"], "Led by Giorgia Meloni. Talks are open with Marattin's PLD. Futuro Nazionale is outside but in dialogue: Vannacci asks for a written agreement, and FI rejects an alliance."),
    camp("Centre-left \"campo largo\" (opposition)", ["pd","m5s","avs","iv","pe"], "PD, M5S and AVS form the core and plan primaries for PM candidate in February 2027 (Schlein and Conte are the main contenders). IV/Casa Riformista and +Europa are allies on the reformist side."),
    camp("Outside both", ["fn","az","pld"], "Futuro Nazionale (hard right) and Azione with Spazio Pubblico (liberal centre). PLD is deciding whether to join the centre-right.")));

  root.append(el("h2", {}, "How the new electoral law works"),
    el("div", {class:"card"}, el("ul", {}, C.electoralLaw.map(x => el("li", {}, x))), srcList(C.electoralLawSources)));

  root.append(el("h2", {}, "2026 in key moments"),
    el("div", {class:"card"}, el("ul", {class:"clean timeline"}, C.timeline.slice().reverse().map(e =>
      el("li", {}, el("time", {datetime:e.d}, fmtDate(e.d)), el("div", {}, e.t, " ", el("a", {href:e.u, target:"_blank", rel:"noopener", class:"small"}, "source")))))));
}
function camp(title, ids, text){
  return el("div", {class:"card"}, el("h3", {}, title), el("p", {class:"small muted"}, text),
    el("ul", {class:"clean"}, ids.map(id => el("li", {style:"padding:3px 0"}, partyDot(id), el("a", {href:`party.html?id=${id}`}, P[id].name), " ", el("span", {class:"muted small"}, P[id].poll != null ? `${P[id].poll}%` : "")))));
}

/* ---------- parties ---------- */
function renderParties(){
  const root = $("#app");
  const sorted = PARTIES.slice().sort((a,b) => (b.poll||0)-(a.poll||0));
  root.append(el("div", {class:"grid g3"}, sorted.map(p => el("a", {class:"card party-card", href:`party.html?id=${p.id}`},
    el("div", {class:"party-head"}, partyDot(p.id), el("span", {class:"nm"}, p.name)),
    el("div", {class:"small muted"}, p.leader),
    el("div", {}, el("span", {class:"pill"}, p.coalition)),
    el("div", {class:"nums"},
      el("div", {}, el("b", {}, p.poll != null ? p.poll.toFixed(1)+"%" : "—"), "poll avg."),
      el("div", {}, el("b", {}, p.r2022 != null ? p.r2022.toFixed(1)+"%" : "—"), "2022"),
      el("div", {}, el("b", {}, p.r2024eu != null ? p.r2024eu.toFixed(1)+"%" : "—"), "EU 2024")),
    el("p", {class:"small", style:"margin:0"}, p.summary.split(". ")[0] + ".")))));
}
function renderParty(){
  const id = new URLSearchParams(location.search).get("id");
  const p = P[id], root = $("#app");
  if (!p){ root.append(el("p", {}, "Party not found. ", el("a", {href:"parties.html"}, "Back to all parties"))); return; }
  document.title = `${p.name} – Italian Politics Explained`;
  $("#title").textContent = p.name;
  root.append(el("p", {class:"back"}, el("a", {href:"parties.html"}, "← All parties")),
    el("div", {class:"grid g4"},
      fact("Leader", p.leader), fact("Coalition", p.coalition), fact("European group", p.euGroup),
      fact("Polls (avg., 12 Nov 2026)", p.poll != null ? `${p.poll}%` : "—")),
    el("p", {class:"lede", style:"margin-top:18px"}, p.summary));
  if (p.developments){ root.append(el("h2", {}, "Key 2026 developments"), el("div", {class:"card"}, el("ul", {}, p.developments.map(d => el("li", {}, d))))); }

  root.append(el("h2", {}, "Positions"));
  const any = TOPICS.filter(t => t.positions[id]);
  if (!any.length) root.append(el("p", {class:"muted"}, "No detailed topic positions collected yet for this party."));
  any.forEach(t => { const x = t.positions[id];
    root.append(el("div", {class:"pos", style:`border-left-color:${color(id)}`},
      el("h3", {}, t.icon, " ", el("a", {href:`topics.html#${t.id}`, style:"color:inherit"}, t.name)),
      el("div", {class:"stance"}, x.stance), el("div", {}, x.text), srcList(x.src))); });

  const decl = DECLARATIONS.filter(d => d.party === id).sort((a,b) => b.date.localeCompare(a.date));
  if (decl.length){ root.append(el("h2", {}, "Key statements"), el("div", {class:"grid g2"}, decl.map(quoteCard))); }

  const pts = POLLS.series.filter(r => r[id] != null);
  if (pts.length > 2){
    root.append(el("h2", {}, "Poll trend"));
    const card = el("div", {class:"card chart-card"}); root.append(card);
    lineChart(card, POLLS.series, [id], {label:p.short});
  }
}
const fact = (k,v) => el("div", {class:"card fact"}, el("div", {class:"k"}, k), el("div", {class:"v"}, v));

/* ---------- topics ---------- */
function renderTopics(){
  const root = $("#app");
  const tabs = el("div", {class:"tabs", role:"group", "aria-label":"Topics"});
  const body = el("div");
  root.append(tabs, body);
  const order = ["fdi","pd","m5s","fi","fn","avs","lega","az","iv","pe","nm","pld","scn"];
  function show(tid){
    const t = TOPICS.find(x => x.id === tid) || TOPICS[0];
    [...tabs.children].forEach(b => b.setAttribute("aria-pressed", b.dataset.id === t.id));
    body.replaceChildren(
      el("h2", {style:"margin-top:4px"}, t.icon, " ", t.name),
      el("div", {class:"note"}, el("strong", {}, "Context. "), t.context, srcList(t.contextSources)),
      el("div", {style:"margin-top:22px"}, order.filter(id => t.positions[id]).map(id => { const x = t.positions[id];
        return el("div", {class:"pos", style:`border-left-color:${color(id)}`},
          el("h3", {}, partyDot(id), el("a", {href:`party.html?id=${id}`, style:"color:inherit"}, P[id].name)),
          el("div", {class:"stance"}, x.stance), el("div", {}, x.text), srcList(x.src)); })),
      el("p", {class:"small muted"}, "Parties not listed had no clearly documented position on this topic in the sources reviewed. ", el("a", {href:`declarations.html?topic=${t.id}`}, "See statements on this topic →")));
    if (location.hash.slice(1) !== t.id) history.replaceState(null, "", "#"+t.id);
  }
  TOPICS.forEach(t => tabs.append(el("button", {type:"button", "data-id":t.id, onclick:()=>show(t.id)}, `${t.icon} ${t.name}`)));
  show(location.hash.slice(1));
  addEventListener("hashchange", () => show(location.hash.slice(1)));
}

/* ---------- declarations ---------- */
function quoteCard(d){
  return el("article", {class:"card quote", style:`border-top:3px solid ${color(d.party)}`},
    el("blockquote", {lang:"it"}, `“${d.q}”`),
    el("p", {class:"en"}, d.en),
    d.ctx ? el("p", {class:"small muted", style:"margin:0 0 8px"}, d.ctx) : null,
    el("div", {class:"meta"},
      el("span", {class:"who"}, d.who), el("span", {}, d.role),
      el("span", {}, partyDot(d.party), P[d.party].short),
      el("time", {datetime:d.date}, "📅 " + fmtDate(d.date)),
      el("span", {class:"pill"}, TOPIC_NAMES[d.topic] || d.topic),
      el("a", {href:d.src.u, target:"_blank", rel:"noopener"}, `Source: ${d.src.t} ↗`)));
}
function renderDeclarations(){
  const root = $("#app"), qs = new URLSearchParams(location.search);
  const selP = el("select", {"aria-label":"Party"}, el("option", {value:""}, "All parties"),
    PARTIES.filter(p => DECLARATIONS.some(d => d.party === p.id)).map(p => el("option", {value:p.id}, p.name)));
  const selT = el("select", {"aria-label":"Topic"}, el("option", {value:""}, "All topics"),
    Object.entries(TOPIC_NAMES).filter(([k]) => DECLARATIONS.some(d => d.topic === k)).map(([k,v]) => el("option", {value:k}, v)));
  const q = el("input", {type:"search", placeholder:"Search words or names…", "aria-label":"Search"});
  const count = el("span", {class:"muted small"});
  const list = el("div", {class:"grid g2"});
  selP.value = qs.get("party") || ""; selT.value = qs.get("topic") || "";
  function update(){
    const term = q.value.trim().toLowerCase();
    const rows = DECLARATIONS.filter(d => (!selP.value || d.party === selP.value) && (!selT.value || d.topic === selT.value)
      && (!term || (d.q+" "+d.en+" "+d.who+" "+d.ctx).toLowerCase().includes(term)))
      .sort((a,b) => b.date.localeCompare(a.date));
    list.replaceChildren(...rows.map(quoteCard));
    count.textContent = `${rows.length} statement${rows.length===1?"":"s"}`;
  }
  [selP, selT].forEach(s => s.addEventListener("change", update)); q.addEventListener("input", update);
  root.append(el("div", {class:"filters"}, selP, selT, q, count), list);
  update();
}

/* ---------- polls ---------- */
function lineChart(container, rows, ids, opts={}){
  const W = 900, H = opts.height || 380, m = {t:16, r:70, b:30, l:36};
  const t0 = +new Date(rows[0].d), t1 = +new Date(rows[rows.length-1].d);
  const vals = rows.flatMap(r => ids.map(k => r[k])).filter(v => v != null);
  let yMin = opts.yMin != null ? opts.yMin : 0, yMax = Math.ceil((Math.max(...vals)+1)/5)*5;
  if (opts.yMin == null && Math.min(...vals) > 30) yMin = Math.floor((Math.min(...vals)-1)/5)*5;
  const x = d => m.l + (+new Date(d)-t0)/(t1-t0||1)*(W-m.l-m.r);
  const y = v => m.t + (1-(v-yMin)/(yMax-yMin))*(H-m.t-m.b);
  const NS = "http://www.w3.org/2000/svg";
  const s = (tag, a={}) => { const n = document.createElementNS(NS, tag); for (const k in a) n.setAttribute(k, a[k]); return n; };
  const svg = s("svg", {viewBox:`0 0 ${W} ${H}`, role:"img", "aria-label": opts.aria || "Line chart of poll averages over time"});
  const g = s("g", {class:"grid"}), ax = s("g", {class:"axis"});
  const step = (yMax-yMin) > 20 ? 5 : (yMax-yMin) > 8 ? 2 : 1;
  for (let v = yMin; v <= yMax; v += step){ g.append(s("line", {x1:m.l, x2:W-m.r, y1:y(v), y2:y(v)}));
    const tx = s("text", {x:m.l-6, y:y(v)+4, "text-anchor":"end"}); tx.textContent = v+"%"; ax.append(tx); }
  const start = new Date(t0); let cur = new Date(start.getFullYear(), start.getMonth()+1, 1);
  while (+cur <= t1){ if (cur.getMonth() % 2 === 0){ const tx = s("text", {x:x(cur.toISOString().slice(0,10)), y:H-8, "text-anchor":"middle"});
      tx.textContent = MONTHS[cur.getMonth()] + (cur.getMonth()===0 ? " "+String(cur.getFullYear()).slice(2) : ""); ax.append(tx); }
    cur = new Date(cur.getFullYear(), cur.getMonth()+1, 1); }
  svg.append(g, ax);
  const labels = [];
  ids.forEach(k => {
    const pts = rows.filter(r => r[k] != null);
    if (!pts.length) return;
    const c = opts.colors ? opts.colors[k] : color(k);
    svg.append(s("path", {d: pts.map((r,i) => `${i?"L":"M"}${x(r.d).toFixed(1)},${y(r[k]).toFixed(1)}`).join(""), fill:"none", style:`stroke:${c}`, "stroke-width":2, "stroke-linejoin":"round", "stroke-linecap":"round"}));
    const lp = pts[pts.length-1];
    svg.append(s("circle", {cx:x(lp.d), cy:y(lp[k]), r:4, style:`fill:${c};stroke:var(--surface)`, "stroke-width":2}));
    labels.push({k, y:y(lp[k]), x:x(lp.d)+8, text:`${(opts.names && opts.names[k]) || (P[k] ? P[k].short : k)} ${lp[k].toFixed(1)}`});
  });
  labels.sort((a,b) => a.y-b.y); for (let i=1;i<labels.length;i++) if (labels[i].y - labels[i-1].y < 13) labels[i].y = labels[i-1].y + 13;
  labels.forEach(l => { const t = s("text", {x:l.x, y:l.y+4, class:"lbl"}); t.textContent = l.text; svg.append(t); });
  const cross = s("line", {y1:m.t, y2:H-m.b, style:"stroke:var(--ink-3)", "stroke-width":1, visibility:"hidden"}); svg.append(cross);
  const hit = s("rect", {x:m.l, y:m.t, width:W-m.l-m.r, height:H-m.t-m.b, fill:"transparent", tabindex:0}); svg.append(hit);
  const wrap = el("div", {class:"chart"}); wrap.append(svg);
  const tip = el("div", {class:"tip", role:"status"});
  container.append(wrap, tip);
  function at(clientX){
    const r = svg.getBoundingClientRect(); const sx = (clientX - r.left) * W / r.width;
    let best = rows[0], bd = Infinity; rows.forEach(row => { const dd = Math.abs(x(row.d)-sx); if (dd < bd){ bd = dd; best = row; } });
    return best;
  }
  function showRow(row){
    cross.setAttribute("x1", x(row.d)); cross.setAttribute("x2", x(row.d)); cross.setAttribute("visibility", "visible");
    const items = ids.filter(k => row[k] != null).sort((a,b) => row[b]-row[a]);
    tip.replaceChildren(el("div", {class:"d"}, fmtDate(row.d) + (row.derived ? " (partly derived)" : "")),
      ...items.map(k => el("div", {class:"row"}, el("span", {}, el("span", {class:"key", style:`background:${opts.colors ? opts.colors[k] : color(k)}`}), (opts.names && opts.names[k]) || (P[k] ? P[k].short : k)), el("b", {}, row[k].toFixed(1)+"%"))));
    tip.style.display = "block";
    const r = svg.getBoundingClientRect(), cr = container.getBoundingClientRect();
    let left = (x(row.d)/W)*r.width + (r.left-cr.left) + 12; if (left + 190 > cr.width) left -= 210;
    tip.style.left = left+"px"; tip.style.top = (r.top-cr.top+10)+"px";
  }
  hit.addEventListener("pointermove", e => showRow(at(e.clientX)));
  hit.addEventListener("pointerleave", () => { tip.style.display = "none"; cross.setAttribute("visibility","hidden"); });
  let idx = rows.length-1;
  hit.addEventListener("keydown", e => { if (e.key==="ArrowLeft") idx=Math.max(0,idx-1); else if (e.key==="ArrowRight") idx=Math.min(rows.length-1,idx+1); else return; e.preventDefault(); showRow(rows[idx]); });
  hit.addEventListener("focus", () => showRow(rows[idx])); hit.addEventListener("blur", () => { tip.style.display="none"; cross.setAttribute("visibility","hidden"); });
}
function renderPolls(){
  const root = $("#app"), S = POLLS.series;
  const MAIN = ["fdi","pd","m5s","fi","fn","avs","lega","az"], SMALL = ["iv","pe","nm","pld","scn"];
  let active = new Set(MAIN);
  root.append(el("h2", {style:"margin-top:0"}, "Voting intention by party, poll average"),
    el("p", {class:"muted small"}, `Supermedia YouTrend/AGI, weighted average of national polls, ${fmtDate(S[0].d)} – ${fmtDate(S[S.length-1].d)}. Hover or use ←/→ keys on the chart for values. Click a party to show or hide it.`));
  const legend = el("div", {class:"legend", role:"group", "aria-label":"Series"});
  const card = el("div", {class:"card chart-card"}); root.append(legend, card);
  function draw(){ card.replaceChildren(); lineChart(card, S, [...active].filter(k => S.some(r => r[k] != null))); }
  [...MAIN, ...SMALL].forEach(k => { const b = el("button", {class:"chip", type:"button", "aria-pressed":String(active.has(k)), onclick:() => {
      active.has(k) ? active.delete(k) : active.add(k); b.setAttribute("aria-pressed", String(active.has(k))); draw(); }}, partyDot(k), P[k].short); legend.append(b); });
  draw();
  document.addEventListener("themechange", draw);

  root.append(el("h2", {}, "Coalitions: campo largo vs centre-right"),
    el("p", {class:"muted small"}, "Supermedia \"Coalizioni 2026\": the centre-right is FdI, FI, Lega and NM (plus Sud chiama Nord from October); the campo largo is PD, M5S, AVS, IV and +Europa. Futuro Nazionale and Azione are counted separately. Sums of party averages, not polls of a coalition vote."));
  const cc = el("div", {class:"card chart-card"}); root.append(cc);
  const crow = S.filter(r => r.cl != null);
  const ccDraw = () => { cc.replaceChildren(); lineChart(cc, crow, ["cl","cdx"], {yMin:38, height:300, names:{cl:"Campo largo", cdx:"Centre-right"}, colors:{cl:"var(--s2)", cdx:"var(--s1)"}, aria:"Coalition averages over time"});
    cc.append(el("p", {class:"small muted", style:"margin:8px 0 0"}, "The Stabilicum gives a majority bonus to a coalition above 42%: that line has been crossed by both camps during 2026.")); };
  ccDraw(); document.addEventListener("themechange", ccDraw);

  root.append(el("h2", {}, "Latest individual polls"), el("div", {class:"grid g2"}, POLLS.latest.map(L => {
    const ks = Object.keys(L.v).sort((a,b) => L.v[b]-L.v[a]);
    return el("div", {class:"card"}, el("h3", {}, L.pollster),
      el("p", {class:"small muted", style:"margin:0 0 8px"}, `Fieldwork ${L.field} · published ${fmtDate(L.pub)}${L.n ? ` · n=${L.n.toLocaleString("en")}` : ""}`),
      el("table", {}, el("tbody", {}, ks.map(k => el("tr", {}, el("td", {}, partyDot(k), P[k].name), el("td", {}, L.v[k].toFixed(1)+"%"))))),
      L.coal ? el("p", {class:"small", style:"margin:8px 0 0"}, L.coal) : null,
      el("p", {class:"sources"}, "Source: ", el("a", {href:L.src, target:"_blank", rel:"noopener"}, new URL(L.src).hostname.replace("www.",""))));
  })));

  root.append(el("h2", {}, "Reference results"), el("div", {class:"grid g2"},
    POLLS.elections.map(E => el("div", {class:"card"}, el("h3", {}, E.label), el("p", {class:"small muted"}, fmtDate(E.date)),
      el("table", {}, el("tbody", {}, Object.keys(E.v).map(k => el("tr", {}, el("td", {}, partyDot(k), P[k].name), el("td", {}, E.v[k].toFixed(1)+"%"))))),
      el("p", {class:"small muted"}, E.note))),
    el("div", {class:"card"}, el("h3", {}, POLLS.referendum.title), el("p", {class:"small muted"}, fmtDate(POLLS.referendum.date)),
      el("table", {}, el("tbody", {}, el("tr", {}, el("td", {}, "No"), el("td", {}, POLLS.referendum.no+"%")), el("tr", {}, el("td", {}, "Yes"), el("td", {}, POLLS.referendum.yes+"%")), el("tr", {}, el("td", {}, "Turnout"), el("td", {}, POLLS.referendum.turnout)))),
      el("p", {class:"sources"}, "Source: ", el("a", {href:POLLS.referendum.src, target:"_blank", rel:"noopener"}, "Il Giorno")))));

  const cols = ["fdi","pd","m5s","fi","fn","avs","lega","az","iv","pe","nm","pld","scn"];
  root.append(el("h2", {}, "Full data table"),
    el("p", {class:"small muted"}, "Rows marked * have some values back-calculated from the variation reported in the following edition. \"—\" means the party was not reported in that edition (or did not exist yet). CL/CDX = Supermedia coalition totals."),
    el("div", {class:"table-wrap"}, el("table", {},
      el("thead", {}, el("tr", {}, el("th", {}, "Date"), cols.map(k => el("th", {}, P[k].short)), el("th", {}, "CL"), el("th", {}, "CDX"), el("th", {}, "Src"))),
      el("tbody", {}, S.slice().reverse().map(r => el("tr", {}, el("td", {}, fmtDate(r.d) + (r.derived ? " *" : "")),
        cols.map(k => el("td", {}, r[k] != null ? r[k].toFixed(1) : "—")),
        el("td", {}, r.cl != null ? r.cl.toFixed(1) : "—"), el("td", {}, r.cdx != null ? r.cdx.toFixed(1) : "—"),
        el("td", {}, el("a", {href:r.src, target:"_blank", rel:"noopener"}, "↗"))))))));
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  shell();
  const page = document.body.dataset.page;
  ({index:renderOverview, parties:renderParties, party:renderParty, topics:renderTopics, declarations:renderDeclarations, polls:renderPolls})[page]?.();
});
})();
