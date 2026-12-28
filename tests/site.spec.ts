import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const phone = { width: 390, height: 844 };
const desktop = { width: 1440, height: 900 };

const watchErrors = (page: Page) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  return errors;
};

for (const width of [320, 360, 390, 768, 900, 901, 1024, 1080, 1081, 1440, 1920]) {
  test(`nothing overflows or is cut off at ${width}px`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    const outside = await page.evaluate(() =>
      [...document.querySelectorAll("h1,h2,h3,h4,p,li,dt,dd,b,a,button")]
        .filter((el) => !el.closest(".row, .skip, .inside, .roles") && el.getClientRects().length)
        .filter((el) => {
          const box = el.getBoundingClientRect();
          return box.right > innerWidth + 1 || box.left < -8;
        })
        .map((el) => `${el.tagName} ${el.textContent?.slice(0, 40)}`),
    );
    expect(outside).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("text inside every open panel fits", async ({ page }) => {
  for (const width of [1081, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const cut = await page.evaluate(() =>
      [...document.querySelectorAll(".inside > div")]
        .filter((el) => el.scrollHeight > el.clientHeight + 1)
        .map((el) => el.textContent?.slice(0, 40)),
    );
    expect(cut, `at ${width}px`).toEqual([]);
  }
});

for (const [name, viewport] of Object.entries({ phone, desktop }))
  for (const colorScheme of ["light", "dark"] as const)
    test(`no accessibility violations: ${name}, ${colorScheme}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.addInitScript((theme) => localStorage.setItem("theme", theme), colorScheme);
      await page.goto("/");
      if (name === "phone") await page.getByRole("button", { name: "Open all" }).click();
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
        .analyze();
      expect(
        violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`),
      ).toEqual([]);
    });

test("touch targets on phones are at least 44px tall", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto("/");
  const short = await page.evaluate(() =>
    [
      ...document.querySelectorAll(
        ".tabs a, .cue, .theme, .arrows button, .soc a, .big, .panel button, .job h3 button, .all, footer a, .row .go",
      ),
    ]
      .filter((el) => el.getClientRects().length)
      .map(
        (el) => [el.textContent?.trim().slice(0, 30), el.getBoundingClientRect().height] as const,
      )
      .filter(([, height]) => height < 44),
  );
  expect(short).toEqual([]);
});

for (const reducedMotion of ["no-preference", "reduce"] as const)
  test(`the hero flows by itself on phones, motion: ${reducedMotion}`, async ({ page }) => {
    await page.setViewportSize(phone);
    await page.emulateMedia({ reducedMotion });
    // Data Saver must not stop it either: the drawing downloads nothing.
    await page.addInitScript(() =>
      Object.defineProperty(navigator, "connection", { value: { saveData: true } }),
    );
    await page.goto("/");
    const picture = () =>
      page.locator(".hero canvas").evaluate((c) => (c as HTMLCanvasElement).toDataURL());
    const before = await picture();
    await expect.poll(async () => (await picture()) !== before).toBe(true);
  });

test("opens in light even on a dark device, then remembers the visitor's choice", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  const root = page.locator("html");
  const bar = page.locator('meta[name="theme-color"]');
  for (const path of ["/", "/404.html"]) {
    await page.goto(path);
    await expect(root).toHaveAttribute("data-theme", "light");
    await expect(root).toHaveCSS("color-scheme", "light");
    await expect(bar).toHaveAttribute("content", "#ffffff");
  }
  await page.goto("/");
  await page.getByRole("button", { name: "Dark mode" }).click();
  await expect(root).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(root).toHaveAttribute("data-theme", "dark");
  await expect(root).toHaveCSS("color-scheme", "dark");
  await expect(bar).toHaveAttribute("content", "#111111");
});

for (const [name, size] of Object.entries({ phone, desktop }))
  test(`panels show at once with Barclays open and stay that way: ${name}`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto("/");
    await page.locator(".panels").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
    const look = () =>
      page.evaluate(() => ({
        open: [...document.querySelectorAll(".panel.on b")].map((b) => b.textContent),
        hidden: [...document.querySelectorAll(".panel")].filter((panel) => {
          const { clipPath, opacity, visibility } = getComputedStyle(panel);
          return clipPath !== "none" || opacity !== "1" || visibility !== "visible";
        }).length,
      }));
    expect(await look()).toEqual({ open: ["Barclays"], hidden: 0 });
    await page.waitForTimeout(1600);
    expect(await look()).toEqual({ open: ["Barclays"], hidden: 0 });
  });

