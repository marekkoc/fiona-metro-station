# Fiona – metro-style simulation

**What Happens in Fiona Stays Anonymous**

**[▶ Try it live](https://marekkoc.github.io/fiona-metro-station/)**

**Quick start:** click **▶ Send** next to a scanner (left side) → the study parks in Quarantine → click the blinking **Assign ▶** → watch it cross the striped anonymization corridor to the research PACS.

**Watch only:** open the menu and tick **Animation**: vehicles drive and buttons click by themselves.

**On a phone:** the map is wider than the screen, swipe it sideways; the menu is under **☰ Menu**.

![Fiona metro map](media/fiona-metro-map-2.png)

How does clinical data become research data? This metro map shows the data processing stages in FIONA, the imaging research gateway at hospitals in Helse Vest and Helse Sør-Øst. We follow each patient visit as it transforms into research data. Clinical data enters FIONA, is parked in quarantine and assigned to a project. As a final step, FIONA anonymizes all data (striped anonymization corridor). Every visit that leaves is de-identified and receives a project identity: no sensitive data travels further.

![Fiona metro animation](media/fiona-metro-animation.gif)

## How to use

- Open the [live page](https://marekkoc.github.io/fiona-metro-station/), or open `index.html` directly in a browser (no server needed).
- Send studies with the buttons on the left (scanners, Clinical PACS, your files) and follow them through Fiona.
- Buttons with rays wait for you (e.g. Assign or NoAssign in Quarantine); click a station to see its description.
- Menu (top right of the map): show **CDMS** (Clinical Data Management System: REDCap or Clara), description and legend; **Speed** 0.5×–4×; **Animation** sends vehicles by itself and presses the buttons (**Vehicles**: 5 … ∞).

## Files

| File | Content |
|---|---|
| `index.html` | page, styles, menu, legend |
| `stations.js` | stations, lines, anonymization band, parking, station descriptions |
| `map.js` | draws the map (SVG) |
| `vehicles.js` | vehicles, queues, parking, buttons, animation |
| `STATIONS.md` | stations and data flows |
| `ANIMATION.md` | rules of the automatic animation |
| `VISION.md`, `TODO.md` | goals and open tasks |
| `media/` | images and the 5 s animation (MP4, GIF) |
| `tools/capture-media.mjs` | captures media/ images and animation (headless Brave) |

No real patient data; the log texts are examples.
