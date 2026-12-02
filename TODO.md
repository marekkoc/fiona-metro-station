# Fiona Metro-Style Simulation - TODO

Created: 2026-11-27
Updated: 2026-12-02
Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low

## To do

- [ ] Verify vs module code, each module separately: data flow order, real log texts and order, REDCap entries, station descriptions (STATION_DESC); update
- [ ] Auto traffic mode (checkbox): many vehicles, user actions accepted automatically (no buttons)
- [ ] Bootstrap 5: buttons, toggles and panels with Bootstrap classes (layout done)
- [ ] Educational mode: choose a path, step by step; big buttons (e.g. Assign / NoAssign) with a short description of what comes next
- [ ] Quarantine as a big parking lot; unassigned vehicles disappear after a time (e.g. 20 s)
- [ ] Anonymization as two circles: metadata (big, all data) and secondary capture (small, only some data)
- [ ] Full code analysis: real data flow (not everything passes Anonymization), all data, token and config files, all called files; sources: fiona-analiza, Fiona-Packager, tar.gz package, FionaDocs (developer section)
- [ ] Rebuild the map (maybe bigger)
- [ ] Data shown as stacks / long trains (DICOM studies are large), not single cars; to be decided
- [ ] Anonymization frame around Fiona (all outgoing data anonymized), gaps only for incoming channels: MRI/CT/PET, Clinical PACS, Your files (?)
- [ ] Station descriptions: anonymization per path (checked in code 2026-12-02); caveats: PDF/JPG content not checked (`Attach/php/attachPDFToStudy.php:179`), WSI copies the original if wsi-anon fails (`Attach/process_tiff.sh:234-235`)

## To consider

- [ ] Apply, User, Trace: stations or not?
- [ ] Attach: Log in also for DICOM and WSI
- [ ] Vehicles on the road keep distance
- [ ] Short stop of all vehicles after a button click (also in 1f2f53e, not Bootstrap, not rays); suspect: `lengthAt` every 2 px in `vehicles.js:70-78`
- [ ] Module areas: rectangle in the module colour (bold border, transparent fill, name inside); trial on NoAssign first, corners from key C
- [ ] Zoom: detailed simulation of each module
- [ ] Game with points: start with Scanners, unlock next functions (Export, Migrate, ...)

## Done (important)

- REDCap line to all 6 modules: checked in module code (2026-11-27)
