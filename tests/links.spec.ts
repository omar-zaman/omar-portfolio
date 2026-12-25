import { expect, test } from "@playwright/test";
import {
  ALL_PAGES,
  EMAIL,
  GITHUB,
  LINKEDIN,
  MISSING_PAGE,
  PAGES,
  PROJECT_LINKS,
  RESUME,
  RESUME_PDF,
} from "./site";

test("every internal link works", async ({ page, baseURL }) => {
  test.slow();
  const links = new Set<string>();
  for (const path of ALL_PAGES) {
    await page.goto(path);
    const urls = await page
      .locator("a[href]")
      .evaluateAll((all) => (all as HTMLAnchorElement[]).map(({ href }) => href));
    for (const url of urls) if (url.startsWith(baseURL!)) links.add(url);
  }
  expect(links.size).toBeGreaterThan(PAGES.length);

  for (const link of links) {
    await test.step(link, async () => {
      const { pathname, hash } = new URL(link);
      const response = await page.request.get(link);
      // The missing page's own "Skip to content" link stays on that page.
      const status = pathname === MISSING_PAGE ? 404 : 200;
      expect.soft(response.status(), link).toBe(status);

      const isFile = /\.\w+$/.test(pathname);
      const type = response.headers()["content-type"];
      if (isFile) expect.soft(type, link).toMatch(/^(image\/|application\/pdf)/);
      else expect.soft(type, link).toContain("text/html");

      if (hash) {
        await page.goto(link);
        await expect.soft(page.locator(hash), link).toBeInViewport();
      }
    });
  }
});

test("the hero buttons go to the work section and the résumé", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "See my work" }).click();
  await expect(page.locator("#work-heading")).toBeInViewport();
  await page.getByRole("link", { name: "View résumé" }).click();
  await expect(page).toHaveURL(RESUME);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Omar Zaman");
});

test("the hero text links to StaffVertex", async ({ page }) => {
  await page.goto("/");
  await page
    .locator("section", { has: page.locator("#hero-heading") })
    .getByRole("link", { name: "StaffVertex" })
    .click();
  await expect(page).toHaveURL("/work/staffvertex");
});

for (const path of ALL_PAGES) {
  test(`${path} has the correct contact links`, async ({ page }) => {
    await page.goto(path);
    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((all) => all.map((link) => link.getAttribute("href")!));

    // At least one of each, and no other address of the same kind.
    const unique = (start: RegExp) => [
      ...new Set(hrefs.filter((href) => start.test(href))),
    ];
    expect(unique(/^mailto:/)).toEqual([EMAIL]);
    expect(unique(/linkedin\.com/)).toEqual([LINKEDIN]);
    const repositories = Object.values(PROJECT_LINKS);
    expect(
      unique(/github\.com/).filter((href) => !repositories.includes(href)),
    ).toEqual([GITHUB]);
    expect(hrefs).toContain(RESUME);

    if (path in PROJECT_LINKS) expect(hrefs).toContain(PROJECT_LINKS[path]);
  });
}

test("the footer has contact links on every page except the homepage", async ({
  page,
}) => {
  const links = page.getByRole("contentinfo").getByRole("link");
  await page.goto("/");
  await expect(links).toHaveCount(0);
  await page.getByRole("link", { name: "View résumé" }).click();
  await expect(page).toHaveURL(RESUME);
  await expect(links).toHaveCount(3);
});

test("the résumé page downloads the PDF", async ({ page }) => {
  await page.goto(RESUME);
  const link = page.getByRole("link", { name: "Download PDF" });
  await expect(link).toHaveAttribute("href", RESUME_PDF);
  const response = await page.request.get(RESUME_PDF);
  expect(response.headers()["content-type"]).toBe("application/pdf");
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
});
