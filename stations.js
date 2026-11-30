// Fiona Metro-Style Simulation - stations and lines (data)
// Created: 2026-11-27, Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low
// Updated: 2026-11-27 - layout: Clinical PACS and Research PACS on top, closer to the centre,
//          REDCap on the bottom edge of the Fiona zone, Export -> Clinical PACS goes over the top
// Updated: 2026-11-30 - STATION_DESC: station descriptions shown on click
// Updated: 2026-11-30 - three MRI scanners (Haukeland, Bergen) connected to Scanners
// Updated: 2026-11-30 - one CT and one PET/CT scanner; "board" = name on the log board
// Updated: 2026-11-30 - only three scanners (MRI, CT, PET), name over the Send button
// Updated: 2026-11-30 - Exports -> Clinical PACS goes through NoAssign (sendTo.php), not over the top
// Updated: 2026-11-30 - Download and Email as two stations (createZipFileCmd.php: email = encrypted 7z + two emails)
// Updated: 2026-11-30 - Download and Email lines go down from Exports first (room for the buttons over the lines)
// Updated: 2026-11-30 - NoAssign, Quarantine, Assign, Anonymization 15 px to the right (and their lines)
// Updated: 2026-11-30 - Your files: three sources (DICOM, WSI, PDF/JPG) joined like the scanners
// Updated: 2026-11-30 - Your files branch and Attach 30 px lower
// Updated: 2026-11-30 - Scanners 20 px higher (y=460); NoAssign REDCap branch 20 px higher (stays above the Import line)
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
  { id: "scanners",   name: "Scanners",          type: "external", x: 100,  y: 460, label: "belowright" },
  // Scanners at Haukeland (Bergen), names from DICOM headers (StationName HBEHUS..., ManufacturerModelName)
  { id: "skyra",      name: "MRI",                 type: "external", x: 40, y: 400, label: "overbutton",
    board: "MRI Scanner <Skyra>", log: "sent to Fiona (C-STORE)" },
  { id: "force",      name: "CT",                  type: "external", x: 40, y: 460, label: "overbutton",
    board: "CT Scanner <SOMATOM Force>", log: "sent to Fiona (C-STORE)" },
  { id: "quadra",     name: "PET",                 type: "external", x: 40, y: 520, label: "overbutton",
    board: "PET/CT Scanner <Vision Quadra>", log: "sent to Fiona (C-STORE)" },
  { id: "yourfiles",  name: "Your files",        type: "external", x: 100,  y: 690, label: "belowright" },
  // kinds of files uploaded via Attach
  { id: "dicom",      name: "DICOM",             type: "external", x: 40, y: 630, label: "overbutton" },
  { id: "wsi",        name: "WSI",               type: "external", x: 40, y: 690, label: "overbutton" },
  { id: "pdfjpg",     name: "PDF/JPG",           type: "external", x: 40, y: 750, label: "overbutton" },
  // inside Fiona
  { id: "noassign",   name: "NoAssign",          type: "module", line: "noassign",   x: 385,  y: 322, label: "overbuttonlow",
    redcap: "NoAssign <-> REDCap: quarantine records read, status saved" },
  { id: "migrate",    name: "Migrate",           type: "module", line: "migrate",   x: 240,  y: 250, label: "rightup",
    log: "requested from Clinical PACS (C-MOVE)",
    redcap: "Migrate <-> REDCap: participant records read" },
  { id: "quarantine", name: "Quarantine",        type: "step",     x: 435,  y: 340, label: "aboveright",
    log: "received, stored in quarantine" },
  { id: "assign",     name: "Assign",            type: "module", line: "import",   x: 575,  y: 340, label: "above",
    log: "assigned to project, participant and event",
    redcap: "Assign <-> REDCap: project, participant and event saved" },
  { id: "anonym",     name: "Anonymization",     type: "step",     x: 695,  y: 340, label: "above",
    log: "anonymized: tags removed, UIDs replaced" },
  { id: "duplicate",  name: "Duplicate",         type: "module", line: "duplicate",   x: 820,  y: 250, label: "overbutton",
    redcap: "Duplicate <-> REDCap: target project participant read" },
  { id: "attach",     name: "Attach",            type: "module", line: "attach",   x: 300,  y: 690, label: "belowright",
    redcap: "Attach <-> REDCap: project and study records read, saved" },
  { id: "exports",    name: "Exports",           type: "module", line: "export",   x: 1000, y: 520, label: "abovelefthigh",
    redcap: "Exports <-> REDCap: project and participant IDs read" },
  // bottom edge of Fiona
  { id: "redcap",     name: "REDCap",            type: "module",   big: true, x: 630, y: 780 },
  // outside, right (targets)
  { id: "tsd",        name: "TSD",               type: "external", x: 1245, y: 440, label: "right" },
  { id: "cdrobot",    name: "CD Robot",          type: "external", x: 1245, y: 520, label: "right" },
  { id: "download",   name: "Download",          type: "external", x: 1245, y: 600, label: "right" },
  { id: "email",      name: "Email",             type: "external", x: 1245, y: 660, label: "right" },
  { id: "safe",       name: "SAFE ?",            type: "open",     x: 1245, y: 730, label: "right" },
  { id: "hunt",       name: "HUNT cloud ?",      type: "open",     x: 1245, y: 800, label: "right" },
];

