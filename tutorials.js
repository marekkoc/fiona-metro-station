// Fiona Metro-Style Simulation - list of all simulation pages (tutorials)
// Created: 2026-12-07, Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low
// A new simulation = a new page + one entry here. map.js builds from it:
//   - the navigation bar on every page (#tutorials-nav),
//   - the "Simulations" links in the station panel (stations: ids of the stations on the main map).
// focus: { stations, lines } = simulation on the main map (index.html?focus=<id>), the rest greyed out (step 4).
// Relative links only: the pages also work from file:// and, later, from applications/Tutorials/ on the server.

const TUTORIALS = [
  { id: "data-flow",      title: "Data flow",      page: "index.html" },
  { id: "access-control", title: "Access control", page: "access-control.html",
    stations: ["migrate", "noassign", "exports", "duplicate", "attach"] },
];

// Navigation bar: one link per page, the current page highlighted (Bootstrap nav-pills).
// Here, not in map.js: also for pages without the metro map.
function drawTutorialsNav() {
  const nav = document.getElementById("tutorials-nav");
  if (!nav) return;
  const current = location.pathname.split("/").pop() || "index.html";
  for (const t of TUTORIALS) {
    const a = document.createElement("a");
    a.className = "nav-link" + (t.page === current ? " active" : "");
    a.href = t.page;
    a.textContent = t.title;
    nav.appendChild(a);
  }
}
drawTutorialsNav();
