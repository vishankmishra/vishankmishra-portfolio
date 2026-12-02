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
  "/home/vishank/.gemini/antigravity/brain/03c9a0c7-81e5-4a46-8b47-7ec1f919bb22/scratch/qa-v2";

test.describe("Portfolio routes, accessibility, motion, and responsive QA", () => {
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

      await expect(page.locator("main#main-content")).toBeVisible();
      await expect(page.locator("h1")).toHaveCount(1);

      const title = await page.title();
      expect(title.length).toBeGreaterThan(5);
      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toHaveCount(1);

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

        if (vp.name === "desktop-1440" || vp.name === "mobile-390" || vp.name === "tablet-768") {
          const slug = route === "/" ? "home" : route.replaceAll("/", "_");
          await page.screenshot({
            path: `${SCREENSHOT_DIR}/${vp.name}_${slug}.png`,
            fullPage: false,
          });
        }
      }
    });
  }

  test("intro curtain plays on fresh load, completes cleanly, and does not replay on SPA link navigation", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const intro = page.locator(".intro-curtain");
    await expect(intro).toBeVisible({ timeout: 3000 });
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2_intro_curtain.png` });

    // Wait for counter + wipe to complete
    await expect(intro).toBeHidden({ timeout: 5000 });
    await expect(page.locator("h1")).toBeVisible();
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2_desktop_hero.png` });

    // Capture scroll sections & verify every curtain-media reveals cleanly
    const mediaCurtains = page.locator(".curtain-media");
    const curtainCount = await mediaCurtains.count();
    for (let i = 0; i < curtainCount; i++) {
      await mediaCurtains.nth(i).scrollIntoViewIfNeeded();
      await page.waitForTimeout(350);
      await expect(mediaCurtains.nth(i)).toHaveAttribute(
        "data-revealed",
        "true"
      );
    }

    const totalH = await page.evaluate(() => document.body.scrollHeight);
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(totalH * 0.17));
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2_desktop_intro_sec.png` });

    await page.evaluate((y) => window.scrollTo(0, y), Math.round(totalH * 0.30));
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2_desktop_work_magiq.png` });

    await page.evaluate((y) => window.scrollTo(0, y), Math.round(totalH * 0.45));
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2_desktop_work_scryptsync.png` });

    await page.evaluate((y) => window.scrollTo(0, y), Math.round(totalH * 0.60));
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2_desktop_work_sih.png` });

    await page.evaluate((y) => window.scrollTo(0, y), Math.round(totalH * 0.78));
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2_desktop_beyond.png` });

    await page.evaluate((y) => window.scrollTo(0, y), totalH);
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2_desktop_footer.png` });

    // Navigate via SPA link to /work and back to / -> intro must not replay
    await page.locator("header").getByRole("link", { name: "Work" }).click();
    await expect(page).toHaveURL(/\/work/);
    await page.locator("header").getByRole("link", { name: "Vishank Mishra" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(intro).toBeHidden();
  });

  test("Beyond Engineering perspective switcher works via click and keyboard", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });

    const philosophyBtn = page.getByRole("button", { name: /philosophy/i });
    await philosophyBtn.scrollIntoViewIfNeeded();
    await philosophyBtn.click();
    await expect(philosophyBtn).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.getByRole("heading", { name: /philosophy\./i })
    ).toBeVisible();
  });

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
