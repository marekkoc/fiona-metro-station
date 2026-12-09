// Fiona Metro-Style Simulation - vehicles (animation)
// Created: 2026-11-27, Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low
// Updated: 2026-11-27 - stop at a station and wait for the user (e.g. Assign)
// Updated: 2026-11-27 - queue at stops, first come first served
// Updated: 2026-11-27 - log board
// Updated: 2026-11-27 - Reset button
// Updated: 2026-11-27 - Migrate as a second source
// Updated: 2026-11-27 - Your files (DICOM, WSI, PDF/JPG via Attach)
// Updated: 2026-11-27 - vehicle shapes: car, truck (WSI), small (PDF/JPG)
// Updated: 2026-11-27 - NoAssign: quarantine -> Clinical PACS
// Updated: 2026-11-27 - Duplicate: rPACS -> Duplicate -> rPACS
// Updated: 2026-11-27 - Exports: rPACS -> Exports -> TSD / CD Robot / Download / cPACS
// Updated: 2026-11-27 - REDCap messages on the log board
// Updated: 2026-11-27 - REDCap envelopes on the REDCap line
// Updated: 2026-11-27 - Exports queue with delay
// Updated: 2026-11-30 - three MRI scanners, each with its own Send button
// Updated: 2026-11-30 - CT and PET/CT scanner; log board shows the station's "board" name
// Updated: 2026-11-30 - Exports -> cPACS via NoAssign; noRedcap = stations without a REDCap message on this route
// Updated: 2026-11-30 - Exports: separate Download and Email buttons
// Updated: 2026-11-30 - Exports buttons over their lines
// Updated: 2026-11-30 - vehicle shapes by modality: MRI car, CT van, PET car with trailer (PET + CT)
// Updated: 2026-11-30 - Your files: DICOM, WSI, PDF/JPG as three sources with their own Upload buttons
// Updated: 2026-11-30 - Exports -> CD Robot via NoAssign sendTo.php
// Updated: 2026-11-30 - Download: the vehicle waits at Download until the user clicks; user stops: dy, startLog
// Updated: 2026-11-30 - morphs: vehicle changes shape at a station (Exports: ZIP parcel; NoAssign sendTo.php: unzipped)
// Updated: 2026-11-30 - user stops with "after": progress ring after the click (Download to the computer)
// Updated: 2026-11-30 - Email: 7z parcel, two separate emails (link, password); delay stops: events
// Updated: 2026-11-30 - icons other than the log icon (emails, download) fly to the right, out of Fiona
// Updated: 2026-11-30 - icon caption (e.g. "link", "password" over the email icons)
// Updated: 2026-11-30 - TSD: REDCap read, upload; event icon "redcap" = envelope from Exports
// Updated: 2026-11-30 - CD Robot: burning CD (ring), CD icon at the end
// Updated: 2026-11-30 - events may come after the ring; the vehicle waits for the last one (Email)
// Updated: 2026-11-30 - NoAssign takes the first study waiting for Assign (same quarantine list in Fiona); veh.reroute()
// Updated: 2026-11-30 - studies wait in Quarantine; its button "Assign" or NoAssign takes them; user stops: dx
// Updated: 2026-11-30 - Anonymization: quick automatic stop, anonymized vehicles get stripes (morph "mask")
// Updated: 2026-11-30 - legend of vehicles and icons
// Updated: 2026-11-30 - Quarantine: "Assign" and "NoAssign" buttons appear together (stop.alt), symmetric to the cPACS line
// Updated: 2026-11-30 - NoAssign is no longer a source: white like other modules
// Updated: 2026-11-30 - Migrate: coupling list, findscu, movescu; assigned automatically (populateIncoming.py);
//          logs[station] may be { text, redcap } (own REDCap message for this route)
// Updated: 2026-11-30 - envelope caption on the way back from REDCap (Migrate: "coupling list")
// Updated: 2026-11-30 - Migrate button first uploads the coupling list (csv) in Assign, then becomes "Request";
//          log entries without an examination (number null); after Request the button is "Coupling List" again
// Updated: 2026-11-30 - "Request" after the upload: thick pulsing border (needs-action), hint on the board; envelope onBack
// Updated: 2026-11-30 - blinking rays around the "Request" button (buttonRays)
// Updated: 2026-12-02 - rays also around all buttons waiting for the user (station buttons, NoAssign, Upload Coupling List)
// Updated: 2026-12-02 - Assign (Attach) and Upload Coupling List buttons at y=354, between the orange and blue lines
// Updated: 2026-12-02 - anonymized (stripes) also in Attach (WSI, PDF/JPG) and NoAssign, as in the Fiona code
// Updated: 2026-12-02 - stripes start exactly in the big anonymization circle (lengthAtXY, maskOnly)
// Updated: 2026-12-02 - anonymization stops (0.7 s) in NoAssign and Attach (WSI; PDF/JPG after Log in); queue follows its first vehicle's stop
// Updated: 2026-12-02 - Send button at Clinical PACS: study sent directly to Fiona (green vehicles), like from the scanners
// Updated: 2026-12-02 - Migrate study: Quarantine -> own Anonymization (ANONYM_MIGRATE) -> rPACS, not through Assign
// Updated: 2026-12-02 - Quarantine parking: 6 slots (PARK), drive in, 0.7 s ring, wait for Assign / NoAssign (Migrate leaves by itself)
// Updated: 2026-12-02 - parking exit straight to where the road leaves the lot (lotExitAt, lotEdgeToward), no U-turn
// Updated: 2026-12-02 - new layout left -> right: button positions (Quarantine buttons under the lot, Exports targets, platforms)
// Updated: 2026-12-02 - icons of stations left of Fiona (CD Robot) fly to the left (fly-left)
// Updated: 2026-12-02 - waiting buttons: strong colour (strongColor), 8 thick rays
// Updated: 2026-12-02 - waiting buttons: own clear colours for yellow, lime, pink (BUTTON_COLORS)
// Updated: 2026-12-02 - Speed x (0.5-4): all speeds and waiting times of the simulation
// Updated: 2026-12-02 - Speed: predefined values (SPEEDS) with arrows
// Updated: 2026-12-02 - Animation (ANIMATION.md): random sources, buttons pressed automatically (autoPress, autoTick)
// Updated: 2026-12-02 - anonymization in the band: NoAssign and Attach stops and stripes at anonym_noassign, anonym_attach
// Updated: 2026-12-02 - legend: waiting vehicle, button, progress ring, request token, colours of the sources
// Updated: 2026-12-02 - parking full: vehicles wait before the lot edge (lotEntryAt), not on the parked vehicles
// Updated: 2026-11-30 - Migrate sends only a request (token on the Migrate line); the study starts at Clinical PACS;
//          captions without technical names ("request", "subject list")
// Updated: 2026-11-30 - Exports formats: drop-down menu DICOM / NIfTI for TSD, Download, Email; NIfTI parcel
// Updated: 2026-11-30 - stop texts come from the vehicle's own stop (veh.stop), so the format shows at TSD and Download
// Updated: 2026-12-01 - Exports as in the module: one "Export" button, format first (DICOM / NIfTI), then the destination
// Updated: 2026-12-01 - Secure platforms: "Send to..." then TSD (UiO) / SAFE (UiB) / HUNT Cloud (NTNU)
// Updated: 2026-12-01 - Migrate study on its own track (migrateLine.segments[1]); Assign/NoAssign buttons at dx +-64
// Updated: 2026-12-01 - request token slower (TOKEN_SPEED 80)
// Updated: 2026-12-04 - legend: "CDMS message" (CDMS = REDCap or Clara)
// Updated: 2026-12-04 - board messages: "<-> CDMS:" instead of "<-> REDCap:"
// Updated: 2026-12-09 - Task (map.js 4c): buttons of stations outside the task greyed out, not clickable, not used by Animation
// Uses el(), point(), pathD(), byId and svg from map.js, so it must be loaded after map.js.

const SPEED = 120;                                   // pixels per second
// Simulation speed (Speed in index.html): multiplies all speeds and divides all waiting times (stops, rings, events)
// Predefined values, changed with the arrows; no typing
const SPEEDS = [0.5, 1, 1.5, 2, 3, 4];
let speedIdx = 1, speed = 1;
const speedOut = document.getElementById("speed");
const speedUp = document.getElementById("speed-up"), speedDown = document.getElementById("speed-down");
function setSpeed(i) {
  speedIdx = Math.min(SPEEDS.length - 1, Math.max(0, i));
  speed = SPEEDS[speedIdx];
  speedOut.textContent = speed + "×";
  speedUp.disabled = speedIdx === SPEEDS.length - 1;          // no more at the ends of the list
  speedDown.disabled = speedIdx === 0;
}
speedUp.addEventListener("click", () => setSpeed(speedIdx + 1));
speedDown.addEventListener("click", () => setSpeed(speedIdx - 1));
setSpeed(speedIdx);
const STOP_GAP = 22;                                 // vehicle stops this many px before the station
const vehiclesLayer = el("g", { class: "vehicles" }, svg);
svg.insertBefore(vehiclesLayer, stationsLayer);              // vehicles drive "into" stations (under them)
const actionsLayer  = el("g", { class: "actions" }, svg);    // buttons on top of everything

// Invisible SVG path along the route; the browser measures it for us
function routePath(points) {
  return el("path", { d: pathD(points), fill: "none", stroke: "none" }, vehiclesLayer);   // same rounded corners as the map
}

// Distance along the path where it is closest to the station
// from = start searching here (a route can pass the same station twice, e.g. rPACS -> Duplicate -> rPACS)
function lengthAt(path, total, stationId, from = 0) {
  return lengthAtXY(path, total, point(stationId), from);
}
// the same for a point [x, y] (e.g. the big anonymization circle)
function lengthAtXY(path, total, [sx, sy], from = 0) {
  let best = from, bestDist = Infinity;
  for (let len = from; len <= total; len += 2) {
    const p = path.getPointAtLength(len);
    const d = Math.hypot(p.x - sx, p.y - sy);
    if (d < bestDist) { bestDist = d; best = len; }
  }
  return best;
}

