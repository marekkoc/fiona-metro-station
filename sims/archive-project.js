// Fiona Metro-Style Simulation - Archive a project: simulation for end users, opened from the menu (tutorials.js)
// Created: 2026-12-09, Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low
// Built like sims/new-project.js: stations on one line = steps of the PI (green token) and of the admin (orange token);
// Fiona's automatic work at the gear (⚙); under the line what you can do with the project turns grey (✕).
// Simple version for end users: no module names, no code names. Two cases: the REK is extended or the project ends.
// Source: FionaDocs/source/EndUser/end-user-index.rst:249-250, 441-444 (end of the project: notice 3-6 months before,
//   REK extension, project role removed, data deleted (default) or fully anonymized),
//   FionaDocs/source/SystemAdmin/system-admin-index.rst:54-63 (Archive finished projects).
// Details for the admin (not shown in the scene), checked in the snapshots -20261202:
//   the admin unticks Active Project in the project register DataTransferProjects (CDMS) and moves the CDMS project
//   to the archive state; only projects with project_active = 1 (Overview: "Yes") are shown in
//   Assign/php/getProjects.php:38, createNewName.php:61; NoAssign/php/infoForThisProject.php:42;
//   Attach/php/getProjects.php:40; Edit/php/infoForThisProject.php:42; Workflows/php/sendToREDCap.php:62;
//   Filter/php/getProjects.php:67; Overview/php/getProjectInfo.php:34; processing/bin/populateProjects.py:427;
//   Exports/php/getProjects.php:10-30 - no project_active check: Export works while you have the role Project<name>;
//   removing the data from the Research PACS in bulk is an open issue (needs PACS access).

SIM_SCENES.archive = {
  draw(layer, { view }) {
    const [vx, vy, vw, vh] = view;
    const P = (x, y) => [vx + x, vy + y];                    // scene units (0..vw, 0..vh) -> map units
    const LY = 255;                                           // the line
    const X = { user: 70, notice: 180, decide: 290, export: 400, closed: 510, gA: 600, access: 690, data: 820 };
    const MY = 342;                                           // row: what you can do with the project
    const PLACES = [["add", "Add data", 430], ["view", "View data", 560], ["export", "Export", 690]];
    const PI = "#2f9e44", ADMIN = "#e8590c", GREY = "#868e96";

    // frame and title
    el("rect", { x: vx + 20, y: vy + 20, width: vw - 40, height: vh - 40, rx: 16, class: "sim-backdrop" }, layer);
    el("text", { x: vx + vw / 2, y: vy + 62, "text-anchor": "middle", class: "sim-title" }, layer).textContent = "Archive a project";
    el("text", { x: vx + vw / 2, y: vy + 96, "text-anchor": "middle", class: "sim-text" }, layer)
      .textContent = "What happens when the REK approval of your project ends";
    el("text", { x: vx + vw / 2, y: vy + 124, "text-anchor": "middle", class: "sim-small" }, layer)
      .textContent = "Choose a case, then Next ▶. Green: your steps (PI), orange: the admin's steps. At ⚙ Fiona works by itself.";

    el("path", { d: `M${P(X.user, LY)} H${vx + X.data}`, class: "sim-line" }, layer);

    // stations (steps) and the gear (Fiona); colour of the name: whose step it is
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
    st("notice", "REK end\nnotice", "step", ADMIN);
    st("decide", "Extend\nor end?", "step", PI);
    st("export", "Offline\ncopy", "step", PI);
    st("closed", "Project\nclosed", "step", ADMIN);
    st("access", "No\naccess", "step", ADMIN);
    st("data", "Data deleted\nor anonymized", "step", ADMIN);
    gear("gA");

    // what you can do with the project: green ✓, then grey ✕
    el("text", { x: vx + 355, y: vy + MY + 5, "text-anchor": "end", class: "sim-small" }, layer).textContent = "What you can do:";
    const places = {};
    for (const [id, name, x] of PLACES) {
      const g = el("g", {}, layer), [cx, cy] = P(x, MY);
      const rect = el("rect", { x: cx - 55, y: cy - 14, width: 110, height: 28, rx: 6, "stroke-width": 2 }, g);
      const text = el("text", { x: cx, y: cy + 5, "text-anchor": "middle", class: "sim-small" }, g);
      places[id] = { rect, text, name };
    }
    const closePlace = id => {
      const p = places[id];
      p.rect.setAttribute("fill", "#f1f3f5");
      p.rect.setAttribute("stroke", "#adb5bd");
      p.text.textContent = "✕ " + p.name;
      p.text.style.fill = GREY;
      p.text.style.fontWeight = "";
    };
    const openPlaces = () => {
      for (const id in places) {
        const p = places[id];
        p.rect.setAttribute("fill", "#d3f9d8");
        p.rect.setAttribute("stroke", PI);
        p.text.textContent = "✓ " + p.name;
        p.text.style.fill = PI;
        p.text.style.fontWeight = 700;
      }
    };

    // step numbers under the stations; the current one orange, earlier ones grey
    const badgeLayer = el("g", {}, layer);
    let badges = {};
    const addBadge = (n, key) => {
      for (const k in badges) badges[k].forEach(b => b.querySelector("circle").setAttribute("fill", GREY));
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

    // a case: n = number of numbered steps; target: replay up to this step (Back)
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
      openPlaces();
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
      doneHint.textContent = "choose a case to see it again";
      caseBtns.forEach(b => b.classList.remove("sim-disabled"));
      busy = false;
    };

    // steps 1-3: the same in both cases
    const start = async () => {
      await step("Your project runs until the end date of its REK approval", "user");
      color(ADMIN);
      await moveTo("notice");
      await step("The admin tells you 3-6 months before the REK end date", "notice");
      color(PI);
      await moveTo("decide");
      await step("You decide: extend the REK or end the project", "decide");
    };

    caseBtns.push(button(vw / 2 - 110, 158, 200, "▶ REK extended", () => run(4, async () => {
      await start();
      await step("You get a REK extension: the project stays active ✓", "decide");
    }), "small", 26));

    caseBtns.push(button(vw / 2 + 110, 158, 200, "▶ Project ends", () => run(7, async () => {
      await start();
      await moveTo("export");
      await step("Before the end you can export an offline copy of your data", "export");
      color(ADMIN);
      await moveTo("closed");
      await step("The admin closes the project", "closed");
      await moveTo("gA");
      closePlace("add");
      await fiona("No new data can be added to the project…", "gA", 1500);
      await moveTo("access");
      closePlace("view");
      closePlace("export");
      await step("The admin removes your project role: you no longer see the data", "access");
      await moveTo("data");
      await step("Later your data is deleted or fully anonymized", "data");
    }), "small", 26));

    openPlaces();
  },
};
