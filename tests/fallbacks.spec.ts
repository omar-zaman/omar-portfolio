import { expect, test } from "@playwright/test";
import { profile } from "../src/content/profile";
import { work } from "../src/content/projects";
import { skills } from "../src/content/skills";
import {
  ALL_PAGES,
  CONTACT,
  EMAIL,
  expectImagesLoaded,
  hiddenText,
  scrollThrough,
} from "./site";

const layers = (page: import("@playwright/test").Page) =>
  page.locator('section[aria-labelledby="layers-heading"]');

test("the 3D scene replaces the drawing after scrolling", async ({ page }) => {
  await page.goto("/");
  // Without this check, the reduced motion test could pass on a broken scene.
  await expect(page.locator("canvas")).toHaveCount(0);
  await layers(page).evaluate((section) => section.scrollIntoView());
  await expect(layers(page).locator("canvas")).toBeVisible({ timeout: 20_000 });
  await expect(layers(page).locator("svg")).toBeHidden({ timeout: 20_000 });
});

test("the 3D scene waits until the visitor pauses", async ({ page }) => {
  await page.goto("/");
  await layers(page).evaluate((section) => section.scrollIntoView());
  // Loading it freezes slow phones for a moment, so never during scrolling.
  const canvasSeen = await page.evaluate(async () => {
    let seen = false;
    for (let i = 0; i < 30; i++) {
      scrollBy({ top: i % 2 ? 8 : -8, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 100));
      seen ||= document.querySelector("canvas") !== null;
    }
    return seen;
  });
  expect(canvasSeen).toBe(false);
  await expect(layers(page).locator("canvas")).toBeVisible({ timeout: 20_000 });
});

test.describe("with reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  for (const path of ALL_PAGES) {
    test(`${path} has no canvas and shows all content`, async ({ page }) => {
      const scripts: string[] = [];
      page.on("response", async (response) => {
        if (response.request().resourceType() !== "script") return;
        const body = await response.text().catch(() => "");
        if (body.includes("WebGLRenderer")) scripts.push(response.url());
      });
      await page.goto(path);
      await scrollThrough(page);
      if (path === "/") {
        await layers(page).evaluate((section) => section.scrollIntoView());
        await expect(layers(page).locator("svg")).toBeVisible();
        // Longer than the scene waits for a pause and for the browser to be idle.
        await page.waitForTimeout(3500);
      }
      await expect(page.locator("canvas")).toHaveCount(0);
      expect(scripts, "Three.js was downloaded").toEqual([]);
      expect(await hiddenText(page)).toEqual([]);
      await expectImagesLoaded(page);
    });
  }
});

test.describe("with JavaScript off", () => {
  test.use({ javaScriptEnabled: false });

  test("the homepage content is readable", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      profile.hero.heading,
    );
    const texts = [
      profile.hero.text,
      profile.hero.availability,
      profile.about.text,
      profile.contact.text,
      ...skills.layers.items.map(({ text }) => text),
      ...work.projects.map(({ summary }) => summary),
    ];
    for (const text of texts) {
      await expect(page.locator("main").getByText(text)).toBeVisible();
    }
    expect(await hiddenText(page)).toEqual([]);
    // The address itself. The button goes to the contact page.
    const emailLinks = page.locator(`main a[href="${EMAIL}"]`);
    await expect(emailLinks).toHaveCount(1);
    await expect(emailLinks).toBeVisible();
    await expect(page.locator(`main a[href="${CONTACT}"]`)).toBeVisible();
    await expect(layers(page).locator("svg")).toBeVisible();
  });
});
