# Fiona Metro-Style Simulation - STATIONS

Created: 2026-11-27
Updated: 2026-11-27
Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low

Draft. Items marked `?` need checking.

## Stations

| Station           | Type             | Role                                                       |
|-------------------|------------------|------------------------------------------------------------|
| Scanners (MRI/CT) | external, source | send DICOM studies to Fiona                                |
| Clinical PACS     | external, both   | sends studies to Fiona; receives data from NoAssign/Export |
| Your files        | external, source | user's DICOM zip, WSI, PDF/JPG (via Attach)                |
| Quarantine        | Fiona step       | incoming studies wait here until assigned                  |
| Anonymization     | Fiona step       | tags removed/rewritten, burned-in text removed             |
| Assign            | Fiona module     | user sets project, participant ID, event                   |
| Migrate           | Fiona module     | user requests a study from Clinical PACS (C-MOVE)          |
| Attach            | Fiona module     | upload own files (DICOM zip, WSI, PDF/JPG)                 |
| REDCap            | Fiona component  | metadata, routing rules, projects, participants            |
| Research PACS     | external, both   | research archive, data visible to project users            |
| Exports           | Fiona module     | pseudonymize + package data from Research PACS             |
| Duplicate         | Fiona module     | copy data between projects, new PatientID                  |
| NoAssign          | Fiona module     | forward data from quarantine to Clinical PACS              |
| TSD               | external, target | University of Oslo secure storage (upload link)            |
| SAFE              | external, target | University of Bergen secure storage                        |
| HUNT cloud        | external, target | NTNU, sftp                                                 |
| CD Robot          | external, target | burns a CD                                                 |
| Download / email  | target           | ZIP to computer; encrypted 7z link (hospital only)         |

## Lines (data flows)

1. **Import line:** Scanners / Clinical PACS -> Quarantine -> Assign -> Anonymization -> Research PACS
2. **Migrate line:** Migrate -> Clinical PACS -> Quarantine -> (Import line)
3. **Attach line:** Your files -> Attach -> Assign (DICOM) or Research PACS (WSI, PDF/JPG)
4. **Export line:** Research PACS -> Exports -> TSD / Clinical PACS / CD Robot / Download / email
5. **Duplicate line:** Research PACS (project A) -> Duplicate -> Research PACS (project B)
6. **NoAssign line:** Quarantine -> NoAssign -> Clinical PACS
7. **REDCap line:** REDCap <-> Assign, Attach, NoAssign, Exports, Migrate, Duplicate (metadata, REDCap API)

## Open questions

- SAFE, HUNT cloud: how does data get there? (not in any line yet)
- Other modules in package: Apply, User, Trace - stations or not?
