// Record the map animation frame by frame: Brave headless + DevTools protocol, virtual time 40 ms per frame
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
const [url, outDir, startMs, frames, stepMs] = [process.argv[2], process.argv[3], +process.argv[4], +process.argv[5], +process.argv[6]];
mkdirSync(outDir, { recursive: true });
const port = 9333;
const brave = spawn("brave-browser", ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${port}`,
  `--user-data-dir=${outDir}/../brave-profile`, "--window-size=1840,1080", "about:blank"], { stdio: "ignore" });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === "page"); } catch {}
  if (!target) await sleep(200);
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener("open", r));
let id = 0; const pending = new Map(); const waiters = [];
ws.addEventListener("message", ev => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); }
  else if (m.method) for (const w of [...waiters]) if (w.method === m.method) { waiters.splice(waiters.indexOf(w), 1); w.resolve(m.params); }
});
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const once = method => new Promise(resolve => waiters.push({ method, resolve }));
const advance = async ms => { const p = once("Emulation.virtualTimeBudgetExpired");
  await send("Emulation.setVirtualTimePolicy", { policy: "pauseIfNetworkFetchesPending", budget: ms }); await p; };
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1840, height: 1080, deviceScaleFactor: 1, mobile: false });
await send("Emulation.setVirtualTimePolicy", { policy: "pause" });
const loaded = once("Page.loadEventFired");
await send("Page.navigate", { url });
await advance(500); await loaded;
await advance(startMs);                                   // run the animation until the start of the film
for (let f = 0; f < frames; f++) {
  const shot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${outDir}/frame-${String(f).padStart(3, "0")}.png`, Buffer.from(shot.data, "base64"));
  await advance(stepMs);
}
ws.close(); brave.kill();
console.log(`${frames} frames in ${outDir}`);
