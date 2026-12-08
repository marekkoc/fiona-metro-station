// Fiona Metro-Style Simulation - Access control: simple simulation for end users, opened from the map (tutorials.js)
// Created: 2026-12-07, Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low
// Updated: 2026-12-08 - rebuilt for end users: four stations = your steps (Log in, Open <module>, Choose a project, Download);
//          Fiona's automatic work at the gears (⚙) between them: unnumbered message lines, no Next;
//          three cases (Log in and download, Wrong password, No access); no security log depot, no "before login" line
// Updated: 2026-12-08 - every padlock opens the scene with Exports as the example
// Updated: 2026-12-08 - Wrong password and No access go on to a good end (correct password; access given)
// Updated: 2026-12-08 - own steps per module (FLOWS): Exports and Migrate; other padlocks still show Exports
// Updated: 2026-12-08 - Migrate: "Fiona checks your permissions" as in Exports (the right is given by the admin)
// Updated: 2026-12-08 - NoAssign: own steps (choose a study, Export, download the ZIP)
// Source (checked in code 2026-12-07):
//   applications/User/login.php:6-26 - user name and password compared with passwords.json; wrong: saved in audit.log
//   php/AC.php:613-679 check_logged, check_permission - login and permission checked by the module
//   Exports/php/getProjects.php:13-35 - only your projects; php/downloadZipFile.php:30 - project access checked again
//   Migrate (checked 2026-12-08): index.php:23-27 - permission Migrate checked but not used (any logged-in user);
//   js/all.js:77-86 Search (coupling list in CDMS), :97-100 Valid? / Validate All (Clinical PACS), :137-140 Move
//   NoAssign (checked 2026-12-08): index.php:21-25 - permission Export checked but not used; js/all.js:13 study list
//   (Assign/php/getNoTransferred.php), :160-195 Export (php/workflowFionaAnalyzer.php: login only), download of the ZIP

