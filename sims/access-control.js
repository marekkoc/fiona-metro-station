// Fiona Metro-Style Simulation - Access control (AC.php): detailed simulation, opened from the map (tutorials.js)
// Created: 2026-12-07, Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low
// Updated: 2026-12-07 - Login line: User -> login.php -> check_logged -> check_permission -> module;
//          passwords.json, audit.log; four cases (log in, wrong password, not logged in, no permission)
// Updated: 2026-12-07 - two modes: Step (like a debugger: "Next step" or space) and Auto (slower, pause after each step);
//          step counter, current station highlighted; case buttons in a row over the line
// Source (checked in code 2026-12-07):
//   applications/User/login.php:6-26 - MD5 of the password made in the browser, compared with $USERS (passwords.json);
//     OK: $_SESSION["logged"], redirect to the module; wrong: audit("login", "incorrect password ...")
//   php/AC.php:659-679 check_logged - no session: audit("check_logged failed"), redirect to login.php?url=<module>
//   php/AC.php:613-657 check_permission - user -> roles -> permissions in passwords.json;
//     not found: audit("check_permission", "<permission> as <user>", "FAILED")
// Planned: Admin line (addUser, addRoleToUser, email with UUID).

let accessMode = "step";                                      // kept while the page is open: "step" | "auto"

