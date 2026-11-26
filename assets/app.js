/* Politica Italiana Spiegata – rendering (nessuna compilazione, nessuna libreria esterna). */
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
const MONTHS = ["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"];
const n1 = v => v.toFixed(1).replace(".", ",");
const fmtDate = s => { if(!s) return ""; const [y,m,d] = s.split("-"); if(!m) return y; if(!d) return `${MONTHS[+m-1]} ${y}`; return `${+d} ${MONTHS[+m-1]} ${y}`; };
const TOPIC_NAMES = {ukraine:"Ucraina", palestine:"Israele–Palestina", conflicts:"Conflitti e difesa", immigration:"Immigrazione", rights:"Diritti", economy:"Economia", pensions:"Pensioni", energy:"Energia", institutions:"Istituzioni ed elezioni"};
const partyDot = id => el("span", {class:"dot", style:`background:${color(id)}`, "aria-hidden":"true"});
const srcList = arr => el("ul", {class:"sources clean"}, (arr||[]).map(s => el("li", {}, "Fonte: ", el("a", {href:s.u, target:"_blank", rel:"noopener"}, s.t), s.d ? ` — ${fmtDate(s.d)}` : "")));

/* ---------- shell ---------- */
const NAV = [["index.html","Panoramica"],["parties.html","Partiti"],["topics.html","Posizioni per tema"],["declarations.html","Dichiarazioni"],["polls.html","Sondaggi"],["factcheck.html","Fact-checking"],["about.html","Metodo e fonti"]];
function shell(){
  const page = document.body.dataset.page;
  const header = el("header", {class:"site"},
    el("div", {class:"tricolore"}),
    el("div", {class:"wrap"},
      el("div", {class:"brand"},
        el("a", {class:"logo", href:"index.html"}, "Politica Italiana ", el("span", {}, "Spiegata")),
        el("button", {class:"theme-btn", type:"button", onclick:toggleTheme, "aria-label":"Cambia tema chiaro/scuro"}, "◐ Tema")),
      el("nav", {class:"main", "aria-label":"Navigazione principale"}, NAV.map(([h,t]) => el("a", {href:h, class: h.startsWith(page) ? "active" : null}, t)))));
  document.body.prepend(header);
  document.body.append(el("footer", {class:"site"}, el("div", {class:"wrap"},
    el("p", {}, `Ultimo aggiornamento: ${window.CONTEXT ? window.CONTEXT.updated : ""}. Una sintesi indipendente e apartitica basata su fonti pubbliche; ogni posizione e dichiarazione rimanda alla sua fonte. `,
      el("a", {href:"about.html"}, "Metodo, correzioni e fonti"), "."),
    el("p", {}, "I dati dei sondaggi sono stime con un margine di errore di circa ±2–3 punti; non sono previsioni."))));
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
  root.append(el("h2", {}, "I partiti nei sondaggi"),
    el("p", {class:"muted small"}, `Supermedia YouTrend/AGI, ${fmtDate(last.d)}. `, el("a", {href:"polls.html"}, "Storico completo e metodologia →"), " * Nel 2022 Azione si presentò con Italia Viva."),
    el("div", {class:"card"}, el("table", {"aria-label":"Ultima media dei sondaggi"},
      el("thead", {}, el("tr", {}, el("th", {}, "Partito"), el("th", {style:"width:45%"}, ""), el("th", {}, "Media sondaggi"), el("th", {}, "Voto 2022"))),
      el("tbody", {}, ranked.map(p => el("tr", {},
        el("td", {}, partyDot(p.id), el("a", {href:`party.html?id=${p.id}`}, p.name)),
        el("td", {}, el("div", {class:"bar"}, el("i", {style:`width:${(last[p.id]/max*100).toFixed(1)}%;background:${color(p.id)}`}))),
        el("td", {}, `${n1(last[p.id])}%`),
        el("td", {class:"muted", title:p.r2022note||null}, p.r2022 != null ? `${n1(p.r2022)}%${p.r2022note?"*":""}` : "—")))))));

  root.append(el("h2", {}, "Chi è cresciuto e chi è calato dal 2022"),
    el("p", {class:"muted small"}, "Differenza in punti tra il voto alle politiche del 25 settembre 2022 e l'ultima media dei sondaggi. Esclusi Azione e Italia Viva (nel 2022 erano una lista unica) e i partiti nati dopo il voto, come Futuro Nazionale."));
  const ch = el("div", {class:"card chart-card"}); root.append(ch); drawChangeVs2022(ch);

  root.append(el("h2", {}, "I due schieramenti"), el("div", {class:"grid g3"},
    camp("Centrodestra (governo)", ["fdi","fi","lega","nm","scn"], "Guidato da Giorgia Meloni. È aperto il dialogo con il PLD di Marattin. Futuro Nazionale è fuori ma in dialogo: Vannacci chiede un accordo scritto, FI rifiuta l'alleanza."),
    camp("Centrosinistra \"campo largo\" (opposizione)", ["pd","m5s","avs","iv","pe"], "PD, M5S e AVS ne sono il nucleo e prevedono le primarie per il candidato premier a febbraio 2027 (Schlein e Conte i principali sfidanti). IV/Casa Riformista e +Europa sono gli alleati dell'area riformista."),
    camp("Fuori da entrambi", ["fn","az","pld"], "Futuro Nazionale (destra radicale) e Azione con Spazio Pubblico (centro liberale). Il PLD sta decidendo se entrare nel centrodestra.")));

  root.append(el("h2", {}, "Come funziona la nuova legge elettorale"),
    el("div", {class:"card"}, el("ul", {}, C.electoralLaw.map(x => el("li", {}, x))), srcList(C.electoralLawSources)));
  root.append(el("h3", {style:"margin-top:22px"}, "Che cosa cambierebbe in seggi: una simulazione"));
  const st = chartCard(null, "Seggi alla Camera (400) per coalizione secondo la Supermedia di settembre 2026, nei due scenari sul posizionamento di Futuro Nazionale.");
  root.append(st); st.append(keyRow([["var(--s1)","Centrodestra"],["var(--s2)","Campo largo"]])); drawSeats(st);

  root.append(el("h2", {}, "Il 2026 in momenti chiave"),
    el("div", {class:"card"}, el("ul", {class:"clean timeline"}, C.timeline.slice().reverse().map(e =>
      el("li", {}, el("time", {datetime:e.d}, fmtDate(e.d)), el("div", {}, e.t, " ", el("a", {href:e.u, target:"_blank", rel:"noopener", class:"small"}, "fonte")))))));
}
function camp(title, ids, text){
  return el("div", {class:"card"}, el("h3", {}, title), el("p", {class:"small muted"}, text),
    el("ul", {class:"clean"}, ids.map(id => el("li", {style:"padding:3px 0"}, partyDot(id), el("a", {href:`party.html?id=${id}`}, P[id].name), " ", el("span", {class:"muted small"}, P[id].poll != null ? `${String(P[id].poll).replace(".",",")}%` : "")))));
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
      el("div", {}, el("b", {}, p.poll != null ? n1(p.poll)+"%" : "—"), "media sondaggi"),
      el("div", {}, el("b", {}, p.r2022 != null ? n1(p.r2022)+"%" : "—"), "2022"),
      el("div", {}, el("b", {}, p.r2024eu != null ? n1(p.r2024eu)+"%" : "—"), "Europee 2024")),
    el("p", {class:"small", style:"margin:0"}, p.summary.split(". ")[0] + ".")))));
}
function renderParty(){
  const id = new URLSearchParams(location.search).get("id");
  const p = P[id], root = $("#app");
  if (!p){ root.append(el("p", {}, "Partito non trovato. ", el("a", {href:"parties.html"}, "Torna a tutti i partiti"))); return; }
  document.title = `${p.name} – Politica Italiana Spiegata`;
  $("#title").textContent = p.name;
  root.append(el("p", {class:"back"}, el("a", {href:"parties.html"}, "← Tutti i partiti")),
    el("div", {class:"grid g4"},
      fact("Leader", p.leader), fact("Coalizione", p.coalition), fact("Gruppo europeo", p.euGroup),
      fact("Sondaggi (media, 12 nov 2026)", p.poll != null ? `${String(p.poll).replace(".",",")}%` : "—")),
    el("p", {class:"lede", style:"margin-top:18px"}, p.summary));
  if (p.developments){ root.append(el("h2", {}, "Il 2026 in breve"), el("div", {class:"card"}, el("ul", {}, p.developments.map(d => el("li", {}, d))))); }

  root.append(el("h2", {}, "Posizioni"));
  const any = TOPICS.filter(t => t.positions[id]);
  if (!any.length) root.append(el("p", {class:"muted"}, "Non sono ancora state raccolte posizioni dettagliate per questo partito."));
  any.forEach(t => { const x = t.positions[id];
    root.append(el("div", {class:"pos", style:`border-left-color:${color(id)}`},
      el("h3", {}, t.icon, " ", el("a", {href:`topics.html#${t.id}`, style:"color:inherit"}, t.name)),
      el("div", {class:"stance"}, x.stance), el("div", {}, x.text), srcList(x.src))); });

  const decl = DECLARATIONS.filter(d => d.party === id).sort((a,b) => b.date.localeCompare(a.date));
  if (decl.length){ root.append(el("h2", {}, "Dichiarazioni chiave"), el("div", {class:"grid g2"}, decl.map(quoteCard))); }

  const fcs = (window.FACTCHECKS||[]).filter(f => f.party === id).sort((a,b) => b.date.localeCompare(a.date));
  if (fcs.length){ root.append(el("h2", {}, "Affermazioni verificate"), el("p", {class:"small muted"}, "Dichiarazioni di esponenti del partito controllate da redazioni di fact-checking. ", el("a", {href:`factcheck.html?party=${id}`}, "Tutte le verifiche →")), el("div", {class:"grid g2"}, fcs.map(fcCard))); }

  const pts = POLLS.series.filter(r => r[id] != null);
  if (pts.length > 2){
    root.append(el("h2", {}, "Andamento nei sondaggi"));
    const card = el("div", {class:"card chart-card"}); root.append(card);
    lineChart(card, POLLS.series, [id], {label:p.short});
  }
}
const fact = (k,v) => el("div", {class:"card fact"}, el("div", {class:"k"}, k), el("div", {class:"v"}, v));

