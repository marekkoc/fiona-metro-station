// Fiona Metro-Style Simulation - Access control (AC.php): detailed simulation, opened from the map (tutorials.js)
// Created: 2026-12-07, Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low
// Updated: 2026-12-07 - Login line: User -> login.php -> check_logged -> check_permission -> module;
//          passwords.json, audit.log; four cases (log in, wrong password, not logged in, no permission)
// Updated: 2026-12-07 - two modes: Step (like a debugger: "Next step" or space) and Auto (slower, pause after each step);
//          step counter, current station highlighted; case buttons in a row over the line
// Updated: 2026-12-07 - texts for end users: no file or function names
// Updated: 2026-12-07 - subtitle: the module is an example; stations: the checks are made by the module
// Updated: 2026-12-07 - quieter: no User list depot, no Auto mode; only Next (or space)
// Updated: 2026-12-07 - messages "<module> checks: ..."; after a login no stop at "Logged in?"
// Updated: 2026-12-07 - Back / Next buttons and the left / right arrow keys (instead of space);
//          Back replays the case without animation up to the previous step
// Updated: 2026-12-07 - messages: the module opens with what you can do
// Updated: 2026-12-07 - message lines in order: the oldest on top, the newest at the bottom (bright)
// Updated: 2026-12-07 - login: open the login page, enter, the login page checks (token blinks), result;
//          "bookmark" instead of "link"
// Updated: 2026-12-07 - simpler texts: "Fiona home page", "you choose <module>" (no bookmark, no link)
// Updated: 2026-12-07 - after a login: 0.5 s stop at "Logged in?" (the token blinks), no message
// Updated: 2026-12-07 - the login page check goes on by itself after blinking (no Next)
// Updated: 2026-12-07 - how to use it (under the subtitle); numbered messages, earlier ones grey; "Done - choose another case"
// Updated: 2026-12-07 - more space between the title lines; step numbers at the stations (the same as in the messages)
// Updated: 2026-12-07 - "Logged in?" after a login: an automatic step with a number (no Next); Back skips automatic steps
// Updated: 2026-12-07 - seven stations: ... -> <Permission> permission? -> module -> Project access? -> Data;
//          Exports/php/getProjects.php:13-35 (only your projects), php/downloadZipFile.php:30 (Export + Project<project>);
//          no Export permission: the page opens without projects (index.php:22-26 does not stop it)
// Updated: 2026-12-07 - fifth case: No project access (Export permission, but the project is not on your list)
// Updated: 2026-12-07 - smaller case buttons; "Not logged in" renamed "<module> before login"
// Updated: 2026-12-07 - Wrong password: you stay on the login page (login.php shows the error)
// Source (checked in code 2026-12-07):
//   applications/User/login.php:6-26 - MD5 of the password made in the browser, compared with $USERS (passwords.json);
//     OK: $_SESSION["logged"], redirect to the module; wrong: audit("login", "incorrect password ...")
//   php/AC.php:659-679 check_logged - no session: audit("check_logged failed"), redirect to login.php?url=<module>
//   php/AC.php:613-657 check_permission - user -> roles -> permissions in passwords.json;
//     not found: audit("check_permission", "<permission> as <user>", "FAILED")
// Planned: Admin line (addUser, addRoleToUser, email with UUID).

