// Fiona Metro-Style Simulation - draws the static map (SVG)
// Created: 2026-11-27, Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low
// Updated: 2026-12-01 - point(): { at, xy } = point of a parallel track next to a station (Migrate line)
// Updated: 2026-12-02 - anonymization circles (ANON_TYPES, field anon in stations.js) and their legend entries
// Updated: 2026-12-02 - Quarantine parking lot (PARKING, parkingSlots), drawn instead of the station circle
// Updated: 2026-12-02 - new layout: anonymization circles to the left (dir "l"), sharp lines (REDCap)
// Updated: 2026-12-02 - big stations: own size and font (w, h, font)
// Updated: 2026-12-02 - "Fiona" name bigger, over the zone
// Updated: 2026-12-02 - Anonymization band around Fiona (0c, ANON_BAND), stations without a name
// Updated: 2026-12-02 - legend: band, parking, direction arrow
// Updated: 2026-12-04 - big stations: optional caption under the name (sub)
// Updated: 2026-12-04 - station panel: "CDMS" row (CDMS = REDCap or Clara)
// Updated: 2026-12-07 - Access control: building (type building), padlocks at stations with field access, "Access" row
// Updated: 2026-12-08 - "Access" row: the station's access text as it is (text for end users)
// Updated: 2026-12-09 - lines and arrows: data-line, data-seg; menu "Task" (TASKS): the rest of the map greyed out
// Updated: 2026-12-09 - Task: buttons in vehicles.js too (applyTaskToVehicles)
// Updated: 2026-12-09 - building: own icon (field icon; User, Apply)

const SVG_NS = "http://www.w3.org/2000/svg";
const svg = document.getElementById("map");

// Small helper: create an SVG element with attributes
function el(tag, attrs, parent) {
  const e = document.createElementNS(SVG_NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  parent.appendChild(e);
  return e;
}

// Station id, [x, y] or { at: station, xy: [x, y] } (parallel track next to the station) -> [x, y]
const byId = Object.fromEntries(STATIONS.map(s => [s.id, s]));
function point(p) {
  return typeof p === "string" ? [byId[p].x, byId[p].y] : p.xy || p;
}

// Points -> SVG path "d" with rounded corners (radius r).
// At each bend: straight line up to r before the corner, then a curve (Q) to r after it.
const CORNER_RADIUS = 30;
function pathD(points, r = CORNER_RADIUS) {
  const pts = points.map(point).filter((p, i, a) => i === 0 || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1]);
  let d = "M" + pts[0].join(" ");
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1], [cx, cy] = pts[i], [nx, ny] = pts[i + 1];
    const lin = Math.hypot(cx - px, cy - py), lout = Math.hypot(nx - cx, ny - cy);
    const rr = Math.min(r, lin / 2, lout / 2);
    const ax = cx - (cx - px) / lin * rr, ay = cy - (cy - py) / lin * rr;   // before the corner
    const bx = cx + (nx - cx) / lout * rr, by = cy + (ny - cy) / lout * rr; // after the corner
    d += ` L${ax} ${ay} Q${cx} ${cy} ${bx} ${by}`;
  }
  return d + " L" + pts[pts.length - 1].join(" ");
}

// 0. Fiona zone (background)
const z = FIONA_ZONE;
el("rect", { x: z.x, y: z.y, width: z.w, height: z.h, rx: 24, class: "zone" }, svg);
el("text", { x: z.x + z.w / 2, y: z.y - ANON_BAND.gap - ANON_BAND.width - 15, "text-anchor": "middle", class: "zone-label" }, svg).textContent = "Fiona";   // over the band

// 0b. Stripes pattern: anonymized vehicles (vehicles.js, masked)
const defs = el("defs", {}, svg);
const stripes = el("pattern", { id: "anon-stripes", patternUnits: "userSpaceOnUse", width: 6, height: 6,
                                patternTransform: "rotate(45)" }, defs);
el("rect", { width: 3, height: 6, fill: "rgba(33, 37, 41, 0.45)" }, stripes);