/* ---------- topics ---------- */
function renderTopics(){
  const root = $("#app");
  const tabs = el("div", {class:"tabs", role:"group", "aria-label":"Temi"});
  const body = el("div");
  root.append(tabs, body);
  const order = ["fdi","pd","m5s","fi","fn","avs","lega","az","iv","pe","nm","pld","scn"];
  function show(tid){
    const t = TOPICS.find(x => x.id === tid) || TOPICS[0];
    [...tabs.children].forEach(b => b.setAttribute("aria-pressed", b.dataset.id === t.id));
    body.replaceChildren(
      el("h2", {style:"margin-top:4px"}, t.icon, " ", t.name),
      el("div", {class:"note"}, el("strong", {}, "Contesto. "), t.context, srcList(t.contextSources)),
      ...(TOPIC_CHARTS[t.id] || []).map(([title, fn]) => { const c = chartCard(title); c.style.marginTop = "16px"; queueMicrotask(() => fn(c)); return c; }),
      el("div", {style:"margin-top:22px"}, order.filter(id => t.positions[id]).map(id => { const x = t.positions[id];
        return el("div", {class:"pos", style:`border-left-color:${color(id)}`},
          el("h3", {}, partyDot(id), el("a", {href:`party.html?id=${id}`, style:"color:inherit"}, P[id].name)),
          el("div", {class:"stance"}, x.stance), el("div", {}, x.text), srcList(x.src)); })),
      el("p", {class:"small muted"}, "I partiti non elencati non hanno una posizione chiaramente documentata su questo tema nelle fonti consultate. ", el("a", {href:`declarations.html?topic=${t.id}`}, "Vedi le dichiarazioni su questo tema →")));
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
        d.ctx ? el("p", {class:"small muted", style:"margin:0 0 8px"}, d.ctx) : null,
    el("div", {class:"meta"},
      el("span", {class:"who"}, d.who), el("span", {}, d.role),
      el("span", {}, partyDot(d.party), P[d.party].short),
      el("time", {datetime:d.date}, "📅 " + fmtDate(d.date)),
      el("span", {class:"pill"}, TOPIC_NAMES[d.topic] || d.topic),
      el("a", {href:d.src.u, target:"_blank", rel:"noopener"}, `Fonte: ${d.src.t} ↗`)));
}
function renderDeclarations(){
  const root = $("#app"), qs = new URLSearchParams(location.search);
  const selP = el("select", {"aria-label":"Partito"}, el("option", {value:""}, "Tutti i partiti"),
    PARTIES.filter(p => DECLARATIONS.some(d => d.party === p.id)).map(p => el("option", {value:p.id}, p.name)));
  const selT = el("select", {"aria-label":"Tema"}, el("option", {value:""}, "Tutti i temi"),
    Object.entries(TOPIC_NAMES).filter(([k]) => DECLARATIONS.some(d => d.topic === k)).map(([k,v]) => el("option", {value:k}, v)));
  const q = el("input", {type:"search", placeholder:"Cerca parole o nomi…", "aria-label":"Cerca"});
  const count = el("span", {class:"muted small"});
  const list = el("div", {class:"grid g2"});
  selP.value = qs.get("party") || ""; selT.value = qs.get("topic") || "";
  function update(){
    const term = q.value.trim().toLowerCase();
    const rows = DECLARATIONS.filter(d => (!selP.value || d.party === selP.value) && (!selT.value || d.topic === selT.value)
      && (!term || (d.q+" "+d.who+" "+d.ctx).toLowerCase().includes(term)))
      .sort((a,b) => b.date.localeCompare(a.date));
    list.replaceChildren(...rows.map(quoteCard));
    count.textContent = `${rows.length} dichiarazion${rows.length===1?"e":"i"}`;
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
  const s = (tag, a={}) => { const n = document.createElementNS(NS, tag); for (const k in a) if (a[k] != null) n.setAttribute(k, a[k]); return n; };
  const svg = s("svg", {viewBox:`0 0 ${W} ${H}`, role:"img", "aria-label": opts.aria || "Grafico a linee delle medie dei sondaggi nel tempo"});
  const g = s("g", {class:"grid"}), ax = s("g", {class:"axis"});
  const step = (yMax-yMin) > 80 ? 20 : (yMax-yMin) > 20 ? 5 : (yMax-yMin) > 8 ? 2 : 1;
  for (let v = yMin; v <= yMax; v += step){ g.append(s("line", {x1:m.l, x2:W-m.r, y1:y(v), y2:y(v)}));
    const tx = s("text", {x:m.l-6, y:y(v)+4, "text-anchor":"end"}); tx.textContent = v+(opts.unit != null ? opts.unit : "%"); ax.append(tx); }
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
    svg.append(s("path", {d: pts.map((r,i) => `${i && !(opts.gapDays && (+new Date(r.d) - +new Date(pts[i-1].d)) > opts.gapDays*864e5) ? "L" : "M"}${x(r.d).toFixed(1)},${y(r[k]).toFixed(1)}`).join(""), fill:"none", style:`stroke:${c}`, "stroke-width":2, "stroke-linejoin":"round", "stroke-linecap":"round", "stroke-dasharray": opts.colors ? null : dashOf(k)}));
    if (opts.markers) pts.forEach(r => svg.append(s("circle", {cx:x(r.d), cy:y(r[k]), r:4, style:`fill:${c};stroke:var(--surface)`, "stroke-width":2})));
    const lp = pts[pts.length-1];
    svg.append(s("circle", {cx:x(lp.d), cy:y(lp[k]), r:4, style:`fill:${c};stroke:var(--surface)`, "stroke-width":2}));
    labels.push({k, y:y(lp[k]), x:x(lp.d)+8, text:`${(opts.names && opts.names[k]) || (P[k] ? P[k].short : k)} ${n1(lp[k])}`});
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
    tip.replaceChildren(el("div", {class:"d"}, fmtDate(row.d) + (row.derived ? " (in parte ricostruito)" : "")),
      ...items.map(k => el("div", {class:"row"}, el("span", {}, el("span", {class:"key", style:`background:${opts.colors ? opts.colors[k] : color(k)}`}), (opts.names && opts.names[k]) || (P[k] ? P[k].short : k)), el("b", {}, n1(row[k])+(opts.unit != null ? (opts.unit ? " "+opts.unit : "") : "%")))),
      opts.notes && opts.notes[row.d] ? el("div", {class:"small muted", style:"margin-top:4px;max-width:240px;white-space:normal"}, opts.notes[row.d]) : null);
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
  root.append(el("h2", {style:"margin-top:0"}, "Intenzioni di voto per partito, media dei sondaggi"),
    el("p", {class:"muted small"}, `Supermedia YouTrend/AGI, media ponderata dei sondaggi nazionali, ${fmtDate(S[0].d)} – ${fmtDate(S[S.length-1].d)}. Passa il mouse sul grafico (o usa i tasti ←/→) per leggere i valori. Clicca un partito per mostrarlo o nasconderlo.`));
  const legend = el("div", {class:"legend", role:"group", "aria-label":"Serie"});
  const card = el("div", {class:"card chart-card"}); root.append(legend, card);
  function draw(){ card.replaceChildren(); lineChart(card, S, [...active].filter(k => S.some(r => r[k] != null))); }
  [...MAIN, ...SMALL].forEach(k => { const b = el("button", {class:"chip", type:"button", "aria-pressed":String(active.has(k)), onclick:() => {
      active.has(k) ? active.delete(k) : active.add(k); b.setAttribute("aria-pressed", String(active.has(k))); draw(); }}, partyDot(k), P[k].short); legend.append(b); });
  draw();
  document.addEventListener("themechange", draw);

  root.append(el("h2", {}, "Coalizioni: campo largo e centrodestra"),
    el("p", {class:"muted small"}, "Supermedia \"Coalizioni 2026\": il centrodestra è FdI, FI, Lega e NM (più Sud chiama Nord da ottobre); il campo largo è PD, M5S, AVS, IV e +Europa. Futuro Nazionale e Azione sono conteggiati a parte. Sono somme delle medie dei partiti, non sondaggi sul voto di coalizione."));
  const cc = el("div", {class:"card chart-card"}); root.append(cc);
  const crow = S.filter(r => r.cl != null);
  const ccDraw = () => { cc.replaceChildren(); lineChart(cc, crow, ["cl","cdx"], {yMin:38, height:300, names:{cl:"Campo largo", cdx:"Centrodestra"}, colors:{cl:"var(--s2)", cdx:"var(--s1)"}, aria:"Medie delle coalizioni nel tempo"});
    cc.append(el("p", {class:"small muted", style:"margin:8px 0 0"}, "Lo Stabilicum assegna il premio di maggioranza alla coalizione sopra il 42%: entrambi gli schieramenti hanno superato questa soglia nel corso del 2026.")); };
  ccDraw(); document.addEventListener("themechange", ccDraw);

  renderPollExtras(root);

  root.append(el("h2", {}, "Ultimi sondaggi"), el("div", {class:"grid g2"}, POLLS.latest.map(L => {
    const ks = Object.keys(L.v).sort((a,b) => L.v[b]-L.v[a]);
    return el("div", {class:"card"}, el("h3", {}, L.pollster),
      el("p", {class:"small muted", style:"margin:0 0 8px"}, `Rilevazione ${L.field} · pubblicato il ${fmtDate(L.pub)}${L.n ? ` · campione ${L.n.toLocaleString("it")}` : ""}`),
      el("table", {}, el("tbody", {}, ks.map(k => el("tr", {}, el("td", {}, partyDot(k), P[k].name), el("td", {}, n1(L.v[k])+"%"))))),
      L.coal ? el("p", {class:"small", style:"margin:8px 0 0"}, L.coal) : null,
      el("p", {class:"sources"}, "Fonte: ", el("a", {href:L.src, target:"_blank", rel:"noopener"}, new URL(L.src).hostname.replace("www.",""))));
  })));

  root.append(el("h2", {}, "Risultati di riferimento"), el("div", {class:"grid g2"},
    POLLS.elections.map(E => el("div", {class:"card"}, el("h3", {}, E.label), el("p", {class:"small muted"}, fmtDate(E.date)),
      el("table", {}, el("tbody", {}, Object.keys(E.v).map(k => el("tr", {}, el("td", {}, partyDot(k), P[k].name), el("td", {}, n1(E.v[k])+"%"))))),
      el("p", {class:"small muted"}, E.note))),
    el("div", {class:"card"}, el("h3", {}, POLLS.referendum.title), el("p", {class:"small muted"}, fmtDate(POLLS.referendum.date)),
      el("table", {}, el("tbody", {}, el("tr", {}, el("td", {}, "No"), el("td", {}, n1(POLLS.referendum.no)+"%")), el("tr", {}, el("td", {}, "Sì"), el("td", {}, n1(POLLS.referendum.yes)+"%")), el("tr", {}, el("td", {}, "Affluenza"), el("td", {}, POLLS.referendum.turnout)))),
      el("p", {class:"sources"}, "Fonte: ", el("a", {href:POLLS.referendum.src, target:"_blank", rel:"noopener"}, "Il Giorno")))));
  const rc = root.querySelectorAll(".grid.g2")[1].lastElementChild; rc.classList.add("chart-card");
  hbar(rc, [{label:"No", bars:[{v:POLLS.referendum.no, c:"var(--s2)"}]}, {label:"Sì", bars:[{v:POLLS.referendum.yes, c:"var(--s1)"}]}], {unit:"%", min:0, max:60, labelW:60, ref:[{v:50, label:"50%"}], aria:"Risultato del referendum costituzionale"});

  const cols = ["fdi","pd","m5s","fi","fn","avs","lega","az","iv","pe","nm","pld","scn"];
  root.append(el("h2", {}, "Tabella completa dei dati"),
    el("p", {class:"small muted"}, "Nelle righe con * alcuni valori sono ricostruiti dalla variazione riportata nell'edizione successiva. \"—\" indica che il partito non era riportato in quell'edizione (o non esisteva ancora). CL/CDX = totali di coalizione della Supermedia."),
    el("div", {class:"table-wrap"}, el("table", {},
      el("thead", {}, el("tr", {}, el("th", {}, "Data"), cols.map(k => el("th", {}, P[k].short)), el("th", {}, "CL"), el("th", {}, "CDX"), el("th", {}, "Fonte"))),
      el("tbody", {}, S.slice().reverse().map(r => el("tr", {}, el("td", {}, fmtDate(r.d) + (r.derived ? " *" : "")),
        cols.map(k => el("td", {}, r[k] != null ? n1(r[k]) : "—")),
        el("td", {}, r.cl != null ? n1(r.cl) : "—"), el("td", {}, r.cdx != null ? n1(r.cdx) : "—"),
        el("td", {}, el("a", {href:r.src, target:"_blank", rel:"noopener"}, "↗"))))))));
}

/* ---------- grafici generici (SVG, nessuna libreria) ---------- */
const NS = "http://www.w3.org/2000/svg";
const sv = (tag, a={}) => { const n = document.createElementNS(NS, tag); for (const k in a) if (a[k] != null) n.setAttribute(k, a[k]); return n; };
const svText = (a, t) => { const n = sv("text", a); n.textContent = t; return n; };
const DASH = {5:"7 4", 6:"7 4", 7:"2 3", 8:"2 3"};
const dashOf = id => (P[id] && DASH[P[id].color]) || null;
const fmtV = (v, unit, dec) => { const s = dec != null ? v.toFixed(dec).replace(".", ",") : (Number.isInteger(v) ? v.toLocaleString("it-IT") : n1(v)); return unit === "%" ? s + "%" : unit ? s + " " + unit : s; };
const sgn = (v, unit, dec) => (v > 0 ? "+" : v < 0 ? "−" : "±") + fmtV(Math.abs(v), unit, dec);
function hpath(x0, x1, y, h, r=4){ const w = Math.abs(x1-x0); r = Math.min(r, w, h/2);
  if (x1 >= x0) return `M${x0},${y}H${x1-r}Q${x1},${y} ${x1},${y+r}V${y+h-r}Q${x1},${y+h} ${x1-r},${y+h}H${x0}Z`;
  return `M${x0},${y}H${x1+r}Q${x1},${y} ${x1},${y+r}V${y+h-r}Q${x1},${y+h} ${x1+r},${y+h}H${x0}Z`; }
function vpath(x, w, y0, y1, r=4){ const h = y0-y1; r = Math.min(r, h, w/2);
  return `M${x},${y0}V${y1+r}Q${x},${y1} ${x+r},${y1}H${x+w-r}Q${x+w},${y1} ${x+w},${y1+r}V${y0}Z`; }
function tipFor(container){ let t = container.querySelector(":scope > .tip"); if (!t){ t = el("div", {class:"tip", role:"status"}); container.append(t); } return t; }
function bindTip(container, node, build){
  const tip = tipFor(container);
  const show = (cx, cy) => { tip.replaceChildren(...build()); tip.style.display = "block";
    const cr = container.getBoundingClientRect(); let l = cx - cr.left + 14; if (l + 220 > cr.width) l = Math.max(4, cx - cr.left - 230);
    tip.style.left = l + "px"; tip.style.top = (cy - cr.top + 12) + "px"; };
  node.setAttribute("tabindex", 0);
  node.addEventListener("pointermove", e => show(e.clientX, e.clientY));
  node.addEventListener("pointerleave", () => tip.style.display = "none");
  node.addEventListener("focus", () => { const r = node.getBoundingClientRect(); show(r.left + r.width/2, r.top); });
  node.addEventListener("blur", () => tip.style.display = "none");
}
const tipRow = (c, name, val) => el("div", {class:"row"}, el("span", {}, c ? el("span", {class:"key", style:`background:${c};height:10px;width:10px;border-radius:2px`}) : null, name), el("b", {}, val));
function tableView(head, rows, caption, label){
  return el("details", {class:"tv"}, el("summary", {}, label || "Mostra i dati in tabella"),
    el("div", {class:"table-wrap", style:"max-height:none"}, el("table", {}, caption ? el("caption", {class:"small muted", style:"text-align:left;padding:6px 8px"}, caption) : null,
      el("thead", {}, el("tr", {}, head.map(h => el("th", {}, h)))),
      el("tbody", {}, rows.map(r => el("tr", {}, r.map(c => el("td", {}, c))))))));
}
function keyRow(items){ return el("div", {class:"key-row", "aria-hidden":"true"}, items.map(([c, t]) => el("span", {}, el("span", {class:"sw", style:`background:${c}`}), t))); }

/* Barre orizzontali, anche raggruppate e divergenti.
   groups: [{label, bars:[{name, v, c, tip?}]}]; opts: {unit, dec, min, max, ref:[{v,label}], labelW, aria, signed} */
const cw = c => Math.max(320, Math.min(1080, (c.clientWidth || 900) - 36));
function hbar(container, groups, opts={}){
  const W = cw(container), lw = Math.min(opts.labelW || 190, W * 0.34), vw = 70, bh = 18, gap = 6, ggap = 14;
  const multi = groups.some(g => g.bars.length > 1);
  const all = groups.flatMap(g => g.bars.map(b => b.v));
  const min = opts.min != null ? opts.min : Math.min(0, ...all), max = opts.max != null ? opts.max : Math.max(0, ...all);
  const x0 = lw + (min < 0 ? vw : 8), x1 = W - vw;
  const x = v => x0 + (v - min) / (max - min || 1) * (x1 - x0);
  let H = 8; groups.forEach(g => { H += (multi ? 20 : 0) + g.bars.length * (bh + gap) + (multi ? ggap : 0); }); H += 22;
  const svg = sv("svg", {viewBox:`0 0 ${W} ${H}`, role:"img", "aria-label": opts.aria || "Grafico a barre"});
  const gg = sv("g", {class:"grid"}), ax = sv("g", {class:"axis"});
  const span = max - min, step = span > 150 ? 50 : span > 60 ? 20 : span > 25 ? 10 : span > 10 ? 5 : 2;
  for (let v = Math.ceil(min/step)*step; v <= max + 1e-9; v += step){
    gg.append(sv("line", {x1:x(v), x2:x(v), y1:4, y2:H-20}));
    ax.append(svText({x:x(v), y:H-6, "text-anchor":"middle"}, opts.signed && v > 0 ? "+" + fmtV(v, opts.unit) : fmtV(v, opts.unit))); }
  svg.append(gg, ax);
  if (min < 0) svg.append(sv("line", {class:"zero", x1:x(0), x2:x(0), y1:4, y2:H-20}));
  const wrap = el("div", {class:"chart"}); wrap.append(svg); container.append(wrap);
  let y = 8;
  groups.forEach(g => {
    if (multi){ svg.append(svText({x:0, y:y+13, class:"grp"}, g.label)); y += 20; }
    g.bars.forEach(b => {
      const lbl = multi ? b.name : g.label;
      svg.append(svText({x:lw - 10, y:y + bh/2 + 4, "text-anchor":"end", class:"cat"}, lbl));
      const gb = sv("g", {class:"bar"});
      gb.append(sv("path", {class:"m", d:hpath(x(Math.max(min,0)), x(b.v), y, bh), style:`fill:${b.c}`}));
      const right = b.v >= 0;
      gb.append(svText({x: right ? x(b.v) + 6 : x(b.v) - 6, y:y + bh/2 + 4, "text-anchor": right ? "start" : "end", class:"val"}, opts.signed ? sgn(b.v, opts.unit, opts.dec) : fmtV(b.v, opts.unit, opts.dec)));
      const hit = sv("rect", {class:"hit", x:0, y:y - gap/2, width:W, height:bh + gap, "aria-label": `${multi ? g.label + ", " : ""}${lbl}: ${fmtV(b.v, opts.unit, opts.dec)}`});
      gb.append(hit); svg.append(gb);
      bindTip(container, hit, () => [el("div", {class:"d"}, multi ? g.label : lbl), tipRow(b.c, multi ? lbl : (opts.seriesName || "Valore"), opts.signed ? sgn(b.v, opts.unit, opts.dec) : fmtV(b.v, opts.unit, opts.dec)), b.tip ? el("div", {class:"small muted", style:"margin-top:4px;max-width:240px;white-space:normal"}, b.tip) : null]);
      y += bh + gap;
    });
    if (multi) y += ggap;
  });
  (opts.ref || []).forEach(r => { svg.append(sv("line", {class:"ref", x1:x(r.v), x2:x(r.v), y1:2, y2:H-20}));
    svg.append(svText({x:x(r.v) + 4, y:H - 22, class:"reflbl"}, r.label)); });
  return svg;
}

/* Colonne verticali con etichette selettive (prima, massimo, minimo, ultima). rows: [[label, v]] */
function colChart(container, rows, opts={}){
  const W = cw(container), H = opts.height || 300, m = {t:22, r:10, b:28, l:54};
  const max = Math.max(...rows.map(r => r[1])), top = opts.max || Math.ceil(max / 50000) * 50000 || max;
  const bw = (W - m.l - m.r) / rows.length, pad = Math.max(3, bw * 0.22);
  const y = v => m.t + (1 - v / top) * (H - m.t - m.b);
  const svg = sv("svg", {viewBox:`0 0 ${W} ${H}`, role:"img", "aria-label": opts.aria || "Grafico a colonne"});
  const gg = sv("g", {class:"grid"}), ax = sv("g", {class:"axis"});
  const step = opts.step || top / 4;
  for (let v = 0; v <= top + 1e-9; v += step){ gg.append(sv("line", {x1:m.l, x2:W-m.r, y1:y(v), y2:y(v)}));
    ax.append(svText({x:m.l - 6, y:y(v) + 4, "text-anchor":"end"}, opts.tick ? opts.tick(v) : fmtV(v))); }
  svg.append(gg, ax);
  const iMax = rows.findIndex(r => r[1] === max), vals = rows.map(r => r[1]), iMin = vals.indexOf(Math.min(...vals));
  const show = new Set([0, iMax, iMin, rows.length - 1]);
  const wrap = el("div", {class:"chart"}); wrap.append(svg); container.append(wrap);
  rows.forEach((r, i) => {
    const bx = m.l + i * bw + pad / 2, w = bw - pad, c = (opts.colorAt && opts.colorAt(i)) || opts.color || "var(--s1)";
    const g = sv("g", {class:"bar"});
    g.append(sv("path", {class:"m", d:vpath(bx, w, y(0), y(r[1])), style:`fill:${c}`}));
    ax.append(svText({x:bx + w/2, y:H - 9, "text-anchor":"middle"}, r[0]));
    if (show.has(i)) g.append(svText({x:bx + w/2, y:y(r[1]) - 6, "text-anchor":"middle", class:"val"}, opts.short ? opts.short(r[1]) : fmtV(r[1])));
    const hit = sv("rect", {class:"hit", x:bx - pad/2, y:m.t, width:bw, height:H - m.t - m.b, "aria-label": `${r[0]}: ${fmtV(r[1], opts.unit)}`});
    g.append(hit); svg.append(g);
    bindTip(container, hit, () => [el("div", {class:"d"}, r[0]), tipRow(c, opts.seriesName || "Valore", fmtV(r[1], opts.unit))]);
  });
}

/* Barre orizzontali impilate (conteggi). rows: [{label, parts:[{name, v, c}]}] */
function stackChart(container, rows, opts={}){
  const W = cw(container), lw = Math.min(opts.labelW || 170, W * 0.38), bh = 20, gap = 8;
  const max = Math.max(...rows.map(r => r.parts.reduce((a, p) => a + p.v, 0)));
  const x = v => lw + v / max * (W - lw - 50);
  const H = rows.length * (bh + gap) + 8;
  const svg = sv("svg", {viewBox:`0 0 ${W} ${H}`, role:"img", "aria-label": opts.aria || "Grafico a barre impilate"});
  const wrap = el("div", {class:"chart"}); wrap.append(svg); container.append(wrap);
  rows.forEach((r, i) => {
    const y = 4 + i * (bh + gap); let acc = 0; const tot = r.parts.reduce((a, p) => a + p.v, 0);
    svg.append(svText({x:lw - 10, y:y + bh/2 + 4, "text-anchor":"end", class:"cat"}, r.label));
    const parts = r.parts.filter(p => p.v > 0);
    parts.forEach((p, j) => {
      const a = x(acc) + (j ? 1 : 0), b = x(acc + p.v) - (j < parts.length - 1 ? 1 : 0);
      const last = j === parts.length - 1;
      svg.append(last ? sv("path", {d:hpath(a, b, y, bh), style:`fill:${p.c}`}) : sv("rect", {x:a, y, width:Math.max(0, b - a), height:bh, style:`fill:${p.c}`}));
      acc += p.v;
    });
    svg.append(svText({x:x(tot) + 6, y:y + bh/2 + 4, class:"val"}, String(tot)));
    const hit = sv("rect", {class:"hit", x:0, y:y - gap/2, width:W, height:bh + gap, "aria-label": `${r.label}: ${parts.map(p => p.name + " " + p.v).join(", ")}`});
    svg.append(hit);
    bindTip(container, hit, () => [el("div", {class:"d"}, `${r.label} · ${tot} verific${tot === 1 ? "a" : "he"}`), ...parts.map(p => tipRow(p.c, p.name, String(p.v)))]);
  });
}
const chartCard = (title, sub) => { const c = el("div", {class:"card chart-card"}); if (title) c.append(el("h3", {class:"chart-title"}, title)); if (sub) c.append(el("p", {class:"small muted", style:"margin:0 0 8px"}, sub)); return c; };
const srcLine = s => el("p", {class:"sources", style:"margin:8px 0 0"}, "Fonte: ", el("a", {href:s.u, target:"_blank", rel:"noopener"}, s.t), s.d ? ` — ${fmtDate(s.d)}` : "");

/* ---------- grafici tematici ---------- */
function drawChangeVs2022(card){
  const last = POLLS.series[POLLS.series.length-1];
  const ids = PARTIES.filter(p => p.r2022 != null && last[p.id] != null && !["az","iv"].includes(p.id)).map(p => p.id)
    .sort((a,b) => (last[b]-P[b].r2022) - (last[a]-P[a].r2022));
  const rows = ids.map(id => ({label:P[id].name, bars:[{v:+(last[id]-P[id].r2022).toFixed(1), c:color(id), tip:`2022: ${n1(P[id].r2022)}% → oggi ${n1(last[id])}%`}]}));
  hbar(card, rows, {unit:"", signed:true, dec:1, labelW:230, seriesName:"Variazione (punti)", aria:"Variazione in punti percentuali tra il voto del 2022 e la media attuale dei sondaggi, per partito"});
  card.append(tableView(["Partito","Voto 2022","Sondaggi oggi","Variazione"], ids.map(id => [P[id].name, n1(P[id].r2022)+"%", n1(last[id])+"%", sgn(last[id]-P[id].r2022, "", 1)])));
}
function drawSeats(card){
  const S = CHARTS.seats;
  hbar(card, S.scenarios.map(sc => ({label:sc.name, bars:[{name:"Centrodestra", v:sc.camera.cdx, c:"var(--s1)"}, {name:"Campo largo", v:sc.camera.cl, c:"var(--s2)"}]})),
    {unit:"", min:0, max:S.total/1.6, labelW:150, ref:[{v:S.majority, label:`maggioranza: ${S.majority} seggi`}], seriesName:"Seggi", aria:"Seggi alla Camera per coalizione in due scenari"});
  card.append(el("p", {class:"small muted", style:"margin:8px 0 0"}, S.note),
    tableView(["Scenario","Camera CDX","Camera CL","Senato CDX","Senato CL"], S.scenarios.map(s => [s.name, s.camera.cdx, s.camera.cl, s.senato.cdx, s.senato.cl]), null, "Tabella: Camera e Senato per coalizione"),
    tableView(["Partito (Camera)","FN nel centrodestra","FN da solo"], Object.entries(S.parties).map(([k,v]) => [P[k].name, v[0], v[1]]), null, "Tabella: seggi alla Camera per partito"),
    srcLine(S.src));
}
function drawLandings(card){
  const L = CHARTS.landings;
  colChart(card, L.rows, {color:"var(--s3)", colorAt:i => i === L.rows.length-1 ? "var(--s7)" : null, max:200000, step:50000, tick:v => v ? (v/1000)+" mila" : "0", short:v => Math.round(v/1000)+" mila", unit:"persone", seriesName:"Sbarchi", aria:"Sbarchi annuali di migranti in Italia, 2014–2026"});
  card.append(el("p", {class:"small muted", style:"margin:8px 0 0"}, L.note), tableView(["Anno","Sbarchi"], L.rows.map(r => [r[0], r[1].toLocaleString("it-IT")])), srcList(L.src));
}
function drawTTF(card){
  const T = CHARTS.ttf, rows = T.rows.map(r => ({d:r.d, ttf:r.v}));
  lineChart(card, rows, ["ttf"], {yMin:0, height:280, unit:"", names:{ttf:"TTF"}, colors:{ttf:"var(--s1)"}, markers:true, gapDays:60, notes:Object.fromEntries(T.rows.map(r => [r.d, r.t])), aria:"Prezzo del gas TTF nel 2026 in euro per megawattora"});
  card.append(el("p", {class:"small muted", style:"margin:8px 0 0"}, "Valori in €/MWh. La linea è interrotta dove mancano rilevazioni per più di due mesi. ", T.note),
    tableView(["Data","€/MWh","Evento","Fonte"], T.rows.map(r => [fmtDate(r.d), n1(r.v), r.t, el("a", {href:r.s.u, target:"_blank", rel:"noopener"}, r.s.t)])));
}
const TOPIC_CHARTS = {
  immigration: [["Sbarchi via mare per anno", drawLandings]],
  energy: [["Il prezzo del gas nel 2026", drawTTF]]
};

/* ---------- fact-checking ---------- */
const VERDICT = Object.fromEntries((window.FACTCHECK_META ? FACTCHECK_META.scale : []).map(v => [v.id, v]));
const vColor = id => `var(--v-${id})`;
function fcCard(f){
  return el("article", {class:"card fc", style:`border-top:3px solid ${color(f.party)}`},
    el("div", {class:"verdict"}, el("span", {class:"sw", style:`background:${vColor(f.verdict)}`, "aria-hidden":"true"}), VERDICT[f.verdict].label),
    el("blockquote", {class:"claim", lang:"it"}, `“${f.claim}”`),
    el("p", {class:"truth"}, el("strong", {}, "Cosa dicono i dati. "), f.truth),
    el("div", {class:"meta"}, el("span", {class:"who"}, f.who), el("span", {}, partyDot(f.party), P[f.party].short),
      el("time", {datetime:f.date}, "📅 " + fmtDate(f.date)), el("span", {class:"pill"}, TOPIC_NAMES[f.topic] || f.topic),
      el("a", {href:f.src.u, target:"_blank", rel:"noopener"}, `Verifica: ${f.src.t}${f.src.d ? ", " + fmtDate(f.src.d) : ""} ↗`)));
}
function renderFactchecks(){
  const root = $("#app"), F = FACTCHECKS, M = FACTCHECK_META, qs = new URLSearchParams(location.search);
  root.append(el("div", {class:"note"}, el("strong", {}, "Come leggere questa pagina. "),
    "Raccogliamo verifiche pubblicate da redazioni di fact-checking indipendenti (soprattutto Pagella Politica), riportando il giudizio in una scala comune. Una affermazione falsa non significa necessariamente che chi l'ha detta abbia mentito di proposito. Il numero di verifiche per partito dipende da quanto spesso i suoi esponenti citano dati in pubblico e da quali dichiarazioni le redazioni scelgono di controllare: ",
    el("strong", {}, "non è una misura dell'affidabilità di un partito"), ". ", M.stats2025.text, " ", el("a", {href:M.stats2025.src.u, target:"_blank", rel:"noopener"}, "Fonte"), "."));
  root.append(el("div", {class:"stat-row", style:"margin-top:18px"},
    el("div", {class:"stat"}, el("b", {}, String(F.length)), el("span", {}, "affermazioni verificate in questa pagina")),
    ...M.scale.map(v => el("div", {class:"stat"}, el("b", {}, String(F.filter(f => f.verdict === v.id).length)), el("span", {}, el("span", {class:"dot", style:`background:${vColor(v.id)};border-radius:2px`}), v.label)))));

  root.append(el("h2", {}, "Verifiche raccolte, per partito e giudizio"));
  const card = chartCard(null, "Conta solo le affermazioni selezionate in questa pagina, non tutte quelle verificate dalle redazioni. Passa il mouse su una barra per il dettaglio.");
  root.append(card);
  const byParty = PARTIES.filter(p => F.some(f => f.party === p.id)).map(p => ({label:p.name, parts:M.scale.map(v => ({name:v.label, c:vColor(v.id), v:F.filter(f => f.party === p.id && f.verdict === v.id).length}))}))
    .sort((a,b) => b.parts.reduce((s,x)=>s+x.v,0) - a.parts.reduce((s,x)=>s+x.v,0));
  card.append(keyRow(M.scale.map(v => [vColor(v.id), v.label])));
  stackChart(card, byParty, {labelW:230, aria:"Numero di affermazioni verificate per partito, suddivise per giudizio"});
  card.append(tableView(["Partito", ...M.scale.map(v => v.label), "Totale"], byParty.map(r => [r.label, ...r.parts.map(p => p.v), r.parts.reduce((s,x)=>s+x.v,0)])));

  root.append(el("h2", {}, "Le affermazioni"),
    el("p", {class:"small muted"}, M.scale.map(v => `${v.label}: ${v.desc.toLowerCase()}`).join(" · ")));
  const selP = el("select", {"aria-label":"Partito"}, el("option", {value:""}, "Tutti i partiti"), PARTIES.filter(p => F.some(f => f.party === p.id)).map(p => el("option", {value:p.id}, p.name)));
  const selV = el("select", {"aria-label":"Giudizio"}, el("option", {value:""}, "Tutti i giudizi"), M.scale.map(v => el("option", {value:v.id}, v.label)));
  const selT = el("select", {"aria-label":"Tema"}, el("option", {value:""}, "Tutti i temi"), Object.entries(TOPIC_NAMES).filter(([k]) => F.some(f => f.topic === k)).map(([k,v]) => el("option", {value:k}, v)));
  const count = el("span", {class:"muted small"}), list = el("div", {class:"grid g2"});
  selP.value = qs.get("party") || "";
  function update(){
    const rows = F.filter(f => (!selP.value || f.party === selP.value) && (!selV.value || f.verdict === selV.value) && (!selT.value || f.topic === selT.value))
      .sort((a,b) => b.date.localeCompare(a.date));
    list.replaceChildren(...rows.map(fcCard)); count.textContent = `${rows.length} affermazion${rows.length === 1 ? "e" : "i"}`;
  }
  [selP, selV, selT].forEach(s => s.addEventListener("change", update));
  root.append(el("div", {class:"filters"}, selP, selV, selT, count), list);
  update();
  root.append(el("p", {class:"small muted", style:"margin-top:22px"}, "Hai trovato una verifica che manca o un errore? Il sito è aperto alle correzioni: vedi ", el("a", {href:"about.html"}, "Metodo e fonti"), "."));
}

/* ---------- sondaggi: grafici aggiuntivi ---------- */
function renderPollExtras(root){
  const C = CHARTS;
  root.append(el("h2", {}, "Il candidato premier sposta i voti?"));
  const sc = chartCard(null, "Stessa rilevazione, tre domande diverse: voto alle coalizioni senza candidato indicato e con Conte o Schlein come candidato del campo largo.");
  root.append(sc);
  sc.append(keyRow([["var(--s2)","Campo largo"],["var(--s1)","Centrodestra"]]));
  hbar(sc, C.scenarios.rows.map(r => ({label:r.name, bars:[{name:"Campo largo", v:r.cl, c:"var(--s2)"}, {name:"Centrodestra", v:r.cdx, c:"var(--s1)"}]})),
    {unit:"%", min:0, max:50, labelW:150, ref:[{v:42, label:"soglia premio 42%"}], aria:"Coalizioni secondo il candidato premier"});
  sc.append(el("p", {class:"small muted", style:"margin:8px 0 0"}, C.scenarios.note), srcLine(C.scenarios.src));

  root.append(el("h2", {}, "Primarie del campo largo"));
  const pr = chartCard(null, "Simulazione di voto alle primarie per il candidato premier del centrosinistra, previste per febbraio 2027.");
  root.append(pr);
  const cc = ["var(--s2)","var(--s3)","var(--s7)"];
  pr.append(keyRow(C.primaries.cands.map((n,i) => [cc[i], n])));
  hbar(pr, C.primaries.rows.map(r => ({label:r.name, bars:r.v.map((v,i) => ({name:C.primaries.cands[i], v, c:cc[i]}))})), {unit:"%", min:0, max:45, labelW:150, aria:"Simulazione primarie del campo largo"});
  pr.append(el("p", {class:"small muted", style:"margin:8px 0 0"}, C.primaries.note), srcLine(C.primaries.src));

  root.append(el("h2", {}, "Giudizio sul governo e sui leader"));
  const grid = el("div", {class:"g2c"}); root.append(grid);
  const ap = chartCard("Giudizio sul governo Meloni (YouTrend)", "Quota di intervistati con giudizio positivo e negativo.");
  grid.append(ap);
  ap.append(keyRow([["var(--s1)","Positivo"],["var(--s8)","Negativo"]]));
  hbar(ap, C.approval.rows.map(r => ({label:fmtDate(r.d), bars:[{name:"Positivo", v:r.pos, c:"var(--s1)"}, {name:"Negativo", v:r.neg, c:"var(--s8)"}]})), {unit:"%", min:0, max:70, labelW:110, aria:"Giudizio sul governo"});
  ap.append(srcLine({...C.approval.rows[1].s, d:C.approval.rows[1].d}));
  const ld = chartCard("Indici di gradimento (Ipsos)", C.leaders.note);
  grid.append(ld);
  hbar(ld, C.leaders.rows.map(r => ({label:r.name, bars:[{v:r.v, c:"var(--s3)", tip:`Mese precedente: ${r.prev}`}]})), {unit:"", min:0, max:50, labelW:150, seriesName:"Indice", aria:"Indici di gradimento Ipsos"});
  ld.append(srcLine(C.leaders.src));
  const op = chartCard("Gradimento tra gli elettori di opposizione (Eumetra)", C.oppLeaders.note);
  grid.append(op);
  hbar(op, C.oppLeaders.rows.map(r => ({label:r.name, bars:[{v:r.v, c:"var(--s5)"}]})), {unit:"%", min:0, max:80, labelW:150, seriesName:"Gradimento", aria:"Gradimento dei leader tra gli elettori di opposizione"});
  op.append(srcLine(C.oppLeaders.src));
  const fa = C.approval.fnAlliance, fn = chartCard("Alleanza del centrodestra con Futuro Nazionale?", fa.text + ".");
  grid.append(fn);
  hbar(fn, [["Sì", fa.yes, "var(--s1)"], ["No", fa.no, "var(--s4)"], ["Non sa / non risponde", fa.na, "var(--s0)"]].map(([l,v,c]) => ({label:l, bars:[{v, c}]})), {unit:"%", min:0, max:60, labelW:150, seriesName:"Quota", aria:"Elettori di centrodestra e alleanza con Futuro Nazionale"});
  fn.append(srcLine(fa.s));
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  shell();
  const page = document.body.dataset.page;
  ({index:renderOverview, parties:renderParties, party:renderParty, topics:renderTopics, declarations:renderDeclarations, polls:renderPolls, factcheck:renderFactchecks})[page]?.();
});
})();
