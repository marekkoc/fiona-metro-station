// Fiona Metro-Style Simulation - captures the images and the animation for media/ (README)
// Runs Brave headless via the Chrome DevTools Protocol (Node 22+: built-in fetch and WebSocket, no packages).
// Map only (menu and coordinates hidden), animation on with Vehicles ∞; log icons at CDMS are hidden
// and the PNGs are taken only when no envelope covers the CDMS box.
//
// Usage (from the repo folder; takes about 2.5 min):
//   node tools/capture-media.mjs index.html <out dir>
// Output in <out dir>:
//   fiona-metro-map-1.png, fiona-metro-map-2.png  5520x3240 (1840x1080 map, scale 3), after 100 s and 130 s
//   frames/*.png, frames.txt                      ~6 s screencast with real frame durations
// Animation (in <out dir>):
//   ffmpeg -f concat -safe 0 -i frames.txt -vf "fps=25,format=yuv420p" -t 5 -c:v libx264 -crf 23 -movflags +faststart fiona-metro-animation.mp4
//   ffmpeg -i fiona-metro-animation.mp4 -vf "fps=15,scale=1280:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5" -loop 0 fiona-metro-animation.gif
// Check the images, then copy them to media/.
//
// Created: 2026.12.04
// Updated: 2026.12.04
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const [pageArg, outArg] = process.argv.slice(2);
if (!pageArg || !outArg) { console.error("Usage: node tools/capture-media.mjs <index.html> <out dir>"); process.exit(1); }
const page = resolve(pageArg), out = resolve(outArg);

mkdirSync(out + "/frames", { recursive: true });
const PORT = 9333;
const brave = spawn("brave-browser", ["--headless=new", `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${out}/profile`, "--window-size=1840,1080", "--hide-scrollbars", "--no-first-run", "about:blank"],
  { stdio: "ignore" });
const sleep = ms => new Promise(r => setTimeout(r, ms));

let targets;
for (let i = 0; i < 50 && !targets; i++) {
  await sleep(200);
  try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); } catch {}
}
const ws = new WebSocket(targets.find(t => t.type === "page").webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener("open", r));
let id = 0; const pending = new Map(); const handlers = [];
ws.addEventListener("message", ev => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); }
  else if (m.method) handlers.forEach(h => h(m));
});
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const js = expr => send("Runtime.evaluate", { expression: expr, awaitPromise: true });

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1840, height: 1080, deviceScaleFactor: 3, mobile: false });
const loaded = new Promise(r => handlers.push(m => m.method === "Page.loadEventFired" && r()));
await send("Page.navigate", { url: "file://" + page });
await loaded;
await sleep(1000);
// map only, full viewport, menu and coordinates hidden; animation on, more vehicles
await js(`(() => {
  const st = document.createElement("style");
  st.textContent = "#map{position:fixed;left:0;top:0;width:1840px;height:1080px;z-index:9999;background:#fff;border:0!important;border-radius:0!important;box-shadow:none!important} .toggles,#coords,.flash-redcap{display:none!important}";
  document.head.appendChild(st);
  for (let i = 0; i < 5; i++) document.getElementById("auto-up").click();
  document.getElementById("auto").click();
  return document.getElementById("auto-count").textContent;
})()`).then(r => console.log("vehicles:", r.result.value));

const shot = async name => {
  // wait until no envelope covers the CDMS box (max 10 s)
  for (let i = 0; i < 100; i++) {
    const busy = (await js(`(() => { const b = document.querySelector('.station[data-id="redcap"] rect').getBoundingClientRect();
      return [...document.querySelectorAll('.envelope')].some(e => { const r = e.getBoundingClientRect();
        return r.width > 0 && r.right > b.left - 4 && r.left < b.right + 4 && r.bottom > b.top - 4 && r.top < b.bottom + 4; }); })()`)).result.value;
    if (!busy) break;
    await sleep(100);
  }
  const r = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: 1840, height: 1080, scale: 1 } });
  writeFileSync(`${out}/${name}`, Buffer.from(r.data, "base64"));
  console.log("saved", name);
};
await sleep(100000); await shot("fiona-metro-map-1.png");
await sleep(30000); await shot("fiona-metro-map-2.png");

// animation: screencast frames with timestamps (scale 1: 1840x1080)
await send("Emulation.setDeviceMetricsOverride", { width: 1840, height: 1080, deviceScaleFactor: 1, mobile: false });
await sleep(500);
const frames = [];
handlers.push(m => {
  if (m.method !== "Page.screencastFrame") return;
  const n = frames.length;
  writeFileSync(`${out}/frames/f${String(n).padStart(4, "0")}.png`, Buffer.from(m.params.data, "base64"));
  frames.push(m.params.metadata.timestamp);
  send("Page.screencastFrameAck", { sessionId: m.params.sessionId });
});
await send("Page.startScreencast", { format: "png", maxWidth: 1840, maxHeight: 1080, everyNthFrame: 1 });
await sleep(6000);
await send("Page.stopScreencast");
// ffmpeg concat list with real frame durations
let list = "";
for (let i = 0; i < frames.length; i++) {
  const d = i + 1 < frames.length ? frames[i + 1] - frames[i] : 0.04;
  list += `file 'frames/f${String(i).padStart(4, "0")}.png'\nduration ${d.toFixed(4)}\n`;
}
writeFileSync(`${out}/frames.txt`, list);
console.log("frames:", frames.length, "span s:", (frames.at(-1) - frames[0]).toFixed(2));
ws.close(); brave.kill();
process.exit(0);