// 0c. Anonymization band around Fiona (stations.js ANON_BAND): rounded like the zone, striped like anonymized vehicles,
// with gaps (mask) for incoming data that are not anonymized
{
  const B = ANON_BAND, o = B.gap + B.width, R = 24;           // R: corner radius of the zone (rx above)
  const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}` +
    `A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  const d = rr(z.x - o, z.y - o, z.w + 2 * o, z.h + 2 * o, R + o) + rr(z.x - B.gap, z.y - B.gap, z.w + 2 * B.gap, z.h + 2 * B.gap, R + B.gap);
  const bandStripes = el("pattern", { id: "band-stripes", patternUnits: "userSpaceOnUse", width: 8, height: 8,
                                      patternTransform: "rotate(45)" }, defs);
  el("rect", { width: 3, height: 8, fill: "rgba(194, 37, 92, 0.3)" }, bandStripes);
  const mask = el("mask", { id: "band-gaps", maskUnits: "userSpaceOnUse", x: 0, y: 0, width: 4000, height: 4000 }, defs);
  el("rect", { x: 0, y: 0, width: 4000, height: 4000, fill: "#fff" }, mask);
  for (const [x, y, w, h] of B.gaps) el("rect", { x: x, y: y, width: w, height: h, fill: "#000" }, mask);
  const band = el("g", { class: "anon-band", mask: "url(#band-gaps)" }, svg);
  el("path", { d: d, "fill-rule": "evenodd", class: "band-fill" }, band);
  el("path", { d: d, "fill-rule": "evenodd", fill: "url(#band-stripes)", class: "band-edge" }, band);
  // gaps: the band is closed at both sides of each gap (a line across the band)
  for (const [x, y, w, h] of B.gaps) {
    const vertical = x + w <= z.x || x >= z.x + z.w;          // gap in the left or right side
    const [a1, a2] = x + w <= z.x ? [z.x - o, z.x - B.gap] : x >= z.x + z.w ? [z.x + z.w + B.gap, z.x + z.w + o]
                   : y + h <= z.y ? [z.y - o, z.y - B.gap] : [z.y + z.h + B.gap, z.y + z.h + o];
    for (const c of vertical ? [y, y + h] : [x, x + w])
      el("line", vertical ? { x1: a1, y1: c, x2: a2, y2: c, class: "band-edge" } : { x1: c, y1: a1, x2: c, y2: a2, class: "band-edge" }, svg);
  }
  // the name on the top and the bottom side, where no line crosses the band
  for (const y of [z.y - B.gap - B.width / 2 + 6, z.y + z.h + B.gap + B.width / 2 + 6])
    el("text", { x: z.x + z.w / 2, y: y, "text-anchor": "middle", class: "band-label" }, svg).textContent = "ANONYMIZATION";
}

// 1. Lines (drawn first, so stations are on top)
const linesLayer = el("g", {}, svg);
for (const line of LINES) {
  for (const [si, seg] of line.segments.entries()) {
    const d = pathD(seg, line.sharp ? 0 : CORNER_RADIUS);    // sharp: bends without arcs (REDCap)
    el("path", {
      d: d, class: "line-" + line.id, "data-line": line.id, "data-seg": si, fill: "none", stroke: line.color, "stroke-width": 8,
      "stroke-linejoin": "round", "stroke-linecap": "round",
      "stroke-dasharray": line.dashed ? "4 14" : "none",
    }, linesLayer);
  }
}

// 1b. Direction arrows on one-way roads
// A "piece" is one straight part of a segment (between two points).
const pieces = [];
for (const line of LINES) {
  if (line.twoWay) continue;
  for (const [si, seg] of line.segments.entries()) {
    for (let i = 1; i < seg.length; i++) {
      const [x1, y1] = point(seg[i - 1]), [x2, y2] = point(seg[i]);
      const len = Math.hypot(x2 - x1, y2 - y1);
      if (len > 0) pieces.push({ x1, y1, x2, y2, len, dx: (x2 - x1) / len, dy: (y2 - y1) / len, line: line.id, seg: si });
    }
  }
}

// Two pieces on the same road going in opposite directions = two-way road there, no arrows
function opposite(a, b) {
  if (Math.abs(a.dx + b.dx) > 0.01 || Math.abs(a.dy + b.dy) > 0.01) return false;   // not opposite
  if (Math.abs((b.x1 - a.x1) * a.dy - (b.y1 - a.y1) * a.dx) > 1) return false;       // not on the same road
  const t1 = (b.x1 - a.x1) * a.dx + (b.y1 - a.y1) * a.dy;                             // overlap along a
  const t2 = (b.x2 - a.x1) * a.dx + (b.y2 - a.y1) * a.dy;
  return Math.max(t1, t2) > 1 && Math.min(t1, t2) < a.len - 1;
}

