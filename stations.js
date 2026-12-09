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
// Updated: 2026-12-02 - new layout left -> right: cPACS top left, rPACS top right, Exports fan on the right
// Updated: 2026-12-02 - cPACS and rPACS bigger (170 x 70, 18 px); two arrows near (400, 430) apart (ARROW_AT)
// Updated: 2026-12-02 - cPACS and rPACS taller upwards (up: 30); arrows moved off the crossings (ARROW_AT)
// Updated: 2026-12-02 - Migrate name to the right; Duplicate and the Migrate band (y=260) lower
// Updated: 2026-12-02 - "Email" -> "Email link": data are downloaded via the link, not sent by email
// Updated: 2026-12-02 - Anonymization band around Fiona (ANON_BAND): all anonymization in the band; Fiona +40/+60, more room outside
// Updated: 2026-12-02 - Clinical PACS, its Send button and CD Robot left, aligned with the other source buttons
// Updated: 2026-12-04 - REDCap station shown as "CDMS" with caption "(REDCap / Clara)" (sub)
// Updated: 2026-12-04 - legend: "CDMS line (metadata)", with the CDMS full name
// Updated: 2026-12-04 - STATION_DESC: CDMS instead of REDCap, full name in the CDMS description
// Updated: 2026-12-04 - board messages: "<-> CDMS:" instead of "<-> REDCap:"
// Updated: 2026-12-07 - Fiona zone 20 px wider to the right (Export button inside); Pseudonymization (Exports) in the band x=1400
// Updated: 2026-12-07 - NoAssign (y=390) and the main row (Scanners, Quarantine, Assign: y=530) 40 px lower: NoAssign apart from Migrate
// Updated: 2026-12-07 - Access control (AC.php): building "access" (type building) and field access (padlock) at modules with login
// Updated: 2026-12-07 - STATION_DESC access: text for end users
// Updated: 2026-12-08 - field access: text for end users (permission names from the code in comments)
// Updated: 2026-12-08 - Migrate access: "needs the Migrate right" (as given by the admin); code comment: checked but not used
// Updated: 2026-12-09 - TASKS: tasks on the main map (active stations and lines, the rest greyed out); first: Add new data to a project
// Updated: 2026-12-09 - TASKS: Add a new user (admin): Access control and the modules with a padlock
// Updated: 2026-12-09 - admin corner bottom right: Access control moved there, new buildings User (admin) and Apply
// Source: STATIONS.md
// Kept as .js (not .json): browsers block loading .json from file://

// Two types of anonymization (checked in Fiona code 2026-12-02), drawn as filled circles next to the stations (field anon)
// meta: DICOM tags, always (/home/processing/bin/anonymize; PDF/JPG: tags made from scratch by img2dcm)
// image: pixels, only if needed (rewritepixel: burned-in text; wsi-anon: WSI label and macro image)
const ANON_TYPES = {
  meta:  { color: "#d6336c", r: 9, name: "anonymization: metadata (DICOM tags), always; alone: pseudonymization (Exports)" },
  image: { color: "#fab005", r: 6, name: "anonymization: image (burned-in text, WSI label), if needed" },
};

// Quarantine as a parking lot: x, y = top left corner, w x h px, cols x rows slots, pad = border inside the lot.
// map.js draws it under the vehicles (parkingSlots() = slot centres); vehicles.js parks the vehicles in its slots
const PARKING = { station: "quarantine", x: 503, y: 482, w: 194, h: 96, cols: 3, rows: 4, pad: 4 };   // 12 slots 62 x 22

// Fiona zone (light background box)
// Layout left -> right (2026-12-02): sources on the left (Clinical PACS top left), Fiona in the middle,
// Research PACS top right and the Exports targets on the right
const FIONA_ZONE = { x: 360, y: 210, w: 1010, h: 760 };   // w: room for the Export button (vehicles.js)

