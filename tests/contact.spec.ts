import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { profile } from "../src/content/profile";
import { CONTACT, EMAIL } from "./site";

/*
 * playwright.config.ts empties RESEND_API_KEY, so no test can send an email.
 * A valid message therefore always ends in the failed-sending message.
 */
const { form: copy } = profile.contactPage;
const typed = {
  name: "Test Visitor",
  email: "visitor@example.com",
  message: "First line\nSecond line",
};

const field = (page: Page, name: keyof typeof typed) =>
  page.getByLabel(copy.fields[name].label, { exact: true });
const send = (page: Page) => page.getByRole("button", { name: copy.submit });
// Next.js has an empty alert of its own on every page.
const failure = (page: Page) => page.locator("main").getByRole("alert");

async function fillIn(page: Page, values: Partial<typeof typed> = typed) {
  for (const [name, value] of Object.entries(values)) {
    await field(page, name as keyof typeof typed).fill(value);
  }
}

async function expectTyped(page: Page, values: typeof typed) {
  for (const [name, value] of Object.entries(values)) {
    await expect(field(page, name as keyof typeof typed)).toHaveValue(value);
  }
}

async function expectFailure(page: Page) {
  await expect(failure(page)).toHaveText(
    "Your message could not be sent. Please try again, or email me directly.",
  );
  await expect(failure(page).getByRole("link")).toHaveAttribute("href", EMAIL);
}

test("the header link goes to the contact page", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("button", { name: "Menu" }).click();
  await page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Contact" })
    .click();
  await expect(page).toHaveURL(CONTACT);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Have a role or project in mind?",
  );
});

test("the homepage button goes to the contact page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Write an email" }).click();
  await expect(page).toHaveURL(CONTACT);
});

test("empty fields each get an error from the server", async ({ page }) => {
  await page.goto(CONTACT);
  await send(page).click();
  for (const name of ["name", "email", "message"] as const) {
    await expect(field(page, name)).toHaveAttribute("aria-invalid", "true");
    await expect(field(page, name)).toHaveAccessibleDescription(
      copy.fields[name].missing,
    );
  }
  await expect(field(page, "name")).toBeFocused();
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id }) => id)).toEqual([]);
});

test("a wrong email gets an error and the typed text stays", async ({ page }) => {
  await page.goto(CONTACT);
  const values = { ...typed, email: "visitor@example" };
  await fillIn(page, values);
  await send(page).click();
  await expect(field(page, "email")).toHaveAccessibleDescription(
    copy.fields.email.invalid,
  );
  await expect(field(page, "email")).toBeFocused();
  await expect(field(page, "name")).not.toHaveAttribute("aria-invalid", "true");
  await expectTyped(page, values);
});

test("the server refuses text that is too long", async ({ page }) => {
  await page.goto(CONTACT);
  const values = {
    name: "n".repeat(101),
    email: `${"e".repeat(243)}@example.com`,
    message: "m".repeat(5001),
  };
  for (const name of ["name", "email", "message"] as const) {
    await field(page, name).evaluate((el) => el.removeAttribute("maxlength"));
  }
  await fillIn(page, values);
  await send(page).click();
  for (const name of ["name", "email", "message"] as const) {
    await expect(field(page, name)).toHaveAccessibleDescription(
      copy.fields[name].tooLong,
    );
  }
  await expectTyped(page, values);
});

test("a message of the longest length may have a line break", async ({ page }) => {
  await page.goto(CONTACT);
  // Browsers count a line break as one character but send it as two.
  await fillIn(page, { ...typed, message: `${"m".repeat(4998)}\nm` });
  await send(page).click();
  await expectFailure(page);
});

test("a failed message says so and keeps the typed text", async ({ page }) => {
  await page.goto(CONTACT);
  await fillIn(page);
  await send(page).click();
  await expectFailure(page);
  await expectTyped(page, typed);
});

test("a lost connection keeps the typed text", async ({ page }) => {
  await page.goto(CONTACT, { waitUntil: "networkidle" });
  await page.route(`**${CONTACT}`, (route) => route.abort());
  await fillIn(page);
  await send(page).click();
  await expectFailure(page);
  await expectTyped(page, typed);
});

test("a second submission is blocked while sending", async ({ page }) => {
  await page.goto(CONTACT, { waitUntil: "networkidle" });
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  let requests = 0;
  await page.route(`**${CONTACT}`, async (route) => {
    requests++;
    await held;
    await route.continue();
  });
  await fillIn(page);
  await send(page).click();
  const sending = page.getByRole("button", { name: "Sending…" });
  await expect(sending).toBeVisible();
  // aria-disabled makes Playwright wait, but a real visitor can still click.
  await sending.click({ force: true });
  await field(page, "name").press("Enter");
  release();
  await expectFailure(page);
  await expect(send(page)).toBeVisible();
  expect(requests).toBe(1);
});

test("the form works by keyboard", async ({ page }) => {
  await page.goto(CONTACT, { waitUntil: "networkidle" });
  await page.locator(`main a[href="${EMAIL}"]`).focus();
  // One Tab each, so nobody can land on the hidden field.
  for (const name of ["name", "email", "message"] as const) {
    await page.keyboard.press("Tab");
    await expect(field(page, name)).toBeFocused();
    await expect(field(page, name)).toHaveCSS("outline-style", "solid");
    if (name !== "email") await page.keyboard.type(typed[name]);
  }
  await page.keyboard.press("Tab");
  await expect(send(page)).toBeFocused();
  await page.keyboard.press("Enter");

  await expect(field(page, "email")).toBeFocused();
  await page.keyboard.type(typed.email);
  await page.keyboard.press("Enter");
  await expectFailure(page);
  await expectTyped(page, typed);
});

test("a filled hidden field gets the normal success message", async ({ page }) => {
  await page.goto(CONTACT, { waitUntil: "networkidle" });
  await fillIn(page);
  const trap = page.locator("form input[hidden]:not([type=hidden])");
  await expect(trap).toBeHidden();
  await trap.evaluate((input) => ((input as HTMLInputElement).value = "bot"));
  await send(page).click();
  const sent = page.locator("main").getByRole("status");
  await expect(sent).toHaveText("Thanks, your message has been sent.");
  await expect(sent).toBeFocused();
  await expect(page.locator("form")).toHaveCount(0);
});

test.describe("with JavaScript off", () => {
  test.use({ javaScriptEnabled: false });

  test("the form still checks, keeps and submits the message", async ({ page }) => {
    await page.goto(CONTACT);
    await fillIn(page, { ...typed, name: " " });
    await send(page).click();
    await expect(field(page, "name")).toHaveAccessibleDescription(
      copy.fields.name.missing,
    );
    await expect(field(page, "message")).toHaveValue(typed.message);

    await fillIn(page, { name: typed.name });
    await send(page).click();
    await expectFailure(page);
    await expectTyped(page, typed);
  });
});
