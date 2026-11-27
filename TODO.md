# Fiona Metro-Style Simulation - TODO

Created: 2026-11-27
Updated: 2026-11-27
Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low

## To do

- [x] REDCap: checked in module code, line to all 6 modules
- [x] REDCap envelopes ✉ on the REDCap line
- [ ] Click on station -> description (VISION 7): panel between map and board; name, role, in -> out, user action, REDCap; `desc` in stations.js
- [ ] Real log texts instead of examples (stations.js: log, redcap)
- [ ] Check how each block really works in the code
- [ ] Scanners: real MRI scanner names in Bergen as DICOM sources
- [ ] Exports: queue with delay (download + packaging)
- [ ] Exports: simulate sending (CD burning, upload to Oslo/TSD, email, ...)

## To consider

- [ ] SAFE, HUNT cloud: how does data get there?
- [ ] Apply, User, Trace: stations or not?
- [ ] NoAssign takes the first study from the Assign queue
- [ ] Attach: Log in also for DICOM and WSI
- [ ] Vehicles on the road keep distance
- [ ] Zoom: detailed simulation of each module
- [ ] Game with points: start with Scanners, unlock next functions (Export, Migrate, ...)

## Done

- [x] VISION.md, STATIONS.md, SOURCES.md
- [x] Static map, rounded corners, direction arrows
- [x] Sources: Scanners, Migrate, Your files (DICOM, WSI, PDF/JPG), NoAssign, Duplicate, Exports
- [x] Queues (Assign, Log in), log board with scrollbar, Reset
- [x] REDCap messages on the log board (examples)