// Anonymization band around Fiona (map.js 0c): all data leave Fiona through it, the anonymization circles are in it.
// gap, width: px from the Fiona zone; gaps: [x, y, w, h] = openings for incoming data that are not anonymized
const ANON_BAND = { gap: 10, width: 40, gaps: [
  [300, 510, 60, 40],    // Scanners -> Quarantine
  [300, 770, 60, 40],    // Your files -> Attach
  [570, 150, 60, 60],    // Clinical PACS -> Quarantine (green, blue)
]};

// type: external | module | step | open (open = not connected yet, see STATIONS.md)
// label: where the name is drawn: above | below | left | right | aboveleft | aboveright | belowleft | belowright (none: no name)
//        overbutton = above the source button on the left (button width 110)
// big: true = large system, drawn as a big "main station" with the name inside; w, h, font = own size (default 124 x 44, 14 px); up = taller upwards only
// anon: { x, y, dir, types, replace } = anonymization circles (ANON_TYPES) on the route, where the data are anonymized;
//       first circle at (x, y), the next one: dir "h" = to the right, "l" = to the left, "v" = up (default "h");
//       replace: true = the circles are the station itself (no white circle)
// line: the name is drawn in the colour of this line
// log: text shown on the log board when a vehicle passes (EXAMPLE texts, not real Fiona logs yet)
// redcap: message to/from REDCap when a vehicle passes; shown on the board as a REDCap entry (EXAMPLE texts)
// access: login required (AC.php check_logged) and the permission checked (check_permission); drawn as a padlock,
//         text for end users shown in the "Access" row of the station panel,
//         lock: [dx, dy] = padlock position from the station centre (default [-22, -18])
// type building: not on a line (Access control, User, Apply), drawn as a box with an icon (default padlock) and the name inside
const STATIONS = [
  // outside, left (sources): Clinical PACS top left, under it CD Robot (fed by NoAssign sendTo.php)
  { id: "cpacs",      name: "Clinical PACS",     type: "external", big: true, x: 83, y: 80, w: 170, h: 70, up: 30, font: 18,
    log: "sent to Fiona (C-STORE)" },
  { id: "cdrobot",    name: "CD Robot",          type: "external", x: 90, y: 220, label: "left" },
  { id: "scanners",   name: "Scanners",          type: "external", x: 210, y: 530, label: "belowright" },
  // Scanners at Haukeland (Bergen), names from DICOM headers (StationName HBEHUS..., ManufacturerModelName)
  { id: "skyra",      name: "MRI",               type: "external", x: 130, y: 470, label: "overbutton",
    board: "MRI Scanner <Skyra>", log: "sent to Fiona (C-STORE)" },
  { id: "force",      name: "CT",                type: "external", x: 130, y: 530, label: "overbutton",
    board: "CT Scanner <SOMATOM Force>", log: "sent to Fiona (C-STORE)" },
  { id: "quadra",     name: "PET",               type: "external", x: 130, y: 590, label: "overbutton",
    board: "PET/CT Scanner <Vision Quadra>", log: "sent to Fiona (C-STORE)" },
  { id: "yourfiles",  name: "Your files",        type: "external", x: 210, y: 790, label: "belowright" },
  // kinds of files uploaded via Attach
  { id: "dicom",      name: "DICOM",             type: "external", x: 130, y: 730, label: "overbutton" },
  { id: "wsi",        name: "WSI",               type: "external", x: 130, y: 790, label: "overbutton" },
  { id: "pdfjpg",     name: "PDF/JPG",           type: "external", x: 130, y: 850, label: "overbutton" },
  // inside Fiona, left part
  { id: "migrate",    name: "Migrate",           type: "module", line: "migrate",   x: 460, y: 250, label: "right",
    access: "Log in. Your account needs the Migrate right.",
    // permission Migrate checked but not used (Migrate/index.php:23-27: $allowed, role never read);
    // php/queryClinicalPACS.php:12, moveFromClinicalPACS.php:12: login only; valuesFromCouplingList.php, testQueue.php: no check
    redcap: "Migrate <-> CDMS: coupling list searched" },     // steps: vehicles.js MIGRATE
  { id: "noassign",   name: "NoAssign",          type: "module", line: "noassign",  x: 440, y: 390, label: "above",
    access: "Log in. Your account needs the Export right.", lock: [56, -22],   // lock right of the name; permission Export; NoAssign/index.php:18-22
    redcap: "NoAssign <-> CDMS: quarantine records read, status saved" },
  { id: "quarantine", name: "Quarantine",        type: "step",     x: 600, y: 530, parking: true, label: "belowparking",   // drawn as PARKING
    log: "received, stored in quarantine" },
  { id: "attach",     name: "Attach",            type: "module", line: "attach",    x: 470, y: 790, label: "belowright",
    access: "The page opens without login. To add PDF/JPG files: log in, your account needs the Attach right.",   // permission Attach (PDF/JPG only); Attach/index.php:22-31, php/attachPDFToStudy.php:13-15
    redcap: "Attach <-> CDMS: project and study records read, saved" },
  // inside Fiona, main flow (y=530) and the Migrate band (y=320)
  { id: "assign",     name: "Assign",            type: "module", line: "import",    x: 840, y: 530, label: "above",
    log: "assigned to project, participant and event",
    redcap: "Assign <-> CDMS: project, participant and event saved" },
  // inside Fiona, right part
  { id: "duplicate",  name: "Duplicate",         type: "module", line: "duplicate", x: 1040, y: 270, label: "overbutton",
    access: "Log in. To open the page: the Duplicate right. To copy studies: the Export right.", lock: [24, -16],   // permissions Duplicate (page), Export (actions); Duplicate/index.php:16-23, process.php:7
    redcap: "Duplicate <-> CDMS: target project participant read" },
  { id: "exports",    name: "Exports",           type: "module", line: "export",    x: 1250, y: 630, label: "aboveright",
    access: "Log in. Your account needs the Export right. To send to a secure platform (TSD): rights for that project in TSD. To download: rights for that project.",
    // permissions Export; TSD_EXPORT_<project> (Secure platforms); Export and Project<project> (download); Exports/index.php:16-23, php/appendToDownloadList.php:96, php/downloadZipFile.php:30
    redcap: "Exports <-> CDMS: project and participant IDs read" },
  // bottom edge of Fiona
  { id: "redcap",     name: "CDMS", sub: "(REDCap / Clara)", type: "module", big: true, h: 24, up: 32, x: 840, y: 950 },   // box y 906-962: small gap above the Fiona zone bottom (970)
  // Anonymization band (ANON_BAND): all outgoing data are anonymized here (checked in Fiona code 2026-12-02)
  { id: "anonym",     name: "Anonymization",     type: "step", x: 1190, y: 183,     // steps: vehicles.js ANONYM
    anon: { x: 1190, y: 190, dir: "v", types: ["meta", "image"], replace: true } },   // anonymizeAndSend.py: anonymize, rewritepixel
  // Migrate studies: Quarantine -> anonymizeAndSend.py -> rPACS, not through Assign (populateIncoming.py assigns them)
  { id: "anonym_migrate", name: "Anonymization", type: "step", x: 1170, y: 183,
    anon: { x: 1170, y: 190, dir: "v", types: ["meta", "image"], replace: true } },
  { id: "anonym_attach", name: "Anonymization (Attach)", type: "step", x: 1210, y: 183,   // process_tiff.sh:225 wsi-anon, :323 anonymize; attachPDFToStudy.php:179
    anon: { x: 1210, y: 190, dir: "v", types: ["meta", "image"], replace: true } },
  { id: "anonym_noassign", name: "Anonymization (NoAssign)", type: "step", x: 330, y: 390,   // workflowFionaAnalyzer.php:283 rewritepixel, :299 anonymize
    anon: { x: 338, y: 390, dir: "l", types: ["meta", "image"], replace: true } },
  { id: "anonym_exports", name: "Pseudonymization (Exports)", type: "step", x: 1400, y: 630,   // createZipFileCmd.php:463-652 dcmodify
    anon: { x: 1400, y: 630, types: ["meta"], replace: true },
    log: "leaves Fiona pseudonymized (PatientID, PatientName, AccessionNumber rewritten)" },
  { id: "anonym_exports_left", name: "Pseudonymization (Exports)", type: "step", x: 330, y: 410,
    anon: { x: 330, y: 410, types: ["meta"], replace: true },
    log: "leaves Fiona pseudonymized (PatientID, PatientName, AccessionNumber rewritten)" },
  // outside, top right and right (targets)
  { id: "rpacs",      name: "Research PACS",     type: "external", big: true, x: 1220, y: 80, w: 170, h: 70, up: 30, font: 18,
    log: "stored in Research PACS" },
  { id: "tsd",        name: "Secure platforms",  type: "external", x: 1580, y: 550, label: "right" },   // TSD, SAFE, HUNT Cloud
  { id: "email",      name: "Email link",        type: "external", x: 1580, y: 630, label: "right" },
  { id: "download",   name: "Download",          type: "external", x: 1580, y: 710, label: "right" },
  // Access control (AC.php): not on a line; padlocks (field access) at the modules that need a login
  // bottom right: admin corner (not on a line): Access control, User (admin.php), Apply (request for an account)
  { id: "access",     name: "Access control",    type: "building", x: 1600, y: 850, w: 150, h: 40 },
  { id: "user",       name: "User (admin)",      type: "building", x: 1520, y: 930, w: 150, h: 40, icon: "👤" },   // User/admin.php: role admin
  { id: "apply",      name: "Apply",             type: "building", x: 1690, y: 930, w: 120, h: 40, icon: "📝" },   // Apply/access_exists.php: no login
];

