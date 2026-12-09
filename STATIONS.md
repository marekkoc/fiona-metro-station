# Fiona Metro-Style Simulation - STATIONS

Created: 2026-11-27
Updated: 2026-12-09
Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low

Draft. Items marked `?` need checking. Station descriptions shown on click: `STATION_DESC` in `stations.js`.

## Layout (2026-12-02)

Left to right: sources on the left (Clinical PACS top left), Fiona in the middle, Research PACS top right and the Exports targets on the right. CDMS (Clinical Data Management System: REDCap or Clara) at the bottom edge of Fiona.
Admin corner bottom right, outside the lines (2026-12-09): Access control, User (admin), Apply for research project in a column.

**Anonymization band** around Fiona (`ANON_BAND`): all data leave Fiona through it, all anonymization circles are in it.
Gaps only for incoming data that are not anonymized: Scanners, Your files, Clinical PACS -> Quarantine.
Already anonymized data (Research PACS -> Exports, Duplicate) and the Migrate request cross the band without a gap and without circles.

## Stations

| Station                     | Type             | Where          | Role                                                                    |
|-----------------------------|------------------|----------------|-------------------------------------------------------------------------|
| Clinical PACS               | external, both   | top left       | sends studies to Fiona (Send button, Migrate); receives from NoAssign   |
| CD Robot                    | external, target | left, under cPACS | burns a CD (gets DICOM files from NoAssign sendTo.php)               |
| Scanners                    | external, source | left           | MRI, CT, PET scanners at Haukeland (Bergen) send DICOM studies          |
| - MRI, CT, PET              | external, source | left           | Siemens Skyra, SOMATOM Force, Biograph Vision Quadra                    |
| Your files                  | external, source | left, bottom   | user's files uploaded via Attach                                        |
| - DICOM, WSI, PDF/JPG       | external, source | left, bottom   | DICOM zip, pathology images, documents                                  |
| Migrate                     | Fiona module     | Fiona, top left | user requests a study from Clinical PACS (C-MOVE)                      |
| NoAssign                    | Fiona module     | Fiona, top left | quarantine -> Clinical PACS (anonymized); sendTo.php for Exports ZIPs  |
| Quarantine                  | Fiona step       | Fiona, left    | parking lot (12 slots): incoming studies wait until Assign or NoAssign  |
| Assign                      | Fiona module     | Fiona, middle  | user sets project, participant ID, event                                |
| Anonymization               | band step        | band, top      | anonymizeAndSend.py: tags (always), burned-in text (if needed)          |
| Anonymization (Migrate)     | band step        | band, top      | anonymizeAndSend.py for studies moved by Migrate (not through Assign)   |
| Anonymization (Attach)      | band step        | band, top      | WSI: wsi-anon or DICOM + anonymize; PDF/JPG: new DICOM, project tags only |
| Anonymization (NoAssign)    | band step        | band, left     | workflowFionaAnalyzer.php: rewritepixel (if needed), anonymize          |
| Pseudonymization (Exports)  | band step (x2)   | band, right and left | dcmodify: PatientID, PatientName, AccessionNumber (metadata only) |
| Attach                      | Fiona module     | Fiona, bottom left | upload own files (DICOM zip, WSI, PDF/JPG)                          |
| Duplicate                   | Fiona module     | Fiona, top right | copy data between projects, new PatientID                             |
| Exports                     | Fiona module     | Fiona, right   | pseudonymize + package (ZIP) data from Research PACS                    |
| CDMS (REDCap / Clara)       | Fiona component  | Fiona, bottom  | metadata, routing rules, projects, participants                         |
| Research PACS               | external, both   | top right      | research archive, data visible to project users                         |
| Secure platforms            | external, target | right          | TSD (UiO), SAFE (UiB), HUNT Cloud (NTNU); user chooses one              |
| Email link                  | target           | right          | encrypted 7z to download; link and password in two emails (hospital only) |
| Download                    | target           | right          | ZIP to the user's computer (user clicks Download)                       |
| Access control              | building, no line | admin corner  | AC.php: users, roles, permissions (passwords.json); separate simulation |
| User (admin)                | building, no line | admin corner  | User/admin.php (role admin): create users, add roles; simulation Add a new user |
| Apply for research project  | building, no line | admin corner  | Apply/index.php (new project, PI), access_exists.php (access); emails only, no login |

