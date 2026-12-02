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
// Updated: 2026-11-30 - CD Robot next to Clinical PACS, fed by NoAssign sendTo.php (like Clinical PACS)
// Updated: 2026-11-30 - Quarantine, Assign, Anonymization at y=460: Import line straight from Scanners
// Updated: 2026-11-30 - NoAssign lower (y=400); REDCap branch over its name and button;
//          NoAssign -> cPACS (x=391) and Exports -> CD Robot (x=379) side by side, not overlapping
// Updated: 2026-11-30 - REDCap branch under the NoAssign button; ARROW_AT: arrow positions moved
// Updated: 2026-11-30 - Exports -> CD Robot leaves the NoAssign vertical at y=320, goes up at x=215
// Updated: 2026-11-30 - Exports -> cPACS on its own orange line (x=379), not on the NoAssign line
// Updated: 2026-11-30 - CD Robot back on the right (y=320), its line turns back from NoAssign; TSD lower (y=520)
// Updated: 2026-11-30 - NoAssign REDCap branch joins the left trunk at 45 degrees
// Updated: 2026-11-30 - Quarantine closer to Assign (x=495), name below left
// Updated: 2026-11-30 - REDCap line from Anonymization (anonymizeAndSend.py: transfer_date)
// Updated: 2026-11-30 - NoAssign, Quarantine, Assign, Anonymization on one line (y=400), NoAssign and Assign
//          symmetric to Quarantine (135 px); Import line comes into Quarantine from below
// Updated: 2026-11-30 - REDCap -> Exports: 45 degrees into Exports, no longer along the Export line
// Updated: 2026-11-30 - T shape: NoAssign - Quarantine - Assign at y=400, line from Scanners turns up (90 degree arc) into Quarantine
// Updated: 2026-11-30 - Migrate: coupling list, steps in vehicles.js
// Updated: 2026-11-30 - Email between CD Robot and TSD (y=440)
// Updated: 2026-12-01 - TSD, SAFE, HUNT Cloud as one station "Secure platforms" (id "tsd")
// Updated: 2026-12-01 - Anonymization at x=760, its REDCap branch joins the Exports branch at 45 degrees; Export line arrow at x=600
// Updated: 2026-12-01 - Quarantine bigger (r: 16, map.js)
// Updated: 2026-12-01 - Migrate line: own track for the study, parallel to the Assign line
// Updated: 2026-12-02 - ANON_TYPES: two types of anonymization, circles at Anonymization, NoAssign, Attach (field anon)
// Updated: 2026-12-02 - "Anonymization" labels at the NoAssign and Attach circles (labelAt); Assign name lower (above, y=376)
// Updated: 2026-12-02 - Migrate study: cPACS -> Quarantine -> own Anonymization (anonym_migrate, y=290) -> rPACS, not through Assign
// Updated: 2026-12-02 - REDCap lines from Assign and NoAssign straight, without bends
// Updated: 2026-12-02 - Quarantine as a parking lot (PARKING, 6 slots)
// Source: STATIONS.md
// Kept as .js (not .json): browsers block loading .json from file://

// Two types of anonymization (checked in Fiona code 2026-12-02), drawn as filled circles next to the stations (field anon)
// meta: DICOM tags, always (/home/processing/bin/anonymize; PDF/JPG: tags made from scratch by img2dcm)
// image: pixels, only if needed (rewritepixel: burned-in text; wsi-anon: WSI label and macro image)
const ANON_TYPES = {
  meta:  { color: "#d6336c", r: 9, name: "anonymization: metadata (DICOM tags), always" },
  image: { color: "#fab005", r: 6, name: "anonymization: image (burned-in text, WSI label), if needed" },
};

// Quarantine as a parking lot: x, y = top left corner, w x h px, cols x rows slots, pad = border inside the lot.
// map.js draws it under the vehicles (parkingSlots() = slot centres); vehicles.js parks the vehicles in its slots
const PARKING = { station: "quarantine", x: 455, y: 378, w: 130, h: 84, cols: 2, rows: 3, pad: 4 };