// Each line has one or more segments. A point is a station id, [x, y] (a bend) or { at: station, xy: [x, y] }
// (passes the station on a parallel track). vehicles.js uses the segments by their index: keep the order.
// twoWay: true = data goes both ways, no direction arrows; sharp: true = bends without arcs
const LINES = [
  { id: "import", name: "Assign line", color: "#2e7d32", segments: [
      ["scanners", "quarantine", "assign", [1150, 530], [1190, 490], "anonym", { at: "rpacs", xy: [1190, 80] }],
      ["cpacs", [588, 80], { at: "quarantine", xy: [588, 530] }],                // cPACS -> Fiona directly
      ["skyra", [165, 470], [165, 530], "scanners"],                            // scanners -> Scanners
      ["force", "scanners"],
      ["quadra", [165, 590], [165, 530], "scanners"],
  ]},
  { id: "migrate", name: "Migrate line", color: "#1565c0", segments: [
      ["migrate", [460, 92], { at: "cpacs", xy: [83, 92] }],                   // request (token)
      // the study: cPACS -> Quarantine (down at x=612, out at x=636) -> y=320 -> Anonymization in the band -> rPACS
      [{ at: "cpacs", xy: [83, 68] }, [612, 68], { at: "quarantine", xy: [612, 530] }, [636, 530], [636, 320],
       [1170, 320], "anonym_migrate", { at: "rpacs", xy: [1170, 80] }],
  ]},
  { id: "attach", name: "Attach line", color: "#6a1b9a", segments: [
      ["yourfiles", "attach", [470, 710], [800, 710], [800, 570], "assign"],    // DICOM
      ["attach", [1210, 790], "anonym_attach", { at: "rpacs", xy: [1210, 80] }],  // WSI, PDF/JPG
      ["dicom", [165, 730], [165, 790], "yourfiles"],                           // kinds of files -> Your files
      ["wsi", "yourfiles"],
      ["pdfjpg", [165, 850], [165, 790], "yourfiles"],
  ]},
  { id: "export", name: "Export line", color: "#ef6c00", segments: [
      [{ at: "rpacs", xy: [1250, 80] }, "exports"],                             // 0: rPACS -> Exports
      ["exports", "anonym_exports", [1450, 630], [1450, 550], "tsd"],           // 1: Secure platforms
      ["exports", "anonym_exports", [1450, 630], [1450, 710], "download"],      // 2: Download
      ["exports", [440, 630], "noassign"],                                      // 3: to NoAssign sendTo.php (from below)
      ["exports", "anonym_exports", "email"],                                   // 4: Email link
      ["noassign", [420, 410], "anonym_exports_left", [138, 410], [138, 220], "cdrobot"],              // 5: NoAssign sendTo.php -> CD Robot
      ["noassign", [420, 410], "anonym_exports_left", [138, 410], { at: "cpacs", xy: [138, 80] }],     // 6: NoAssign sendTo.php -> cPACS
  ]},
  { id: "duplicate", name: "Duplicate line (project A -> project B)", color: "#c62828", twoWay: true, segments: [
      [{ at: "rpacs", xy: [1220, 68] }, [1040, 68], "duplicate"],
  ]},
  { id: "noassign", name: "NoAssign line", color: "#00838f", segments: [
      [{ at: "quarantine", xy: [560, 530] }, [560, 390], "noassign", "anonym_noassign", [150, 390], { at: "cpacs", xy: [150, 80] }],
  ]},
  // all 6 modules use the REDCap API (checked in module code 2026-11-27); straight pieces, bus at y=950
  { id: "redcap", name: "CDMS: Clinical Data Management System (REDCap or Clara) line (metadata)", color: "#757575", dashed: true, twoWay: true, sharp: true, segments: [
      [[380, 950], [1250, 950]],                          // bus into the REDCap box
      ["assign", [840, 950]],
      ["anonym", [1190, 212], [1120, 212], [1120, 950]],  // anonymizeAndSend.py writes transfer_date; left of the Migrate track
      ["duplicate", [1040, 950]],
      ["exports", [1250, 950]],
      ["attach", [470, 950]],
      ["migrate", [380, 250], [380, 950]],                // left trunk
      ["noassign", [380, 450]],                           // joins the left trunk at 45 degrees
  ]},
];