// Each line has one or more segments. A point is a station id or [x, y] (a bend).
// twoWay: true = data goes both ways, no direction arrows
const LINES = [
  { id: "import", name: "Import line", color: "#2e7d32", segments: [
      ["scanners", [315, 460], "quarantine", "assign", "anonym", [780, 340], [900, 220], [900, 60], "rpacs"],
      ["cpacs", [435, 60], "quarantine"],
      ["skyra", [70, 400], [70, 460], "scanners"],                             // scanners -> Scanners
      ["force", "scanners"],
      ["quadra", [70, 520], [70, 460], "scanners"],
  ]},
  { id: "migrate", name: "Migrate line (continues on Import line)", color: "#1565c0", segments: [
      ["migrate", [240, 170], [330, 80], [330, 60], "cpacs"],
  ]},
  { id: "attach", name: "Attach line", color: "#6a1b9a", segments: [
      ["yourfiles", "attach", [405, 585], [405, 510], "assign"],                // DICOM
      ["attach", [600, 690], [940, 350], [940, 60], "rpacs"],                              // WSI, PDF/JPG
      ["dicom", [70, 630], [70, 690], "yourfiles"],                            // kinds of files -> Your files
      ["wsi", "yourfiles"],
      ["pdfjpg", [70, 750], [70, 690], "yourfiles"],
  ]},
  { id: "export", name: "Export line", color: "#ef6c00", segments: [
      ["rpacs", [1000, 60], "exports", "cdrobot"],
      ["exports", [1080, 440], "tsd"],
      ["exports", [1000, 600], "download"],
      ["exports", [385, 520], "noassign"],                                     // to cPACS via NoAssign sendTo.php (from below)
      ["exports", [1000, 660], "email"],
  ]},
  { id: "duplicate", name: "Duplicate line (project A -> project B)", color: "#c62828", twoWay: true, segments: [
      ["rpacs", [850, 60], [850, 220], "duplicate"],
  ]},
  { id: "noassign", name: "NoAssign line", color: "#00838f", segments: [
      ["quarantine", [385, 340], "noassign", [385, 60], "cpacs"],
  ]},
  // all 6 modules use the REDCap API (checked in module code 2026-11-27)
  { id: "redcap", name: "REDCap line (metadata)", color: "#757575", dashed: true, twoWay: true, segments: [
      ["assign", [575, 710], "redcap", [890, 520], "exports"],
      ["migrate", [240, 780], "redcap"],                  // left trunk
      ["attach", [300, 780]],                             // joins the left trunk
      ["noassign", [385, 334], [309, 410], [240, 410]],               // parallel to the Import line, joins the left trunk
      ["duplicate", [820, 590]],                          // joins the Exports branch
  ]},
];

// Routes of REDCap messages (envelopes) from each module to REDCap, along the REDCap line
const REDCAP_ROUTES = {
  assign:    ["assign", [575, 710], "redcap"],
  exports:   ["exports", [890, 520], "redcap"],
  duplicate: ["duplicate", [820, 590], "redcap"],
  migrate:   ["migrate", [240, 780], "redcap"],
  attach:    ["attach", [300, 780], "redcap"],
  noassign:  ["noassign", [385, 334], [309, 410], [240, 410], [240, 780], "redcap"],
};

