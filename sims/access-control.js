// Fiona Metro-Style Simulation - Access control (AC.php): detailed simulation, opened from the map (tutorials.js)
// Created: 2026-12-07, Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low
// Updated: 2026-12-07 - Login line: User -> login.php -> check_logged -> check_permission -> module;
//          passwords.json, audit.log; four cases (log in, wrong password, not logged in, no permission)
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
    const perm = (mod.access || "Export").match(/^[A-Za-z_]+/)[0];
    const LY = 230;                                           // the Login line
    const X = { user: 110, login: 290, logged: 470, perm: 640, module: 810 };

    // frame and title
    el("rect", { x: vx + 20, y: vy + 20, width: vw - 40, height: vh - 40, rx: 16, class: "sim-backdrop" }, layer);
    el("text", { x: vx + vw / 2, y: vy + 70, "text-anchor": "middle", class: "sim-title" }, layer).textContent = "Access control (AC.php)";
    el("text", { x: vx + vw / 2, y: vy + 102, "text-anchor": "middle", class: "sim-text" }, layer)
      .textContent = `${mod.name}: login + permission ${perm}`;

    // direct link to the module (bookmark), under the line: User -> check_logged
    const BY = 290;
    el("path", { d: `M${P(X.user, LY)} V${vy + BY} H${vx + X.logged} V${vy + LY}`, class: "sim-line sim-bypass" }, layer);
    el("text", { x: vx + 200, y: vy + BY - 8, "text-anchor": "middle", class: "sim-small" }, layer)
      .textContent = "direct link to the module";
    // the Login line
    el("path", { d: `M${P(X.user, LY)} H${vx + X.module}`, class: "sim-line" }, layer);

    // stations: name and the function under it
    const st = (x, name, sub, kind) => {
      const g = el("g", { class: "station " + kind }, layer), [cx, cy] = P(x, LY);
      if (kind === "external") el("rect", { x: cx - 14, y: cy - 14, width: 28, height: 28, rx: 6 }, g);
      else el("circle", { cx, cy, r: kind === "module" ? 12 : 9 }, g);
      el("text", { x: cx, y: cy - 44, "text-anchor": "middle" }, g).textContent = name;
      el("text", { x: cx, y: cy - 26, "text-anchor": "middle", class: "sim-small" }, g).textContent = sub;
      return g;
    };
    st(X.user, "User", "browser", "external");
    st(X.login, "Login page", "User/login.php", "step");
    st(X.logged, "Logged in?", "check_logged", "step");
    st(X.perm, "Permission?", `check_permission(${perm})`, "step");
    st(X.module, "🔒 " + mod.name, "module page", "module");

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

    // message lines (the last three)
    el("rect", { x: vx + 250, y: vy + 420, width: vw - 290, height: 84, rx: 8, class: "sim-msgbox" }, layer);
    const msgs = [0, 1, 2].map(i => el("text", { x: vx + 264, y: vy + 446 + i * 24, class: "sim-msg" }, layer));
    const say = t => {
      for (let i = msgs.length - 1; i > 0; i--) msgs[i].textContent = msgs[i - 1].textContent;
      msgs[0].textContent = t;
    };
    say("Choose a case on the left.");

    // animation helpers; everything stops when the scene is closed (layer emptied)
    const alive = () => layer.isConnected && layer.contains(token);
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const moveTo = (pts, ms = 700) => new Promise(r => {         // along a polyline (scene units)
      const abs = pts.map(([x, y]) => P(x, y)), seg = [];
      let total = 0;
      for (let i = 1; i < abs.length; i++) { const l = Math.hypot(abs[i][0] - abs[i - 1][0], abs[i][1] - abs[i - 1][1]); seg.push(l); total += l; }
      const t0 = performance.now();
      const step = now => {
        if (!alive()) return r();
        let d = Math.min(1, (now - t0) / ms) * total, i = 0;
        while (i < seg.length - 1 && d > seg[i]) d -= seg[i++];
        const f = seg[i] ? d / seg[i] : 1, a = abs[i], b = abs[i + 1] || a;
        token.setAttribute("transform", `translate(${a[0] + (b[0] - a[0]) * f} ${a[1] + (b[1] - a[1]) * f})`);
        if ((now - t0) < ms) requestAnimationFrame(step); else r();
      };
      requestAnimationFrame(step);
    });
    const flashDepot = g => { g.classList.add("sim-hl"); setTimeout(() => g.classList.remove("sim-hl"), 900); };
    const toAudit = (x, text) => {                              // log icon flies to audit.log
      const [ax, ay] = P(760, 345), [sx, sy] = P(x, LY);
      const ic = el("text", { x: 0, y: 0, "text-anchor": "middle", class: "sim-icon" }, layer);
      ic.textContent = "📄";
      const t0 = performance.now();
      const step = now => {
        const f = Math.min(1, (now - t0) / 900);
        ic.setAttribute("transform", `translate(${sx + (ax - sx) * f} ${sy + (ay - sy) * f})`);
        if (f < 1 && layer.isConnected) requestAnimationFrame(step); else { ic.remove(); if (layer.isConnected) flashDepot(audit); }
      };
      requestAnimationFrame(step);
      say("audit.log: " + text);
    };
    const color = c => token.querySelector("circle").setAttribute("fill", c);

    // the token: one request at a time
    const token = el("g", { class: "sim-token" }, layer);
    el("circle", { r: 10, fill: "#2f9e44" }, token);
    token.style.display = "none";
    let busy = false;
    const run = async steps => {
      if (busy) return;
      busy = true;
      token.style.display = "";
      color("#2f9e44");
      token.setAttribute("transform", `translate(${P(X.user, LY)})`);
      await steps();
      if (alive()) token.style.display = "none";
      busy = false;
    };
    const login = async ok => {
      say("User: user name and password; the browser sends MD5(password)");
      await moveTo([[X.user, LY], [X.login, LY]]);
      flashDepot(pw); await wait(700); if (!alive()) return false;
      if (!ok) {
        color("#e03131");
        say("login.php: password does not match passwords.json ✗");
        toAudit(X.login, "login: incorrect password");
        await wait(900); await moveTo([[X.login, LY], [X.user, LY]]);
        say("User: \"Incorrect username/password. Please, try again.\"");
        return false;
      }
      say("login.php: password OK ✓ - session started, redirect to the module");
      return true;
    };
    const check = async allowed => {
      await moveTo([[X.login, LY], [X.logged, LY]]);
      say("check_logged: session ✓"); await wait(500);
      await moveTo([[X.logged, LY], [X.perm, LY]]);
      flashDepot(pw); await wait(700); if (!alive()) return;
      if (!allowed) {
        color("#e03131");
        say(`check_permission(${perm}): user -> roles -> permissions, not found ✗`);
        toAudit(X.perm, `check_permission ${perm} as user FAILED`);
        await wait(900); await moveTo([[X.perm, LY], [X.user, LY]], 1000);
        say(`User: no access to ${mod.name}; ask the project owner or admin for ${perm}`);
        return;
      }
      say(`check_permission(${perm}): user -> roles -> permissions ✓`);
      await moveTo([[X.perm, LY], [X.module, LY]]);
      say(`${mod.name} opened`); await wait(600);
    };
    const CASES = [
      ["▶ Log in",          () => run(async () => { if (await login(true)) await check(true); })],
      ["▶ Wrong password",  () => run(() => login(false))],
      ["▶ Not logged in",   () => run(async () => {
        say(`User: opens ${mod.name} with a direct link, not logged in`);
        await moveTo([[X.user, LY], [X.user, BY], [X.logged, BY], [X.logged, LY]], 1100);
        if (!alive()) return;
        color("#e03131");
        say("check_logged: no session ✗");
        toAudit(X.logged, "check_logged failed");
        await wait(900); await moveTo([[X.logged, LY], [X.login, LY]]);
        color("#2f9e44");
        say(`redirect to login.php?url=${mod.name}: log in first`);
        await wait(800);
      })],
      ["▶ No permission",   () => run(async () => { if (await login(true)) await check(false); })],
    ];
    CASES.forEach(([label, fn], i) => {
      const [bx, by] = P(130, 335 + i * 44);
      const b = el("g", { class: "action", transform: `translate(${bx} ${by})` }, layer);
      el("rect", { x: -90, y: -17, width: 180, height: 34, rx: 6 }, b);
      el("text", { x: 0, y: 5, "text-anchor": "middle" }, b).textContent = label;
      b.addEventListener("click", fn);
    });
  },
};
