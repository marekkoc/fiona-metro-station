# Fiona Metro-Style Simulation - TODO

Created: 2026-11-27
Updated: 2026-11-30
Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low

## To do

- [ ] Verify vs module code, each module separately: data flow order, real log texts and order, REDCap entries, station descriptions (STATION_DESC); update
- [ ] Scanners: real MRI scanner names in Bergen as DICOM sources
- [ ] Exports: simulate sending (CD burning, upload to Oslo/TSD, email, ...)

## To consider

- [ ] SAFE, HUNT cloud: how does data get there?
- [ ] Apply, User, Trace: stations or not?
- [ ] NoAssign takes the first study from the Assign queue
- [ ] Attach: Log in also for DICOM and WSI
- [ ] Vehicles on the road keep distance
- [ ] Zoom: detailed simulation of each module
- [ ] Game with points: start with Scanners, unlock next functions (Export, Migrate, ...)

## Done (important)

- REDCap line to all 6 modules: checked in module code (2026-11-27)
