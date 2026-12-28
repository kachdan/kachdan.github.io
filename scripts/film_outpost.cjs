// Films the real Outpost overview while its water level chart plays, for the FlumeKit card on the home page.
// Run it again when the Outpost overview changes. Needs Playwright and ffmpeg.
//   node scripts/film_outpost.cjs <address of outpost> <folder for frames> <output folder>
// The page's clock is stepped by hand, so every frame is exact.
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs"), path = require("path");
const [url, work, out] = process.argv.slice(2);
const FPS = 30, SPEED = 1.2, FROM = 250, TO = 5950; // under 5 seconds on screen, so it never needs a pause button

(async () => {
  const browser = await chromium.launch();
  for (const theme of ["dark", "light"]) {
    const dir = path.join(work, theme);
    fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.25, colorScheme: theme });
    await page.addInitScript(() => {
      let now = 0, id = 0, queue = new Map();
      const born = new Map();
      performance.now = () => now;
      window.requestAnimationFrame = (f) => { queue.set(++id, f); return id; };
      window.cancelAnimationFrame = (i) => queue.delete(i);
      window.__step = (ms) => {
        now += ms;
        const run = [...queue.values()]; queue = new Map(); run.forEach((f) => f(now));
        for (const a of document.getAnimations()) {
          if (!born.has(a)) { born.set(a, now); a.pause(); }
          a.currentTime = now - born.get(a);
        }
      };
    });
    await page.goto(url, { waitUntil: "load" });
    await page.evaluate((t) => { document.documentElement.dataset.theme = t; }, theme);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForSelector(".op-water");
    for (let t = 0; t < FROM; t += 25) await page.evaluate(() => window.__step(25));
    let n = 0;
    for (let t = FROM; t <= TO; t += (1000 / FPS) * SPEED) {
      await page.evaluate((ms) => window.__step(ms), (1000 / FPS) * SPEED);
      await page.waitForTimeout(12);
      await page.screenshot({ path: path.join(dir, `${String(n++).padStart(4, "0")}.png`) });
    }
    const name = theme === "dark" ? "overview-live" : "overview-live-light";
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(dir, "%04d.png"),
      "-an", "-c:v", "libx264", "-preset", "veryslow", "-crf", "23", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
      "-vf", "scale=out_color_matrix=bt709", "-movflags", "+faststart", path.join(out, `${name}.mp4`)]);
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", path.join(dir, `${String(n - 1).padStart(4, "0")}.png`), "-quality", "82", path.join(out, `${name}.webp`)]);
    console.log(theme, n, "frames", (n / FPS).toFixed(2), "seconds");
    await page.close();
  }
  await browser.close();
})();
