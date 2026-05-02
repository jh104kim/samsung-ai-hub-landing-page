import { mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, "../public/assets/references");

const targets = [
  {
    url: "https://www.samsung.com/global/business/compressor/",
    file: "samsung-compressor-home.png",
  },
  {
    url: "https://www.samsung.com/global/business/compressor/applications/unitary/",
    file: "samsung-compressor-unitary.png",
  },
  {
    url: "https://www.samsung.com/global/business/compressor/applications/special-recipro/",
    file: "samsung-compressor-special-recipro.png",
  },
];

async function dismissOverlays(page) {
  const selectors = [
    "button:has-text('Accept')",
    "button:has-text('accept')",
    "button:has-text('OK')",
    "button:has-text('Close')",
    "button[aria-label='close']",
    "button[aria-label='Close']",
    "a:has-text('Accept')",
  ];

  for (const selector of selectors) {
    const locator = page.locator(selector).first();
    try {
      if (await locator.isVisible({ timeout: 1000 })) {
        await locator.click({ timeout: 1000 });
      }
    } catch {
      // Ignore transient overlays and continue.
    }
  }
}

const edgePath = "/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = await chromium.launch({
  headless: true,
  executablePath: existsSync(edgePath) ? edgePath : undefined,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 2200 }, deviceScaleFactor: 1 });

await mkdir(outDir, { recursive: true });

for (const target of targets) {
  await page.goto(target.url, { waitUntil: "domcontentloaded", timeout: 120000 });
  await page.waitForTimeout(3000);
  await dismissOverlays(page);
  await page.screenshot({ path: path.join(outDir, target.file), fullPage: true });
}

await browser.close();