test("panels open on hover on desktop", async ({ page }) => {
  await page.setViewportSize(desktop);
  await page.goto("/");
  const panel = page.locator(".panel", { hasText: "BNY Mellon" });
  await panel.scrollIntoViewIfNeeded();
  await panel.hover();
  await expect(panel).toHaveClass(/on/);
  await expect(panel.getByRole("button")).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(".panel.on")).toHaveCount(1);
});

test("panels, jobs and role links work by keyboard and tap on phones", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const panel = page.locator(".panel", { hasText: "TATA 1mg" }).first();
  await panel.getByRole("button").click();
  await expect(panel).toHaveClass(/on/);
  await panel.getByRole("link", { name: "See the full role" }).click();
  const job = page.locator("#job-mg");
  await expect(job).toHaveClass(/open/);
  await expect(job.getByText("Engineering Manager").last()).toBeInViewport();
  const button = page.locator("#job-bny h3 button");
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("button", { name: "Open all" }).click();
  await expect(page.locator(".job.open")).toHaveCount(5);
});

test("swipeable cards reach the last card with the arrows", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const next = page.getByRole("button", { name: "Next in Projects" });
  for (let i = 1; i <= 3; i++) {
    await next.click();
    await expect(page.locator(".proj .pips i").nth(i)).toHaveClass(/on/);
  }
  await expect(next).toBeDisabled();
  await expect(page.locator(".proj article").last()).toBeInViewport();
});

test("the bottom bar marks the current section", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const bar = page.getByRole("navigation", { name: "Sections" });
  for (const name of ["Research", "Systems", "Work", "Contact", "Home"]) {
    await bar.getByRole("link", { name }).click();
    await expect(bar.getByRole("link", { name })).toHaveAttribute("aria-current", "true");
  }
});

test("the Research tab stays marked through Writing", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator("#writing").evaluate((el) => el.scrollIntoView());
  await expect(page.locator(".tabs a[aria-current]")).toHaveText("Research");
});

test("Research points down to Writing, just above the bottom bar", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const cue = page.locator(".cue");
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [740, 360],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.locator("#research").evaluate((el) => el.scrollIntoView());
    await expect(cue, `at ${width}px`).toBeInViewport({ ratio: 1 });
    const [below, bar] = await page.evaluate(() =>
      [".res .deck-nav", ".tabs"].map((s) => document.querySelector(s)!.getBoundingClientRect()),
    );
    expect(below.bottom, `at ${width}px`).toBeLessThanOrEqual(bar.top + 1);
    await cue.click();
    await expect(page.getByRole("heading", { name: "Writing and talks" })).toBeInViewport();
  }
  await page.setViewportSize(desktop);
  await expect(cue).toBeHidden();
});

test("desktop has a floating button back to the top, phones do not", async ({ page }) => {
  await page.setViewportSize(desktop);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const button = page.locator(".to-top");
  await expect(button).toBeHidden();
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(button).toBeVisible();
  await expect(page.locator("footer a")).toBeHidden();
  await button.click();
  await expect(page.locator("h1")).toBeInViewport();
  await expect(button).toBeHidden();
  await page.setViewportSize(phone);
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(button).toBeHidden();
  await expect(page.locator("footer a")).toBeVisible();
});

test("DeputyDev and the Google Cloud certification have no link", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".proj article", { hasText: "DeputyDev" }).locator("a")).toHaveCount(0);
  const certificate = page.locator(".certs li", { hasText: "Associate Cloud Engineer" });
  await expect(certificate.locator("img")).toHaveCount(1);
  await expect(certificate.locator("a")).toHaveCount(0);
});

test("bottom bar labels stay apart on every phone width", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 340, 360, 375, 390, 412, 430]) {
    await page.setViewportSize({ width, height: 800 });
    const { gaps, widths } = await page.locator(".tabs a").evaluateAll((tabs) => {
      const labels = tabs.map((tab) => tab.querySelector("span")!.getBoundingClientRect());
      return {
        gaps: labels.slice(1).map((label, i) => label.left - labels[i].right),
        widths: tabs.map((tab) => tab.getBoundingClientRect().width),
      };
    });
    expect(Math.min(...gaps), `label gap at ${width}px`).toBeGreaterThanOrEqual(4);
    expect(Math.min(...widths), `tab width at ${width}px`).toBeGreaterThanOrEqual(44);
  }
});