SIM_SCENES.access = {
  draw(layer, { view, module }) {
    const [vx, vy, vw, vh] = view;
    const P = (x, y) => [vx + x, vy + y];                    // scene units (0..vw, 0..vh) -> map units
    const mod = module || byId.exports;                       // opened from the building: Exports as the example
    const perm = (mod.access || "Export").match(/^[A-Za-z_]+/)[0];
    const LY = 230, BY = 290;                                 // the Login line; the direct link under it
    const X = { user: 110, login: 290, logged: 470, perm: 640, module: 810 };
    const AUTO_PAUSE = 2500, AUTO_SLOW = 2;                   // Auto: pause after each step (ms), moves 2x slower

    // frame and title
    el("rect", { x: vx + 20, y: vy + 20, width: vw - 40, height: vh - 40, rx: 16, class: "sim-backdrop" }, layer);
    el("text", { x: vx + vw / 2, y: vy + 70, "text-anchor": "middle", class: "sim-title" }, layer).textContent = "Access control (AC.php)";
    el("text", { x: vx + vw / 2, y: vy + 102, "text-anchor": "middle", class: "sim-text" }, layer)
      .textContent = `${mod.name}: login + permission ${perm}`;

    // direct link to the module (bookmark), under the line: User -> check_logged
    el("path", { d: `M${P(X.user, LY)} V${vy + BY} H${vx + X.logged} V${vy + LY}`, class: "sim-line sim-bypass" }, layer);
    el("text", { x: vx + 200, y: vy + BY - 8, "text-anchor": "middle", class: "sim-small" }, layer)
      .textContent = "direct link to the module";
    // the Login line
    el("path", { d: `M${P(X.user, LY)} H${vx + X.module}`, class: "sim-line" }, layer);

    // stations: name and the function under it
    const stations = {};
    const st = (key, name, sub, kind) => {
      const g = el("g", { class: "station " + kind }, layer), [cx, cy] = P(X[key], LY);
      if (kind === "external") el("rect", { x: cx - 14, y: cy - 14, width: 28, height: 28, rx: 6 }, g);
      else el("circle", { cx, cy, r: kind === "module" ? 12 : 9 }, g);
      el("text", { x: cx, y: cy - 44, "text-anchor": "middle" }, g).textContent = name;
      el("text", { x: cx, y: cy - 26, "text-anchor": "middle", class: "sim-small" }, g).textContent = sub;
      stations[key] = g;
    };
    st("user", "User", "browser", "external");
    st("login", "Login page", "User/login.php", "step");
    st("logged", "Logged in?", "check_logged", "step");
    st("perm", "Permission?", `check_permission(${perm})`, "step");
    st("module", "🔒 " + mod.name, "module page", "module");

    // depots: passwords.json (read by login and check_permission), audit.log (failed checks)
    const depot = (x, y, w, name, sub) => {
      const g = el("g", { class: "sim-depot" }, layer), [cx, cy] = P(x, y);
      el("rect", { x: cx - w / 2, y: cy - 22, width: w, height: 44, rx: 6 }, g);
      el("text", { x: cx, y: cy - 2, "text-anchor": "middle" }, g).textContent = name;
      el("text", { x: cx, y: cy + 14, "text-anchor": "middle", class: "sim-small" }, g).textContent = sub;
      return g;
    };
    el("path", { d: `M${P(X.login, LY + 12)} L${P(400, 338)}`, class: "sim-link" }, layer);
    el("path", { d: `M${P(X.perm, LY + 12)} L${P(530, 338)}`, class: "sim-link" }, layer);
    const pw = depot(465, 360, 210, "passwords.json", "users, roles, permissions");
    const audit = depot(760, 360, 130, "audit.log", "failed checks");

    // message lines (the last three, the newest on top and bright)
    el("rect", { x: vx + 250, y: vy + 420, width: vw - 290, height: 84, rx: 8, class: "sim-msgbox" }, layer);
    const msgs = [0, 1, 2].map(i => el("text", { x: vx + 264, y: vy + 446 + i * 24, class: "sim-msg" + (i ? "" : " sim-msg-new") }, layer));
    const say = t => {
      for (let i = msgs.length - 1; i > 0; i--) msgs[i].textContent = msgs[i - 1].textContent;
      msgs[0].textContent = t;
    };
    const clearMsgs = () => msgs.forEach(m => m.textContent = "");

    // small helper: a button (class action) at scene point (x, y)
    const button = (x, y, w, label, onClick, cls = "") => {
      const [bx, by] = P(x, y);
      const b = el("g", { class: "action " + cls, transform: `translate(${bx} ${by})` }, layer);
      el("rect", { x: -w / 2, y: -16, width: w, height: 32, rx: 6 }, b);
      el("text", { x: 0, y: 5, "text-anchor": "middle" }, b).textContent = label;
      b.addEventListener("click", onClick);
      return b;
    };

    // control panel on the left (like a debugger): mode, Next step, step counter
    let mode = accessMode, nextResolve = null, autoTimer = null;
    const modeBtns = {
      step: button(85, 345, 86, "Step", () => setMode("step"), "small sim-mode"),
      auto: button(175, 345, 86, "Auto", () => setMode("auto"), "small sim-mode"),
    };
    const nextBtn = button(130, 395, 176, "▶ Next step", () => next(), "sim-next");
    const counter = el("text", { x: vx + 130, y: vy + 445, "text-anchor": "middle", class: "sim-text" }, layer);
    const hint = el("text", { x: vx + 130, y: vy + 468, "text-anchor": "middle", class: "sim-small" }, layer);
    const setMode = m => {
      mode = accessMode = m;
      for (const k in modeBtns) modeBtns[k].classList.toggle("sim-active", k === m);
      nextBtn.style.display = m === "step" ? "" : "none";
      hint.textContent = m === "step" ? "or press the space bar" : `pause ${AUTO_PAUSE / 1000} s after each step`;
      clearTimeout(autoTimer);
      if (nextResolve && m === "auto") autoTimer = setTimeout(next, 600);   // switched while waiting: go on
      nextBtn.classList.toggle("pulse", !!nextResolve && m === "step");
    };
    const next = () => {
      if (!nextResolve) return;
      const r = nextResolve;
      nextResolve = null;
      clearTimeout(autoTimer);
      nextBtn.classList.remove("pulse");
      r();
    };
    const onKey = e => {
      if (!layer.isConnected) return document.removeEventListener("keydown", onKey);
      if (e.key === " " && nextResolve) { e.preventDefault(); next(); }
    };
    document.addEventListener("keydown", onKey);

    // animation helpers; everything stops when the scene is closed (layer emptied)
    const token = el("g", { class: "sim-token" }, layer);
    el("circle", { r: 10, fill: "#2f9e44" }, token);
    token.style.display = "none";
    const alive = () => layer.isConnected;
    const pause = ms => new Promise(r => setTimeout(r, ms));
    const moveTo = (pts, ms = 700) => new Promise(r => {     // along a polyline (scene units)
      if (mode === "auto") ms *= AUTO_SLOW;
      const abs = pts.map(([x, y]) => P(x, y)), seg = [];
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

    // one step: message, current station highlighted, counter; then wait (Step: Next / space, Auto: pause)
    let stepNo = 0, stepCount = 0;
    const step = (text, key) => {
      if (!alive()) return Promise.reject(new Error("closed"));
      say(text);
      stepNo++;
      counter.textContent = `Step ${stepNo} / ${stepCount}`;
      for (const k in stations) stations[k].classList.toggle("sim-current", k === key);
      return new Promise(r => {
        nextResolve = r;
        if (mode === "auto") autoTimer = setTimeout(next, AUTO_PAUSE);
        else nextBtn.classList.add("pulse");
      });
    };

    // the cases: one at a time; n = number of steps (for the counter)
    let busy = false;
    const caseBtns = [];
    const run = async (n, steps) => {
      if (busy) return;
      busy = true;
      caseBtns.forEach(b => b.classList.add("sim-disabled"));
      stepNo = 0; stepCount = n;
      clearMsgs();
      token.style.display = "";
      color("#2f9e44");
      token.setAttribute("transform", `translate(${P(X.user, LY)})`);
      try { await steps(); } catch (e) { return; }           // scene closed
      for (const k in stations) stations[k].classList.remove("sim-current");
      token.style.display = "none";
      counter.textContent = `Done (${stepCount} steps)`;
      caseBtns.forEach(b => b.classList.remove("sim-disabled"));
      busy = false;
    };
    const sendPassword = () => step("User: user name and password; the browser sends MD5(password)", "user");
    const loginOK = async () => {
      await moveTo([[X.user, LY], [X.login, LY]]);
      flashDepot(pw);
      await step("login.php: password OK (passwords.json) ✓ - session started, redirect", "login");
    };
    const checks = async allowed => {
      await moveTo([[X.login, LY], [X.logged, LY]]);
      await step("check_logged: session ✓", "logged");
      await moveTo([[X.logged, LY], [X.perm, LY]]);
      flashDepot(pw);
      if (allowed) {
        await step(`check_permission(${perm}): user -> roles -> permissions ✓`, "perm");
        await moveTo([[X.perm, LY], [X.module, LY]]);
        await step(`${mod.name} opened`, "module");
        return;
      }
      color("#e03131");
      await step(`check_permission(${perm}): user -> roles -> permissions, not found ✗`, "perm");
      toAudit("perm");
      await step(`audit.log: check_permission ${perm} as user FAILED`, "perm");
      await moveTo([[X.perm, LY], [X.user, LY]], 1000);
      await step(`User: no access to ${mod.name}; ask the project owner or admin for ${perm}`, "user");
    };
    const CASES = [
      ["▶ Log in", 5, async () => { await sendPassword(); await loginOK(); await checks(true); }],
      ["▶ Wrong password", 4, async () => {
        await sendPassword();
        await moveTo([[X.user, LY], [X.login, LY]]);
        flashDepot(pw);
        color("#e03131");
        await step("login.php: password does not match passwords.json ✗", "login");
        toAudit("login");
        await step("audit.log: login: incorrect password", "login");
        await moveTo([[X.login, LY], [X.user, LY]]);
        await step("User: \"Incorrect username/password. Please, try again.\"", "user");
      }],
      ["▶ Not logged in", 4, async () => {
        await step(`User: opens ${mod.name} with a direct link, not logged in`, "user");
        await moveTo([[X.user, LY], [X.user, BY], [X.logged, BY], [X.logged, LY]], 1100);
        color("#e03131");
        await step("check_logged: no session ✗", "logged");
        toAudit("logged");
        await step("audit.log: check_logged failed", "logged");
        await moveTo([[X.logged, LY], [X.login, LY]]);
        color("#2f9e44");
        await step(`redirect to login.php?url=${mod.name}: log in first`, "login");
      }],
      ["▶ No permission", 6, async () => { await sendPassword(); await loginOK(); await checks(false); }],
    ];
    CASES.forEach(([label, n, fn], i) => caseBtns.push(button(160 + i * 200, 145, 180, label, () => run(n, fn))));

    setMode(mode);
    counter.textContent = "Choose a case above";
    say("Step: Next step (or space) after each message; Auto: runs by itself");
  },
};
