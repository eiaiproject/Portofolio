import { expect, test, type Page } from "@playwright/test";

async function open(page: Page, hash = "") {
  await page.goto("/" + hash);
  await expect(page.locator(".book-wrap")).toHaveAttribute("data-ready", "true");
}
async function idle(page: Page) {
  await expect(page.locator(".book-wrap")).toHaveAttribute("data-animating", "false");
}
async function next(page: Page) {
  await page.getByRole("button", { name: "Next page" }).click();
  await idle(page);
}

test("desktop spread uses available width; portrait reader uses one face", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page, "#expend");
  const frame = await page.locator(".book-wrap").boundingBox();
  const stage = await page.locator(".book-3d").boundingBox();
  expect(frame).not.toBeNull(); expect(stage).not.toBeNull();
  expect(Math.abs(frame!.width * 2 - stage!.width)).toBeLessThan(2);
  await expect(page.locator(".sheet-spread-back .sheet-back")).not.toHaveAttribute("inert", "");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator(".sheet-spread-back")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Expend", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test("project URL, refresh and history track page turns", async ({ page }) => {
  await open(page, "#expend");
  await next(page);
  await expect(page).toHaveURL(/#invois$/);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Invois", exact: true })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Expend", exact: true })).toBeVisible();
  await page.goForward();
  await expect(page.getByRole("heading", { name: "Invois", exact: true })).toBeVisible();
});

test("reduced motion preserves both sides of the desktop closing spread", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "#process");
  const left = page.locator(".sheet-spread-back");
  await expect(left).toHaveCSS("opacity", "1");
  await expect(left.locator(".sheet-back")).toHaveCSS("visibility", "visible");
  await expect(page.getByRole("heading", { name: "How We Work Together" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "How We Work Together" })).toBeFocused();
  await expect(page.getByRole("heading", { name: "Let’s build something useful." })).toBeVisible();
  await page.getByRole("button", { name: "Previous page" }).click();
  await idle(page);
  await expect(page).toHaveURL(/#kodingu$/);
});

test("contact remains contact after viewport changes", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await open(page, "#contact");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator(".book-indicator")).toHaveText("08 / 08");
  await expect(page.locator(".sheet-current #book-heading-contact")).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(page.locator(".book-indicator")).toHaveText("07 / 07");
});

test("contents closes on Escape and is inert while closed", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page);
  const panel = page.locator("#primary-menu");
  const toggle = page.getByRole("button", { name: "Open contents menu" });
  await expect(panel).toHaveAttribute("inert", "");
  await toggle.click();
  await expect(panel).not.toHaveAttribute("inert", "");
  await page.getByRole("link", { name: "Kodingu" }).focus();
  await page.keyboard.press("Escape");
  await expect(panel).toHaveAttribute("inert", "");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.getByRole("link", { name: "Kodingu" }).click();
  await idle(page);
  await expect(page).toHaveURL(/#kodingu$/);
  await expect(page.getByRole("heading", { name: "Kodingu", exact: true })).toBeFocused();
});

test("same-spread section navigation targets workflow and service headings", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await open(page, "#contact");
  await page.getByRole("link", { name: "How We Work", exact: true }).click();
  await expect(page).toHaveURL(/#process$/);
  await expect(page.locator("#workflow-heading")).toBeFocused();
  await page.getByRole("link", { name: "Services", exact: true }).click();
  await expect(page).toHaveURL(/#capabilities$/);
  await expect(page.locator("#services-heading")).toBeFocused();
});

test("fast navigation can settle across breakpoint and subsequent turn works", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await open(page);
  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  await idle(page);
  await expect(page.locator(".book-fast")).toHaveCount(0);
  await next(page);
  await expect(page).toHaveURL(/#invois$/);
});

test("cover button opens the book and incoming heading receives focus", async ({ page }) => {
  await open(page);
  await page.getByRole("button", { name: "Open the Book" }).click();
  await idle(page);
  await expect(page).toHaveURL(/#title$/);
  await expect(page.locator("#book-heading-title")).toBeFocused();
});

test("optional text view keeps the selected chapter and releases internal scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 620 });
  await open(page, "#process");
  await page.getByRole("button", { name: "Open contents menu" }).click();
  await page.getByRole("button", { name: "Switch to reading mode" }).click();
  await expect(page.locator(".book-wrap")).toHaveAttribute("data-reading", "true");
  await expect(page.locator(".sheet-current .page-content")).toHaveCSS("overflow-y", "visible");
  await expect(page).toHaveURL(/#process$/);
  await page.getByRole("button", { name: "Open contents menu" }).click();
  await page.getByRole("button", { name: "Return to book view" }).click();
  await expect(page.locator(".book-wrap")).toHaveAttribute("data-reading", "false");
  await expect(page).toHaveURL(/#process$/);
});


test("each project presents clear case study sections and a contextual action", async ({ page }) => {
  for (const [slug, status, action] of [
    ["expend", "Early development", /Explore Expend/],
    ["invois", "Stable release", /Explore Invois/],
    ["ledjer", "In development", /Explore the current build of Ledjer/],
    ["kodingu", "Available", /Start learning with Kodingu/],
  ] as const) {
    await open(page, "#" + slug);
    const current = page.locator(".sheet-current .book-project");
    await expect(current.locator(".project-status")).toHaveText(status);
    for (const title of ["The problem", "The solution", "Key features", "Design consideration", "Built with"]) {
      await expect(current.getByRole("heading", { name: title, exact: true })).toHaveCount(1);
    }
    await expect(current.getByRole("listitem")).toHaveCount(5);
    const link = current.getByRole("link", { name: action });
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("href", /^https:\/\//);
    await expect(current.locator(".page-content")).toBeVisible();
  }
});
