import { expect, test } from "@playwright/test";

const PAGES = [
  "/", "/offres", "/offres/sap-enterprise-data", "/technologies", "/technologies/databricks", "/secteurs/industrie",
  "/cas-usage", "/innovation", "/notre-fondateur", "/france-maroc", "/insights", "/diagnostic-data-ia", "/contact",
];

for (const path of PAGES) {
  test(`page ${path}: one H1, no JS error, no horizontal overflow`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("unknown page shows the custom 404", async ({ page }) => {
  await page.goto("/page-inexistante");
  await expect(page.locator("h1")).toBeVisible();
});

test("admin requires sign-in", async ({ page, request }) => {
  expect((await request.get("/api/admin/leads")).status()).toBe(401);
  await page.goto("/admin");
  await expect(page).toHaveURL(/sign-in/);
});

test("contact form records a fictitious request", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "single submission");
  await page.goto("/contact");
  await page.getByLabel("Prénom").fill("Test");
  await page.getByLabel("Nom", { exact: true }).fill("Fictif");
  await page.getByLabel("Adresse e-mail professionnelle").fill(`qa-${Date.now()}@example.com`);
  await page.getByLabel("Entreprise", { exact: true }).fill("Société Fictive");
  await page.getByLabel("Description du projet").fill("Demande fictive envoyée par la suite de tests.");
  // Required data-processing acknowledgement comes before the optional marketing consent.
  await page.locator("form input[type=checkbox]").first().check();
  await page.waitForTimeout(3500); // anti-bot minimum fill time
  const response = page.waitForResponse((r) => r.url().endsWith("/api/leads"));
  await page.locator("form button[type=submit]").click();
  expect((await response).status()).toBe(201);
});

test("diagnostic API scores deterministically", async ({ request }) => {
  const questions = await (await request.get("/api/diagnostic/questions")).json();
  const answers = questions.map((q: { id: string }) => ({ questionId: q.id, value: 4 }));
  const result = await (await request.post("/api/diagnostic/score", { data: { answers } })).json();
  expect(result.score).toBe(100);
});