const arrowsLayer = el("g", { class: "arrows" }, svg);
for (const p of pieces) {
  if (p.len < 60 || pieces.some(q => q !== p && opposite(p, q))) continue;
  const n = Math.max(1, Math.floor(p.len / 220));          // about one arrow per 220 px
  const at = ARROW_AT[`${p.x1},${p.y1}>${p.x2},${p.y2}`];  // moved arrows (stations.js): one number or a list (one per arrow)
  const angle = Math.atan2(p.dy, p.dx) * 180 / Math.PI;
  for (let k = 0; k < n; k++) {
    const t = Array.isArray(at) && at[k] !== undefined ? at[k] : n === 1 && typeof at === "number" ? at : (k + 0.5) / n;
    const x = p.x1 + (p.x2 - p.x1) * t, y = p.y1 + (p.y2 - p.y1) * t;
    el("path", { d: "M -4 -6 L 3 0 L -4 6", transform: `translate(${x} ${y}) rotate(${angle})`,
                 "data-line": p.line, "data-seg": p.seg }, arrowsLayer);
  }
}

// 1c. Quarantine parking lot (stations.js PARKING): over the lines, under the vehicles (vehicles.js puts its layer here)
function parkingSlots() {                                   // slot centres [x, y], row by row
  const P = PARKING, sw = (P.w - 2 * P.pad) / P.cols, sh = (P.h - 2 * P.pad) / P.rows, out = [];
  for (let r = 0; r < P.rows; r++)
    for (let c = 0; c < P.cols; c++) out.push([P.x + P.pad + sw * (c + 0.5), P.y + P.pad + sh * (r + 0.5)]);
  return out;
}
const parkingLayer = el("g", { class: "parking" }, svg);
el("rect", { x: PARKING.x, y: PARKING.y, width: PARKING.w, height: PARKING.h, rx: 8 }, parkingLayer);
{
  const P = PARKING, sw = (P.w - 2 * P.pad) / P.cols, sh = (P.h - 2 * P.pad) / P.rows;
  for (const [cx, cy] of parkingSlots())
    el("rect", { x: cx - sw / 2 + 2, y: cy - sh / 2 + 1, width: sw - 4, height: sh - 2, rx: 2, class: "slot" }, parkingLayer);
}

// 2. Stations
const LABEL_POS = {
  above:      { dx: 0,   dy: -24, anchor: "middle" },
  below:      { dx: 0,   dy: 34,  anchor: "middle" },
  right:      { dx: 24,  dy: 5,   anchor: "start" },
  left:       { dx: -20, dy: 5,   anchor: "end" },
  aboveleft:  { dx: -12, dy: -22, anchor: "end" },
  aboveright: { dx: 12,  dy: -22, anchor: "start" },
  overbutton: { dx: -77, dy: -24, anchor: "middle" },   // over a 110 px button left of the station
  overbuttonlow: { dx: -72, dy: -10, anchor: "middle" }, // NoAssign: over its lowered button (room for Request above)
  rightup:    { dx: 34,  dy: -25, anchor: "start" },    // Migrate: right and up, its button below the name
  abovelefthigh: { dx: -12, dy: -56, anchor: "end" },   // Exports: higher, the cPACS button below the name
  abovehigh:  { dx: 0,   dy: -50, anchor: "middle" },   // Assign: over the station, higher than the Anonymization name
  belowleft:  { dx: -14, dy: 30,  anchor: "end" },
  belowright: { dx: 10,  dy: 30,  anchor: "start" },
  belowparking: { dx: 0,   dy: 85, anchor: "middle" },  // Quarantine: under the parking lot, between the Assign / NoAssign buttons
};

// Anonymization circles on the route: first centre at (x, y), the next one to the right (dir "h") or up (dir "v");
// fill in style (CSS of .station circle would override the attribute)
function drawAnonCircles(parent, { x, y, dir = "h", types, labelAt }) {
  if (labelAt) el("text", { x: labelAt[0], y: labelAt[1], "text-anchor": "start" }, parent).textContent = "Anonymization";
  let cx = x, cy = y;
  types.forEach((t, i) => {
    const a = ANON_TYPES[t];
    if (i > 0) {
      const step = ANON_TYPES[types[i - 1]].r + a.r;         // the circles touch
      if (dir === "v") cy -= step; else if (dir === "l") cx -= step; else cx += step;
    }
    el("circle", { cx: cx, cy: cy, r: a.r, class: "anon", style: `fill: ${a.color}; stroke: #212529; stroke-width: 2` }, parent);
  });
}