// Station descriptions, shown in the panel under the map when a station is clicked.
// role, in, out, action (user action); REDCap row comes from the station's "redcap" field.
// Source: STATIONS.md; DRAFT, to be verified against module code (TODO.md)
const STATION_DESC = {
  cpacs:      { role: "Hospital clinical image archive.",
                in:   "Migrate request (C-MOVE); studies from NoAssign (also Exports via NoAssign)",
                out:  "Studies sent to Fiona quarantine (C-STORE)" },
  rpacs:      { role: "Research image archive; data visible to project users.",
                in:   "Anonymized studies (Import line); WSI, PDF/JPG (Attach); copies (Duplicate)",
                out:  "Studies for Exports and Duplicate" },
  scanners:   { role: "Scanners at Haukeland University Hospital (Bergen): one MRI, one CT, one PET/CT shown.",
                in:   "Studies from Skyra (MRI), SOMATOM Force (CT), Biograph Vision Quadra (PET/CT)",
                out:  "DICOM studies sent to Fiona quarantine (C-STORE)" },
  skyra:      { role: "Siemens MAGNETOM Skyra MRI scanner, Haukeland (Bergen).",
                out:  "DICOM studies to Fiona (C-STORE)" },
  force:      { role: "Siemens SOMATOM Force CT scanner, Haukeland (Bergen).",
                out:  "DICOM studies to Fiona (C-STORE)" },
  quadra:     { role: "Siemens Biograph Vision Quadra PET/CT scanner, Haukeland (Bergen).",
                out:  "DICOM studies to Fiona (C-STORE)" },
  yourfiles:  { role: "Files on the user's computer.",
                out:  "DICOM zip, WSI, PDF/JPG uploaded via Attach" },
  dicom:      { role: "DICOM files (zip) on the user's computer.",
                out:  "Uploaded via Attach, then Assign" },
  wsi:        { role: "Whole-slide images (pathology) on the user's computer.",
                out:  "Uploaded via Attach to Research PACS" },
  pdfjpg:     { role: "PDF or JPG document on the user's computer.",
                out:  "Uploaded via Attach, added to an existing study in Research PACS" },
  noassign:   { role: "Forwards a study from quarantine to Clinical PACS without a project.",
                in:   "Study waiting in quarantine; ZIP from Exports (sendTo.php)",
                out:  "Pseudonymized study (birth date 19000101) to Clinical PACS",
                action: "Select the study in NoAssign" },
  migrate:    { role: "Requests studies from Clinical PACS.",
                in:   "User request",
                out:  "C-MOVE request to Clinical PACS; the study comes back to quarantine",
                action: "Select studies and request them" },
  quarantine: { role: "Incoming studies wait here until they are assigned.",
                in:   "Studies from Scanners and Clinical PACS",
                out:  "Assign (with project) or NoAssign (without project)" },
  assign:     { role: "The user assigns a study to a project, participant and event.",
                in:   "Studies from quarantine; DICOM zip from Attach",
                out:  "Assigned study to Anonymization",
                action: "Assign: choose project, participant ID and event" },
  anonym:     { role: "Removes or rewrites DICOM tags, replaces UIDs, removes burned-in text.",
                in:   "Assigned study",
                out:  "Anonymized study to Research PACS" },
  duplicate:  { role: "Copies a study from one project to another, with a new PatientID.",
                in:   "Study in the source project (Research PACS)",
                out:  "Copy in the target project (Research PACS)",
                action: "Choose the study and the target project" },
  attach:     { role: "Uploads the user's own files: DICOM zip, WSI, PDF/JPG.",
                in:   "Files from the user's computer",
                out:  "DICOM -> Assign; WSI, PDF/JPG -> Research PACS",
                action: "Choose files and upload (PDF/JPG: log in first)" },
  exports:    { role: "Pseudonymizes and packages data from Research PACS.",
                in:   "Studies from Research PACS",
                out:  "TSD, CD Robot, Download, Email, Clinical PACS (via NoAssign)",
                action: "Select studies and the target" },
  redcap:     { role: "Database: projects, participants, events and study metadata.",
                in:   "Requests from Assign, Attach, NoAssign, Exports, Migrate, Duplicate (REDCap API)",
                out:  "Answers to the modules" },
  tsd:        { role: "University of Oslo secure storage.",
                in:   "Package uploaded by Exports (upload link)" },
  cdrobot:    { role: "Burns study data on a CD.",
                in:   "Package from Exports" },
  download:   { role: "ZIP to the user's computer.",
                in:   "ZIP from Exports",
                action: "Click Download in Exports" },
  email:      { role: "Encrypted 7z archive; link (valid 7 days) and password in two separate emails, hospital addresses only.",
                in:   "ZIP from Exports" },
  safe:       { role: "University of Bergen secure storage. Open question: how does data get there?" },
  hunt:       { role: "NTNU HUNT cloud (sftp). Open question: how does data get there?" },
};
