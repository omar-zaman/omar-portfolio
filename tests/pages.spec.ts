import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import {
  ALL_PAGES,
  expectImagesLoaded,
  MISSING_PAGE,
  PAGES,
  scrollThrough,
} from "./site";

/** Collects errors from the start of the page load. */
function watchForErrors(page: Page, path: string) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(`Uncaught: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    // Chrome always reports the 404 of the missing page itself.
    const url = message.location().url;
    if (path === MISSING_PAGE && url && new URL(url).pathname === path) return;
    errors.push(`${message.text()} (${url})`);
  });
  return errors;
}

async function expectNoAxeViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(
    violations.map(({ id, help, nodes }) => ({
      id,
      help,
      elements: nodes.map(({ target }) => target.join(" ")),
    })),
  ).toEqual([]);
}

test("the sitemap lists every page that is tested", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    ([, url]) => new URL(url).pathname,
  );
  expect(paths.sort()).toEqual([...PAGES].sort());
});

for (const path of ALL_PAGES) {
  test.describe(path, () => {
    test("loads with no console errors", async ({ page }) => {
      const errors = watchForErrors(page, path);
      const response = await page.goto(path);
      expect(response?.status()).toBe(path === MISSING_PAGE ? 404 : 200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toBeVisible();
      await scrollThrough(page);
      await expectImagesLoaded(page);
      expect(errors).toEqual([]);
    });

    test("does not scroll sideways at 320px", async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto(path);
      await scrollThrough(page);
      await page.getByRole("button", { name: "Menu" }).click();
      const width = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      expect(width).toBeLessThanOrEqual(320);
    });

    test("does not show the word TODO", async ({ page }) => {
      const response = await page.goto(path);
      // The whole HTML file, which includes titles, alt text and page data.
      expect(await response?.text()).not.toMatch(/\bTODO\b/);
      expect(await page.locator("body").innerText()).not.toMatch(/\btodo\b/i);
    });

    test("has no axe violations", async ({ page }) => {
      await page.goto(path);
      await scrollThrough(page);
      await expectNoAxeViolations(page);
    });
  });
}

test("the open phone menu has no axe violations", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Only phones have the menu button.");
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.locator("#mobile-menu")).toBeVisible();
  await expectNoAxeViolations(page);
});