// Fiona zone (light background box)
const FIONA_ZONE = { x: 200, y: 200, w: 860, h: 580 };

// type: external | module | step | open (open = not connected yet, see STATIONS.md)
// label: where the name is drawn: above | below | left | right | aboveleft | aboveright | belowleft | belowright
//        overbutton = above the source button on the left (button width 110)
// big: true = large system, drawn as a big "main station" with the name inside
// anon: { x, y, dir, types, replace } = anonymization circles (ANON_TYPES) on the route, where the data are anonymized;
//       first circle at (x, y), the next one: dir "h" = to the right, "v" = up (default "h");
//       replace: true = the circles are the station itself (no white circle)
//       labelAt: [x, y] = start of the "Anonymization" label (left end of the text)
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
  { id: "noassign",   name: "NoAssign",          type: "module", line: "noassign",   x: 385,  y: 400, label: "overbuttonlow",
    anon: { x: 391, y: 379, dir: "v", types: ["meta", "image"], labelAt: [403, 376] },   // touching NoAssign, on the route to cPACS; workflowFionaAnalyzer.php:283 rewritepixel, :299 anonymize
    redcap: "NoAssign <-> REDCap: quarantine records read, status saved" },
  { id: "migrate",    name: "Migrate",           type: "module", line: "migrate",   x: 240,  y: 250, label: "rightup",
    redcap: "Migrate <-> REDCap: coupling list searched" },     // steps: vehicles.js MIGRATE
  { id: "quarantine", name: "Quarantine",        type: "step",     x: 520,  y: 400, parking: true, label: "belowparking",   // drawn as PARKING
    log: "received, stored in quarantine" },
  { id: "assign",     name: "Assign",            type: "module", line: "import",   x: 655,  y: 400, label: "above",
    log: "assigned to project, participant and event",
    redcap: "Assign <-> REDCap: project, participant and event saved" },
  { id: "anonym",     name: "Anonymization",     type: "step",     x: 760,  y: 400, label: "above",     // steps: vehicles.js ANONYM
    anon: { x: 751, y: 400, types: ["meta", "image"], replace: true } },   // anonymizeAndSend.py: anonymize, rewritepixel
  // Migrate studies: Quarantine -> anonymizeAndSend.py -> rPACS, not through Assign (populateIncoming.py assigns them)
  { id: "anonym_migrate", name: "Anonymization", type: "step", x: 620, y: 290, label: "above",
    anon: { x: 611, y: 290, types: ["meta", "image"], replace: true } },
  { id: "duplicate",  name: "Duplicate",         type: "module", line: "duplicate",   x: 820,  y: 250, label: "overbutton",
    redcap: "Duplicate <-> REDCap: target project participant read" },
  { id: "attach",     name: "Attach",            type: "module", line: "attach",   x: 300,  y: 690, label: "belowright",
    anon: { x: 322, y: 690, types: ["meta", "image"], labelAt: [345, 676] },          // touching Attach, on the WSI, PDF/JPG route; process_tiff.sh:225 wsi-anon, :323 anonymize; attachPDFToStudy.php:179
    redcap: "Attach <-> REDCap: project and study records read, saved" },
  { id: "exports",    name: "Exports",           type: "module", line: "export",   x: 1000, y: 520, label: "abovelefthigh",
    redcap: "Exports <-> REDCap: project and participant IDs read" },
  // bottom edge of Fiona
  { id: "redcap",     name: "REDCap",            type: "module",   big: true, x: 630, y: 780 },
  // outside, right (targets)
  // CD Robot gets ZIPs from Exports via NoAssign sendTo.php; its line turns back to the right side
  { id: "cdrobot",    name: "CD Robot",          type: "external", x: 1245, y: 320, label: "right" },
  { id: "tsd",        name: "Secure platforms",  type: "external", x: 1245, y: 520, label: "right" },   // TSD, SAFE, HUNT Cloud
  { id: "download",   name: "Download",          type: "external", x: 1245, y: 600, label: "right" },
  { id: "email",      name: "Email",             type: "external", x: 1245, y: 440, label: "right" },
];

