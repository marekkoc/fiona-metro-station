// Fiona Metro-Style Simulation - Add a new user: simulation for end users, opened from the map (tutorials.js)
// Created: 2026-12-09, Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low
// Built like sims/access-control.js: stations on one line = steps of you (green token) and of the admin (orange token);
// Fiona's automatic work at the gears (⚙); at the end the padlocks of the modules open by the permissions of your role.
// Updated: 2026-12-09 - Apply station named as on the map: "Apply for research project", the case in a small third line
// Updated: 2026-12-09 - two scenes from one drawing: user (access to an existing project), newproject (Apply for new
//          research project, PI); the same steps as the two former cases
// Two cases: access to an existing project (Apply/access_exists.php) and a new research project (Apply/index.php, PI)
// Source (checked in code 2026-12-09, package_web_fiona-20260518):
//   Apply/index.php - new project request (PI): end-user contract, project acronym, REK, PI, data manager, users;
//   Apply/php/emailThis.php:21-30 - "New project request" to the PI, the data manager and the Fiona team; the project
//   itself is created by the admin by hand (not in the Apply code)
//   Apply/access_exists.php - request for access to an existing project (no login);
//   Apply/php/emailThisAccess.php:22-24 - emails to the PI, to the user and to the admin; Fiona saves nothing
//   User/admin.php:10 role admin; :507-556 Create user -> /php/getUser.php?action=create
//   php/AC.php:167-195 addUser (passwords.json, uuid, audit), :892-896 sendEmail "Set new password" (one-time link)
//   php/AC.php:351 addRoleToUser; roles hold permissions (Export, Migrate, Attach, Duplicate, Project<name>, ...)
//   User/setPassword.php:7-30 - password set with the uuid link (changePassword, removeUUID)
//   php/AC.php:613-679 check_logged, check_permission - the modules check your login and permissions