// Clickable button drawn in SVG.
// once = true: the button disappears after the click (e.g. Assign); false: it stays (e.g. Send)
function actionButton(x, y, label, onClick, once = true, width = 90) {
  const g = el("g", { class: "action", transform: `translate(${x} ${y})` }, actionsLayer);
  el("rect", { x: -width / 2, y: -16, width: width, height: 32, rx: 6 }, g);
  el("text", { x: 0, y: 5, "text-anchor": "middle" }, g).textContent = label;
  g.addEventListener("click", () => { if (once) g.remove(); onClick(); });
  return g;
}

// Vehicle shapes (front = right side, +x). half = half of the length, used for the rays
const OUTLINE = { stroke: "#212529", "stroke-width": 2 };
const SHAPES = {
  car: { half: 14, draw(g, color) {
    el("rect", { x: -14, y: -7, width: 28, height: 14, rx: 4, fill: color, ...OUTLINE }, g);
    el("rect", { x: 6, y: -5, width: 5, height: 10, rx: 1, fill: "#fff" }, g);     // windscreen = front
  }},
  truck: { half: 29, draw(g, color) {
    el("rect", { x: -29, y: -10, width: 40, height: 20, rx: 2, fill: color, ...OUTLINE }, g); // trailer
    el("rect", { x: 13, y: -9, width: 16, height: 18, rx: 3, fill: color, ...OUTLINE }, g);   // cab
    el("rect", { x: 21, y: -6, width: 5, height: 12, rx: 1, fill: "#fff" }, g);              // windscreen
  }},
  van: { half: 19, draw(g, color) {                                                 // CT: longer than a car
    el("rect", { x: -19, y: -8, width: 38, height: 16, rx: 3, fill: color, ...OUTLINE }, g);
    el("rect", { x: 12, y: -6, width: 5, height: 12, rx: 1, fill: "#fff" }, g);     // windscreen
  }},
  trailer: { half: 30, draw(g, color) {                                             // PET/CT: car (PET) + trailer (CT)
    el("line", { x1: -14, y1: 0, x2: -10, y2: 0, stroke: "#212529", "stroke-width": 2 }, g);   // hitch
    el("rect", { x: -30, y: -6, width: 16, height: 12, rx: 2, fill: color, ...OUTLINE }, g);  // trailer
    el("rect", { x: -10, y: -7, width: 28, height: 14, rx: 4, fill: color, ...OUTLINE }, g);  // car
    el("rect", { x: 10, y: -5, width: 5, height: 10, rx: 1, fill: "#fff" }, g);              // windscreen
  }},
  zip: { half: 17, text: "ZIP", draw(g, color) {                                   // ZIP parcel (after Exports)
    el("rect", { x: -17, y: -9, width: 34, height: 18, rx: 2, fill: color, ...OUTLINE }, g);
    el("line", { x1: -15, y1: -6, x2: 15, y2: -6, stroke: "#212529", "stroke-width": 2, "stroke-dasharray": "2 2" }, g);  // zipper
  }},
  nifti: { half: 17, text: "NIfTI", draw(g, color) {                               // NIfTI parcel (Exports, NIFTI.zip)
    SHAPES.zip.draw(g, color);
  }},
  sevenz: { half: 17, text: "7z", draw(g, color) {                                 // encrypted 7z parcel (Email)
    SHAPES.zip.draw(g, color);
  }},
  small: { half: 9, draw(g, color) {
    el("rect", { x: -9, y: -6, width: 18, height: 12, rx: 4, fill: color, ...OUTLINE }, g);
    el("rect", { x: 3, y: -4, width: 4, height: 8, rx: 1, fill: "#fff" }, g);       // windscreen
  }},
};

// Vehicle colours: each source has its own colour in 6 shades (light -> dark), used in turn
const PINK   = ["#ffdeeb", "#faa2c1", "#f783ac", "#f06595", "#d6336c", "#a61e4d"];
const YELLOW = ["#fff3bf", "#ffe066", "#ffd43b", "#fcc419", "#f59f00", "#e67700"];
const SOURCE_COLORS = {
  scanners:  YELLOW,                                                              // Scanners and the three scanners
  skyra:     YELLOW,
  force:     YELLOW,
  quadra:    YELLOW,
  yourfiles: PINK,                                                                // Your files and the three kinds of files
  dicom:     PINK,
  wsi:       PINK,
  pdfjpg:    PINK,
  migrate:   ["#d0ebff", "#a5d8ff", "#74c0fc", "#4dabf7", "#339af0", "#1c7ed6"],   // blue
  duplicate: ["#ffe3e3", "#ffc9c9", "#ffa8a8", "#ff8787", "#fa5252", "#e03131"],   // red
  exports:   ["#fff4e6", "#ffe8cc", "#ffc078", "#ffa94d", "#fd7e14", "#e8590c"],   // orange
  cpacs:     ["#d3f9d8", "#b2f2bb", "#8ce99a", "#69db7c", "#40c057", "#2f9e44"],   // green: studies sent directly from Clinical PACS
};
// Source stations get the middle shade of their vehicles' colour (inline style beats the CSS rule)
for (const id in SOURCE_COLORS) {
  if (byId[id].big) continue;                                 // big stations (Clinical PACS) stay dark, white name stays readable
  const shape = svg.querySelector(`.station[data-id="${id}"] rect, .station[data-id="${id}"] circle`);
  if (shape) shape.style.fill = SOURCE_COLORS[id][2];
}

const sentFrom = {};              // how many examinations each source has sent
let examNumber = 0;               // number shown on the vehicle (1, 2, 3, ...)
const allVehicles = new Set();    // vehicles currently on the map (for Reset)

// Dark text on light colours, white text on dark colours
function textColor(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.299 * r + 0.587 * g + 0.114 * b > 0.55 ? "#212529" : "#fff";
}

