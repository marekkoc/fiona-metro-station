// Fiona Metro-Style Simulation - stations and lines (data)
// Created: 2026-11-27, Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low
// Updated: 2026-11-27 - layout: Clinical PACS and Research PACS on top, closer to the centre,
//          REDCap on the bottom edge of the Fiona zone, Export -> Clinical PACS goes over the top
// Source: STATIONS.md
// Kept as .js (not .json): browsers block loading .json from file://

// Fiona zone (light background box)
const FIONA_ZONE = { x: 200, y: 200, w: 860, h: 580 };

// type: external | module | step | open (open = not connected yet, see STATIONS.md)
// label: where the name is drawn: above | below | left | right | aboveleft | aboveright | belowleft | belowright
//        overbutton = above the source button on the left (button width 110)
// big: true = large system, drawn as a big "main station" with the name inside
// line: the name is drawn in the colour of this line
// log: text shown on the log board when a vehicle passes (EXAMPLE texts, not real Fiona logs yet)
// redcap: message to/from REDCap when a vehicle passes; shown on the board as a REDCap entry (EXAMPLE texts)
const STATIONS = [
  // outside, top
  { id: "cpacs",      name: "Clinical PACS",     type: "external", big: true, x: 380, y: 60,
    log: "sent to Fiona (C-STORE)" },
  { id: "rpacs",      name: "Research PACS",     type: "external", big: true, x: 900, y: 60,
    log: "stored in Research PACS" },
  // outside, left (sources)
  { id: "scanners",   name: "Scanners (MRI/CT)", type: "external", x: 100,  y: 480, label: "above" },
  { id: "yourfiles",  name: "Your files",        type: "external", x: 100,  y: 660, label: "belowright" },
  // inside Fiona
  { id: "noassign",   name: "NoAssign",          type: "module", line: "noassign",   x: 370,  y: 322, label: "overbutton",
    redcap: "NoAssign <-> REDCap: quarantine records read, status saved" },
  { id: "migrate",    name: "Migrate",           type: "module", line: "migrate",   x: 240,  y: 250, label: "right",
    log: "requested from Clinical PACS (C-MOVE)",
    redcap: "Migrate <-> REDCap: participant records read" },
  { id: "quarantine", name: "Quarantine",        type: "step",     x: 420,  y: 340, label: "aboveright",
    log: "received, stored in quarantine" },
  { id: "assign",     name: "Assign",            type: "module", line: "import",   x: 560,  y: 340, label: "above",
    log: "assigned to project, participant and event",
    redcap: "Assign <-> REDCap: project, participant and event saved" },
  { id: "anonym",     name: "Anonymization",     type: "step",     x: 680,  y: 340, label: "above",
    log: "anonymized: tags removed, UIDs replaced" },
  { id: "duplicate",  name: "Duplicate",         type: "module", line: "duplicate",   x: 820,  y: 250, label: "overbutton",
    redcap: "Duplicate <-> REDCap: target project participant read" },
  { id: "attach",     name: "Attach",            type: "module", line: "attach",   x: 300,  y: 660, label: "belowright",
    redcap: "Attach <-> REDCap: project and study records read, saved" },
  { id: "exports",    name: "Exports",           type: "module", line: "export",   x: 1000, y: 520, label: "aboveleft",
    redcap: "Exports <-> REDCap: project and participant IDs read" },
  // bottom edge of Fiona
  { id: "redcap",     name: "REDCap",            type: "module",   big: true, x: 630, y: 780 },
  // outside, right (targets)
  { id: "tsd",        name: "TSD",               type: "external", x: 1170, y: 440, label: "right" },
  { id: "cdrobot",    name: "CD Robot",          type: "external", x: 1170, y: 520, label: "right" },
  { id: "download",   name: "Download / email",  type: "external", x: 1170, y: 600, label: "right" },
  { id: "safe",       name: "SAFE ?",            type: "open",     x: 1170, y: 690, label: "right" },
  { id: "hunt",       name: "HUNT cloud ?",      type: "open",     x: 1170, y: 770, label: "right" },
];

// Each line has one or more segments. A point is a station id or [x, y] (a bend).
// twoWay: true = data goes both ways, no direction arrows
const LINES = [
  { id: "import", name: "Import line", color: "#2e7d32", segments: [
      ["scanners", [280, 480], "quarantine", "assign", "anonym", [780, 340], [900, 220], [900, 60], "rpacs"],
      ["cpacs", [420, 60], "quarantine"],
  ]},
  { id: "migrate", name: "Migrate line (continues on Import line)", color: "#1565c0", segments: [
      ["migrate", [240, 170], [330, 80], [330, 60], "cpacs"],
  ]},
  { id: "attach", name: "Attach line", color: "#6a1b9a", segments: [
      ["yourfiles", "attach", [390, 570], [390, 510], "assign"],                // DICOM
      ["attach", [600, 660], [940, 320], [940, 60], "rpacs"],                              // WSI, PDF/JPG
  ]},
  { id: "export", name: "Export line", color: "#ef6c00", segments: [
      ["rpacs", [1000, 60], "exports", "cdrobot"],
      ["exports", [1080, 440], "tsd"],
      ["exports", [1080, 600], "download"],
      ["exports", [1000, 15], [380, 15], "cpacs"],                             // over the top
  ]},
  { id: "duplicate", name: "Duplicate line (project A -> project B)", color: "#c62828", twoWay: true, segments: [
      ["rpacs", [850, 60], [850, 220], "duplicate"],
  ]},
  { id: "noassign", name: "NoAssign line", color: "#00838f", segments: [
      ["quarantine", [370, 340], "noassign", [370, 60], "cpacs"],
  ]},
  // all 6 modules use the REDCap API (checked in module code 2026-11-27)
  { id: "redcap", name: "REDCap line (metadata)", color: "#757575", dashed: true, twoWay: true, segments: [
      ["assign", [560, 710], "redcap", [890, 520], "exports"],
      ["migrate", [240, 780], "redcap"],                  // left trunk
      ["attach", [300, 780]],                             // joins the left trunk
      ["noassign", [370, 420], [240, 550]],               // joins the left trunk
      ["duplicate", [820, 590]],                          // joins the Exports branch
  ]},
];

// Routes of REDCap messages (envelopes) from each module to REDCap, along the REDCap line
const REDCAP_ROUTES = {
  assign:    ["assign", [560, 710], "redcap"],
  exports:   ["exports", [890, 520], "redcap"],
  duplicate: ["duplicate", [820, 590], "redcap"],
  migrate:   ["migrate", [240, 780], "redcap"],
  attach:    ["attach", [300, 780], "redcap"],
  noassign:  ["noassign", [370, 420], [240, 550], [240, 780], "redcap"],
};