// Arrow position on a straight piece "x1,y1>x2,y2" (0 = start, 1 = end), when the middle is a bad place
const ARROW_AT = {
  "210,530>600,530": 0.2,    // Scanners -> Quarantine: before the band
  "440,630>440,390": 0.35,   // Exports -> NoAssign: under the green line
  "800,710>800,570": 0.25,   // DICOM -> Assign: under the orange line
  "1250,630>440,630": [0.2, 0.42, 0.75],   // Exports -> NoAssign: away from the REDCap drops and purple lines
  "1210,790>1210,183": [0.1, 0.55],        // WSI, PDF/JPG -> band: away from the orange line
  "210,790>470,790": 0.2,    // Your files -> Attach: before the band
  "470,790>1210,790": [0.15, 0.45, 0.85],  // WSI, PDF/JPG: away from the REDCap drops
  "440,390>330,390": 0.25,   // NoAssign -> band: right of the REDCap trunk
  "420,410>330,410": 0.2,    // Exports via NoAssign -> band: right of the REDCap trunk
  "460,250>460,92": 0.7,     // Migrate request: over the band
};

// Tasks on the main map (menu "Task", map.js 4c): only the stations and lines that take part stay in colour,
// the rest is greyed out. stations: station ids; lines: line id -> true (all segments) or a list of segment indexes;
// vehicles: false = no data flow, all start buttons greyed out (vehicles.js taskHas)
const TASKS = [
  { id: "adddata", name: "Add new data to a project",
    stations: ["skyra", "force", "quadra", "scanners", "cpacs", "yourfiles", "dicom", "wsi", "pdfjpg",
               "migrate", "quarantine", "assign", "attach", "anonym", "anonym_migrate", "anonym_attach", "redcap", "rpacs"],
    lines: { import: true, migrate: true, attach: true,
             redcap: [0, 1, 2, 5, 6] } },   // CDMS: bus, Assign, Anonymization, Attach, Migrate
  // admin: User/admin.php -> getUser.php -> AC.php addUser() (passwords.json, email "Set new password"), addRoleToUser();
  // user: Apply (request), User/setPassword.php, then logs in; the permissions open the modules with a padlock
  { id: "adduser", name: "Add a new user (admin)",
    stations: ["apply", "user", "access", "migrate", "noassign", "attach", "duplicate", "exports"],
    lines: {}, vehicles: false },   // no data flow: all start buttons greyed out
];