test("all text is readable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: phone });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("#roles-lib li").last()).toBeVisible();
  await expect(page.locator(".panel .text").first()).toBeVisible();
  await context.close();
});

test("content rules: no email, Twitter or GitHub links, except Rake", async ({ page }) => {
  await page.goto("/");
  const html = await page.content();
  expect(html).not.toContain("mailto:");
  expect(html).not.toMatch(/[\w.+-]+@(gmail|outlook|yahoo)\./i);
  const links = await page
    .locator("a")
    .evaluateAll((a) => a.map((el) => (el as HTMLAnchorElement).href));
  expect(links.filter((l) => /\/\/(www\.)?(twitter|x)\.com/.test(l))).toEqual([]);
  expect(links.filter((l) => l.includes("github"))).toEqual([
    "https://github.com/iamvishalkhare/rake",
  ]);
});

test("first load stays under 400 KB, with under 20 KB of JavaScript", async ({ page, request }) => {
  await page.setViewportSize(phone);
  const urls: string[] = [];
  page.on("request", (r) => urls.push(r.url()));
  await page.goto("/", { waitUntil: "networkidle" });
  expect(urls.filter((u) => !u.startsWith(new URL("/", page.url()).href))).toEqual([]);
  let total = 0;
  let scripts = 0;
  for (const url of new Set(urls)) {
    const size = (await (await request.get(url)).body()).length;
    total += size;
    if (url.endsWith(".js")) scripts += size;
  }
  // Uncompressed sizes, so the real transfer is smaller still.
  expect(total).toBeLessThan(400_000);
  expect(scripts).toBeLessThan(20_000);
});

test("unknown addresses get the 404 page", async ({ page }) => {
  const response = await page.goto("/404.html");
  expect(response?.ok()).toBe(true);
  await expect(page.getByRole("link", { name: "Go to the home page" })).toBeVisible();
});

const endpoint = "https://3imnnh6u18.execute-api.ap-south-1.amazonaws.com/**";
const fillForm = async (page: Page, email = "ada@example.com") => {
  await page.getByLabel("Name", { exact: true }).fill(" Ada Lovelace ");
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Your query").fill("Hello there");
};

test("the contact form checks its fields before sending", async ({ page }) => {
  let sent = 0;
  await page.route(endpoint, (route) => (sent++, route.abort()));
  await page.goto("/");
  const send = page.getByRole("button", { name: "Send" });
  await send.click();
  await expect(page.getByText("Please add your name.")).toBeVisible();
  await expect(page.getByLabel("Name", { exact: true })).toBeFocused();
  for (const email of ["ada", "ada@example", "ada lovelace@example.com", "ada@example..com"]) {
    await fillForm(page, email);
    await send.click();
    await expect(page.getByText("Please check this email address.")).toBeVisible();
  }
  await fillForm(page);
  await page.getByLabel("Your query").fill("a".repeat(5001));
  await send.click();
  await expect(page.getByText("Please keep this under 5,000 characters.")).toBeVisible();
  expect(sent).toBe(0);
});

test("the contact form sends the message, and keeps it if sending fails", async ({ page }) => {
  const bodies: unknown[] = [];
  let status = 502;
  await page.route(endpoint, (route) => {
    bodies.push(route.request().postDataJSON());
    return route.fulfill({ status, json: {}, headers: { "Access-Control-Allow-Origin": "*" } });
  });
  await page.goto("/");
  await expect(page.locator("#topic")).toBeHidden();
  await fillForm(page);
  const send = page.getByRole("button", { name: "Send" });
  await send.click();
  await expect(page.getByRole("status")).toContainText("That didn’t send.");
  await expect(page.getByLabel("Your query")).toHaveValue("Hello there");
  status = 200;
  await send.click();
  await expect(page.getByRole("status")).toContainText("Your message is on its way.");
  await expect(page.getByLabel("Your query")).toHaveValue("");
  const body = {
    message: { sender_name: "Ada Lovelace", from: "ada@example.com", body: "Hello there" },
    topic: "",
  };
  expect(bodies).toEqual([body, body]);
});
