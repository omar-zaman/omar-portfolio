// Saves /resume as a one-page PDF. Run it with: npm run resume:pdf
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdir, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = fileURLToPath(new URL("..", import.meta.url));
const pdfUrl = "/resume/Omar-Zaman-Resume.pdf";
const output = path.join(root, "public", pdfUrl);

/** Runs Next.js through Node, which needs no shell on any system. */
function next(...args) {
  const bin = path.join(root, "node_modules", "next", "dist", "bin", "next");
  return spawn(process.execPath, [bin, ...args], {
    cwd: root,
    stdio: "inherit",
  });
}

async function build() {
  const [code] = await once(next("build"), "exit");
  if (code !== 0) throw new Error("The build failed, so no PDF was made.");
}

/** Asks the system for a port that nothing is using. */
async function findFreePort() {
  const probe = createServer().listen(0, "127.0.0.1");
  await once(probe, "listening");
  const { port } = probe.address();
  probe.close();
  await once(probe, "close");
  return port;
}

const isRunning = (child) =>
  child.exitCode === null && child.signalCode === null;

async function waitUntilReady(server, url) {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (!isRunning(server)) throw new Error("The server stopped early.");
    const response = await fetch(url).catch(() => null);
    if (response?.ok) return;
    await sleep(200);
  }
  throw new Error(`${url} did not respond within 30 seconds.`);
}

async function stop(server) {
  if (!isRunning(server)) return;
  const exited = once(server, "exit");
  server.kill();
  await exited;
}

async function printPage(url) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    const link = await page.locator("a[download]").getAttribute("href");
    if (link !== pdfUrl) {
      throw new Error(`The download link is ${link}, but should be ${pdfUrl}.`);
    }
    return await page.pdf({ preferCSSPageSize: true });
  } finally {
    await browser.close();
  }
}

/** Chromium writes one uncompressed "/Type /Page" entry for each page. */
const countPages = (pdf) =>
  pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length ?? 0;

await build();
const port = await findFreePort();
const server = next("start", "-H", "127.0.0.1", "-p", String(port));
try {
  const url = `http://127.0.0.1:${port}/resume`;
  await waitUntilReady(server, url);
  const pdf = await printPage(url);

  // Checked before saving, so a bad PDF never replaces a good one.
  const pages = countPages(pdf);
  if (pages !== 1) {
    throw new Error(
      `The résumé has ${pages} pages, but must have 1. Shorten the text in src/content.`,
    );
  }
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, pdf);
  console.log(`Saved ${path.relative(root, output)} (1 page)`);
} finally {
  await stop(server);
}
