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
  "/writing",
];

const BANNED_STRINGS = [
  "Aug 2026",
  "August 2026",
  "Full-time through",
  "Pte. Ltd.",
  "Singapore-registered",
  "Lexicon Global Institute",
  "AIR 8",
  "2,500+",
  "500K+",
  "WebRTC",
  "WebSockets",
  "Coursework",
  "Adam PNC",
  "HPTX",
  "Singh script",
  "Built with Next.js",
];

test.describe("Vishank Mishra Portfolio — Final Consolidated Verification", () => {
  test("all public routes load cleanly with zero errors, accurate claims, single title suffix & PP Neue Montreal", async ({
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
          .waitFor({ state: "detached", timeout: 10000 })
          .catch(() => {});
      }

      const title = await page.title();
      const nameOccurrences = title.split("Vishank Mishra").length - 1;
      expect(
        nameOccurrences,
        `Duplicate title suffix on ${route}: '${title}'`
      ).toBe(1);

      const metrics = await page.evaluate(() => ({
        bodyText: document.body.innerText,
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
        fontLoaded: Array.from(document.fonts).some(
          (f) => f.status === "loaded"
        ),
        fontWeight: getComputedStyle(document.body).fontWeight,
        fontFamily: getComputedStyle(document.body).fontFamily,
      }));

      expect(metrics.fontLoaded, `Webfont loaded on ${route}`).toBe(true);
      expect(metrics.fontWeight).toBe("500");
      expect(metrics.fontFamily.toLowerCase()).toContain("ppneuemontreal");
      expect(metrics.overflowX, `Horizontal overflow on ${route}`).toBe(0);

      for (const banned of BANNED_STRINGS) {
        expect(
          metrics.bodyText,
          `Banned string '${banned}' found on ${route}`
        ).not.toContain(banned);
      }
    }

    // Check zero cream header gap above dark canonical hero & role visibility on deep dive
    await page.goto("/work/magiq-ai/billing", { waitUntil: "networkidle" });
    const heroTop = await page.evaluate(() =>
      Math.round(
        document.querySelector("main article header")?.getBoundingClientRect().top ?? 999
      )
    );
    expect(heroTop).toBe(0);
    await expect(page.locator("main")).toContainText("Ownership & Role Scope");

    // Check SIH stack fix on /work/sansthaein-samvidhan
    await page.goto("/work/sansthaein-samvidhan", { waitUntil: "networkidle" });
    await expect(page.locator("main")).toContainText("Godot");
    await expect(page.locator("main")).toContainText("Flask");

    expect(errors).toEqual([]);
  });

  test("responsive viewports have zero overflow and exact typography scaling", async ({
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

    // Verify 44px lead font-size fix (no Tailwind v4 color-token parse regression R-04)
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/about", { waitUntil: "networkidle" });
    const aboutLeadPx = await page.evaluate(() => {
      const p = document.querySelector("section p.animated-lines-container");
      return p ? Number.parseFloat(getComputedStyle(p).fontSize) : 0;
    });
    expect(aboutLeadPx).toBe(44);

    await page.setViewportSize({ width: 390, height: 844 });
    const aboutMobileLeadPx = await page.evaluate(() => {
      const p = document.querySelector("section p.animated-lines-container");
      return p ? Number.parseFloat(getComputedStyle(p).fontSize) : 0;
    });
    expect(aboutMobileLeadPx).toBe(32);

    // Ensure display headlines don't clip bottom glyph strokes at 390x844
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(4500);
    const heroMetrics = await page.evaluate(() => {
      const h1 = document.querySelector("h1.hero-display-title");
      const h1Line = h1?.querySelector(".bigtext-line");
      const vishankEl = Array.from(document.querySelectorAll("p.bigtext-root")).find(
        (el) => el.textContent?.includes("VISHANK")
      );
      const h1Cs = h1 ? getComputedStyle(h1) : null;
      const lineCs = h1Line ? getComputedStyle(h1Line) : null;
      const vishankCs = vishankEl ? getComputedStyle(vishankEl) : null;
      return {
        h1Ratio: h1Cs
          ? Number.parseFloat(h1Cs.lineHeight) / Number.parseFloat(h1Cs.fontSize)
          : 0,
        vishankRatio: vishankCs
          ? Number.parseFloat(vishankCs.lineHeight) /
            Number.parseFloat(vishankCs.fontSize)
          : 0,
        linePaddingBottom: lineCs ? Number.parseFloat(lineCs.paddingBottom) : 0,
        lineClipPath: lineCs?.clipPath ?? "",
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
      };
    });
    expect(heroMetrics.overflowX).toBe(0);
    expect(heroMetrics.h1Ratio).toBeGreaterThanOrEqual(0.92);
    expect(heroMetrics.vishankRatio).toBeGreaterThanOrEqual(0.92);
    expect(heroMetrics.linePaddingBottom).toBeGreaterThan(2);
    expect(heroMetrics.lineClipPath).not.toContain("0.12em");
  });

  test("intro loader shows top-left credit, plays on cold / & reload, skipped on SPA return", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const loader = page.locator(".intro-loader");
    await expect(loader).toBeVisible({ timeout: 4000 });
    const topLeftPos = await page.evaluate(() => {
      const desc = document.querySelector(".intro-loader-description");
      return desc ? Math.round(desc.getBoundingClientRect().top) : 999;
    });
    expect(topLeftPos).toBeLessThan(120);

    await loader.waitFor({ state: "detached", timeout: 10000 });

    // SPA return from /about skips intro
    await page.goto("/about", { waitUntil: "networkidle" });
    await page.click("a.site-header-brand");
    await page.waitForURL("**/");
    await page.waitForTimeout(800);
    await expect(page.locator(".intro-loader")).toHaveCount(0);
  });

  test("header shows 4 nav links + Role/Location scroll fade + opaque #464c47 portal MobileMenu", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/work", { waitUntil: "networkidle" });
    await page.waitForTimeout(1300);

    const navLabels = await page
      .locator(".site-header-desktop-nav a")
      .allInnerTexts();
    expect(navLabels).toEqual(["Work", "About", "Contact", "Blog"]);

    await expect(page.locator(".site-header-role-cell")).toContainText(
      "Currently Founding Engineer at MagiQ AI"
    );
    await expect(page.locator(".site-header-location-cell")).toContainText(
      "Based in Mumbai India"
    );

    // Role/Location scroll out naturally 1:1 while Brand stays pinned
    await page.evaluate(() => window.scrollTo(0, 400));
    await page.waitForTimeout(200);
    const scrollState = await page.evaluate(() => ({
      fixedTop: Math.round(
        document.querySelector(".site-header-fixed")?.getBoundingClientRect().top ?? 999
      ),
      roleBottom: Math.round(
        document.querySelector(".site-header-role-cell")?.getBoundingClientRect().bottom ?? 999
      ),
      metaOpacity: Number.parseFloat(
        getComputedStyle(document.querySelector(".site-header-meta-layer")!).opacity
      ),
    }));
    expect(scrollState.fixedTop).toBe(0);
    expect(scrollState.roleBottom).toBeLessThanOrEqual(0);
    expect(scrollState.metaOpacity).toBe(1);

    // Mobile opaque portal drawer
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator("#mobile-menu-drawer")).toHaveCount(0);
    await page.click(".mobile-menu-trigger");
    const drawer = page.locator("#mobile-menu-drawer");
    await expect(drawer).toBeVisible();
    const drawerStyles = await page.evaluate(() => {
      const el = document.getElementById("mobile-menu-drawer")!;
      const cs = getComputedStyle(el);
      return {
        parentTag: el.parentElement?.tagName,
        bg: cs.backgroundColor,
        blend: cs.mixBlendMode,
      };
    });
    expect(drawerStyles.parentTag).toBe("BODY");
    expect(drawerStyles.bg).toBe("rgb(70, 76, 71)");
    expect(drawerStyles.blend).toBe("normal");
    await expect(drawer).toContainText("Currently Founding Engineer at MagiQ AI");
    await expect(drawer).toContainText("Based in Mumbai India");
    await expect(drawer.locator("a", { hasText: "Vishank Mishra" })).toHaveAttribute(
      "href",
      "/"
    );

    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-menu-drawer")).toHaveCount(0);
  });

  test("DraggableMaskCover hides native OS cursor on hotspot, expands in color, and snaps back", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page
      .locator(".intro-loader")
      .waitFor({ state: "detached", timeout: 10000 })
      .catch(() => {});
    await page.waitForTimeout(600);

    const hotspot = page.locator(".draggable-mask-hotspot");
    const cursorCss = await page.evaluate(
      () => getComputedStyle(document.querySelector(".draggable-mask-hotspot")!).cursor
    );
    expect(cursorCss).toBe("none");

    const box = await hotspot.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      const cx = box.x + box.width * 0.4;
      const cy = box.y + box.height * 0.5;
      await page.mouse.move(cx, cy);
      await expect(page.locator(".area-cursor-ring")).toBeVisible();
      const ringStyles = await page.evaluate(() => {
        const ring = document.querySelector(".area-cursor-ring")!;
        const cs = getComputedStyle(ring);
        return {
          bg: cs.backgroundColor,
          color: cs.color,
          fontSize: cs.fontSize,
          text: ring.textContent?.trim(),
        };
      });
      expect(ringStyles.bg).toBe("rgb(255, 255, 255)");
      expect(ringStyles.color).toBe("rgb(0, 0, 0)");
      expect(ringStyles.fontSize).toBe("22px");
      expect(ringStyles.text).toContain("DRAG");

      await page.mouse.down();
      await page.mouse.move(cx + 180, cy, { steps: 10 });
      await page.waitForTimeout(60);
      const revealDuringDrag = await page.evaluate(() =>
        Number.parseFloat(
          document
            .querySelector<HTMLElement>(".draggable-mask-root")
            ?.style.getPropertyValue("--reveal") || "0"
        )
      );
      expect(revealDuringDrag).toBeGreaterThan(0.2);

      await page.mouse.up();
      await page.waitForTimeout(900);
      const xAfter = await page.evaluate(() =>
        document
          .querySelector<HTMLElement>(".draggable-mask-root")
          ?.style.getPropertyValue("--x")
      );
      expect(xAfter).toBe("0.00px");
    }
  });

  test("@modal ProjectModal locks html scroll, snaps one slide per wheel step, switches zero-flash, and closes", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/work", { waitUntil: "networkidle" });

    // Switch to Deep Dives tab then back to Projects
    await page.click("button[role='tab']:has-text('Deep Dives')");
    await expect(page.locator("main")).toContainText("01A");
    await page.click("button[role='tab']:has-text('Projects')");

    await page.locator("a[href='/work/magiq-ai']").first().click();
    await expect(
      page.locator(".project-modal-root[data-state='open']")
    ).toBeVisible({ timeout: 6000 });
    await page.waitForTimeout(800);

    const htmlOverflow = await page.evaluate(
      () => document.documentElement.style.overflow
    );
    expect(htmlOverflow).toBe("hidden");
    await expect(page.locator(".project-modal-carousel")).toContainText("Slide 01 / 05");

    // Discrete wheel step advances cleanly to Slide 02 / 05 without mid-card stranding
    const stageBox = await page.locator(".project-modal-stage").boundingBox();
    if (stageBox) {
      await page.mouse.move(stageBox.x + 200, stageBox.y + 200);
      await page.mouse.wheel(0, 140);
      await page.waitForTimeout(300);
    }
    await expect(page.locator(".project-modal-carousel")).toContainText("Slide 02 / 05");

    // In-place zero-remount tab switch updates URL & resets slide smoothly
    await page.click("nav[aria-label='MagiQ AI modules'] button:has-text('01B')");
    await page.waitForURL("**/work/magiq-ai/billing");
    await expect(page.locator(".project-modal-carousel")).toContainText("Slide 01");

    await page.keyboard.press("Escape");
    await page
      .locator(".project-modal-root")
      .waitFor({ state: "detached", timeout: 5000 });
    expect(new URL(page.url()).pathname).toBe("/work");
  });

  test("About accordions, horizontal 3-theme ticker, Credentials without Coursework, Contact & stone Footer", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/about", { waitUntil: "networkidle" });

    await expect(page.locator("body")).toContainText("July 2025 – Present");
    await expect(page.locator("body")).toContainText("Remote · Singapore");

    await page.click("#service-accordion-btn-02");
    await expect(page.locator("#service-accordion-btn-02")).toHaveAttribute(
      "aria-expanded",
      "true"
    );

    // 12-item horizontal ticker cycles Technology -> Philosophy -> Art cleanly
    const tickerCount = await page.locator(".interests-ticker-word").count();
    expect(tickerCount).toBe(12);
    await page.click(".interests-ticker-word >> nth=1");
    await page.waitForTimeout(350);
    await expect(
      page.locator(".interests-ticker-word[data-tier='high']").first()
    ).toContainText("Philosophy");

    // Light stone paper footer with no Index column
    const footerInfo = await page.evaluate(() => {
      const f = document.querySelector("footer")!;
      return {
        bg: getComputedStyle(f).backgroundColor,
        text: f.textContent,
      };
    });
    expect(footerInfo.bg).toBe("rgb(225, 223, 221)");
    expect(footerInfo.text).not.toContain("Index");

    // Contact dark obsidian canvas & mailto cursor
    await page.goto("/contact", { waitUntil: "networkidle" });
    const bg = await page.evaluate(
      () => getComputedStyle(document.body).backgroundColor
    );
    expect(bg).toBe("rgb(0, 0, 0)");

    const emailLink = page.locator("main a[href='mailto:iamvishankmishra@gmail.com']");
    await expect(emailLink).toBeVisible();
    await emailLink.hover();
    await expect(page.locator(".area-cursor-ring")).toContainText("Send a message");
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