// Each line has one or more segments. A point is a station id or [x, y] (a bend).
// twoWay: true = data goes both ways, no direction arrows
const LINES = [
  { id: "import", name: "Assign line", color: "#2e7d32", segments: [
      ["scanners", [520, 460], "quarantine", "assign", "anonym", [840, 400], [900, 340], [900, 60], "rpacs"],
      ["cpacs", [520, 60], "quarantine"],
      ["skyra", [70, 400], [70, 460], "scanners"],                             // scanners -> Scanners
      ["force", "scanners"],
      ["quadra", [70, 520], [70, 460], "scanners"],
  ]},
  { id: "migrate", name: "Migrate line", color: "#1565c0", segments: [
      ["migrate", [240, 170], [330, 80], [330, 60], "cpacs"],                 // request (token)
      // the study: cPACS -> Quarantine (down at x=508, back up at x=532) -> own Anonymization (y=290, over the orange line) -> rPACS
      [{ at: "cpacs", xy: [380, 48] }, [508, 48], { at: "quarantine", xy: [508, 388] }, [532, 388], [532, 290],
       "anonym_migrate", [888, 290], { at: "rpacs", xy: [888, 60] }],
  ]},
  { id: "attach", name: "Attach line", color: "#6a1b9a", segments: [
      ["yourfiles", "attach", [405, 585], [470, 585], "assign"],                // DICOM
      ["attach", [600, 690], [940, 350], [940, 60], "rpacs"],                              // WSI, PDF/JPG
      ["dicom", [70, 630], [70, 690], "yourfiles"],                            // kinds of files -> Your files
      ["wsi", "yourfiles"],
      ["pdfjpg", [70, 750], [70, 690], "yourfiles"],
  ]},
  { id: "export", name: "Export line", color: "#ef6c00", segments: [
      ["rpacs", [1000, 60], "exports"],
      ["exports", "tsd"],
      ["exports", [1000, 600], "download"],
      ["exports", [385, 520], "noassign"],                                     // to cPACS via NoAssign sendTo.php (from below)
      ["exports", [1080, 440], "email"],
      ["noassign", [379, 388], [379, 320], "cdrobot"],                         // Exports ZIP -> NoAssign sendTo.php -> back right to CD Robot
      ["noassign", [379, 388], [379, 60], "cpacs"],                            // Exports ZIP -> NoAssign sendTo.php -> cPACS
  ]},
  { id: "duplicate", name: "Duplicate line (project A -> project B)", color: "#c62828", twoWay: true, segments: [
      ["rpacs", [850, 60], [850, 220], "duplicate"],
  ]},
  { id: "noassign", name: "NoAssign line", color: "#00838f", segments: [
      ["quarantine", "noassign", [391, 388], [391, 60], "cpacs"],
  ]},
  // all 6 modules use the REDCap API (checked in module code 2026-11-27)
  { id: "redcap", name: "REDCap line (metadata)", color: "#757575", dashed: true, twoWay: true, segments: [
      ["assign", [655, 780]],                             // straight down into the REDCap box
      ["redcap", [740, 780], "exports"],                  // to Exports at 45 degrees, not along the Export line
      ["migrate", [240, 780], "redcap"],                  // left trunk
      ["attach", [300, 780]],                             // joins the left trunk
      ["noassign", [240, 600]],                           // straight, joins the left trunk
      ["duplicate", [820, 700]],                          // joins the Exports branch
      ["anonym", [760, 760]],                             // anonymizeAndSend.py writes transfer_date; joins the Exports branch
  ]},
];

// Arrow position on a straight piece "x1,y1>x2,y2" (0 = start, 1 = end), when the middle is a bad place
const ARROW_AT = {
  "240,170>330,80": 0.25,   // Migrate diagonal: lower, away from the CD Robot line
  "1000,520>385,520": [0.25, 0.65],   // Exports -> NoAssign: second arrow at x=600
};

