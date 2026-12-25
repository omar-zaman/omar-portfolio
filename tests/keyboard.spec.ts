import { expect, test } from "@playwright/test";

const LINKS = ["Work", "About", "Contact", "Résumé"];

test("the desktop header works by keyboard", async ({ page, isMobile }) => {
  test.skip(isMobile, "Phones have a menu button instead.");
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });

  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("banner").getByRole("link", { name: "Omar Zaman" }),
  ).toBeFocused();
  for (const name of LINKS) {
    await page.keyboard.press("Tab");
    const link = nav.getByRole("link", { name });
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS("outline-style", "solid");
  }

  await nav.getByRole("link", { name: "Work" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/#work");
  await expect(page.locator("#work")).toBeFocused();

  await nav.getByRole("link", { name: "Résumé" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/resume");
});

test("the phone menu works by keyboard", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Wide screens show the links directly.");
  await page.goto("/");
  const button = page.getByRole("button", { name: "Menu" });
  const menu = page.locator("#mobile-menu");

  for (let i = 0; i < 3; i++) await page.keyboard.press("Tab");
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeHidden();

  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  for (const name of LINKS) {
    await page.keyboard.press("Tab");
    await expect(menu.getByRole("link", { name })).toBeFocused();
  }

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(button).toBeFocused();

  // Moving on with Tab closes the menu, so it never covers the page.
  await page.keyboard.press("Space");
  await expect(menu).toBeVisible();
  for (let i = 0; i <= LINKS.length; i++) await page.keyboard.press("Tab");
  await expect(menu).toBeHidden();

  await button.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/#work");
  await expect(menu).toBeHidden();
  await expect(page.locator("#work")).toBeFocused();

  await button.focus();
  await page.keyboard.press("Enter");
  await menu.getByRole("link", { name: "Résumé" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/resume");
  await expect(menu).toBeHidden();
});
