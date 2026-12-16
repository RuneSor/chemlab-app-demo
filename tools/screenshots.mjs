// Takes the README screenshots (iPhone and laptop) of the app served from this repo.
//
//   mkdir -p /tmp/pw && (cd /tmp/pw && npm i playwright@1)
//   python3 -m http.server 8123          # in the repo root
//   PLAYWRIGHT_DIR=/tmp/pw node tools/screenshots.mjs [baseUrl]
//
// Playwright lives outside the repo (no package.json here) and uses the system Chrome.
// Look through every image afterwards: layout errors only show up that way.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const base = process.argv[2] || "http://localhost:8123/";
const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "screenshots");

const pwDir = process.env.PLAYWRIGHT_DIR;
const require = createRequire(pwDir ? path.resolve(pwDir) + "/" : import.meta.url);
let chromium, devices;
try {
  ({ chromium, devices } = require("playwright"));
} catch {
  console.error("Fant ikke Playwright. Sett PLAYWRIGHT_DIR til en mappe der playwright er installert.");
  process.exit(1);
}

try {
  const res = await fetch(base);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
} catch (err) {
  console.error(`Appen svarer ikke på ${base} (${err.message}). Start: python3 -m http.server 8123`);
  process.exit(1);
}

// Ethanol on the bench, Norwegian UI. Only set when missing, so a reload keeps the state.
function seed() {
  if (!localStorage.getItem("kjemilab.bench_v1")) {
    localStorage.setItem("kjemilab.bench_v1", JSON.stringify({ C: 2, H: 6, O: 1 }));
  }
  if (!localStorage.getItem("kjemilab.lang_v1")) localStorage.setItem("kjemilab.lang_v1", "no");
}

const shots = [
  { file: "iphone.png", context: devices["iPhone 15"] },
  { file: "iphone-detaljer.png", context: devices["iPhone 15"], element: "C" },
  { file: "laptop.png", context: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 } },
];

mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const shot of shots) {
    const ctx = await browser.newContext({ ...shot.context, colorScheme: "dark", serviceWorkers: "block" });
    await ctx.addInitScript(seed);
    const page = await ctx.newPage();
    await page.goto(base);
    await page.locator("#periodicTable button").first().waitFor();
    if (shot.element) {
      // openElement is a global function in the app's classic <script>.
      await page.evaluate((sym) => openElement(sym), shot.element);
      await page.locator("#elementDialog[open]").waitFor();
      await page.waitForTimeout(200);
    }
    await page.screenshot({ path: path.join(outDir, shot.file) });
    console.log(`screenshots/${shot.file}`);
    await ctx.close();
  }
} finally {
  await browser.close();
}