SIM_SCENES.access = {
  draw(layer, { view, module }) {
    const [vx, vy, vw, vh] = view;
    const P = (x, y) => [vx + x, vy + y];                    // scene units (0..vw, 0..vh) -> map units
    const LY = 285;                                           // the line
    // each module with its own steps: subtitle, x of your steps (stations) and Fiona's work (gears) between them
    const FLOWS = {
      exports: {
        sub: "How you get to your data - example: Exports",
        X: { user: 90, login: 250, gA: 345, module: 440, gB: 535, project: 630, gC: 725, data: 820 },
        stations: [["project", "Choose\na project"], ["data", "Download"]],
      },
      migrate: {
        sub: "How you bring your studies from Clinical PACS to Research PACS",
        X: { user: 90, login: 210, gA: 300, module: 390, search: 490, gB: 580, validate: 670, gC: 755, move: 840 },
        stations: [["search", "Search the\ncoupling list"], ["validate", "Validate\nAll"], ["move", "Move\nAll"]],
      },
      noassign: {
        sub: "How you export a study that is not assigned to a project",
        X: { user: 90, login: 205, gA: 290, module: 375, gB: 465, study: 560, export: 660, gC: 750, download: 840 },
        stations: [["study", "Choose\na study"], ["export", "Export"], ["download", "Download"]],
      },
    };
    const flowId = module && FLOWS[module.id] ? module.id : "exports";   // other padlocks: Exports as the example
    const F = FLOWS[flowId], mod = byId[flowId], X = F.X;

    // frame and title
    el("rect", { x: vx + 20, y: vy + 20, width: vw - 40, height: vh - 40, rx: 16, class: "sim-backdrop" }, layer);
    el("text", { x: vx + vw / 2, y: vy + 62, "text-anchor": "middle", class: "sim-title" }, layer).textContent = "Access control";
    el("text", { x: vx + vw / 2, y: vy + 96, "text-anchor": "middle", class: "sim-text" }, layer)
      .textContent = F.sub;
    el("text", { x: vx + vw / 2, y: vy + 124, "text-anchor": "middle", class: "sim-small" }, layer)
      .textContent = "Choose a case. Numbered steps are yours: click Next ▶. At ⚙ Fiona works by itself.";

    el("path", { d: `M${P(X.user, LY)} H${vx + Math.max(...Object.values(X))}`, class: "sim-line" }, layer);   // to the last station

    // stations (your steps) and gears (Fiona)
    const stations = {};
    const st = (key, name, kind) => {
      const g = el("g", { class: "station " + kind }, layer), [cx, cy] = P(X[key], LY);
      if (kind === "external") el("rect", { x: cx - 14, y: cy - 14, width: 28, height: 28, rx: 6 }, g);
      else el("circle", { cx, cy, r: kind === "module" ? 12 : 9 }, g);
      const lines = name.split("\n");                       // a long name in two lines
      lines.forEach((l, i) => el("text", { x: cx, y: cy - 30 - (lines.length - 1 - i) * 18, "text-anchor": "middle" }, g).textContent = l);
      stations[key] = g;
    };
    const gear = key => {
      const g = el("g", { class: "sim-gear" }, layer), [cx, cy] = P(X[key], LY);
      el("circle", { cx, cy, r: 13 }, g);
      el("text", { x: cx, y: cy + 6, "text-anchor": "middle" }, g).textContent = "⚙";
      el("text", { x: cx, y: cy - 22, "text-anchor": "middle", class: "sim-small" }, g).textContent = "Fiona";
      stations[key] = g;
    };
    st("user", "You", "external");
    st("login", "Log in", "step");
    st("module", "Open\n" + mod.name, "module");
    F.stations.forEach(([key, name]) => st(key, name, "step"));
    ["gA", "gB", "gC"].forEach(gear);

    // step numbers under the stations (the same numbers as in the messages); the current one orange, earlier ones grey
    const badgeLayer = el("g", {}, layer);
    let badges = {};                                          // station key -> [badge]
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

    // message lines (the last four: the oldest on top, the newest at the bottom and bright); Fiona's lines in blue
    const N = 4;
    el("rect", { x: vx + 250, y: vy + 382, width: vw - 290, height: 22 + N * 24, rx: 8, class: "sim-msgbox" }, layer);
    const msgs = [...Array(N)].map((_, i) => el("text", { x: vx + 264, y: vy + 406 + i * 24, class: "sim-msg" }, layer));
    let hist = [];                                            // [{ t, fiona }]
    const render = () => msgs.forEach((m, i) => {
      const h = hist[hist.length - N + i];
      m.textContent = h ? h.t : "";
      m.setAttribute("class", "sim-msg" + (h && h.fiona ? " sim-msg-fiona" : "") + (i === N - 1 ? " sim-msg-new" : ""));
    });
    const say = (t, fiona = false) => { hist.push({ t, fiona }); render(); };
    const clearMsgs = () => { hist = []; render(); };

    // small helper: a button (class action) at scene point (x, y)
    const button = (x, y, w, label, onClick, cls = "", h = 32) => {   // h: height (small buttons: 26)
      const [bx, by] = P(x, y);
      const b = el("g", { class: "action " + cls, transform: `translate(${bx} ${by})` }, layer);
      el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 6 }, b);
      el("text", { x: 0, y: h < 32 ? 4 : 5, "text-anchor": "middle" }, b).textContent = label;
      b.addEventListener("click", onClick);
      return b;
    };

    // control panel on the left: Back / Next (or the left / right arrow keys), step counter
    let pending = null;                                       // the step waiting for Back / Next: { resolve, reject }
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
    const back = () => { if (pending && stepNo > 1) release().reject(new Error("back")); };   // run() replays the case
    const onKey = e => {
      if (!layer.isConnected) return document.removeEventListener("keydown", onKey);
      if (e.key === "ArrowRight" && pending) { e.preventDefault(); next(); }
      if (e.key === "ArrowLeft" && pending) { e.preventDefault(); back(); }
    };
    document.addEventListener("keydown", onKey);

    // animation helpers; everything stops when the scene is closed (layer emptied)
    const token = el("g", { class: "sim-token" }, layer);
    el("circle", { r: 10, fill: "#2f9e44" }, token);
    token.style.display = "none";
    const alive = () => layer.isConnected;
    const replay = () => stepNo < skipTo;                     // replay after Back: no animation, no waiting
    const pos = key => [X[key], LY];
    const moveTo = (key, ms = 600) => new Promise(r => {     // along the line to a station or gear
      const [x0, y0] = tokenAt, [x1, y1] = P(...pos(key));
      tokenAt = [x1, y1];
      if (replay()) { token.setAttribute("transform", `translate(${x1} ${y1})`); return r(); }
      const t0 = performance.now();
      const frame = now => {
        if (!alive()) return r();
        const f = Math.min(1, (now - t0) / ms);
        token.setAttribute("transform", `translate(${x0 + (x1 - x0) * f} ${y0 + (y1 - y0) * f})`);
        if (f < 1) requestAnimationFrame(frame); else r();
      };
      requestAnimationFrame(frame);
    });
    let tokenAt = P(X.user, LY);
    const color = c => token.querySelector("circle").setAttribute("fill", c);
    const blink = ms => {                                     // the token blinks: Fiona is working
      const t0 = performance.now();
      const tick = () => {
        const t = performance.now() - t0;
        token.style.opacity = !alive() || t >= ms ? 1 : (Math.floor(t / 200) % 2 ? 0.25 : 1);
        if (alive() && t < ms) setTimeout(tick, 50);
      };
      tick();
    };
    const current = key => { for (const k in stations) stations[k].classList.toggle("sim-current", k === key); };

    // your step: number, message, badge, counter, current station; then wait (Back / Next or the arrow keys)
    // skipTo: replay after Back; the steps before it do not wait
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
    // Fiona's work: a line with ⚙ (no number), the token blinks at the gear, then it goes on by itself
    const fiona = async (text, key, ms = 1200) => {
      if (!alive()) throw new Error("closed");
      say(`   ⚙ ${text}`, true);
      current(key);
      if (replay()) return;
      blink(ms);
      await new Promise(r => setTimeout(r, ms));
      if (!alive()) throw new Error("closed");
    };

    // the cases: one at a time; n = number of your steps (for the counter); target: replay up to this step (Back)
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
      token.style.display = "";
      color("#2f9e44");
      tokenAt = P(X.user, LY);
      token.setAttribute("transform", `translate(${tokenAt})`);
      try { await steps(); } catch (e) {
        if (e.message === "back" && alive()) run(n, steps, stepNo - 1);   // Back: the same case up to the previous step
        return;                                               // or the scene closed
      }
      current(null);
      token.style.display = "none";
      counter.textContent = "Done";
      doneHint.textContent = "choose another case";
      caseBtns.forEach(b => b.classList.remove("sim-disabled"));
      busy = false;
    };

    // parts shared by the cases
    const logIn = async () => {
      await step("You open the Fiona login page", "user");
      await moveTo("login");
      await step("You enter your user name and password", "login");
      await moveTo("gA");
      await fiona("Fiona checks your user name and password…", "gA");
    };
    const moduleOpens = async () => {
      await fiona(`Fiona checks your permissions for ${mod.name}…`, "gA");
      await moveTo("module");
      await step(`${mod.name} opens ✓`, "module");
    };
    const wrongPassword = ["▶ Wrong password", 5, async () => {
      await logIn();
      color("#e03131");
      await fiona("Fiona saves the failed login in the security log", "gA", 900);
      await moveTo("login");
      await step("Wrong user name or password ✗ - try again", "login");
      color("#2f9e44");                                       // the second try: correct password
      await step("You enter the correct password", "login");
      await moveTo("gA");
      await fiona("Fiona checks your user name and password…", "gA");
      await moduleOpens();
    }];
    const loadProjects = async () => {
      await moveTo("gB");
      await fiona("Fiona loads the list of your projects…", "gB");
    };
    const CASES = {
      exports: [
        ["▶ Log in and download", 5, async () => {
          await logIn();
          await moduleOpens();
          await loadProjects();
          await moveTo("project");
          await step("You choose your project from the list", "project");
          await moveTo("gC");
          await fiona("Fiona checks your access to this project…", "gC");
          await moveTo("data");
          await step("You download the data ✓", "data");
        }],
        wrongPassword,
        ["▶ No access", 7, async () => {
          await logIn();
          await moduleOpens();
          await loadProjects();
          color("#e03131");
          await moveTo("project");
          await step("Your project is not on the list ✗", "project");
          await step("Ask the project owner or the Fiona admin for access", "project");
          color("#2f9e44");                                   // access given: the list again
          await step("You get access to the project", "project");
          await loadProjects();
          await moveTo("project");
          await step("Your project is on the list ✓ - choose it and download", "project");
        }],
      ],
      migrate: [                                              // no "No access": Migrate checks the permission but does not use it
        ["▶ Log in and migrate", 6, async () => {
          await logIn();
          await moduleOpens();
          await moveTo("search");
          await step("You search the coupling list for your project", "search");
          await moveTo("gB");
          await fiona("Fiona searches the coupling list in CDMS…", "gB");
          await moveTo("validate");
          await step("You click Validate All", "validate");
          await moveTo("gC");
          await fiona("Fiona looks for the AccessionNumbers in Clinical PACS…", "gC");
          await moveTo("move");
          await step("You click Move All ✓", "move");
          await fiona("Fiona moves the studies from Clinical PACS to Research PACS…", "move", 1800);
        }],
        wrongPassword,
      ],
      noassign: [                                             // no "No access": NoAssign checks the permission but does not use it
        ["▶ Log in and export", 6, async () => {
          await logIn();
          await moduleOpens();
          await moveTo("gB");
          await fiona("Fiona loads the list of studies in quarantine…", "gB");
          await moveTo("study");
          await step("You choose a study and enter project, participant and event", "study");
          await moveTo("export");
          await step("You choose Download and click Export", "export");
          await moveTo("gC");
          await fiona("Fiona pseudonymizes the study and packs it into a ZIP…", "gC", 1500);
          await moveTo("download");
          await step("You download the ZIP ✓", "download");
        }],
        wrongPassword,
      ],
    }[flowId];
    CASES.forEach(([label, n, fn], i) => caseBtns.push(
      button(vw / 2 + (i - (CASES.length - 1) / 2) * 190, 165, 180, label, () => run(n, fn), "small", 26)));
  },
};
