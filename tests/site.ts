import { expect, type Page } from "@playwright/test";

/*
 * The expected addresses, copied from section 3 and 5 of the brief. They are
 * not imported from src/content, so a typing mistake there fails the tests.
 */
export const EMAIL = "mailto:omarzaman.1010@gmail.com";
export const GITHUB = "https://github.com/omar-zaman";
export const LINKEDIN = "https://www.linkedin.com/in/omar-zaman-9b8356370/";
export const CONTACT = "/contact";
export const RESUME = "/resume";
export const RESUME_PDF = "/resume/Omar-Zaman-Resume.pdf";
export const PROJECT_LINKS: Record<string, string> = {
  "/work/staffvertex": "https://www.staffvertex.com/",
  "/work/dataforge": "https://github.com/omar-zaman/dataforge",
  "/work/omam-fms": "https://github.com/omar-zaman/omam-fms",
  "/work/stacksight": "https://stack-sight-omega.vercel.app/",
};

export const PAGES = ["/", CONTACT, RESUME, ...Object.keys(PROJECT_LINKS)];
export const MISSING_PAGE = "/this-page-does-not-exist";
/** Every page a visitor can see, including the "Page not found" page. */
export const ALL_PAGES = [...PAGES, MISSING_PAGE];

/** Scrolls down one step at a time, so everything that waits for it loads. */
export async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const step = innerHeight / 2;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo({ top: y, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
  });
}

/** Text that is on the page but that a visitor cannot see. */
export function hiddenText(page: Page) {
  return page.locator("main").evaluate((main) => {
    const hidden: string[] = [];
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode.textContent?.trim();
      const parent = walker.currentNode.parentElement;
      if (!text || !parent || parent.closest("script, style")) continue;
      const visible = parent.checkVisibility({
        opacityProperty: true,
        visibilityProperty: true,
      });
      if (!visible) hidden.push(text);
    }
    return hidden;
  });
}

/** Waits until every image has loaded. Scroll through the page first. */
export async function expectImagesLoaded(page: Page) {
  await expect
    .poll(() =>
      page
        .locator("img")
        .evaluateAll((images) =>
          (images as HTMLImageElement[])
            .filter((image) => !image.complete || image.naturalWidth === 0)
            .map((image) => image.alt),
        ),
      { message: "images that did not load", timeout: 15_000 },
    )
    .toEqual([]);
}