// only: "access" (scene user) or "new" (scene newproject); one case per scene
function drawAddUser(layer, { view }, only) {
  {
    const [vx, vy, vw, vh] = view;
    const P = (x, y) => [vx + x, vy + y];                    // scene units (0..vw, 0..vh) -> map units
    const LY = 255;                                           // the line (two-line names under the Start button)
    const X = { user: 70, apply: 170, gA: 255, create: 340, gB: 425, role: 510, password: 600, login: 690, gC: 780 };
    const MY = 342;                                           // row of the modules (padlocks)
    const MODS = [["noassign", 520], ["exports", 600], ["migrate", 680], ["attach", 760], ["duplicate", 840]];
    const OPEN = ["noassign", "exports"];                     // example role: the Export right
    const YOU = "#2f9e44", ADMIN = "#e8590c", NO = "#e03131";   // NO: no access (red)

    // frame and title
    el("rect", { x: vx + 20, y: vy + 20, width: vw - 40, height: vh - 40, rx: 16, class: "sim-backdrop" }, layer);
    el("text", { x: vx + vw / 2, y: vy + 62, "text-anchor": "middle", class: "sim-title" }, layer)
      .textContent = only === "new" ? "Apply for new research project" : "Add a new user";
    el("text", { x: vx + vw / 2, y: vy + 96, "text-anchor": "middle", class: "sim-text" }, layer)
      .textContent = only === "new" ? "How you (PI) apply for a new project and get your account"
                                    : "How you get an account on Fiona and access to the modules";
    el("text", { x: vx + vw / 2, y: vy + 124, "text-anchor": "middle", class: "sim-small" }, layer)
      .textContent = "Click the button, then Next ▶. Green: your steps, orange: the admin's steps. At ⚙ Fiona works by itself.";

    el("path", { d: `M${P(X.user, LY)} H${vx + X.gC}`, class: "sim-line" }, layer);
    // from the last gear down to the row of the modules
    el("path", { d: `M${P(X.gC, LY)} V${vy + MY} M${P(MODS[0][1], MY)} H${vx + MODS[MODS.length - 1][1]}`, class: "sim-line sim-bypass" }, layer);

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
    st("user", "You", "external", YOU);
    st("apply", "Apply for\nresearch project\n…", "step", YOU);   // as on the map; third line (small) set by the case (setApply)
    stations.apply.querySelectorAll("text")[2].setAttribute("class", "sim-small");
    const setApply = t => { stations.apply.querySelectorAll("text")[2].textContent = t; };
    st("create", "Create\nuser", "step", ADMIN);
    st("role", "Add\na role", "step", ADMIN);
    st("password", "Set\npassword", "step", YOU);
    st("login", "Log in", "step", YOU);
    ["gA", "gB", "gC"].forEach(gear);

    // modules with padlocks: 🔒 until your permissions open them
    // after login: green = access (🔓), red = no access (🔒); before: white
    const locks = {};
    for (const [id, x] of MODS) {
      const g = el("g", { class: "station module" }, layer), [cx, cy] = P(x, MY);
      const circle = el("circle", { cx, cy, r: 12 }, g);
      const name = el("text", { x: cx, y: cy + 26, "text-anchor": "middle", class: "sim-small" }, g);
      name.textContent = byId[id].name;
      locks[id] = { lock: el("text", { x: cx + 24, y: cy - 10, "text-anchor": "middle", class: "lock" }, g), circle, name };
    }
    // over the green modules: which right opened them (NoAssign/index.php:18-22 and Exports/index.php:16-23 check Export)
    const rightLabel = el("text", { x: vx + (MODS[0][1] + MODS[1][1]) / 2, y: vy + MY - 34, "text-anchor": "middle", class: "sim-small" }, layer);
    rightLabel.style.fill = YOU;
    rightLabel.style.fontWeight = 700;
    const setLocks = done => {                                // done: you are logged in, your role decides
      for (const id in locks) {
        const L = locks[id], ok = OPEN.includes(id), c = !done ? "" : ok ? YOU : NO;
        L.lock.textContent = done && ok ? "🔓" : "🔒";
        L.circle.style.fill = !done ? "" : ok ? "#d3f9d8" : "#ffe3e3";
        L.circle.style.stroke = c;
        L.name.style.fill = c;
        L.name.style.fontWeight = done ? 700 : "";
      }
      rightLabel.textContent = done ? "Export right" : "";
    };
    setLocks(false);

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
    el("circle", { r: 10, fill: YOU }, token);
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

    // a numbered step (you or the admin): message, badge, counter; then wait for Next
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
      setLocks(false);
      token.style.display = "";
      color(YOU);
      tokenAt = P(X.user, LY);
      token.setAttribute("transform", `translate(${tokenAt})`);
      try { await steps(); } catch (e) {
        if (e.message === "back" && alive()) run(n, steps, stepNo - 1);
        return;
      }
      current(null);
      token.style.display = "none";
      counter.textContent = "Done";
      doneHint.textContent = "click the button to see it again";
      caseBtns.forEach(b => b.classList.remove("sim-disabled"));
      busy = false;
    };

    // after the account is created: role, password, login, access (the same in both cases)
    const account = async () => {
      await moveTo("gB");
      await fiona("Fiona saves your account and writes the audit log…", "gB");
      await fiona("Fiona emails you a one-time link to set your password…", "gB");
      await moveTo("role");
      await step("The admin gives you a role - here with the Export right", "role");
      color(YOU);
      await moveTo("password");
      await step("You click the link in the email and set your password", "password");
      await moveTo("login");
      await step("You log in with your user name and password", "login");
      await moveTo("gC");
      await fiona("Fiona checks your password and the permissions of your role…", "gC");
      setLocks(true);
      await step("Export right: Exports, NoAssign open. Red: no access - ask admin", "gC");
    };
    const CASES = [
      ["access", "▶ Access to an existing project", "access to a project", async () => {     // Apply/access_exists.php
        await step("You open Apply for research project - no login needed", "user");
        await moveTo("apply");
        await step("You fill in the form (name, email, project, PI) and send it", "apply");
        await moveTo("gA");
        await fiona("Fiona emails the request to the PI, to you and to the admin…", "gA");
        color(ADMIN);
        await moveTo("create");
        await step("The admin creates your account (user name, email, full name)", "create");
        await account();
      }],
      ["new", "▶ Apply for new research project", "new project", async () => {           // Apply/index.php (PI)
        await step("You (PI) open Apply for research project - no login", "user");
        await moveTo("apply");
        await step("You accept the contract; enter project, REK, data manager, users", "apply");
        await moveTo("gA");
        await fiona("Fiona emails the New project request (you, data manager, Fiona team)…", "gA", 1500);
        color(ADMIN);
        await moveTo("create");
        await step("The admin creates the project and your account", "create");
        await account();
      }],
    ];
    const [, label, apply, fn] = CASES.find(c => c[0] === only);
    caseBtns.push(button(vw / 2, 158, 290, label, () => run(7, fn), "small", 26));
    setApply(apply);
  }
}
SIM_SCENES.user = { draw: (layer, opts) => drawAddUser(layer, opts, "access") };
SIM_SCENES.newproject = { draw: (layer, opts) => drawAddUser(layer, opts, "new") };
