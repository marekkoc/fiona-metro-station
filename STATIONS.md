# Fiona Metro-Style Simulation - STATIONS

Created: 2026-11-27
Updated: 2026-11-30
Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low

Draft. Items marked `?` need checking. Station descriptions shown on click: `STATION_DESC` in `stations.js`.

## Stations

| Station                     | Type             | Role                                                          |
|-----------------------------|------------------|---------------------------------------------------------------|
| Scanners                    | external, source | MRI, CT, PET scanners at Haukeland (Bergen) send DICOM studies |
| - MRI, CT, PET              | external, source | Siemens Skyra, SOMATOM Force, Biograph Vision Quadra           |
| Clinical PACS               | external, both   | sends studies to Fiona (Migrate); receives from NoAssign       |
| Your files                  | external, source | user's files uploaded via Attach                               |
| - DICOM, WSI, PDF/JPG       | external, source | DICOM zip, pathology images, documents                         |
| Quarantine                  | Fiona step       | incoming studies wait here until assigned                      |
| Anonymization               | Fiona step       | tags removed/rewritten, burned-in text removed                 |
| Assign                      | Fiona module     | user sets project, participant ID, event                       |
| Migrate                     | Fiona module     | user requests a study from Clinical PACS (C-MOVE)              |
| Attach                      | Fiona module     | upload own files (DICOM zip, WSI, PDF/JPG)                     |
| REDCap                      | Fiona component  | metadata, routing rules, projects, participants                |
| Research PACS               | external, both   | research archive, data visible to project users                |
| Exports                     | Fiona module     | pseudonymize + package (ZIP) data from Research PACS           |
| Duplicate                   | Fiona module     | copy data between projects, new PatientID                      |
| NoAssign                    | Fiona module     | quarantine -> Clinical PACS; sendTo.php for Exports ZIPs       |
| TSD                         | external, target | University of Oslo secure storage (upload)                     |
| Download                    | target           | ZIP to the user's computer (user clicks Download)              |
| Email                       | target           | encrypted 7z; link and password in two emails (hospital only)  |
| CD Robot                    | external, target | burns a CD (gets DICOM files from NoAssign sendTo.php)         |
| SAFE ?                      | external, target | University of Bergen secure storage (not connected)            |
| HUNT cloud ?                | external, target | NTNU, sftp (not connected)                                     |

## Lines (data flows)

1. **Import line:** MRI / CT / PET -> Scanners -> Quarantine -> Assign -> Anonymization -> Research PACS
2. **Migrate line:** Migrate -> Clinical PACS (C-MOVE) -> Quarantine -> (Import line)
3. **Attach line:** DICOM -> Your files -> Attach -> Assign; WSI, PDF/JPG -> Your files -> Attach -> Research PACS
4. **Export line:** Research PACS -> Exports (ZIP) -> TSD / Download / Email (7z);
   Exports (ZIP) -> NoAssign sendTo.php (unzip) -> Clinical PACS / CD Robot (`createZipFileCmd.php:1159-1215`)
5. **Duplicate line:** Research PACS (project A) -> Duplicate -> Research PACS (project B)
6. **NoAssign line:** Quarantine -> NoAssign -> Clinical PACS
7. **REDCap line:** REDCap <-> Assign, Attach, NoAssign, Exports, Migrate, Duplicate (REDCap API, request + answer)

## Open questions

- SAFE, HUNT cloud: how does data get there? (not in any line yet)
- Other modules in package: Apply, User, Trace - stations or not?
