// Fiona Metro-Style Simulation - Create a new project: simulation for end users, opened from the map (tutorials.js)
// Created: 2026-12-09, Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low
// Built like sims/add-user.js: stations on one line = steps of the PI (green token) and of the admin (orange token);
// Fiona's automatic work at the gears (⚙); under the line the places set up for the project turn green.
// Source: fiona-analiza/_docs/tworzenie-nowego-projektu-20260917.org, checked in the snapshots -20261202:
//   Apply/index.php, php/emailThis.php:21-30 - New project request (PI): contract, acronym, REK, data manager, users
//   Assign/php/getProjects.php:6,38 - projects from the register DataTransferProjects (CDMS), only project_active = 1
//   processing/bin/populateIncoming.py:158-193 - Routing rules (routing_dest_project); else coupling list or Assign
//   Exports/php/createZipFileCmd.php:451-457 - token of the project in Exports/php/tokens.json
//   processing/bin/populateProjects.py:450 - imagingProjects.json (imaging metadata in CDMS)
//   Exports/php/getProjects.php:10,30 - permissions Export and Project<name>; TSD_EXPORT_<name> for TSD
//   anonymizeAndSend.py:456 - one Research PACS for all projects, project name in tag (0008,0080)

SIM_SCENES.apply = {
  draw(layer, { view }) {
    const [vx, vy, vw, vh] = view;
    const P = (x, y) => [vx + x, vy + y];                    // scene units (0..vw, 0..vh) -> map units
    const LY = 255;                                           // the line
    const X = { user: 70, apply: 180, gA: 265, cdms: 345, register: 425, routing: 505, server: 585, perms: 670, gB: 755, ready: 850 };
    const MY = 342;                                           // row of the places set up for the project
    const PLACES = [["cdms", "CDMS", 330], ["routing", "Routing", 450], ["server", "Fiona server", 570],
                    ["perms", "Permissions", 690], ["rpacs", "Research PACS", 810]];
    const PI = "#2f9e44", ADMIN = "#e8590c";

    // frame and title
    el("rect", { x: vx + 20, y: vy + 20, width: vw - 40, height: vh - 40, rx: 16, class: "sim-backdrop" }, layer);
    el("text", { x: vx + vw / 2, y: vy + 62, "text-anchor": "middle", class: "sim-title" }, layer).textContent = "Create a new project";
    el("text", { x: vx + vw / 2, y: vy + 96, "text-anchor": "middle", class: "sim-text" }, layer)
      .textContent = "How a new research project gets ready for your data";
    el("text", { x: vx + vw / 2, y: vy + 124, "text-anchor": "middle", class: "sim-small" }, layer)
      .textContent = "Click ▶ Start, then Next ▶. Green: your steps (PI), orange: the admin's steps. At ⚙ Fiona works by itself.";

    el("path", { d: `M${P(X.user, LY)} H${vx + X.ready}`, class: "sim-line" }, layer);

    // stations (steps) and gears (Fiona); colour of the name: whose step it is
    const stations = {};
    const st = (key, name, kind, color) => {
      const g = el("g", { class: "station " + kind }, layer), [cx, cy] = P(X[key], LY);
      if (kind === "external") el("rect", { x: cx - 14, y: cy - 14, width: 28, height: 28, rx: 6 }, g);
      else el("circle", { cx, cy, r: 9 }, g);
      const lines = name.split("\n");
      lines.forEach((l, i) => {
        const t = el("text", { x: cx, y: cy - 30 - (lines.length - 1 - i) * 18, "text-anchor": "middle" }, g);
        t.textContent = l;
        if (color) t.style.fill = color;
      });
      stations[key] = g;
    };
    const gear = key => {
      const g = el("g", { class: "sim-gear" }, layer), [cx, cy] = P(X[key], LY);
      el("circle", { cx, cy, r: 13 }, g);
      el("text", { x: cx, y: cy + 6, "text-anchor": "middle" }, g).textContent = "⚙";
      el("text", { x: cx, y: cy - 22, "text-anchor": "middle", class: "sim-small" }, g).textContent = "Fiona";
      stations[key] = g;
    };
    st("user", "You (PI)", "external", PI);
    st("apply", "Apply for\nresearch project", "step", PI);
    st("cdms", "Create in\nCDMS", "step", ADMIN);
    st("register", "Project\nregister", "step", ADMIN);
    st("routing", "Routing", "step", ADMIN);
    st("server", "Fiona\nserver", "step", ADMIN);
    st("perms", "Permissions", "step", ADMIN);
    st("ready", "Project\nready", "step", PI);
    ["gA", "gB"].forEach(gear);

    // places set up for the project: white, then green with ✓ (Research PACS: "no change")
    el("text", { x: vx + 250, y: vy + MY + 5, "text-anchor": "end", class: "sim-small" }, layer).textContent = "Set up for the project:";
    const places = {};
    for (const [id, name, x] of PLACES) {
      const g = el("g", {}, layer), [cx, cy] = P(x, MY);
      const rect = el("rect", { x: cx - 55, y: cy - 14, width: 110, height: 28, rx: 6, fill: "#fff", stroke: "#adb5bd", "stroke-width": 2 }, g);
      const text = el("text", { x: cx, y: cy + 5, "text-anchor": "middle", class: "sim-small" }, g);
      text.textContent = name;
      places[id] = { rect, text, name };
    }
    const setPlace = (id, note = "") => {                     // note: "no change" (Research PACS)
      const p = places[id];
      p.rect.setAttribute("fill", "#d3f9d8");
      p.rect.setAttribute("stroke", PI);
      p.text.textContent = "✓ " + p.name + (note ? ": " + note : "");
      p.text.style.fill = PI;
      p.text.style.fontWeight = 700;
    };
    const clearPlaces = () => {
      for (const id in places) {
        const p = places[id];
        p.rect.setAttribute("fill", "#fff");
        p.rect.setAttribute("stroke", "#adb5bd");
        p.text.textContent = p.name;
        p.text.style.fill = "";
        p.text.style.fontWeight = "";
      }
    };

    // step numbers under the stations; the current one orange, earlier ones grey
    const badgeLayer = el("g", {}, layer);
    let badges = {};
    const addBadge = (n, key) => {
      for (const k in badges) badges[k].forEach(b => b.querySelector("circle").setAttribute("fill", "#868e96"));
      const g = el("g", {}, badgeLayer);
      el("circle", { r: 10, fill: "#e8590c" }, g);
      el("text", { y: 4, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#fff" }, g).textContent = n;
      const list = (badges[key] = badges[key] || []);
      list.push(g);
      list.forEach((b, i) => b.setAttribute("transform", `translate(${vx + X[key] + (i - (list.length - 1) / 2) * 24} ${vy + LY + 32})`));
    };
    const clearBadges = () => { badgeLayer.replaceChildren(); badges = {}; };

    // message lines (the last four; the newest at the bottom and bright); Fiona's lines in blue
    const N = 4;
    el("rect", { x: vx + 250, y: vy + 382, width: vw - 290, height: 22 + N * 24, rx: 8, class: "sim-msgbox" }, layer);
    const msgs = [...Array(N)].map((_, i) => el("text", { x: vx + 264, y: vy + 406 + i * 24, class: "sim-msg" }, layer));
    let hist = [];
    const render = () => msgs.forEach((m, i) => {
      const h = hist[hist.length - N + i];
      m.textContent = h ? h.t : "";
      m.setAttribute("class", "sim-msg" + (h && h.fiona ? " sim-msg-fiona" : "") + (i === N - 1 ? " sim-msg-new" : ""));
    });
    const say = (t, fiona = false) => { hist.push({ t, fiona }); render(); };
    const clearMsgs = () => { hist = []; render(); };

    const button = (x, y, w, label, onClick, cls = "", h = 32) => {
      const [bx, by] = P(x, y);
      const b = el("g", { class: "action " + cls, transform: `translate(${bx} ${by})` }, layer);
      el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 6 }, b);
      el("text", { x: 0, y: h < 32 ? 4 : 5, "text-anchor": "middle" }, b).textContent = label;
      b.addEventListener("click", onClick);
      return b;
    };

    // control panel on the left: Back / Next (or the left / right arrow keys), step counter
    let pending = null;
    const backBtn = button(75, 400, 100, "◀ Back", () => back(), "sim-next sim-disabled");
    const nextBtn = button(185, 400, 100, "Next ▶", () => next(), "sim-next sim-disabled");
    const counter = el("text", { x: vx + 130, y: vy + 450, "text-anchor": "middle", class: "sim-text" }, layer);
    const doneHint = el("text", { x: vx + 130, y: vy + 471, "text-anchor": "middle", class: "sim-small" }, layer);
    const release = () => {
      const p = pending;
      pending = null;
      nextBtn.classList.remove("pulse");
      nextBtn.classList.add("sim-disabled");
      backBtn.classList.add("sim-disabled");
      return p;
    };
    const next = () => { if (pending) release().resolve(); };
    const back = () => { if (pending && stepNo > 1) release().reject(new Error("back")); };
    const onKey = e => {
      if (!layer.isConnected) return document.removeEventListener("keydown", onKey);
      if (e.key === "ArrowRight" && pending) { e.preventDefault(); next(); }
      if (e.key === "ArrowLeft" && pending) { e.preventDefault(); back(); }
    };
    document.addEventListener("keydown", onKey);

    // token; everything stops when the scene is closed (layer emptied)
    const token = el("g", { class: "sim-token" }, layer);
    el("circle", { r: 10, fill: PI }, token);
    token.style.display = "none";
    const alive = () => layer.isConnected;
    const replay = () => stepNo < skipTo;                     // replay after Back: no animation, no waiting
    let tokenAt = P(X.user, LY);
    const moveTo = (key, ms = 600) => new Promise(r => {
      const [x0, y0] = tokenAt, [x1, y1] = P(X[key], LY);
      tokenAt = [x1, y1];
      if (replay()) { token.setAttribute("transform", `translate(${x1} ${y1})`); return r(); }
      const t0 = performance.now();
      const frame = () => {
        if (!alive()) return r();
        const f = Math.min(1, Math.max(0, (performance.now() - t0) / ms));
        token.setAttribute("transform", `translate(${x0 + (x1 - x0) * f} ${y0 + (y1 - y0) * f})`);
        if (f < 1) requestAnimationFrame(frame); else r();
      };
      requestAnimationFrame(frame);
    });
    const color = c => token.querySelector("circle").setAttribute("fill", c);
    const blink = ms => {
      const t0 = performance.now();
      const tick = () => {
        const t = performance.now() - t0;
        token.style.opacity = !alive() || t >= ms ? 1 : (Math.floor(t / 200) % 2 ? 0.25 : 1);
        if (alive() && t < ms) setTimeout(tick, 50);
      };
      tick();
    };
    const current = key => { for (const k in stations) stations[k].classList.toggle("sim-current", k === key); };

    // a numbered step (PI or admin): message, badge, counter; then wait for Next
    let stepNo = 0, stepCount = 0, skipTo = 0;
    const step = (text, key) => {
      if (!alive()) return Promise.reject(new Error("closed"));
      stepNo++;
      say(`${stepNo}. ${text}`);
      addBadge(stepNo, key);
      counter.textContent = `Step ${stepNo} / ${stepCount}`;
      current(key);
      if (replay()) return Promise.resolve();
      return new Promise((resolve, reject) => {
        pending = { resolve, reject };
        nextBtn.classList.remove("sim-disabled");
        nextBtn.classList.add("pulse");
        backBtn.classList.toggle("sim-disabled", stepNo <= 1);
      });
    };
    const fiona = async (text, key, ms = 1200) => {
      if (!alive()) throw new Error("closed");
      say(`   ⚙ ${text}`, true);
      current(key);
      if (replay()) return;
      blink(ms);
      await new Promise(r => setTimeout(r, ms));
      if (!alive()) throw new Error("closed");
    };

    // the case: n = number of numbered steps; target: replay up to this step (Back)
    let busy = false;
    const caseBtns = [];
    const run = async (n, steps, target = 0) => {
      if (busy && !target) return;
      busy = true;
      caseBtns.forEach(b => b.classList.add("sim-disabled"));
      stepNo = 0; stepCount = n; skipTo = target;
      doneHint.textContent = "";
      clearMsgs();
      clearBadges();
      clearPlaces();
      token.style.display = "";
      color(PI);
      tokenAt = P(X.user, LY);
      token.setAttribute("transform", `translate(${tokenAt})`);
      try { await steps(); } catch (e) {
        if (e.message === "back" && alive()) run(n, steps, stepNo - 1);
        return;
      }
      current(null);
      token.style.display = "none";
      counter.textContent = "Done";
      doneHint.textContent = "click ▶ Start to see it again";
      caseBtns.forEach(b => b.classList.remove("sim-disabled"));
      busy = false;
    };

    caseBtns.push(button(vw / 2, 158, 180, "▶ Start", () => run(8, async () => {
      await step("You (PI) open Apply for research project - no login", "user");
      await moveTo("apply");
      await step("You accept the contract; enter project, REK, data manager, users", "apply");
      await moveTo("gA");
      await fiona("Fiona emails the request: you, data manager, Fiona team…", "gA", 1500);
      color(ADMIN);
      await moveTo("cdms");
      await step("The admin creates the project in CDMS (events, API token)", "cdms");
      await moveTo("register");
      setPlace("cdms");
      await step("The admin adds it to the project register (active, ID rule)", "register");
      await moveTo("routing");
      await step("The admin sets the routing: a rule, a coupling list or Assign", "routing");
      setPlace("routing");
      await moveTo("server");
      await step("The admin adds the token for Exports and the name for imaging", "server");
      setPlace("server");
      await moveTo("perms");
      await step("The admin gives the roles the right Project<name> (TSD: option)", "perms");
      setPlace("perms");
      await moveTo("gB");
      await fiona("Research PACS: nothing to set - one PACS for all projects…", "gB");
      await fiona("Fiona writes the project name into each study (tag 0008,0080)…", "gB");
      setPlace("rpacs", "no change");
      color(PI);
      await moveTo("ready");
      await step("Your project is in Assign and Exports - you can send data ✓", "ready");
    }), "small", 26));
  },
};
