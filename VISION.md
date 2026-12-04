# Fiona Metro-Style Simulation - VISION

Created: 2026-11-27
Updated: 2026-11-30

1. Purpose: Simulation provides users comprehensive understanding how Fiona works, including data flow among Fiona's modules after sending data to Fiona. Simulation covers all Fiona's components including: CDMS (Clinical Data Management System: REDCap or Clara), Clinical PACS, Research PACS, MRI/CT Scanners, TSD, SAFE, HUNT, CD-Robot, External Archives (eg. USB drive)
2. Audience: All Fiona users
3. Map: Stations are modules and steps, lines are data flows, cars and trains are examinations and files
4. Scope: Current state of Fiona, no future updates. One overview map; each module is one station. Detailed per-module views may be added later. 
5. Non-goals: no real patient data, no connection to Fiona server, no live tracking of individual examinations (planned as a separate future module).
6. Success: user understands data flow on Fiona step by step, user is aware of steps undertaken by Fiona, PI confirms the simulation accurately reflects Fiona.
7. Interaction: User selects a source (e.g. Scanner, Your files) and sends
   an examination. Vehicles move along lines in the direction of data flow,
   always rotated parallel to the line, like on a real road.
   - User action required (e.g. log in, Assign): vehicle stops and blinks
     until the user acts.
   - Log entry: when a module writes to its log file, a small icon flashes
     at the station and the entry (time, module, message) appears on
     a separate log board; the vehicle does not stop.
   - CDMS: every message sent to or received from CDMS is shown on
     the board, like log entries.
   - Clicking a station shows its description.
   - Toggles on the map show or hide layers: CDMS, station description, legend.
