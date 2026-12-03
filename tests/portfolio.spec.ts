import { expect, test } from "@playwright/test";

const PUBLIC_ROUTES = [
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

const BANNED_STRINGS = [
  "Aug 2026",
  "Full-time through",
  "Lexicon Global Institute",
  "AIR 8",
  "2,500+",
  "500K+",
];

test.describe("Vishank Mishra Portfolio — Reference Motion & Editorial E2E", () => {
  test("all public routes load cleanly with zero errors and accurate claims", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });

    for (const route of PUBLIC_ROUTES) {
      const res = await page.goto(route, { waitUntil: "networkidle" });
      expect(res?.status(), `HTTP status for ${route}`).toBeLessThan(400);

      if (route === "/") {
        await page
          .locator(".intro-loader")
          .waitFor({ state: "detached", timeout: 9000 })
          .catch(() => {});
      }

      const bodyText = await page.evaluate(() => document.body.innerText);
      for (const banned of BANNED_STRINGS) {
        expect(bodyText, `Banned text '${banned}' on ${route}`).not.toContain(
          banned
        );
      }

      const overflowX = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflowX, `Horizontal overflow on ${route}`).toBe(0);
    }

    expect(errors).toEqual([]);
  });

  test("responsive viewports have zero horizontal overflow on Home & Contact", async ({
    page,
  }) => {
    const viewports = [
      { width: 1440, height: 900 },
      { width: 1280, height: 800 },
      { width: 768, height: 1024 },
      { width: 390, height: 844 },
      { width: 360, height: 800 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      for (const route of ["/", "/work", "/about", "/contact"]) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        const overflowX = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth
        );
        expect(overflowX, `${route} at ${vp.width}x${vp.height}`).toBe(0);
      }
    }
  });

  test("intro loader plays on cold / and reload, skipped on SPA return from /about", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator(".intro-loader")).toBeVisible({ timeout: 4000 });
    await page
      .locator(".intro-loader")
      .waitFor({ state: "detached", timeout: 9000 });

    // Reload replays intro
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator(".intro-loader")).toBeVisible({ timeout: 4000 });
    await page
      .locator(".intro-loader")
      .waitFor({ state: "detached", timeout: 9000 });

    // Navigate cold to /about then SPA back to /
    await page.goto("/about", { waitUntil: "networkidle" });
    await page.click("a.site-header-brand");
    await page.waitForURL("**/");
    await page.waitForTimeout(900);
    await expect(page.locator(".intro-loader")).toHaveCount(0);
  });

  test("two-layer desktop header scrolls Role/Location while keeping Brand/Nav fixed, MobileMenu opens #464c47 drawer", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/work", { waitUntil: "networkidle" });
    await page.mouse.move(700, 450);
    await page.mouse.wheel(0, 500);
    await page.waitForTimeout(700);

    const headerState = await page.evaluate(() => ({
      fixedTop: Math.round(
        document.querySelector(".site-header-fixed")?.getBoundingClientRect()
          .top ?? 999
      ),
      flowTop: Math.round(
        document.querySelector(".site-header-flow")?.getBoundingClientRect()
          .top ?? 999
      ),
      roleText: document
        .querySelector(".site-header-role-cell")
        ?.textContent?.trim(),
      locText: document
        .querySelector(".site-header-location-cell")
        ?.textContent?.trim(),
    }));
    expect(headerState.fixedTop).toBe(0);
    expect(headerState.flowTop).toBeLessThan(0);
    expect(headerState.roleText).toBe("Full-Stack Software Engineer");
    expect(headerState.locText).toBe("Mumbai, India");

    // Mobile drawer
    await page.setViewportSize({ width: 390, height: 844 });
    await page.click(".mobile-menu-trigger");
    await expect(page.locator("#mobile-menu-drawer")).toHaveAttribute(
      "data-open",
      "true"
    );
    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-menu-drawer")).toHaveAttribute(
      "data-open",
      "false"
    );
  });

  test("DraggableMaskCover applies -0.2523 opposing translate and snaps back", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page
      .locator(".intro-loader")
      .waitFor({ state: "detached", timeout: 9000 })
      .catch(() => {});
    await page.waitForTimeout(900);

    const cover = page.locator(".draggable-mask-root");
    await cover.evaluate((el) =>
      el.scrollIntoView({ behavior: "instant", block: "center" })
    );
    await page.waitForTimeout(200);
    const box = await cover.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      const cx = box.x + box.width * 0.3;
      const cy = box.y + box.height * 0.5;
      await page.mouse.move(cx, cy);
      await page.mouse.down();
      await page.mouse.move(cx + 140, cy, { steps: 10 });
      await page.waitForTimeout(60);
      const transform = await page.evaluate(
        () => getComputedStyle(document.querySelector(".draggable-mask-media")!).transform
      );
      expect(transform).toContain("matrix(1.1");
      expect(transform).not.toBe("matrix(1.1, 0, 0, 1.1, 0, 0)");
      await page.mouse.up();
      await page.waitForTimeout(700);
      const xAfter = await page.evaluate(() =>
        document
          .querySelector<HTMLElement>(".draggable-mask-root")
          ?.style.getPropertyValue("--x")
      );
      expect(xAfter).toBe("0.00px");
    }
  });

  test("@modal ProjectModal opens over /, locks root Lenis, switches via router.replace(), and returns cleanly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page
      .locator(".intro-loader")
      .waitFor({ state: "detached", timeout: 9000 })
      .catch(() => {});
    await page.waitForTimeout(600);

    const card = page.locator("a[href='/work/magiq-ai']").first();
    await card.evaluate((el) =>
      el.scrollIntoView({ behavior: "instant", block: "center" })
    );
    await card.click();

    await expect(
      page.locator(".project-modal-root[data-state='open']")
    ).toBeVisible({ timeout: 6000 });
    await page.waitForTimeout(800);

    // Wheel inside modal moves track horizontally
    const box = await page.locator(".project-modal-scroll").boundingBox();
    if (box) {
      await page.mouse.move(box.x + box.width * 0.65, box.y + box.height * 0.5);
      await page.mouse.wheel(0, 360);
      await page.waitForTimeout(200);
    }
    const trackTx = await page.evaluate(
      () => getComputedStyle(document.querySelector(".project-modal-track")!).transform
    );
    expect(trackTx).not.toBe("matrix(1, 0, 0, 1, 0, 0)");

    // Switch deep dive in-place using router.replace
    await page.click("nav[aria-label='MagiQ AI modules'] button:has-text('01B')");
    await page.waitForURL("**/work/magiq-ai/billing");
    await expect(
      page.locator(".project-modal-root[data-state='open']")
    ).toBeVisible({ timeout: 5000 });
    await page.keyboard.press("Escape");
    await page
      .locator(".project-modal-root")
      .waitFor({ state: "detached", timeout: 5000 });
    expect(new URL(page.url()).pathname).toBe("/");
  });

  test("About accordion/ticker and Contact dark canvas + isolated clipboard copy work", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      permissions: ["clipboard-read", "clipboard-write"],
    });
    const page = await context.newPage();

    await page.goto("/about", { waitUntil: "networkidle" });
    await expect(page.locator("body")).toContainText("July 2025 – Present");
    await page.click("#service-accordion-btn-02");
    await expect(page.locator("#service-accordion-btn-02")).toHaveAttribute(
      "aria-expanded",
      "true"
    );
    await page.click("button:has-text('Next dimension')");
    await expect(
      page.locator(".interests-ticker-word[data-tier='high']")
    ).toContainText("Philosophy");

    await page.goto("/contact", { waitUntil: "networkidle" });
    const bg = await page.evaluate(
      () => getComputedStyle(document.body).backgroundColor
    );
    expect(bg).toBe("rgb(0, 0, 0)");
    await page.locator("main .only-desktop-992 button").first().click();
    const pasted = await page.evaluate(() => navigator.clipboard.readText());
    expect(pasted).toBe("iamvishankmishra@gmail.com");

    await context.close();
  });

  test("prefers-reduced-motion: reduce bypasses intro & preserves visibility", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator(".intro-loader")).toHaveCount(0);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator(".area-cursor")).toHaveCount(0);
    await context.close();
  });
});