// Routes of REDCap messages (envelopes) from each module to REDCap, along the REDCap line
const REDCAP_ROUTES = {
  assign:    ["assign", [840, 950]],
  exports:   ["exports", [1250, 950], "redcap"],
  duplicate: ["duplicate", [1040, 950], "redcap"],
  anonym:    ["anonym", [1190, 212], [1120, 212], [1120, 950], "redcap"],
  migrate:   ["migrate", [380, 250], [380, 950], "redcap"],
  attach:    ["attach", [470, 950], "redcap"],
  noassign:  ["noassign", [380, 450], [380, 950], "redcap"],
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
                in:   "Coupling list (CDMS)",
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
  anonym_attach:   { role: "Anonymization of WSI (wsi-anon, or DICOM + anonymize) and PDF/JPG (new DICOM with project tags only) from Attach.",
                in:   "WSI, PDF/JPG from Attach",
                out:  "Anonymized files to Research PACS" },
  anonym_noassign: { role: "Anonymization in NoAssign (workflowFionaAnalyzer.php: rewritepixel if needed, anonymize).",
                in:   "Study taken from quarantine by NoAssign",
                out:  "Anonymized study (birth date 19000101) to Clinical PACS" },
  anonym_exports:  { role: "Exports pseudonymizes the data (dcmodify: PatientID, PatientName, AccessionNumber); data from Research PACS are already anonymized.",
                in:   "ZIP / 7z from Exports",
                out:  "Secure platforms, Email link, Download" },
  anonym_exports_left: { role: "Exports pseudonymizes the data (dcmodify: PatientID, PatientName, AccessionNumber); data from Research PACS are already anonymized.",
                in:   "DICOM files from Exports, unzipped by NoAssign sendTo.php",
                out:  "Clinical PACS, CD Robot" },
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
                out:  "Secure platforms (TSD, SAFE, HUNT Cloud), Download, Email link; Clinical PACS and CD Robot via NoAssign",
                action: "Select studies and the target" },
  redcap:     { role: "Clinical Data Management System (CDMS: REDCap or Clara). Database: projects, participants, events and study metadata.",
                in:   "Requests from Assign, Attach, NoAssign, Exports, Migrate, Duplicate (CDMS API)",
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
  access:     { role: "Fiona checks who you are and what you may do. Modules with a padlock need a login and access rights. Failed attempts are saved in a security log.",
                in:   "User name and password (login page)",
                out:  "The module opens, or the login page, or a 'no access' message",
                action: "Log in. Without access, ask the project owner or the Fiona admin." },
  user:       { role: "Admin page of Fiona (User/admin.php, role admin): creates user accounts, gives roles and permissions.",
                in:   "Request for an account (Apply, email)",
                out:  "New account in Access control; email to the new user with a one-time link to set the password",
                action: "Admin: Create user, then add a role to the user" },
  apply:      { role: "Request for an account and access to a project (Apply, no login). Fiona saves nothing: emails go to the PI, to you and to the admin.",
                in:   "Your name, email, project, PI",
                out:  "Emails: User access request",
                action: "Fill in the form and send it" },
};