// One vehicle (examination) drives along the route and disappears at the end.
// source: station id of the source (colour), stops: [{ station: "assign", label: "Assign" }]
// logs: { station: "text" } - log texts for this route only (instead of the station's default log)
// shape: "car" (default), "truck" (long, e.g. WSI), "small" (e.g. PDF/JPG)
// noRedcap: stations that do not talk to REDCap on this route (e.g. NoAssign sendTo.php)
// morphs: { station: shape } - the vehicle changes shape when it passes the station (e.g. Exports -> "zip")
function sendVehicle(points, source, stops = [], logs = {}, shape = "car", noRedcap = [], morphs = {}) {
  let path, total, stopList, logList;                       // set by setRoute(), changed by veh.reroute()

  const shades = SOURCE_COLORS[source];
  sentFrom[source] = (sentFrom[source] || 0) + 1;
  const color = shades[(sentFrom[source] - 1) % shades.length];
  examNumber++;

  const v = el("g", { class: "vehicle" }, vehiclesLayer);   // moves (translate)
  const rot = el("g", {}, v);                                 // turns with the road (rotate)

  const rays = el("g", { class: "rays" }, rot);                   // glowing rays, visible only while waiting (index.html)
  const body = el("g", { class: "body" }, rot);                   // the vehicle itself
  // number (or e.g. "ZIP"): outside "rot", so it is always upright and readable
  const label = el("text", { class: "number", x: -2, y: 4, "text-anchor": "middle", fill: textColor(color) }, v);
  const myNumber = examNumber;

  // draws the vehicle with the given shape; called again when the vehicle changes shape (morphs)
  // masked: anonymized data, the coloured parts of the vehicle get diagonal stripes
  let current = shape, masked = false;
  function draw(shapeName) {
    current = shapeName;
    rays.replaceChildren();
    body.replaceChildren();
    const half = SHAPES[shapeName].half;                          // half of the vehicle length
    el("circle", { r: half + 12, fill: color, opacity: 0.3 }, rays);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;                                  // every 30 degrees
      el("line", {
        x1: Math.cos(a) * (half + 5), y1: Math.sin(a) * (half + 5), x2: Math.cos(a) * (half + 18), y2: Math.sin(a) * (half + 18),
        stroke: color, "stroke-width": 3, "stroke-linecap": "round",
      }, rays);
    }
    SHAPES[shapeName].draw(body, color);
    if (masked) for (const r of body.querySelectorAll("rect")) {
      if (r.getAttribute("fill") !== color) continue;              // not the windscreen
      const m = r.cloneNode();
      m.setAttribute("fill", "url(#anon-stripes)");
      body.appendChild(m);
    }
    label.textContent = SHAPES[shapeName].text || myNumber;
  }
  draw(shape);

  // position + direction: two points just behind and just ahead of the vehicle
  function place(dist) {
    const a = path.getPointAtLength(Math.max(dist - 0.5, 0));
    const b = path.getPointAtLength(Math.min(dist + 0.5, total));
    const angle = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    v.setAttribute("transform", `translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2})`);
    rot.setAttribute("transform", `rotate(${angle})`);
  }

  const number = examNumber;
  // veh.mode: "drive" = on the road, "queue" = waiting in the queue at a stop
  const veh = { g: v, path: null, points: points, color: color, number: examNumber, mode: "drive", stop: null, removed: false };
  allVehicles.add(veh);
  let driven = 0, last = null;
  // Quarantine parking: slot = index in PARK.slots; anim = drive into / out of the slot { from, to, t, dur, angle, then }
  let slot = null, anim = null;
  function setXY([x, y], angle) {
    v.setAttribute("transform", `translate(${x} ${y})`);
    rot.setAttribute("transform", `rotate(${angle})`);
  }
  // free slot: drive in, stay PARK_TIME s (ring), then wait for the user (stop with label: Assign / NoAssign) or leave (Migrate)
  function enterSlot(free, stop) {
    slot = free;
    PARK.slots[free] = veh;
    veh.mode = "parked";
    veh.stop = stop;
    const p = path.getPointAtLength(driven);
    anim = { from: [p.x, p.y], to: PARK.xy[free], t: 0, dur: PARK_MOVE, angle: 0, then: () => {
      logEntry(stop.station, byId[stop.station].log, number, color);
      parkRing(PARK.xy[free], color, PARK_TIME, () => {
        if (veh.removed) return;
        if (stop.label) { getQueue(stop.station, stop).list.push(veh); updateQueue(stop.station); }
        else veh.mode = "drive";                                // automatic (Migrate): leaves the parking
      });
    }};
  }

  // route: invisible path, stops on it, and stations that write a log entry when the vehicle passes
  // logs[station] can be a list: one text for each pass (1st, 2nd, ...)
  function setRoute(pts, sts, lgs) {
    if (path) path.remove();
    path = routePath(pts);
    total = path.getTotalLength();
    veh.path = path;
    driven = 0;
    stopList = sts
      .map(s => ({ ...s, at: s.parking ? Math.max(lotEntryAt(path, total) - 6, 0)     // parking: stop before the lot edge
                                       : Math.max(lengthAt(path, total, s.station) - STOP_GAP, 0) }))
      .sort((a, b) => a.at - b.at);
    logList = [];
    const passes = {};
    let from = 0;
    for (const pt of pts) {
      // station id, or { at: station, xy: [x, y] } = passes the station on a parallel track (map.js point())
      const p = typeof pt === "string" ? pt : (!Array.isArray(pt) && pt.at);
      if (!p) continue;
      passes[p] = (passes[p] || 0) + 1;
      let custom = Array.isArray(lgs[p]) ? lgs[p][passes[p] - 1] : lgs[p];
      let redcapMsg;                                        // own REDCap message: { text, redcap }
      if (custom && typeof custom === "object") { redcapMsg = custom.redcap; custom = custom.text; }
      const text = custom || byId[p].log;
      const prev = from;
      from = lengthAt(path, total, p, from);
      const m = morphs[p], anon = byId[p].anon;
      if (m === "mask" && anon) {
        // anonymized exactly in the big circle (metadata, stations.js anon), not at the station centre
        if (text) logList.push({ station: p, text: text, at: from, redcap: redcapMsg });
        logList.push({ station: p, at: lengthAtXY(path, total, [anon.x, anon.y], prev), maskOnly: true });
      } else if (text || m) logList.push({ station: p, text: text, at: from, redcap: redcapMsg, morph: m });   // morphs: also without a log text
    }
    logList.sort((a, b) => a.at - b.at);                    // the big circle can be before the station centre (Anonymization)
  }
  setRoute(points, stops, logs);

  // new route from the current position (e.g. a study waiting for Assign is taken by NoAssign)
  // mph: new morphs for the new route (e.g. NoAssign: anonymized there)
  veh.reroute = (pts, lgs = {}, nr = [], mph = {}, sts = []) => {
    const here = slot !== null ? { x: PARK.xy[slot][0], y: PARK.xy[slot][1] } : path.getPointAtLength(driven);
    // from the slot straight to the lot edge towards the next point (NoAssign: left edge), not through the lot centre
    if (slot !== null && pts[0] === PARKING.station) pts = [{ at: PARKING.station, xy: lotEdgeToward(point(pts[1])) }, ...pts.slice(1)];
    if (slot !== null) { PARK.slots[slot] = null; slot = null; }   // leaves the parking (e.g. NoAssign)
    anim = null;
    morphs = mph;
    setRoute([[here.x, here.y], ...pts], sts, lgs);
    noRedcap = nr;
    veh.points = pts;
    veh.mode = "drive";
    veh.stop = null;
    v.classList.remove("waiting");
  };

  function step(time) {
    const dt = last === null ? 0 : (time - last) / 1000;   // seconds since the previous frame
    last = time;
    if (veh.removed) return;                                // deleted by Reset

    // Quarantine parking: driving into / out of the slot, standing in the slot, released (Assign or automatic)
    if (anim) {
      anim.t += dt * speed;
      const k = Math.min(anim.t / anim.dur, 1);
      setXY([anim.from[0] + (anim.to[0] - anim.from[0]) * k, anim.from[1] + (anim.to[1] - anim.from[1]) * k], anim.angle);
      if (k >= 1) { const then = anim.then; anim = null; then(); }
      requestAnimationFrame(step);
      return;
    }
    if (veh.mode === "parked") { requestAnimationFrame(step); return; }
    if (veh.mode === "drive" && slot !== null) {
      driven = lotExitAt(path, total, lengthAt(path, total, PARKING.station));   // where the road leaves the lot (no U-turn)
      const from = PARK.xy[slot], p = path.getPointAtLength(driven);
      PARK.slots[slot] = null;                              // the slot is free for the next vehicle
      slot = null;
      anim = { from: from, to: [p.x, p.y], t: 0, dur: PARK_MOVE,
               angle: Math.atan2(p.y - from[1], p.x - from[0]) * 180 / Math.PI, then: () => {} };
      requestAnimationFrame(step);
      return;
    }

    if (veh.mode === "drive") {
      driven += dt * SPEED * speed;

      // reached the end of the queue at the next stop: join the queue
      const next = stopList[0];
      if (next && next.parking) {
        // Quarantine parking: a free slot -> drive in; full -> wait on the road before the lot (PARK.waiting)
        const i = PARK.waiting.indexOf(veh);
        const back = next.at - QUEUE_SPACING * (i === -1 ? PARK.waiting.length : i);
        if (driven >= back) {
          driven = back;
          const free = PARK.slots.indexOf(null);
          if (free !== -1 && (i === 0 || (i === -1 && PARK.waiting.length === 0))) {
            if (i === 0) PARK.waiting.shift();
            stopList.shift();
            enterSlot(free, next);
          } else if (i === -1) PARK.waiting.push(veh);
        }
      } else if (next) {
        const q = getQueue(next.station, next);
        const back = next.at - QUEUE_SPACING * q.list.length;   // place behind the last waiting vehicle
        if (driven >= back) {
          driven = back;
          stopList.shift();
          veh.mode = "queue";
          veh.stop = next;
          q.list.push(veh);
          updateQueue(next.station);
        }
      }

      // passed a station: log entry (the vehicle does not stop)
      while (logList.length && driven >= logList[0].at) {
        const entry = logList.shift();
        if (entry.maskOnly) { masked = true; draw(current); continue; }   // in the big anonymization circle
        if (entry.text) logEntry(entry.station, entry.text, number, color);
        const m = entry.morph;                                    // e.g. packed into ZIP in Exports
        if (m === "mask") { masked = true; draw(current); }       // anonymized
        else if (m) draw(m);
        // module talks to REDCap: an envelope goes to REDCap and back
        const msg = entry.redcap || byId[entry.station].redcap;
        if (msg && !noRedcap.includes(entry.station)) sendEnvelope(entry.station, msg, number, color);
      }

      if (driven >= total) { v.remove(); path.remove(); allVehicles.delete(veh); return; }
    } else {
      // in the queue: move up when the vehicles in front have left
      const q = queues[veh.stop.station];
      const target = veh.stop.at - QUEUE_SPACING * q.list.indexOf(veh);
      if (driven < target) driven = Math.min(target, driven + dt * SPEED * speed);
    }

    place(driven);
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Log board: newest entry on top, at most LOG_ROWS rows; small icon flashes at the station
const LOG_ROWS = 200;                // older entries are removed (the board scrolls)
const logBody = document.getElementById("log");
const flashLayer = el("g", { class: "flashes" }, svg);

function logEntry(station, text, number, color, iconText = "📄", caption = "") {
  const s = byId[station];

  // icon at the station (with an optional caption over it), disappears after the animation
  const left = s.x < FIONA_ZONE.x;                                       // out of Fiona: CD Robot is on the left
  const fly = left ? " fly-left" : " fly-right";
  // left: under the station square (centred), not over it (the cPACS Send button is there)
  // left: just under the bottom left corner of the square, caption under the icon
  const ix = left ? s.x - 30 : s.x + 16, iy = left ? s.y + 42 : s.y - 14;
  const icon = el("g", { class: "flash flash-" + station + (iconText === "📄" ? "" : fly) }, flashLayer);
  el("text", { x: ix, y: iy }, icon).textContent = iconText;
  if (caption) el("text", { x: ix + 13, y: left ? iy + 18 : iy - 26, class: "flash-caption", "text-anchor": "middle" }, icon).textContent = caption;
  setTimeout(() => icon.remove(), 3000);   // same time as the CSS animation

  // row on the board
  const time = new Date().toLocaleTimeString("en-GB");
  const tr = document.createElement("tr");
  tr.style.color = color;                                   // text in the vehicle's colour
  tr.className = "row-" + station;                          // e.g. row-redcap (can be hidden)
  const noExam = number === null;                           // e.g. coupling list: no examination
  tr.innerHTML = `<td>${time}</td>
    <td>${noExam ? "" : `<span class="exam" style="background:${color};color:${textColor(color)}">#${number}</span>`}</td>
    <td class="module"></td><td>${noExam ? "" : `Exam #${number} `}${text}</td>`;
  tr.querySelector(".module").textContent = s.board || s.name;   // textContent: "<Prisma>" is text, not HTML
  logBody.prepend(tr);
  while (logBody.rows.length > LOG_ROWS) logBody.lastElementChild.remove();
}

// REDCap messages: envelope from the module to REDCap (request) and back (answer).
// The log entry appears when the envelope reaches REDCap.
const ENVELOPE_SPEED = 480;                                  // pixels per second (vehicles: 120)
const envelopesLayer = el("g", { class: "envelopes" }, svg);
let generation = 0;                                          // changes on Reset: old envelopes stop

// caption: text over the envelope on its way back from REDCap (e.g. "coupling list")
// onBack: called when the envelope is back at the module
function sendEnvelope(station, msg, number, color, caption = "", onBack = null) {
  const pts = REDCAP_ROUTES[station];
  if (!pts) return;
  const path = el("path", { d: pathD(pts, 0), fill: "none", stroke: "none" }, envelopesLayer);   // sharp, like the REDCap line
  const total = path.getTotalLength();

  const g = el("g", { class: "envelope" }, envelopesLayer);
  el("rect", { x: -8, y: -6, width: 16, height: 12, rx: 2, fill: color, stroke: "#212529", "stroke-width": 1.5 }, g);
  el("path", { d: "M -8 -6 L 0 1 L 8 -6", fill: "none", stroke: "#212529", "stroke-width": 1.5 }, g);   // flap
  const cap = caption ? el("text", { y: -11, "text-anchor": "middle", class: "envelope-caption", display: "none" }, g) : null;
  if (cap) cap.textContent = caption;

  const gen = generation;
  let d = 0, last = null, arrived = false;                  // d: 0..total: there, total..2*total: back
  function step(time) {
    if (gen !== generation) return;                         // Reset
    if (last !== null) d += (time - last) / 1000 * ENVELOPE_SPEED * speed;
    last = time;
    if (d >= 2 * total) { g.remove(); path.remove(); if (onBack) onBack(); return; }
    if (!arrived && d >= total) {
      arrived = true;
      logEntry("redcap", msg, number, color);
      if (cap) cap.removeAttribute("display");               // the answer comes back with its caption
    }
    const p = path.getPointAtLength(d < total ? d : 2 * total - d);
    g.setAttribute("transform", `translate(${p.x} ${p.y})`);
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Queues at stops: first come, first served.
// Stop with "label": waits for the user (button, e.g. Assign).
// Stop with "delay": processed automatically, one vehicle at a time (e.g. Exports: download + packaging).
const QUEUE_SPACING = 36;         // distance between waiting vehicles (vehicle 28 px + gap)
const queues = {};                // station id -> { stop, list: [vehicles], button, ring, busy }

// Quarantine parking (stations.js PARKING, map.js parkingSlots): slots[i] = vehicle or null,
// waiting = vehicles on the road before the lot when all slots are taken
const PARK = { xy: parkingSlots(), slots: parkingSlots().map(() => null), waiting: [], rings: new Set() };
const PARK_TIME = 0.7;            // seconds in the slot (ring) before Assign / NoAssign or leaving
const PARK_MOVE = 0.4;            // seconds to drive into / out of the slot

// Distance along the path where it enters the parking lot (first point inside the lot); vehicles wait before it
function lotEntryAt(path, total) {
  const P = PARKING;
  for (let len = 0; len <= total; len += 2) {
    const p = path.getPointAtLength(len);
    if (p.x >= P.x && p.x <= P.x + P.w && p.y >= P.y && p.y <= P.y + P.h) return len;
  }
  return total;
}
// Distance along the path where it leaves the parking lot (first point outside the lot after "from")
function lotExitAt(path, total, from) {
  const P = PARKING;
  for (let len = from; len <= total; len += 2) {
    const p = path.getPointAtLength(len);
    if (p.x < P.x || p.x > P.x + P.w || p.y < P.y || p.y > P.y + P.h) return len;
  }
  return total;
}
// Point on the lot edge on the way from the lot centre (station) towards [tx, ty]
function lotEdgeToward([tx, ty]) {
  const P = PARKING, [cx, cy] = point(P.station), dx = tx - cx, dy = ty - cy;
  const kx = dx > 0 ? (P.x + P.w - cx) / dx : dx < 0 ? (P.x - cx) / dx : Infinity;
  const ky = dy > 0 ? (P.y + P.h - cy) / dy : dy < 0 ? (P.y - cy) / dy : Infinity;
  const k = Math.min(kx, ky);
  return [cx + dx * k, cy + dy * k];
}

// Small ring around a parked vehicle: fills up in "seconds", then calls done()
function parkRing([x, y], color, seconds, done) {
  seconds /= speed;                                          // simulation speed
  const r = 16, c = 2 * Math.PI * r;
  const ring = el("circle", { cx: x, cy: y, r: r, class: "ring", stroke: color, style: "stroke-width: 3",
                              "stroke-dasharray": c, "stroke-dashoffset": c, transform: `rotate(-90 ${x} ${y})` }, actionsLayer);
  PARK.rings.add(ring);
  ring.getBoundingClientRect();                              // let the browser draw the empty ring first
  ring.style.transition = `stroke-dashoffset ${seconds}s linear`;
  ring.style.strokeDashoffset = 0;
  const gen = generation;
  setTimeout(() => {
    ring.remove();
    PARK.rings.delete(ring);
    if (gen === generation) done();                          // not after Reset
  }, seconds * 1000);
}

function getQueue(station, stop) {
  if (!queues[station]) queues[station] = { stop: stop, list: [], button: null, ring: null, busy: false };
  return queues[station];
}

// The first vehicle leaves, the others move up
function releaseFirst(station) {
  const q = queues[station];
  const first = q.list.shift();
  first.g.classList.remove("waiting");
  first.mode = "drive";
  updateQueue(station);
}

function updateQueue(station) {
  const q = queues[station];
  if (q.list.length && !q.button) q.stop = q.list[0].stop;   // the first vehicle's stop decides (Attach: WSI automatic, PDF/JPG Log in)
  if (q.stop.delay) { processNext(station); return; }

  // user action: only the first vehicle blinks; one button per station releases it
  // busy: the action after the click is running (e.g. download ring), the vehicle does not blink
  q.list.forEach((veh, i) => veh.g.classList.toggle("waiting", i === 0 && !q.busy));
  if (q.list.length && !q.button && !q.busy) {
    const [sx, sy] = point(station);
    // startLog: log entry when the vehicle starts waiting; dy: button position (default 62 px above the station)
    if (q.stop.startLog) logEntry(station, q.stop.startLog, q.list[0].number, q.list[0].color);
    // alt: a second button for the same vehicle (Quarantine: NoAssign); a click on either removes both
    const removeButtons = () => {
      if (q.button) q.button.remove();
      if (q.alt) q.alt.remove();
      q.button = q.alt = null;
    };
    if (q.stop.alt) {
      const a = q.stop.alt;
      q.alt = actionButton(sx + a.dx, sy + a.dy, a.label, () => { removeButtons(); a.onClick(station); }, true, a.width);
      q.alt.querySelector("rect").style.stroke = strongColor(q.list[0].color);
      q.alt.classList.add("pulse", "needs-action");
      buttonRays(q.alt, q.list[0].color);                       // rays like "Request": user action needed
      q.alt.classList.toggle("task-off", !taskHas("noassign"));   // Task: NoAssign not in the task
    }
    q.button = actionButton(sx + (q.stop.dx ?? 0), sy + (q.stop.dy ?? -62), q.stop.label, () => {
      removeButtons();
      const veh = q.list[0], st = veh.stop;                  // the vehicle's own stop (texts may depend on the format)
      if (!st.after) { releaseFirst(station); return; }
      // after the click: progress ring for "after" seconds, then a log entry with its own icon, then the vehicle goes on
      q.busy = true;
      updateQueue(station);                                         // stop blinking
      if (st.afterStartLog) logEntry(station, st.afterStartLog, veh.number, veh.color);
      runRing(station, q, veh.color, st.after, () => {
        if (st.afterLog) logEntry(station, st.afterLog, veh.number, veh.color, st.afterIcon, st.afterCaption);
        q.busy = false;
        releaseFirst(station);
      });
    });
    q.button.querySelector("rect").style.stroke = strongColor(q.list[0].color);   // border = colour family of the vehicle it releases
    q.button.classList.add("pulse", "needs-action");                  // thick, pulsing border: user action needed
    buttonRays(q.button, q.list[0].color);                            // rays like "Request"
    autoPress(altUsable(q) && Math.random() < AUTO_NOASSIGN ? q.alt : q.button,   // Animation: Assign about 80 %, NoAssign about 20 %
              station === PARKING.station ? autoQuarantineDelay() : AUTO_PRESS);   // Quarantine: slower, the parking fills up
  }
}

// Automatic processing: progress ring around the station fills up during "delay" seconds
const RING_R = 20;
function processNext(station) {
  const q = queues[station];
  if (q.busy || !q.list.length) return;
  q.busy = true;
  const veh = q.list[0], st = veh.stop;                      // the vehicle's own stop (texts may depend on the format)
  if (st.startLog) logEntry(station, st.startLog, veh.number, veh.color);
  // events: [seconds, text, icon, caption] - log entries during or after the ring (seconds from the ring start)
  const gen = generation;
  // icon "redcap:<station>": an envelope from that station to REDCap and back (e.g. TSD: Exports createZipFileCmd.php)
  for (const [sec, text, icon, caption] of st.events || []) {
    setTimeout(() => {
      if (gen !== generation) return;
      if (icon && icon.startsWith("redcap:")) sendEnvelope(icon.slice(7), text, veh.number, veh.color, caption);
      else logEntry(station, text, veh.number, veh.color, icon || "📄", caption);
    }, sec * 1000 / speed);
  }

  // the vehicle goes on after the ring and after the last event
  const lastEvent = Math.max(0, ...(st.events || []).map(e => e[0]));
  const extra = Math.max(0, lastEvent + 0.3 - st.delay);
  runRing(station, q, veh.color, st.delay, () => {
    setTimeout(() => {
      if (gen !== generation) return;                        // Reset
      q.busy = false;
      releaseFirst(station);                                 // starts the next one
    }, extra * 1000 / speed);
  });
}

// Progress ring around the station: fills up in "seconds", then calls done()
function runRing(station, q, color, seconds, done) {
  seconds /= speed;                                          // simulation speed
  const [sx, sy] = point(station);
  const c = 2 * Math.PI * RING_R;
  q.ring = el("circle", {
    cx: sx, cy: sy, r: RING_R, class: "ring", stroke: color,
    "stroke-dasharray": c, "stroke-dashoffset": c, transform: `rotate(-90 ${sx} ${sy})`,
  }, actionsLayer);
  q.ring.getBoundingClientRect();                            // let the browser draw the empty ring first
  q.ring.style.transition = `stroke-dashoffset ${seconds}s linear`;
  q.ring.style.strokeDashoffset = 0;

  const gen = generation;
  setTimeout(() => {
    if (gen !== generation) return;                          // Reset
    q.ring.remove();
    q.ring = null;
    done();
  }, seconds * 1000);
}

// Routes built from the lines in stations.js
const importLine  = LINES.find(l => l.id === "import");
const migrateLine = LINES.find(l => l.id === "migrate");
const attachLine  = LINES.find(l => l.id === "attach");
const noassignLine = LINES.find(l => l.id === "noassign");
const duplicateLine = LINES.find(l => l.id === "duplicate");
const exportSegs = LINES.find(l => l.id === "export").segments;
const toExports = exportSegs[0].slice(0, exportSegs[0].indexOf("exports") + 1);   // rPACS -> Exports
const EXPORT_LOGS = { rpacs: "selected for export", exports: "pseudonymized and packaged" };
const fromQuarantine = importLine.segments[0].slice(importLine.segments[0].indexOf("quarantine") + 1);
const fromAssign     = importLine.segments[0].slice(importLine.segments[0].indexOf("assign") + 1);
const exportToCpacs  = exportSegs[6].slice(1);                                                             // NoAssign -> cPACS (orange)
const toCdRobot      = exportSegs[5].slice(1);                                                             // NoAssign -> CD Robot
// Studies wait in Quarantine until the user takes them: Assign or NoAssign. Both buttons appear together,
// symmetric to the cPACS -> Quarantine line (x=495). NoAssign and Assign show the same quarantine list in Fiona
// (incoming.txt, NoAssign/php/getNoTransferred.php)
const NOASSIGN_ROUTE = noassignLine.segments[0];
const NOASSIGN_LOGS = { quarantine: "selected in NoAssign (no project)",
                        noassign: "anonymized (anonymize, burned-in text removed if needed), birth date set to 19000101",
                        cpacs: "received from Fiona (pseudonymized)" };
function toNoAssign(station) {                              // the first vehicle in Quarantine goes to NoAssign
  const q = queues[station];
  const veh = q.list.shift();
  veh.reroute(NOASSIGN_ROUTE, NOASSIGN_LOGS, [], { anonym_noassign: "mask" }, [ANONYM_NOASSIGN]);   // anonymized in NoAssign (workflowFionaAnalyzer.php:283, :299)
  updateQueue(station);                                     // the next vehicle gets the buttons
}
const ASSIGN = { station: "quarantine", parking: true, label: "Assign ▶", dx: 100, dy: 80, startLog: "in quarantine, waiting for Assign or NoAssign",
                 alt: { label: "◀ NoAssign", dx: -100, dy: 80, width: 90, onClick: toNoAssign } };   // under the parking lot
const IN_ASSIGN = { quarantine: "selected in Assign" };            // log when the vehicle leaves Quarantine for Assign
const ASSIGN_ATTACH = { station: "assign", label: "Assign", dx: 0, dy: -56 };   // between the orange (y=320) and blue (y=388) lines, covers the "Assign" name   // DICOM from Attach does not pass Quarantine
// scanner -> Scanners -> Assign line
// kind of file -> Your files -> rest of the route (rest starts at "yourfiles")
const fromFile = (id, rest) => [...attachLine.segments.find(seg => seg[0] === id), ...rest.slice(1)];
const fromScanner = id => [...importLine.segments.find(seg => seg[0] === id), ...importLine.segments[0].slice(1)];
// Download: ZIP stays in the export folder until the user downloads it from the Exports page (button under the station)
const DOWNLOAD = { station: "download", label: "Download", dy: 40, startLog: "ZIP ready, waiting for the user to download",
                   after: 3, afterStartLog: "download to the user's computer started",
                   afterLog: "ZIP saved on the user's computer", afterIcon: "💻" };
// Exports packs the study into a ZIP; NoAssign sendTo.php unzips it again (cPACS, CD Robot)
// data in Research PACS are anonymized: vehicles that start there are masked (stripes)
const ZIPPED   = { rpacs: "mask", exports: "zip" };
const UNZIPPED = { rpacs: "mask", exports: "zip", noassign: "car" };
// Anonymization (anonymizeAndSend.py, _docs/przeplyw-danych-do-research-pacs-szczegoly-20261019.org step 6): quick
const ANONYM = { station: "anonym", delay: 1, startLog: "transfer request taken by anonymizeAndSend.py",
                 events: [[0.4, "tags anonymized, UIDs replaced, burned-in text removed (if detected)"],
                          [0.9, "sent to Research PACS (storescu)"],
                          [0.9, "anonymizeAndSend.py <-> CDMS: transfer_date saved", "redcap:anonym"]] };
const MASKED = { anonym: "mask" };
// Migrate studies: own Anonymization station over the orange line (anonymizeAndSend.py, the same steps); REDCap envelope later
const ANONYM_MIGRATE = { ...ANONYM, station: "anonym_migrate", events: ANONYM.events.filter(e => !(e[2] || "").startsWith("redcap:")) };
// Anonymization in the modules: quick automatic stop (0.7 s) like ANONYM, stripes in the big circle after the station
const ANONYM_NOASSIGN = { station: "anonym_noassign", delay: 0.7, startLog: "anonymization started (workflowFionaAnalyzer.php)",
                          events: [[0.3, "burned-in text removed if needed (rewritepixel)"],
                                   [0.6, "tags anonymized (anonymize)"]] };
const ANONYM_WSI = { station: "anonym_attach", delay: 0.7, startLog: "anonymization started (process_tiff.sh)",
                     events: [[0.5, "label and macro image removed (wsi-anon) or converted to DICOM and anonymized"]] };
// Migrate (Migrate/index.php, php/queryClinicalPACS.php, php/moveFromClinicalPACS.php): coupling list from REDCap,
// AccessionNumber checked in Clinical PACS (findscu), then C-MOVE (movescu); the browser runs the queue.
// The study does not wait in Quarantine: populateIncoming.py finds it in the coupling list and creates the transfer request.
// Migrate itself sends no data: the coupling list comes from REDCap (envelope with a caption), the study is checked
// in Clinical PACS (findscu), then a request (C-MOVE) travels along the Migrate line to Clinical PACS;
// the study (vehicle) starts there (migrateRequest below).
// Email (createZipFileCmd.php:836-933): two separate emails, first the link (valid 7 days), then the password
// ring = preparing the emails; the emails are sent after the ring, with a short break between them
const EMAIL = { station: "email", delay: 2, startLog: "preparing two emails",
                events: [[2.1, "email 1 sent: link to the encrypted archive (valid 7 days)", "✉️", "link"],
                         [3.3, "email 2 sent: password", "✉️", "password"]] };
// Secure platforms: TSD (UiO), SAFE (UiB), HUNT Cloud (NTNU); the user chooses one (step 3 of Export).
// TSD as in uploadToTSD (createZipFileCmd.php:991-1156): REDCap read, ZIP upload (stream); the access token is not shown.
// SAFE and HUNT Cloud are not in the Exports code yet (planned); shown the same way as TSD.
const PLATFORMS = [
  { name: "TSD",        uni: "UiO",  full: "University of Oslo",  x: 1395, width: 80 },   // row over the Secure platforms branch
  { name: "SAFE",       uni: "UiB",  full: "University of Bergen", x: 1480, width: 80 },
  { name: "HUNT Cloud", uni: "NTNU", full: "NTNU",                x: 1585, width: 120 },
];
const platformStop = p => ({ station: "tsd", delay: 3, startLog: `upload to ${p.name} started`,
              events: [[0.3, `Exports <-> CDMS: ${p.name} project info read (group, id, folder)`, "redcap:exports"],
                       [2.6, `ZIP uploaded to ${p.name} (${p.full})`, "📤", "ZIP"]] });
// CD Robot: NoAssign sendTo.php sends the unzipped DICOM files (storescu); the robot burns the CD itself
const CDROBOT = { station: "cdrobot", delay: 3, startLog: "DICOM files received from NoAssign (storescu), burning CD",
                  events: [[2.8, "CD burned", "💿", "CD"]] };
const EXPORT_QUEUE = { station: "exports", delay: 4, startLog: "download from rPACS + packaging started" };

// Sources: each has a button left of the station (dy = move it up/down). Buttons pulse until the first click.
const SOURCES = [
  // Scanner -> Scanners -> Quarantine -> Assign -> Anonymization -> Research PACS
  // width 110: the scanner name is drawn over the button (label "overbutton")
  { station: "skyra", label: "▶ Send", width: 110, route: fromScanner("skyra"), stops: [ASSIGN, ANONYM], logs: IN_ASSIGN, morphs: MASKED },
  { station: "force", label: "▶ Send", width: 110, route: fromScanner("force"), stops: [ASSIGN, ANONYM], logs: IN_ASSIGN, morphs: MASKED, shape: "van" },
  { station: "quadra", label: "▶ Send", width: 110, route: fromScanner("quadra"), stops: [ASSIGN, ANONYM], logs: IN_ASSIGN, morphs: MASKED, shape: "trailer" },
  // Clinical PACS -> Fiona directly (the user sends a study from cPACS): same way as from the scanners
  { station: "cpacs", label: "▶ Send", width: 110, dx: -30, dy: 60,   // under Clinical PACS, left edge like the other source buttons
    route: [...importLine.segments[1], ...fromQuarantine],
    stops: [ASSIGN, ANONYM], logs: IN_ASSIGN, morphs: MASKED },
  // Migrate asks Clinical PACS (C-MOVE), Clinical PACS sends the study to Fiona -> Assign line
  { station: "migrate", label: "▶ Coupling List", width: 120, dx: 0, dy: 38, coupling: true,   // under the Migrate station
    route: migrateLine.segments[1], stops: [{ station: "quarantine", parking: true }, ANONYM_MIGRATE],   // starts at cPACS, own track
    morphs: { anonym_migrate: "mask" },                     // parks in Quarantine for PARK_TIME, then leaves by itself
    logs: { quarantine: { text: "received, matched in coupling list, transfer request created automatically (populateIncoming.py)",
                          redcap: "populateIncoming.py <-> CDMS: coupling list matched, transfer request saved" } } },
  // Your files (Attach, see _docs/grafy/attach-enduser): three kinds of files
  // width 110: the name is drawn over the button (label "overbutton")
  { station: "dicom", label: "▶ Upload", width: 110,
    route: fromFile("dicom", [...attachLine.segments[0], ...fromAssign]), stops: [ASSIGN_ATTACH, ANONYM], morphs: MASKED,
    logs: { attach: "DICOM zip uploaded, new study created" } },
  { station: "wsi", label: "▶ Upload", width: 110,
    route: fromFile("wsi", ["yourfiles", ...attachLine.segments[1]]), stops: [ANONYM_WSI], shape: "truck",
    morphs: { anonym_attach: "mask" },                       // anonymized in the band (process_tiff.sh:225 wsi-anon, :323 anonymize)
    logs: { attach: "WSI imported, anonymized (wsi-anon or DICOM + anonymize)" } },
  { station: "pdfjpg", label: "▶ Upload", width: 110,
    route: fromFile("pdfjpg", ["yourfiles", ...attachLine.segments[1]]), stops: [{ station: "attach", label: "Log in", dx: 70, dy: 50, after: 0.7, afterStartLog: "PDF/JPG conversion to DICOM started" }], shape: "small",
    morphs: { anonym_attach: "mask" },                       // new DICOM with project/participant/event tags only (attachPDFToStudy.php:179)
    logs: { attach: "PDF/JPG converted to DICOM, only project, participant and event tags", rpacs: "added to existing study as new series" } },
  // NoAssign (FionaDocs): a study waiting in quarantine is sent to Clinical PACS without a project
  // Duplicate (FionaDocs): copy a study from a source project to a target project, new PatientID
  { station: "duplicate", label: "▶ Duplicate", width: 110,
    route: [...duplicateLine.segments[0], ...duplicateLine.segments[0].slice(0, -1).reverse()], stops: [], morphs: { rpacs: "mask" },
    logs: { rpacs: ["selected in source project", "copy stored in target project"],
            duplicate: "copied, PatientID replaced" } },
  // Exports (Exports/index.php:168-185): one button; the user chooses the format first, then the destination
  { station: "exports", label: "▶ Export", exportMenu: true, width: 100, dx: 60, dy: 50 },   // under the Exports trunk
];

// Exports destinations (step 2, after the format): rPACS -> Exports -> one target.
// Each button is over its line (dx, dy = position of the button relative to Exports)
const EXPORT_TARGETS = [
  // Secure platforms: "Send to..." opens step 3, the choice of the platform (stops set then, platformStop)
  { station: "exports", label: "Send to…", platforms: true, width: 100, dx: 255, dy: -80,
    route: [...toExports, ...exportSegs[1].slice(1)], stops: [EXPORT_QUEUE], morphs: ZIPPED,
    logs: EXPORT_LOGS },
  // Exports -> NoAssign sendTo.php -> CD Robot (createZipFileCmd.php:1189-1215); button over the line to CD Robot
  { station: "exports", label: "CD Robot", width: 100, dx: -130, dy: 26,
    route: [...toExports, ...exportSegs[3].slice(1), ...toCdRobot], stops: [EXPORT_QUEUE, CDROBOT], noRedcap: ["noassign"], morphs: UNZIPPED,
    logs: { ...EXPORT_LOGS, noassign: "ZIP from Exports unzipped, birth date set to 19000101" } },
  { station: "exports", label: "Download", width: 100, dx: 255, dy: 80,
    route: [...toExports, ...exportSegs[2].slice(1)], stops: [EXPORT_QUEUE, DOWNLOAD], morphs: ZIPPED,
    logs: EXPORT_LOGS },
  // Email = secure download (Exports/index.php:266-271): encrypted 7z, link and password in two emails
  { station: "exports", label: "Email link", width: 100, dx: 255, dy: 0,
    route: [...toExports, ...exportSegs[4].slice(1)], stops: [EXPORT_QUEUE, EMAIL], morphs: { rpacs: "mask", exports: "sevenz" },
    logs: { ...EXPORT_LOGS, exports: "pseudonymized, packaged (ZIP), hospital addresses checked, encrypted (7z with password)" } },
  // Exports -> NoAssign sendTo.php -> Clinical PACS (Exports createZipFileCmd.php:631-635, 1159-1188); button under the line
  { station: "exports", label: "cPACS", width: 100, dx: -130, dy: -26,
    route: [...toExports, ...exportSegs[3].slice(1), ...exportToCpacs], stops: [EXPORT_QUEUE], noRedcap: ["noassign"], morphs: UNZIPPED,
    logs: { ...EXPORT_LOGS, exports: "pseudonymized, AccessionNumber FIONA..., packaged (ZIP)",
            noassign: "ZIP from Exports unzipped, birth date set to 19000101",
            cpacs: "received from Exports via NoAssign" } },
];


// Legend: vehicles (drawn with SHAPES, grey) and icons
const LEGEND_VEHICLES = [
  ["car", "MRI study, DICOM files"], ["van", "CT study"], ["trailer", "PET/CT study (PET + CT)"],
  ["truck", "WSI (pathology)"], ["small", "PDF/JPG"], ["zip", "ZIP (Exports)"], ["nifti", "NIfTI (Exports)"], ["sevenz", "encrypted 7z (Email link)"],
  ["car", "anonymized / pseudonymized (after the band)", true],
];
const LEGEND_ICONS = [["📄", "log entry (with a caption: a file, e.g. the coupling list)"], ["✉️", "email"], ["💻", "download to the computer"], ["📤", "upload (secure platform)"], ["💿", "CD burned"]];
const vehicleLegend = document.getElementById("vehicle-legend");
const LEGEND_COLOR = "#ced4da";
for (const [shapeName, text, masked] of LEGEND_VEHICLES) {
  const li = document.createElement("li");
  const w = 2 * SHAPES[shapeName].half + 4;
  const lsvg = document.createElementNS(SVG_NS, "svg");
  lsvg.setAttribute("viewBox", `${-w / 2} -12 ${w} 24`);
  const g = el("g", {}, lsvg);
  SHAPES[shapeName].draw(g, LEGEND_COLOR);
  if (masked) for (const r of g.querySelectorAll("rect")) {
    if (r.getAttribute("fill") !== LEGEND_COLOR) continue;
    const m = r.cloneNode();
    m.setAttribute("fill", "url(#anon-stripes)");
    g.appendChild(m);
  }
  if (SHAPES[shapeName].text) el("text", { x: 0, y: 4, "text-anchor": "middle", "font-size": 11, "font-weight": 700 }, g).textContent = SHAPES[shapeName].text;
  li.append(lsvg, text);
  vehicleLegend.appendChild(li);
}
{ // vehicle waiting for the user: rays around it (blinking on the map)
  const li = document.createElement("li");
  const lsvg = document.createElementNS(SVG_NS, "svg");
  lsvg.setAttribute("viewBox", "-34 -34 68 68");
  el("circle", { r: 26, fill: YELLOW[3], opacity: 0.3 }, lsvg);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    el("line", { x1: Math.cos(a) * 19, y1: Math.sin(a) * 19, x2: Math.cos(a) * 32, y2: Math.sin(a) * 32,
                 stroke: YELLOW[3], "stroke-width": 3, "stroke-linecap": "round" }, lsvg);
  }
  SHAPES.car.draw(el("g", {}, lsvg), LEGEND_COLOR);
  li.append(lsvg, "waiting for the user");
  vehicleLegend.appendChild(li);
}
{ // button: the user's turn (pulsing border, thick rays); Animation presses it automatically (flash)
  const li = document.createElement("li");
  const lsvg = document.createElementNS(SVG_NS, "svg");
  lsvg.setAttribute("viewBox", "-66 -36 132 72");
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    el("line", { x1: Math.cos(a) * 51, y1: Math.sin(a) * 22, x2: Math.cos(a) * 63, y2: Math.sin(a) * 34,
                 stroke: "#fcc419", "stroke-width": 5, "stroke-linecap": "round" }, lsvg);
  }
  const b = el("g", { class: "action needs-action" }, lsvg);
  el("rect", { x: -45, y: -16, width: 90, height: 32, rx: 6, style: "stroke: #fcc419" }, b);
  el("text", { x: 0, y: 5, "text-anchor": "middle" }, b).textContent = "Assign ▶";
  li.append(lsvg, "button: the user's turn (Animation: pressed automatically, flash)");
  vehicleLegend.appendChild(li);
}
{ // progress ring: processing at a station or in a parking slot
  const li = document.createElement("li");
  const lsvg = document.createElementNS(SVG_NS, "svg");
  lsvg.setAttribute("viewBox", "-26 -26 52 52");
  const c = 2 * Math.PI * 20;
  el("circle", { r: 20, class: "ring", stroke: "#fcc419", "stroke-dasharray": c, "stroke-dashoffset": c * 0.35, transform: "rotate(-90)" }, lsvg);
  li.append(lsvg, "processing (e.g. anonymization, packaging, parking)");
  vehicleLegend.appendChild(li);
}
{ // Migrate request: the token on the Migrate line
  const li = document.createElement("li");
  const lsvg = document.createElementNS(SVG_NS, "svg");
  lsvg.setAttribute("viewBox", "-10 -10 20 20");
  el("circle", { r: 7, fill: SOURCE_COLORS.migrate[4], stroke: "#212529", "stroke-width": 1.5 }, lsvg);
  li.append(lsvg, "request (Migrate -> Clinical PACS), no patient data");
  vehicleLegend.appendChild(li);
}
{ // vehicle colour = its source
  const li = document.createElement("li");
  const families = [["scanners", "scanners"], ["cpacs", "Clinical PACS"], ["dicom", "Your files"], ["migrate", "Migrate"],
                    ["duplicate", "Duplicate"], ["exports", "Exports"]];
  li.className = "legend-colours";                           // wraps in the narrow legend column (index.html)
  li.innerHTML = "<span>colour = source:</span>" + families.map(([id, name]) =>
    `<span class="pair"><span class="sw" style="background:${SOURCE_COLORS[id][3]}"></span>${name}</span>`).join("");
  vehicleLegend.appendChild(li);
}
{ // REDCap message: the same envelope as on the REDCap line
  const li = document.createElement("li");
  const lsvg = document.createElementNS(SVG_NS, "svg");
  lsvg.setAttribute("viewBox", "-10 -8 20 16");
  el("rect", { x: -8, y: -6, width: 16, height: 12, rx: 2, fill: LEGEND_COLOR, stroke: "#212529", "stroke-width": 1.5 }, lsvg);
  el("path", { d: "M -8 -6 L 0 1 L 8 -6", fill: "none", stroke: "#212529", "stroke-width": 1.5 }, lsvg);
  li.append(lsvg, "CDMS message");
  vehicleLegend.appendChild(li);
}
for (const [icon, text] of LEGEND_ICONS) {
  const li = document.createElement("li");
  li.textContent = `${icon} ${text}`;
  vehicleLegend.appendChild(li);
}

// Coupling list (Assign/index.php:40-44, php/upload-couplings-file.php): a csv file from the user's computer is
// uploaded in Assign and stored in REDCap; Migrate reads it from REDCap. Before that, Migrate has nothing to move.
let couplingLoaded = false, couplingBusy = false, couplingIcon = null, couplingButton = null;
const COUPLING_COLOR = SOURCE_COLORS.migrate[4];
function uploadCouplingList(btn) {
  if (couplingBusy) return;
  couplingBusy = true;
  btn.classList.remove("pulse");
  // icon with a caption flies from Migrate to Assign
  const [fx, fy] = point("migrate"), [tx, ty] = point("assign");
  couplingIcon = el("g", { class: "coupling-icon" }, actionsLayer);
  el("text", { x: 0, y: 0, "text-anchor": "middle", "font-size": 26 }, couplingIcon).textContent = "📄";
  el("text", { x: 0, y: -26, "text-anchor": "middle", class: "envelope-caption" }, couplingIcon).textContent = "subject list (csv)";
  const gen = generation, FLY = 1.5;
  let t = 0, last = null;
  function fly(time) {
    if (gen !== generation) return;                          // Reset
    if (last !== null) t = Math.min(1, t + (time - last) / 1000 / FLY * speed);
    last = time;
    couplingIcon.setAttribute("transform", `translate(${fx + (tx - 5 - fx) * t} ${fy - 10 + (ty + 44 - fy + 10) * t})`);   // ends at (650, 444), under the button
    if (t < 1) { requestAnimationFrame(fly); return; }
    // at Assign: the user uploads the file
    couplingButton = actionButton(tx - 5, ty - 56, "Upload Coupling List", () => {   // (650, 354), the icon under it
      couplingButton = null;
      couplingIcon.remove();
      couplingIcon = null;
      logEntry("assign", "coupling list uploaded (csv)", null, COUPLING_COLOR);
      sendEnvelope("assign", "Assign <-> CDMS: coupling list imported (csv)", null, COUPLING_COLOR, "",
                   () => logEntry("migrate", "coupling list ready: click Request", null, COUPLING_COLOR));
      couplingLoaded = true;
      couplingBusy = false;
      btn.querySelector("text").textContent = "▶ Request";    // Migrate can move studies now
      btn.querySelector("text").style.fontSize = "";
      btn.classList.add("pulse", "needs-action");            // thick pulsing border: the user's turn at Migrate
      requestRays = buttonRays(btn, COUPLING_COLOR);
      autoPress(btn);                                        // Animation: Request
    }, true, 180);
    couplingButton.querySelector("rect").style.stroke = COUPLING_COLOR;
    couplingButton.classList.add("pulse", "needs-action");
    buttonRays(couplingButton, COUPLING_COLOR);                // rays like "Request"
    autoPress(couplingButton);                                 // Animation: Upload Coupling List
  }
  requestAnimationFrame(fly);
}
// Migrate: subject list from REDCap -> study checked in Clinical PACS -> request to Clinical PACS -> study leaves Clinical PACS
const TOKEN_SPEED = 80;                                      // pixels per second (slow: the caption "request" can be read)
function migrateRequest(src) {
  const gen = generation, c = COUPLING_COLOR;
  const later = (sec, fn) => setTimeout(() => { if (gen === generation) fn(); }, sec * 1000 / speed);
  sendEnvelope("migrate", "Migrate <-> CDMS: subject list (coupling list) searched", null, c, "subject list", () => {
    logEntry("migrate", "subject list received from CDMS", null, c);
    later(0.3, () => logEntry("migrate", "study found in Clinical PACS", null, c));
    later(0.7, () => {
      logEntry("migrate", "request sent to Clinical PACS: send the study to Fiona", null, c);
      // the request travels along the Migrate line to Clinical PACS
      const path = el("path", { d: pathD(migrateLine.segments[0]), fill: "none", stroke: "none" }, actionsLayer);
      const total = path.getTotalLength();
      const tok = el("g", { class: "token" }, actionsLayer);
      el("circle", { r: 7, fill: c, stroke: "#212529", "stroke-width": 1.5 }, tok);
      el("text", { y: -12, "text-anchor": "middle", class: "envelope-caption" }, tok).textContent = "request";
      let d = 0, last = null;
      function step(time) {
        if (gen !== generation) { tok.remove(); path.remove(); return; }   // Reset
        if (last !== null) d += (time - last) / 1000 * TOKEN_SPEED * speed;
        last = time;
        if (d >= total) {
          tok.remove(); path.remove();
          sendVehicle(src.route, src.station, src.stops, src.logs, src.shape, src.noRedcap, src.morphs);   // study leaves cPACS
          return;
        }
        const p = path.getPointAtLength(d);
        tok.setAttribute("transform", `translate(${p.x} ${p.y})`);
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  });
}

// Clear colour of the colour family of a vehicle colour (SOURCE_COLORS), for waiting buttons and their rays;
// light shades (e.g. #fff3bf) are hard to see. Own colours where the 5th shade looks like something else on the map:
// yellow (not orange like Exports), lime (not green like the Assign line), pink (not the metadata anonymization circle).
// Other families: 5th of 6 shades. A colour that is not in SOURCE_COLORS stays as it is.
const BUTTON_COLORS = new Map([[YELLOW, "#fcc419"], [SOURCE_COLORS.cpacs, "#94d82d"], [PINK, "#f06595"]]);
function strongColor(color) {
  for (const id in SOURCE_COLORS) {
    const shades = SOURCE_COLORS[id];
    if (shades.includes(color)) return BUTTON_COLORS.get(shades) || shades[4];
  }
  return color;
}

// Blinking rays around a button (like a waiting vehicle); returns the rays group
function buttonRays(btn, color) {
  color = strongColor(color);
  const r = btn.querySelector("rect");
  const w = +r.getAttribute("width"), h = +r.getAttribute("height");
  const g = el("g", { class: "btn-rays" }, btn);
  btn.insertBefore(g, btn.firstChild);                       // under the button
  for (let i = 0; i < 8; i++) {                              // 8 thick rays
    const a = i * Math.PI / 4;
    const ax = w / 2 + 6, ay = h / 2 + 6;                    // inner ellipse just outside the button
    el("line", {
      x1: Math.cos(a) * ax, y1: Math.sin(a) * ay, x2: Math.cos(a) * (ax + 12), y2: Math.sin(a) * (ay + 12),
      stroke: color, "stroke-width": 5, "stroke-linecap": "round",
    }, g);
  }
  return g;
}
let requestRays = null;

function resetCouplingList() {
  couplingLoaded = couplingBusy = false;
  if (couplingIcon) couplingIcon.remove();
  if (couplingButton) couplingButton.remove();
  couplingIcon = couplingButton = null;
  const btn = sendButtons[SOURCES.findIndex(src => src.coupling)];
  btn.querySelector("text").textContent = SOURCES.find(src => src.coupling).label;
  btn.querySelector("text").style.fontSize = "13px";
  btn.classList.remove("needs-action");
  if (requestRays) { requestRays.remove(); requestRays = null; }
}

// Exports: step 1 = format (Exports/index.php:168-175, php/createZipFileCmd.php:657): DICOM (PURE, Research PACS format)
// or NIfTI (converted after anonymization). Project variants RAM-MS, Transpara, Spectroscopy are DICOM too (station description).
// The format is required for every destination (js/all.js:538-542).
// Step 2 = destination (Exports/index.php:180-185): buttons over the lines; Email = secure download.
let formatMenu = null;                                       // { g, src, timer }: step 1 or step 2
function closeFormatMenu() {
  if (!formatMenu) return;
  clearTimeout(formatMenu.timer);
  formatMenu.g.remove();
  formatMenu = null;
}
function showTargets(src, fmt) {                             // step 2: destination buttons over their lines
  const [x, y] = point("exports");
  const g = el("g", { class: "format-menu" }, actionsLayer);
  for (const t of EXPORT_TARGETS) {
    const btn = actionButton(x + t.dx, y + t.dy, `▶ ${t.label}`, () => {
      closeFormatMenu();
      if (t.platforms) showPlatforms(src, t, fmt, y + t.dy); else sendWithFormat(t, fmt);
    }, false, t.width);
    g.appendChild(btn);
    btn.querySelector("rect").style.stroke = SOURCE_COLORS.exports[2];
    btn.classList.add("pulse");
  }
  formatMenu = { g: g, src: src, timer: setTimeout(closeFormatMenu, 8000) };   // closes itself after 8 s
  autoPressRandom(g);                                        // Animation: a random target
}
function showPlatforms(src, t, fmt, by) {                    // step 3: TSD / SAFE / HUNT Cloud, in place of "Send to..."
  const g = el("g", { class: "format-menu" }, actionsLayer);
  for (const p of PLATFORMS) {
    smallButton(g, p.x, by - 36, `${p.name} (${p.uni})`, () => {   // over the "Send to..." row
      closeFormatMenu();
      sendWithFormat({ ...t, stops: [...t.stops, platformStop(p)] }, fmt);
    }, p.width);
  }
  formatMenu = { g: g, src: src, timer: setTimeout(closeFormatMenu, 8000) };
  autoPressRandom(g);                                        // Animation: a random platform
}
function smallButton(parent, x, y, label, onClick, width = 60) {   // low button (menu item)
  const g = el("g", { class: "action small", transform: `translate(${x} ${y})` }, parent);
  el("rect", { x: -width / 2, y: -10, width: width, height: 20, rx: 4 }, g);
  el("text", { x: 0, y: 4, "text-anchor": "middle" }, g).textContent = label;
  g.addEventListener("click", onClick);
}
function toggleFormatMenu(src, bx, by) {
  const same = formatMenu && formatMenu.src === src;
  closeFormatMenu();
  if (same) return;                                          // second click on the same button: menu closed
  const g = el("g", { class: "format-menu" }, actionsLayer);
  ["DICOM", "NIfTI"].forEach((fmt, i) => {
    smallButton(g, bx + src.width / 2 + 38 + i * 66, by, fmt, () => { closeFormatMenu(); showTargets(src, fmt); });
  });
  formatMenu = { g: g, src: src, timer: setTimeout(closeFormatMenu, 5000) };   // closes itself after 5 s
  autoPressRandom(g);                                        // Animation: a random format
}
// the format in the texts of the stops: "ZIP" -> "NIfTI ZIP" / "DICOM ZIP", icon captions "ZIP" -> the format
function formatStop(stop, fmt) {
  const r = t => t && t.replace(/\bZIP\b/, `${fmt} ZIP`);
  return { ...stop, afterLog: r(stop.afterLog), afterCaption: stop.afterLog ? fmt : undefined,
           events: stop.events && stop.events.map(([sec, text, icon, cap]) => [sec, r(text), icon, cap === "ZIP" ? fmt : cap]) };
}
function sendWithFormat(src, fmt) {
  let logs = src.logs, morphs = src.morphs;
  const stops = src.stops.map(st => formatStop(st, fmt));
  if (fmt === "NIfTI") {
    logs = { ...logs, exports: logs.exports.replace("pseudonymized", "pseudonymized, converted to NIfTI") };
    if (morphs.exports === "zip") morphs = { ...morphs, exports: "nifti" };
  }
  sendVehicle(src.route, src.station, stops, logs, src.shape, src.noRedcap, morphs);
}

const sendButtons = SOURCES.map(src => {
  const [x, y] = point(src.station);
  const bx = src.dx !== undefined ? x + src.dx : x - 22 - src.width / 2;      // default: left of the station
  const by = y + (src.dy || 0);
  const btn = actionButton(bx, by, src.label, () => {
    if (src.exportMenu) { btn.classList.remove("pulse"); toggleFormatMenu(src, bx, by); return; }   // Exports: format, then destination
    if (src.coupling && !couplingLoaded) { uploadCouplingList(btn); return; }   // Migrate: coupling list first
    btn.classList.remove("pulse");
    if (src.coupling) {                                       // after Request: the next run starts with a coupling list again
      couplingLoaded = false;
      btn.classList.remove("needs-action");
      if (requestRays) { requestRays.remove(); requestRays = null; }
      btn.querySelector("text").textContent = src.label;
      btn.querySelector("text").style.fontSize = "13px";
      btn.classList.add("pulse");
      migrateRequest(src);
      return;
    }
    sendVehicle(src.route, src.station, src.stops, src.logs, src.shape, src.noRedcap, src.morphs);
  }, false, src.width);
  if (src.coupling) btn.querySelector("text").style.fontSize = "13px";
  btn.querySelector("rect").style.stroke = SOURCE_COLORS[src.station][2];   // border in the station's colour
  btn.classList.add("pulse");
  return btn;
});

// Animation (ANIMATION.md): random sources, waiting buttons pressed automatically.
// It presses the same buttons as the user (click event), so all the rest works as with manual clicks.
const AUTO_WEIGHTS = { skyra: 3, force: 3, quadra: 3, cpacs: 3, exports: 1.5,     // how often each source is chosen
                       dicom: 1, wsi: 1, pdfjpg: 1, duplicate: 1, migrate: 0.5 };
const AUTO_TO_QUARANTINE = ["skyra", "force", "quadra", "cpacs", "migrate"];     // brake: not when 3 wait before the parking
const AUTO_NOASSIGN = 0.2;                                    // Quarantine: NoAssign about 20 %, Assign about 80 %
const AUTO_PRESS = 0.6;                                       // seconds (divided by Speed) before a button is pressed
// Quarantine: the "user" answers slower and unevenly, so the number of vehicles on the parking changes:
// usually after 1-4 s, sometimes (25 %) a break of 6-12 s (all divided by Speed)
const AUTO_QUARANTINE = { min: 1, max: 4, breakChance: 0.25, breakMin: 6, breakMax: 12 };
function autoQuarantineDelay() {
  const a = AUTO_QUARANTINE, brk = Math.random() < a.breakChance;
  const [lo, hi] = brk ? [a.breakMin, a.breakMax] : [a.min, a.max];
  return lo + Math.random() * (hi - lo);
}
const AUTO_COUNTS = [5, 10, 20, 50, Infinity];                // Vehicles spin box
let autoOn = false, autoSent = 0, autoTimer = null, autoCountIdx = 1;
const autoBox = document.getElementById("auto");
const autoCountOut = document.getElementById("auto-count");
const autoUp = document.getElementById("auto-up"), autoDown = document.getElementById("auto-down");

// Press a button like the user: short flash, then a click; only while the animation is on
function autoPress(btn, delay = AUTO_PRESS) {
  if (!autoOn || !btn) return;
  const gen = generation;
  setTimeout(() => {
    if (!autoOn || gen !== generation || !btn.isConnected) return;
    btn.classList.add("auto-press");
    setTimeout(() => {
      btn.classList.remove("auto-press");
      if (autoOn && gen === generation && btn.isConnected) btn.dispatchEvent(new MouseEvent("click"));
    }, 150);
  }, delay * 1000 / speed);
}
function autoPressRandom(menu) {                              // a random button of a menu (Exports: format, target, platform)
  const buttons = menu.querySelectorAll(".action");
  if (buttons.length) autoPress(buttons[Math.floor(Math.random() * buttons.length)]);
}

// Sources allowed now: brake before the parking, Migrate and Exports only when their previous run is over
function autoAllowed(src) {
  if (!taskHas(src.station)) return false;                    // Task: only the sources that take part
  if (AUTO_TO_QUARANTINE.includes(src.station) && PARK.waiting.length >= 3) return false;
  if (src.coupling && (couplingBusy || couplingLoaded)) return false;
  if (src.exportMenu && formatMenu) return false;
  return true;
}

// One step: send from a random source (weights), next step after a random 0.8-2.5 s (divided by Speed).
// After N vehicles: no more sending; the checkbox clears itself when the map is empty.
function autoTick() {
  autoTimer = null;
  if (!autoOn) return;
  if (autoSent >= AUTO_COUNTS[autoCountIdx]) {
    if (allVehicles.size === 0 && !couplingBusy && !couplingLoaded && !formatMenu) { stopAnimation(); return; }
    autoTimer = setTimeout(autoTick, 500);                   // the last vehicles are still on their way
    return;
  }
  const options = [];
  SOURCES.forEach((src, i) => { const w = AUTO_WEIGHTS[src.station] || 0; if (w && autoAllowed(src)) options.push([i, w]); });
  if (options.length) {
    let r = Math.random() * options.reduce((sum, [, w]) => sum + w, 0);
    const [i] = options.find(([, w]) => (r -= w) < 0) || options[options.length - 1];
    autoPress(sendButtons[i], 0);
    autoSent++;
  }
  autoTimer = setTimeout(autoTick, (0.8 + Math.random() * 1.7) * 1000 / speed);
}

function stopAnimation() {
  autoOn = false;
  autoBox.checked = false;
  clearTimeout(autoTimer);
  autoTimer = null;
}

autoBox.addEventListener("change", () => {
  if (!autoBox.checked) { stopAnimation(); return; }
  autoOn = true;
  autoSent = 0;
  // buttons already waiting for the user are pressed too
  for (const st in queues) {
    const q = queues[st];
    if (q.button) autoPress(altUsable(q) && Math.random() < AUTO_NOASSIGN ? q.alt : q.button,
                            st === PARKING.station ? autoQuarantineDelay() : AUTO_PRESS);
  }
  if (couplingButton) autoPress(couplingButton);
  autoTick();
});
autoBox.checked = false;                                      // the browser may remember the checkbox after reload

// Vehicles spin box: predefined values, like Speed
function setAutoCount(i) {
  autoCountIdx = Math.min(AUTO_COUNTS.length - 1, Math.max(0, i));
  const n = AUTO_COUNTS[autoCountIdx];
  autoCountOut.textContent = isFinite(n) ? n : "∞";
  autoUp.disabled = autoCountIdx === AUTO_COUNTS.length - 1;
  autoDown.disabled = autoCountIdx === 0;
}
autoUp.addEventListener("click", () => setAutoCount(autoCountIdx + 1));
autoDown.addEventListener("click", () => setAutoCount(autoCountIdx - 1));
setAutoCount(autoCountIdx);

// Reset: remove all vehicles and queues, clear the log board, start numbering from 1
document.getElementById("reset").addEventListener("click", () => {
  for (const veh of allVehicles) { veh.removed = true; veh.g.remove(); veh.path.remove(); }
  allVehicles.clear();
  for (const station in queues) {
    if (queues[station].button) queues[station].button.remove();
    if (queues[station].alt) queues[station].alt.remove();
    if (queues[station].ring) queues[station].ring.remove();
    delete queues[station];
  }
  PARK.slots.fill(null);                                     // Quarantine parking empty
  PARK.waiting.length = 0;
  for (const ring of PARK.rings) ring.remove();
  PARK.rings.clear();
  for (const source in sentFrom) delete sentFrom[source];
  examNumber = 0;
  logBody.replaceChildren();
  flashLayer.replaceChildren();
  generation++;
  envelopesLayer.replaceChildren();
  sendButtons.forEach(btn => btn.classList.add("pulse"));
  resetCouplingList();
  closeFormatMenu();
  stopAnimation();                                           // Animation off
});

// Task (map.js 4c, stations.js TASKS): buttons of stations outside the task greyed out and not clickable (class task-off);
// Animation does not use them (autoAllowed, altUsable). showTask() calls applyTaskToVehicles().
function taskHas(station) {                                  // vehicles: false = no data flow in the task, all buttons off
  const t = TASKS.find(t => t.id === taskOn);
  return !t || (t.vehicles !== false && t.stations.includes(station));
}
function altUsable(q) { return q.alt && !q.alt.classList.contains("task-off"); }   // Quarantine: NoAssign button
function applyTaskToVehicles() {
  SOURCES.forEach((src, i) => sendButtons[i].classList.toggle("task-off", !taskHas(src.station)));
  for (const st in queues) if (queues[st].alt) queues[st].alt.classList.toggle("task-off", !taskHas("noassign"));
  if (!taskHas("exports")) closeFormatMenu();                 // an open Exports menu (format, destination) closed
}
