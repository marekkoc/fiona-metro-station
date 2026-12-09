// Fiona Metro-Style Simulation - detailed simulations of single stations, opened by zooming in on the map
// Created: 2026-12-07, Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low
// A station listed in SIMULATIONS gets a zoom badge (+). A click on it zooms the map into the station, greys out
// the rest of the map and draws the station's simulation over it. ✕ or Esc: back to the whole map.
// A click on a padlock (field access in stations.js) opens Access control for that module.
// Each simulation is its own file sims/<name>.js, loaded on the first click; it sets SIM_SCENES[station id].
// Direct link: index.html#<station id>. Relative paths only: works from file:// and from applications/Tutorials/.
// Loaded after map.js and vehicles.js (uses svg, el, byId, stationsLayer, stationLegend; the sim layer must be on top).
// Updated: 2026-12-07 - legend: zoom badge
// Updated: 2026-12-09 - menu "Simulation": one button per simulation (Access control)
// Updated: 2026-12-09 - simulation Add a new user (sims/add-user.js), badge at User (admin)
// Updated: 2026-12-09 - simulation Create a new project (sims/new-project.js), badge at Apply for research project
// Updated: 2026-12-09 - simulation Apply for new research project (sims/add-user.js, scene newproject): menu only (at, badge null)
// Updated: 2026-12-09 - simulation Archive a project (sims/archive-project.js): menu only

// station id -> title, file; badge: [dx, dy] = badge position from the station centre (default [16, -16]), null = menu only;
// at: station to zoom in on when the id is not a station
const SIMULATIONS = {
  access: { title: "Access control", file: "sims/access-control.js", badge: [75, -20] },
  user:   { title: "Add a new user", file: "sims/add-user.js", badge: [75, -20] },
  apply:  { title: "Create a new project", file: "sims/new-project.js", badge: [118, -20] },
  newproject: { title: "Apply for new research project", file: "sims/add-user.js", at: "apply", badge: null },
  archive: { title: "Archive a project", file: "sims/archive-project.js", at: "apply", badge: null },
};

// Filled by the sims/*.js files:
// SIM_SCENES[id] = { view?: [x, y, w, h] (map units; default: 2x zoom around the station), draw(layer, opts) }
// opts = { view, station, module } (module: the station whose padlock was clicked)
const SIM_SCENES = {};

const MAP_VIEW = svg.getAttribute("viewBox").split(" ").map(Number);
const simLayer = el("g", { id: "sim-layer" }, svg);
let simOpen = null, viewAnim = null;

// Smooth change of the SVG viewBox (ease in-out), then done()
function animateView(to, ms = 600, done) {
  cancelAnimationFrame(viewAnim);
  const from = svg.getAttribute("viewBox").split(" ").map(Number), t0 = performance.now();
  const step = now => {
    const t = Math.min(1, (now - t0) / ms), e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
    svg.setAttribute("viewBox", from.map((a, i) => a + (to[i] - a) * e).join(" "));
    if (t < 1) viewAnim = requestAnimationFrame(step); else if (done) done();
  };
  viewAnim = requestAnimationFrame(step);
}

// Default view: half the map width and height (2x zoom) around the station, inside the map
function viewAround(s) {
  const [mx, my, mw, mh] = MAP_VIEW, w = mw / 2, h = mh / 2;
  const x = Math.min(Math.max(s.x - w / 2, mx), mx + mw - w), y = Math.min(Math.max(s.y - h / 2, my), my + mh - h);
  return [x, y, w, h];
}

// sims/<name>.js as a <script> (fetch of local files is blocked under file://)
function loadScene(id) {
  if (SIM_SCENES[id]) return Promise.resolve(SIM_SCENES[id]);
  return new Promise((resolve, reject) => {
    const sc = document.createElement("script");
    sc.src = SIMULATIONS[id].file;
    sc.onload = () => SIM_SCENES[id] ? resolve(SIM_SCENES[id]) : reject(new Error("no scene in " + sc.src));
    sc.onerror = () => reject(new Error("cannot load " + sc.src));
    document.body.appendChild(sc);
  });
}

async function openSimulation(id, module) {
  const scene = await loadScene(id), s = byId[SIMULATIONS[id].at || id], view = scene.view || viewAround(s);
  simOpen = id;
  svg.appendChild(simLayer);                                 // on top of everything added later (vehicles.js layers)
  simLayer.replaceChildren();
  document.body.classList.add("sim-open");
  document.getElementById("sim-title").textContent = SIMULATIONS[id].title;
  scene.draw(simLayer, { view, station: s, module: module ? byId[module] : null });
  animateView(view);
  history.replaceState(null, "", "#" + id);
}

function closeSimulation() {
  if (!simOpen) return;
  simOpen = null;
  document.body.classList.remove("sim-open");
  simLayer.replaceChildren();
  animateView(MAP_VIEW);
  history.replaceState(null, "", location.pathname + location.search);
}

// zoom badges: yellow circle with a plus, at the stations that have a simulation
for (const id in SIMULATIONS) {
  if (SIMULATIONS[id].badge === null) continue;             // menu only
  const s = byId[SIMULATIONS[id].at || id], [dx, dy] = SIMULATIONS[id].badge || [16, -16];
  const g = el("g", { class: "sim-badge", transform: `translate(${s.x + dx} ${s.y + dy})` }, stationsLayer);
  el("title", {}, g).textContent = "Zoom in: " + SIMULATIONS[id].title;
  el("circle", { r: 11 }, g);
  el("path", { d: "M -5 0 H 5 M 0 -5 V 5" }, g);
  g.addEventListener("click", e => { e.stopPropagation(); openSimulation(id); });
}

// legend: the zoom badge, after the padlock (map.js stationLegend)
{
  const li = document.createElement("li");
  li.innerHTML = `<svg viewBox="-13 -13 26 26"><g class="sim-badge"><circle r="11"/><path d="M -5 0 H 5 M 0 -5 V 5"/></g></svg>` +
                 "zoom in: detailed simulation of the station";
  stationLegend.appendChild(li);
}

// menu "Simulation": one button per simulation (the building may be covered by the menu)
for (const id in SIMULATIONS) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = SIMULATIONS[id].title;
  b.addEventListener("click", () => openSimulation(id));
  document.getElementById("sims-menu").appendChild(b);
}

// padlocks: Access control for this module
stationsLayer.querySelectorAll(".lock").forEach(lock => lock.addEventListener("click", e => {
  e.stopPropagation();
  openSimulation("access", lock.closest(".station").dataset.id);
}));

document.getElementById("sim-close").addEventListener("click", closeSimulation);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeSimulation(); });
// direct link index.html#<station id>: on load and when the hash changes (link pasted into the open page)
const openFromHash = () => { const id = location.hash.slice(1); if (SIMULATIONS[id] && id !== simOpen) openSimulation(id); };
window.addEventListener("hashchange", openFromHash);
openFromHash();
