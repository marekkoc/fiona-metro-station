# Fiona Metro-Style Simulation - Automatic animation

Created: 2026-12-02
Updated: 2026-12-02
Created with: Claude Opus 5.5 (claude-opus-5-5), effort: medium

Status: agreed and implemented 2026-12-02 (`vehicles.js`: AUTO_WEIGHTS, AUTO_QUARANTINE, autoPress, autoTick).

## Controls (menu, top right of the map)

`☐ Animation   Vehicles [ 10 ] ▲▼`

- **Animation** (checkbox): on = vehicles are sent automatically; off = no new vehicles, the ones on the road finish their way.
- **Vehicles** (spin box, same style as Speed, predefined values, no typing): **5 · 10 · 20 · 50 · ∞** (default 10).
  After N vehicles the animation switches itself off. ∞ = until the checkbox is cleared.
- **Speed** works as usual (all speeds and waiting times).
- **Reset** clears everything and switches the animation off.
- Manual clicks still work during the animation.

## Sources (random, with weights)

| Source                         | Weight      | Notes                                                       |
|--------------------------------|-------------|-------------------------------------------------------------|
| MRI, CT, PET (scanners)        | most often  | each scanner separately                                     |
| Clinical PACS (Send)           | often       |                                                             |
| Attach: DICOM, WSI, PDF/JPG    | less often  |                                                             |
| Exports                        | less often  | random format (DICOM / NIfTI) and target (incl. platform)   |
| Duplicate                      | less often  |                                                             |
| Migrate                        | rarely      | the whole sequence: Coupling List -> Upload -> Request      |

Exact weights: set in code (one table), easy to change.

## Interval between vehicles

- **Variable**: random 0.8-2.5 s, divided by Speed (natural traffic, not a conveyor belt).
- **Brake**: when the Quarantine parking is full and 3 vehicles already wait before it, new studies for Quarantine wait.

## User actions (buttons)

- Buttons **are shown** and **clicked automatically** after about 0.6 s (divided by Speed), with a short flash like a real click.
  The viewer sees where a user would have to act.
- Applies to: Assign / NoAssign, Log in (PDF/JPG), Download, Upload Coupling List, Request, Exports menu (format, target, platform).
- Quarantine choice: Assign about 80 %, NoAssign about 20 %.
- Quarantine is slower and uneven (like in Fiona, studies wait there): usually 1-4 s, sometimes (25 %) a break of 6-12 s
  (divided by Speed), so the number of vehicles on the parking changes. Other buttons: 0.6 s.