const stationsLayer = el("g", {}, svg);
for (const s of STATIONS) {
  const g = el("g", { class: "station " + s.type, "data-id": s.id }, stationsLayer);
  if (s.big) {
    // Big "main station": name inside the box
    g.classList.add("big");
    const w = s.w || 124, h = s.h || 44, up = s.up || 0;    // own size (cPACS, rPACS: large systems); up: taller upwards only
    el("rect", { x: s.x - w / 2, y: s.y - h / 2 - up, width: w, height: h + up, rx: 10 }, g);
    const dy = s.sub ? -8 : 0;                              // sub: second, smaller line under the name
    const t = el("text", { x: s.x, y: s.y + 5 - up / 2 + dy, "text-anchor": "middle" }, g);
    if (s.font) t.style.fontSize = s.font + "px";
    t.textContent = s.name;
    if (s.sub) el("text", { x: s.x, y: s.y + 14 - up / 2, "text-anchor": "middle", class: "sub" }, g).textContent = s.sub;
    continue;
  }
  if (s.type === "building") {
    // Building outside the lines (Access control): box, padlock and name inside
    const w = s.w || 150, h = s.h || 44;
    el("rect", { x: s.x - w / 2, y: s.y - h / 2, width: w, height: h, rx: 8 }, g);
    el("text", { x: s.x, y: s.y + 6, "text-anchor": "middle" }, g).textContent = (s.icon || "🔒") + " " + s.name;   // icon: User, Apply
    continue;
  }
  if (s.type === "external" || s.type === "open") {
    el("rect", { x: s.x - 14, y: s.y - 14, width: 28, height: 28, rx: 6 }, g);
  } else if (!(s.anon && s.anon.replace) && !s.parking) {   // parking: the lot is the station (1c)
    el("circle", { cx: s.x, cy: s.y, r: s.r || (s.type === "step" ? 8 : 12) }, g);   // r: own size (Quarantine)
  }
  if (s.anon) drawAnonCircles(g, s.anon);
  if (s.access) {                                           // login and permission required (AC.php)
    const [dx, dy] = s.lock || [-22, -18];
    el("text", { x: s.x + dx, y: s.y + dy, "text-anchor": "middle", class: "lock" }, g).textContent = "🔒";
  }
  const lp = LABEL_POS[s.label];
  if (!lp) continue;                                        // no name (e.g. anonymization in the band)
  const lineColor = s.line ? LINES.find(l => l.id === s.line).color : null;
  const t = el("text", { x: s.x + lp.dx, y: s.y + lp.dy, "text-anchor": lp.anchor }, g);
  t.textContent = s.name;
  if (lineColor) {                                          // name in the colour of its line, bold
    t.style.fill = lineColor;
    t.classList.add("line-label");
  }
}

// 3. Legend (HTML, under the map)
const legend = document.getElementById("legend");
for (const line of LINES) {
  const li = document.createElement("li");
  li.className = "legend-" + line.id;
  li.innerHTML = `<span class="swatch${line.dashed ? " dashed" : ""}" style="--c:${line.color}"></span>${line.name}`;
  legend.appendChild(li);
}
// anonymization types: in the list of station shapes
const stationLegend = document.getElementById("station-legend");
for (const t in ANON_TYPES) {
  const a = ANON_TYPES[t], li = document.createElement("li");
  li.innerHTML = `<svg viewBox="0 0 26 26"><circle cx="13" cy="13" r="${a.r}" style="fill: ${a.color}; stroke: #212529; stroke-width: 2"/></svg>${a.name}`;
  stationLegend.appendChild(li);
}
// band, parking, direction arrow: the same drawing (CSS classes, patterns) as on the map
for (const [svgHtml, text] of [
  [`<svg viewBox="0 0 60 22"><rect x="1" y="1" width="58" height="20" rx="6" class="band-fill"/>` +
   `<rect x="1" y="1" width="58" height="20" rx="6" fill="url(#band-stripes)" class="band-edge"/></svg>`,
   "anonymization band: all data leave Fiona through it; gaps = incoming data, not anonymized"],
  [`<svg viewBox="0 0 46 30"><g class="parking"><rect x="1" y="1" width="44" height="28" rx="4"/>` +
   `<rect x="4" y="4" width="18" height="10" rx="2" class="slot"/><rect x="24" y="4" width="18" height="10" rx="2" class="slot"/>` +
   `<rect x="4" y="16" width="18" height="10" rx="2" class="slot"/><rect x="24" y="16" width="18" height="10" rx="2" class="slot"/></g></svg>`,
   "Quarantine: parking, studies wait for Assign or NoAssign"],
  [`<svg viewBox="0 0 60 22"><line x1="2" y1="11" x2="58" y2="11" stroke="#6c757d" stroke-width="8" stroke-linecap="round"/>` +
   `<g class="arrows"><path d="M -4 -6 L 3 0 L -4 6" transform="translate(30 11)"/></g></svg>`,
   "direction of data (lines without arrows: both ways)"],
  [`<svg viewBox="0 0 26 26"><text x="13" y="19" text-anchor="middle" class="lock">🔒</text></svg>`,
   "login and permission required (Access control)"],
]) {
  const li = document.createElement("li");
  li.innerHTML = svgHtml + text;
  stationLegend.appendChild(li);
}

