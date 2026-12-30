import { expect, test } from "@playwright/test";

test("le menu mobile s'ouvre et mène aux offres", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByTestId("button-open-menu").click();
  await page.getByTestId("button-mobile-offres").click();
  await page.locator('nav[aria-label="Menu mobile"] a[href="/offres"]').click();
  await expect(page).toHaveURL(/\/offres$/);
});
for (const width of [360, 430, 768, 1024, 1920]) {
  test(`accueil sans débordement à ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
}