Anonymization circles (metadata: always; image: if needed) only in the band (checked in Fiona code 2026-12-02).

Padlock = login and permission required (AC.php `check_logged`, `check_permission`; checked in module code 2026-12-07):
Migrate (`Migrate`), NoAssign (`Export`), Exports (`Export`; `TSD_EXPORT_<project>`; download: `Export` and `Project<project>`),
Duplicate (`Duplicate`, actions `Export`), Attach (PDF/JPG only, `Attach`). Assign: no login.

## Lines (data flows)

1. **Assign line:** MRI / CT / PET -> Scanners -> Quarantine -> Assign -> Anonymization (band) -> Research PACS;
   Clinical PACS (Send) -> Quarantine -> the same way
2. **Migrate line:** Migrate -> Clinical PACS (C-MOVE request); study: Clinical PACS -> Quarantine -> Anonymization (Migrate, band) -> Research PACS
   (own track; populateIncoming.py assigns the study, not through Assign)
3. **Attach line:** DICOM -> Your files -> Attach -> Assign; WSI, PDF/JPG -> Your files -> Attach -> Anonymization (Attach, band) -> Research PACS
4. **Export line:** Research PACS -> Exports (DICOM or NIfTI ZIP) -> Pseudonymization (band) -> Secure platforms (TSD / SAFE / HUNT Cloud) / Email link (7z) / Download;
   Exports (ZIP) -> NoAssign sendTo.php (unzip) -> Pseudonymization (band) -> Clinical PACS / CD Robot (`createZipFileCmd.php:1159-1215`)
5. **Duplicate line:** Research PACS (project A) -> Duplicate -> Research PACS (project B)
6. **NoAssign line:** Quarantine -> NoAssign -> Anonymization (NoAssign, band) -> Clinical PACS
7. **CDMS line:** CDMS <-> Assign, Anonymization, Attach, NoAssign, Exports, Migrate, Duplicate (CDMS API, request + answer)

## Tasks and simulations (2026-12-09)

- **Menu Task** (`TASKS` in `stations.js`, `map.js` 4c): stations and lines of the task in colour, the rest greyed out;
  start buttons outside the task greyed out and not used by Animation. Tasks: Add new data to a project
  (Scanners, Clinical PACS, Migrate, Your files -> Quarantine / Assign / Attach -> Anonymization -> Research PACS).
- **Menu Simulation** (`SIMULATIONS` in `tutorials.js`, scenes in `sims/`), also the zoom badge at the station:
  - Access control (`sims/access-control.js`): log in and use a module; one scene per padlock.
  - Add a new user (`sims/add-user.js`, scene user): access to an existing project; admin creates the account
    and gives a role (example: Export); after login green = access (Exports, NoAssign), red = no access.
  - Apply for new research project (`sims/add-user.js`, scene newproject; menu only): PI applies, admin creates
    the project and the account; then the same steps as Add a new user.
  - Create a new project (`sims/new-project.js`): PI applies; admin sets up CDMS project and register, routing,
    Fiona server files (tokens.json, imagingProjects.json), permissions Project<name>; Research PACS: no change.

## Open questions

- SAFE, HUNT Cloud: not in the Exports code yet (only TSD, `uploadToTSD`); code update planned
- Other modules in package: Trace - station or not? (Apply, User: buildings in the admin corner)
- CDMS at Anonymization (Migrate) (`transfer_date`), Attach WSI and `populateIncoming.py` (Quarantine): not shown yet