// 4. Show REDCap on/off: body class "hide-redcap" hides REDCap lines, envelopes and board entries (CSS)
const showRedcap = document.getElementById("show-redcap");
const applyRedcap = () => document.body.classList.toggle("hide-redcap", !showRedcap.checked);
showRedcap.addEventListener("change", applyRedcap);
applyRedcap();                     // the browser may remember the checkbox state after reload

// 4b. Show description / Show legend on/off: body class hides the panel / the legend (CSS)
for (const [id, cls] of [["show-info", "hide-info"], ["show-legend", "hide-legend"]]) {
  const box = document.getElementById(id);
  const apply = () => document.body.classList.toggle(cls, !box.checked);
  box.addEventListener("change", apply);
  apply();
}

// 4c. Task (stations.js TASKS): one button per task in the menu; a click shows the task (stations and lines
// that take part in colour, the rest greyed out: class task-off), a second click shows the whole map again
const taskBox = document.getElementById("tasks");
let taskOn = null;
function showTask(id) {
  taskOn = id;
  const t = TASKS.find(t => t.id === id);
  const lineOn = (lid, si) => t && (t.lines[lid] === true || (t.lines[lid] || []).includes(+si));
  stationsLayer.querySelectorAll(".station").forEach(g => g.classList.toggle("task-off", !!t && !t.stations.includes(g.dataset.id)));
  parkingLayer.classList.toggle("task-off", !!t && !t.stations.includes(PARKING.station));   // Quarantine: drawn as the lot (1c)
  svg.querySelectorAll("[data-line]").forEach(p => p.classList.toggle("task-off", !!t && !lineOn(p.dataset.line, p.dataset.seg)));
  for (const line of LINES)                                 // legend: a line not used in the task greyed out too
    legend.querySelector(".legend-" + line.id).classList.toggle("task-off", !!t && !t.lines[line.id]);
  taskBox.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.dataset.task === id));
  applyTaskToVehicles();                                    // vehicles.js: buttons of the stations outside the task
}
for (const t of TASKS) {
  const b = document.createElement("button");
  b.type = "button";
  b.dataset.task = t.id;
  b.textContent = t.name;
  b.addEventListener("click", () => showTask(taskOn === t.id ? null : t.id));
  taskBox.appendChild(b);
}

// 5. Click on a station: its description (STATION_DESC in stations.js) in the panel under the map
const info = document.getElementById("info");
function showInfo(g) {
  const s = byId[g.dataset.id], d = STATION_DESC[s.id] || {};
  const rows = [["Role", d.role], ["In", d.in], ["Out", d.out], ["User action", d.action],
                ["CDMS", s.redcap ? s.redcap.split(": ")[1] : null],
                ["Access", s.access || null]];
  info.replaceChildren();
  info.appendChild(document.createElement("h2")).textContent = s.name;   // HTML, not el() (el makes SVG elements)
  const dl = document.createElement("dl");
  for (const [k, v] of rows) {
    if (!v) continue;
    dl.appendChild(document.createElement("dt")).textContent = k;
    dl.appendChild(document.createElement("dd")).textContent = v;
  }
  info.appendChild(dl);
  stationsLayer.querySelectorAll(".selected").forEach(e => e.classList.remove("selected"));
  g.classList.add("selected");
}
stationsLayer.querySelectorAll(".station").forEach(g => g.addEventListener("click", () => showInfo(g)));
parkingLayer.addEventListener("click", () => showInfo(stationsLayer.querySelector(`.station[data-id="${PARKING.station}"]`)));

// 6. Developer tool: key C shows/hides the cursor position in map units (same as x, y in stations.js) and station id
const coords = document.getElementById("coords");
document.addEventListener("keydown", e => {
  if (e.key.toLowerCase() === "c" && !e.ctrlKey && !e.metaKey && !e.altKey) document.body.classList.toggle("show-coords");
});
svg.addEventListener("mousemove", e => {
  if (!document.body.classList.contains("show-coords")) return;
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());   // screen -> map units
  const st = e.target.closest(".station");
  coords.textContent = `x: ${Math.round(p.x)}, y: ${Math.round(p.y)}` + (st ? `  (${st.dataset.id})` : "");
});
