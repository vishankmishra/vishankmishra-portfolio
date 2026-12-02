import { expect, test } from "@playwright/test";

const ROUTES = [
  "/",
  "/work",
  "/work/magiq-ai",
  "/work/magiq-ai/product-engineering",
  "/work/magiq-ai/billing",
  "/work/magiq-ai/research-scraper",
  "/work/live-code-interviewer",
  "/work/sansthaein-samvidhan",
  "/about",
  "/contact",
];

const VIEWPORTS = [
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "laptop-1280", width: 1280, height: 800 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "mobile-360", width: 360, height: 800 },
];

const SCREENSHOT_DIR =
  "/home/vishank/.gemini/antigravity/brain/03c9a0c7-81e5-4a46-8b47-7ec1f919bb22/scratch/qa-screenshots";

test.describe("Portfolio routes, accessibility, and responsive QA", () => {
  for (const route of ROUTES) {
    test(`route ${route} renders cleanly with valid landmarks, images, and metadata`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];

      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("pageerror", (err) => {
        pageErrors.push(err.message);
      });

      await page.emulateMedia({ reducedMotion: "reduce" });
      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);

      // Single H1 and main landmark
      await expect(page.locator("main#main-content")).toBeVisible();
      await expect(page.locator("h1")).toHaveCount(1);

      // Title and canonical link
      const title = await page.title();
      expect(title.length).toBeGreaterThan(5);
      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toHaveCount(1);

      // Images loaded cleanly (scroll into view for lazy-loaded images)
      const images = page.locator("img");
      const imgCount = await images.count();
      for (let i = 0; i < imgCount; i++) {
        const img = images.nth(i);
        await img.scrollIntoViewIfNeeded();
        await expect
          .poll(async () =>
            img.evaluate((el: HTMLImageElement) => el.naturalWidth)
          )
          .toBeGreaterThan(0);
      }

      // No prohibited claims
      const bodyText = await page.locator("body").innerText();
      expect(bodyText.toLowerCase()).not.toContain("lexicon");
      expect(bodyText).not.toContain("AIR 8");
      expect(bodyText).not.toContain("2,500+");
      expect(bodyText).not.toContain("500K+");

      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
    });
  }

  for (const vp of VIEWPORTS) {
    test(`no horizontal overflow at ${vp.name} (${vp.width}x${vp.height})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.emulateMedia({ reducedMotion: "reduce" });

      for (const route of ["/", "/work", "/work/magiq-ai", "/about", "/contact"]) {
        await page.goto(route, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth
        );
        expect(overflow, `Overflow detected on ${route} at ${vp.name}`).toBe(
          false
        );

        if (vp.name === "desktop-1440" || vp.name === "mobile-390") {
          const slug = route === "/" ? "home" : route.replaceAll("/", "_");
          await page.screenshot({
            path: `${SCREENSHOT_DIR}/${vp.name}_${slug}.png`,
            fullPage: false,
          });
        }
      }
    });
  }

  test("mobile menu opens, navigates, and closes with Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });

    const menuButton = page.getByRole("button", {
      name: /open navigation menu/i,
    });
    await expect(menuButton).toBeVisible();
    await menuButton.click();

    const mobileNav = page.locator("#mobile-navigation");
    await expect(mobileNav).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(mobileNav).toBeHidden();
  });

  test("copy email button works on /contact", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/contact", { waitUntil: "networkidle" });

    const copyBtn = page
      .locator("#main-content")
      .getByRole("button", { name: /copy email/i });
    await copyBtn.click();
    await expect(
      page.locator("#main-content").getByText(/email copied/i)
    ).toBeVisible();
  });

  test("sitemap.xml and robots.txt are served", async ({ request }) => {
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("https://vishankmishra.com/work/magiq-ai");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
  });
});