SIM_SCENES.access = {
  draw(layer, { view, module }) {
    const [vx, vy, vw, vh] = view;
    const P = (x, y) => [vx + x, vy + y];                    // scene units (0..vw, 0..vh) -> map units
    const mod = module || byId.exports;                       // opened from the building: Exports as the example
    const LY = 265, BY = 322;                                 // the Login line; the direct link under it
    const X = { user: 85, login: 215, logged: 345, perm: 460, module: 575, project: 690, data: 810 };
    const perm = (mod.access || "Export").match(/^[A-Za-z_]+/)[0];   // the permission the module checks (stations.js access)

    // frame and title
    el("rect", { x: vx + 20, y: vy + 20, width: vw - 40, height: vh - 40, rx: 16, class: "sim-backdrop" }, layer);
    el("text", { x: vx + vw / 2, y: vy + 62, "text-anchor": "middle", class: "sim-title" }, layer).textContent = "Access control";
    el("text", { x: vx + vw / 2, y: vy + 96, "text-anchor": "middle", class: "sim-text" }, layer)
      .textContent = `Explained based on the ${mod.name} module`;
    el("text", { x: vx + vw / 2, y: vy + 124, "text-anchor": "middle", class: "sim-small" }, layer)
      .textContent = "Choose a case, then click Next ▶ for each step. ◀ Back goes one step back.";

    // direct link to the module (bookmark), under the line: User -> check_logged
    el("path", { d: `M${P(X.user, LY)} V${vy + BY} H${vx + X.logged} V${vy + LY}`, class: "sim-line sim-bypass" }, layer);
    el("text", { x: vx + X.user + 12, y: vy + BY + 18, class: "sim-small" }, layer)   // under the line: the step numbers are above it
      .textContent = `you choose ${mod.name}`;
    // the Login line
    el("path", { d: `M${P(X.user, LY)} H${vx + X.data}`, class: "sim-line" }, layer);

    // stations: name and the function under it
    const stations = {};
    const st = (key, name, sub, kind) => {
      const g = el("g", { class: "station " + kind }, layer), [cx, cy] = P(X[key], LY);
      if (kind === "external") el("rect", { x: cx - 14, y: cy - 14, width: 28, height: 28, rx: 6 }, g);
      else el("circle", { cx, cy, r: kind === "module" ? 12 : 9 }, g);
      const lines = name.split("\n");                       // a long name in two lines
      lines.forEach((l, i) => el("text", { x: cx, y: cy - 44 - (lines.length - 1 - i) * 18, "text-anchor": "middle" }, g).textContent = l);
      if (sub) el("text", { x: cx, y: cy - 26, "text-anchor": "middle", class: "sim-small" }, g).textContent = sub;
      stations[key] = g;
    };
    st("user", "You", "Fiona home page", "external");
    st("login", "Login page", "user name and password", "step");
    st("logged", "Logged in?", "", "step");
    st("perm", `${perm}\npermission?`, "", "step");
    st("module", "🔒 " + mod.name, "page opens", "module");
    st("project", "Project\naccess?", "your projects only", "step");
    st("data", "Data", "download", "step");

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
      list.forEach((b, i) => b.setAttribute("transform", `translate(${vx + X[key] + (i - (list.length - 1) / 2) * 24} ${vy + LY + 30})`));
    };
    const clearBadges = () => { badgeLayer.replaceChildren(); badges = {}; };

    // depot: audit.log (failed checks)
    const depot = (x, y, w, name, sub) => {
      const g = el("g", { class: "sim-depot" }, layer), [cx, cy] = P(x, y);
      el("rect", { x: cx - w / 2, y: cy - 22, width: w, height: 44, rx: 6 }, g);
      el("text", { x: cx, y: cy - 2, "text-anchor": "middle" }, g).textContent = name;
      el("text", { x: cx, y: cy + 14, "text-anchor": "middle", class: "sim-small" }, g).textContent = sub;
      return g;
    };
    const audit = depot(760, 360, 130, "Security log", "failed attempts");

    // message lines (the last three, in order: the oldest on top, the newest at the bottom and bright)
    el("rect", { x: vx + 250, y: vy + 420, width: vw - 290, height: 84, rx: 8, class: "sim-msgbox" }, layer);
    const msgs = [0, 1, 2].map(i => el("text", { x: vx + 264, y: vy + 446 + i * 24, class: "sim-msg" + (i === 2 ? " sim-msg-new" : "") }, layer));
    const say = t => {
      for (let i = 0; i < msgs.length - 1; i++) msgs[i].textContent = msgs[i + 1].textContent;
      msgs[msgs.length - 1].textContent = t;
    };
    const clearMsgs = () => msgs.forEach(m => m.textContent = "");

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
    const backBtn = button(75, 395, 100, "◀ Back", () => back(), "sim-next sim-disabled");
    const nextBtn = button(185, 395, 100, "Next ▶", () => next(), "sim-next");
    const counter = el("text", { x: vx + 130, y: vy + 445, "text-anchor": "middle", class: "sim-text" }, layer);
    const doneHint = el("text", { x: vx + 130, y: vy + 466, "text-anchor": "middle", class: "sim-small" }, layer);   // under "Done"
    const release = () => {
      const p = pending;
      pending = null;
      nextBtn.classList.remove("pulse");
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
    const moveTo = (pts, ms = 700) => new Promise(r => {     // along a polyline (scene units)
      const abs = pts.map(([x, y]) => P(x, y)), seg = [];
      if (stepNo < skipTo) {                                  // replay after Back: no animation
        token.setAttribute("transform", `translate(${abs[abs.length - 1]})`);
        return r();
      }
      let total = 0;
      for (let i = 1; i < abs.length; i++) { const l = Math.hypot(abs[i][0] - abs[i - 1][0], abs[i][1] - abs[i - 1][1]); seg.push(l); total += l; }
      const t0 = performance.now();
      const frame = now => {
        if (!alive()) return r();
        let d = Math.min(1, (now - t0) / ms) * total, i = 0;
        while (i < seg.length - 1 && d > seg[i]) d -= seg[i++];
        const f = seg[i] ? d / seg[i] : 1, a = abs[i], b = abs[i + 1] || a;
        token.setAttribute("transform", `translate(${a[0] + (b[0] - a[0]) * f} ${a[1] + (b[1] - a[1]) * f})`);
        if ((now - t0) < ms) requestAnimationFrame(frame); else r();
      };
      requestAnimationFrame(frame);
    });
    const flashDepot = g => { g.classList.add("sim-hl"); setTimeout(() => g.classList.remove("sim-hl"), 1200); };
    const toAudit = key => {                                  // log icon flies from the station to audit.log
      if (stepNo < skipTo) return;                            // replay after Back: no animation
      const [ax, ay] = P(760, 345), [sx, sy] = P(X[key], LY);
      const ic = el("text", { x: 0, y: 0, "text-anchor": "middle", class: "sim-icon" }, layer);
      ic.textContent = "📄";
      const t0 = performance.now();
      const frame = now => {
        const f = Math.min(1, (now - t0) / 900);
        ic.setAttribute("transform", `translate(${sx + (ax - sx) * f} ${sy + (ay - sy) * f})`);
        if (f < 1 && alive()) requestAnimationFrame(frame); else { ic.remove(); if (alive()) flashDepot(audit); }
      };
      requestAnimationFrame(frame);
    };
    const color = c => token.querySelector("circle").setAttribute("fill", c);
    const blink = (ms = 1500) => {                            // the token blinks: something is being checked
      const t0 = performance.now();
      const tick = () => {
        const t = performance.now() - t0;
        token.style.opacity = !alive() || t >= ms ? 1 : (Math.floor(t / 200) % 2 ? 0.25 : 1);
        if (alive() && t < ms) setTimeout(tick, 50);
      };
      tick();
    };

    // one step: message, current station highlighted, counter; then wait (Back / Next or the arrow keys)
    // skipTo: replay after Back; the steps before it do not wait
    let stepNo = 0, stepCount = 0, skipTo = 0, autoNos = new Set();   // autoNos: numbers of the automatic steps
    const show = (text, key) => {                            // the step: number, message, badge, counter, station
      stepNo++;
      say(`${stepNo}. ${text}`);                              // numbered: the order of the steps
      addBadge(stepNo, key);                                  // and the same number at the station
      counter.textContent = `Step ${stepNo} / ${stepCount}`;
      for (const k in stations) stations[k].classList.toggle("sim-current", k === key);
    };
    const step = (text, key) => {
      if (!alive()) return Promise.reject(new Error("closed"));
      show(text, key);
      if (stepNo < skipTo) return Promise.resolve();
      return new Promise((resolve, reject) => {
        pending = { resolve, reject };
        nextBtn.classList.add("pulse");
        backBtn.classList.toggle("sim-disabled", stepNo <= 1);
      });
    };
    // an automatic step: numbered like the others, the token blinks, then it goes on by itself (no Next)
    const auto = async (text, key, ms) => {
      if (!alive()) throw new Error("closed");
      show(text, key);
      autoNos.add(stepNo);
      if (stepNo < skipTo) return;
      blink(ms);
      await new Promise(r => setTimeout(r, ms));
      if (!alive()) throw new Error("closed");
    };
    const prevManual = n => { do n--; while (autoNos.has(n)); return n; };   // Back: the previous step that waits

    // the cases: one at a time; n = number of steps (for the counter); target: replay up to this step (Back)
    let busy = false;
    const caseBtns = [];
    const run = async (n, steps, target = 0) => {
      if (busy && !target) return;
      busy = true;
      caseBtns.forEach(b => b.classList.add("sim-disabled"));
      stepNo = 0; stepCount = n; skipTo = target; autoNos = new Set();
      doneHint.textContent = "";
      clearMsgs();
      clearBadges();
      token.style.display = "";
      color("#2f9e44");
      token.setAttribute("transform", `translate(${P(X.user, LY)})`);
      try { await steps(); } catch (e) {
        if (e.message === "back" && alive()) run(n, steps, prevManual(stepNo));   // Back: the same case up to the previous step
        return;                                               // or the scene closed
      }
      for (const k in stations) stations[k].classList.remove("sim-current");
      token.style.display = "none";
      counter.textContent = "Done";
      doneHint.textContent = "choose another case";
      caseBtns.forEach(b => b.classList.remove("sim-disabled"));
      busy = false;
    };
    // the login page: open, enter user name and password, the check (token blinks); the result comes after it
    const sendPassword = async () => {
      await step("You open the login page", "user");
      await moveTo([[X.user, LY], [X.login, LY]]);
      await step("You enter your user name and password", "login");
      say("   The login page checks your user name and password…");   // not a step (no number): goes on by itself
      if (stepNo >= skipTo) {
        blink();
        await new Promise(r => setTimeout(r, 1500));
      }
      if (!alive()) throw new Error("closed");
    };
    const loginOK = () => step("Password correct ✓ - you are logged in", "login");
    const checks = async result => {                          // result: "ok" | "noperm" | "noproject"
      await moveTo([[X.login, LY], [X.logged, LY]]);
      await auto(`${mod.name} checks: logged in ✓`, "logged", 500);   // automatic, 0.5 s
      await moveTo([[X.logged, LY], [X.perm, LY]]);
      if (result !== "noperm") {
        await step(`${mod.name} checks: you have ${perm} permission ✓`, "perm");
        await moveTo([[X.perm, LY], [X.module, LY]]);
        await step(`${mod.name} opens`, "module");
        await moveTo([[X.module, LY], [X.project, LY]]);
        if (result === "ok") {
          await step(`${mod.name} shows only the projects you have access to ✓`, "project");
          await moveTo([[X.project, LY], [X.data, LY]]);
          await step("You download data from your project ✓", "data");
          return;
        }
        color("#e03131");                                     // getProjects.php: the project is not on the list
        await step(`${mod.name} shows only your projects; this one is not on the list ✗`, "project");
        await step("Ask the project owner for access to the project", "project");
        return;
      }
      color("#e03131");
      await step(`${mod.name} checks: no ${perm} permission ✗`, "perm");
      toAudit("perm");
      await step("The attempt is saved in the security log", "perm");
      await moveTo([[X.perm, LY], [X.module, LY]]);
      await step(`${mod.name} opens, but shows no projects`, "module");
      await step("Ask the project owner or the Fiona admin for access", "module");
    };
    const CASES = [
      ["▶ Log in", 8, async () => { await sendPassword(); await loginOK(); await checks("ok"); }],
      ["▶ Wrong password", 5, async () => {
        await sendPassword();
        color("#e03131");
        await step("Wrong user name or password ✗", "login");
        toAudit("login");
        await step("The failed login is saved in the security log", "login");
        await step("You see: \"Incorrect username/password. Please, try again.\"", "login");   // you stay on the login page
      }],
      [`▶ ${mod.name} before login`, 4, async () => {
        await step(`You choose ${mod.name} before logging in`, "user");
        await moveTo([[X.user, LY], [X.user, BY], [X.logged, BY], [X.logged, LY]], 1100);
        color("#e03131");
        await step(`${mod.name} checks: you are not logged in ✗`, "logged");
        toAudit("logged");
        await step("The attempt is saved in the security log", "logged");
        await moveTo([[X.logged, LY], [X.login, LY]]);
        color("#2f9e44");
        await step(`You go to the login page; after you log in, ${mod.name} opens`, "login");
      }],
      ["▶ No permission", 8, async () => { await sendPassword(); await loginOK(); await checks("noperm"); }],
      ["▶ No project access", 8, async () => { await sendPassword(); await loginOK(); await checks("noproject"); }],
    ];
    CASES.forEach(([label, n, fn], i) => caseBtns.push(button(vw / 2 + (i - 2) * 160, 162, 150, label, () => run(n, fn), "small", 26)));

  },
};
