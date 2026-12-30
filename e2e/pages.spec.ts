import { expect, test } from "@playwright/test";

const PAGES = [
  "/", "/offres", "/offres/strategie-data-ia", "/offres/sap-enterprise-data", "/technologies", "/technologies/databricks", "/technologies/sap", "/technologies/sap-datasphere", "/technologies/sap-bw", "/technologies/sap-business-data-cloud", "/secteurs", "/secteurs/industrie",
  "/cas-usage", "/cas-usage/maintenance-predictive", "/innovation", "/innovation/agents-ia", "/notre-fondateur", "/france-maroc", "/partenaires", "/a-propos", "/carrieres",
  "/insights", "/insights/rag-vs-graphrag", "/diagnostic-data-ia", "/contact", "/mentions-legales", "/politique-confidentialite", "/gestion-cookies",
];

for (const path of PAGES) {
  test(`page ${path} : un H1, aucune erreur, aucun débordement`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("response", (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    await page.goto(path, { waitUntil: "networkidle" });
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}