// Routes of REDCap messages (envelopes) from each module to REDCap, along the REDCap line
const REDCAP_ROUTES = {
  assign:    ["assign", [655, 780]],
  exports:   ["exports", [740, 780], "redcap"],
  duplicate: ["duplicate", [820, 700], [740, 780], "redcap"],
  anonym:    ["anonym", [760, 760], [740, 780], "redcap"],
  migrate:   ["migrate", [240, 780], "redcap"],
  attach:    ["attach", [300, 780], "redcap"],
  noassign:  ["noassign", [240, 600], [240, 780], "redcap"],
};

// Station descriptions, shown in the panel under the map when a station is clicked.
// role, in, out, action (user action); REDCap row comes from the station's "redcap" field.
// Source: STATIONS.md; DRAFT, to be verified against module code (TODO.md)
const STATION_DESC = {
  cpacs:      { role: "Hospital clinical image archive.",
                in:   "Migrate request (C-MOVE); studies from NoAssign (also Exports via NoAssign)",
                out:  "Studies sent to Fiona quarantine (C-STORE)" },
  rpacs:      { role: "Research image archive; data visible to project users.",
                in:   "Anonymized studies (Assign line); WSI, PDF/JPG (Attach); copies (Duplicate)",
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
                out:  "Pseudonymized study (birth date 19000101) to Clinical PACS; Exports ZIP to Clinical PACS or CD Robot",
                action: "Select the study in NoAssign" },
  migrate:    { role: "Copies studies from Clinical PACS for entries in a coupling list (uploaded in Assign first).",
                in:   "Coupling list (REDCap)",
                out:  "C-MOVE request to Clinical PACS; the study comes to quarantine and is assigned automatically (populateIncoming.py)",
                action: "Upload the coupling list (csv) in Assign first; then search it, validate in Clinical PACS, start moving (keep the page open)" },
  quarantine: { role: "Incoming studies wait here until they are assigned.",
                in:   "Studies from Scanners and Clinical PACS",
                out:  "Assign (with project) or NoAssign (without project)" },
  assign:     { role: "The user assigns a study to a project, participant and event.",
                in:   "Studies from quarantine; DICOM zip from Attach",
                out:  "Assigned study to Anonymization",
                action: "Assign: choose project, participant ID and event" },
  anonym_migrate: { role: "Anonymization of studies moved by Migrate (anonymizeAndSend.py), the same as for Assign.",
                in:   "Study from quarantine, assigned automatically by the coupling list (populateIncoming.py)",
                out:  "Anonymized study to Research PACS" },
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
  exports:    { role: "Pseudonymizes and packages data from Research PACS. Formats: DICOM (Research PACS format) or NIfTI; project variants (RAM-MS, Transpara, Siemens spectroscopy) are DICOM.",
                in:   "Studies from Research PACS",
                out:  "Secure platforms (TSD, SAFE, HUNT Cloud), Download, Email; Clinical PACS and CD Robot via NoAssign",
                action: "Select studies and the target" },
  redcap:     { role: "Database: projects, participants, events and study metadata.",
                in:   "Requests from Assign, Attach, NoAssign, Exports, Migrate, Duplicate (REDCap API)",
                out:  "Answers to the modules" },
  tsd:        { role: "Secure platforms for sensitive research data: TSD (University of Oslo), SAFE (University of Bergen), HUNT Cloud (NTNU).",
                in:   "Package uploaded by Exports to the chosen platform",
                action: "In Exports: Send to..., then choose the platform" },
  cdrobot:    { role: "Burns study data on a CD.",
                in:   "ZIP from Exports via NoAssign (sendTo.php)" },
  download:   { role: "ZIP to the user's computer.",
                in:   "ZIP from Exports",
                action: "Click Download in Exports" },
  email:      { role: "Encrypted 7z archive; link (valid 7 days) and password in two separate emails, hospital addresses only.",
                in:   "ZIP from Exports" },
};
