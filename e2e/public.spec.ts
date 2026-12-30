import { expect, test } from "@playwright/test";
import { fakeIp, findMail, post } from "./helpers";

test("mega-menu : une offre est accessible au clavier et à la souris", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator("header button[aria-expanded]:visible").first().click();
  await page.locator('header a[href^="/offres/"]:visible, [role=dialog] a[href^="/offres/"]:visible').first().click();
  await expect(page).toHaveURL(/\/offres\//);
  await expect(page.locator("h1")).toHaveCount(1);
});

test("mega-menu : un clic juste après l'ouverture au survol ne le referme pas", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const button = page.getByTestId("button-nav-offres");
  // Le clic part de la page, à l'instant de l'ouverture : le résultat ne dépend pas de la charge de la machine.
  await button.evaluate((el: HTMLElement) => {
    const observer = new MutationObserver(() => { observer.disconnect(); el.click(); el.dataset.clicked = "oui"; });
    observer.observe(el, { attributes: true, attributeFilter: ["aria-expanded"] });
  });
  await button.hover();
  await expect(button).toHaveAttribute("data-clicked", "oui");
  await page.waitForTimeout(300);
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.waitForTimeout(700);
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "false");
});

test("mega-menu : utilisable au clavier, fermé par Échap ou un vrai défilement", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const button = page.getByTestId("button-nav-offres");
  const expanded = (v: string) => expect(button).toHaveAttribute("aria-expanded", v);
  await button.focus();
  await page.keyboard.press("Enter");
  await expanded("true");
  await page.evaluate(() => window.scrollBy(0, 20));
  await page.waitForTimeout(200);
  await expanded("true");
  await page.keyboard.press("Escape");
  await expanded("false");
  await expect(button).toBeFocused();
  await page.keyboard.press("Enter");
  await expanded("true");
  await page.evaluate(() => window.scrollBy(0, 400));
  await expanded("false");
});

test("mega-menu Technologies : entièrement visible sur un écran de 1280 × 720", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByTestId("button-nav-technologies").click();
  await expect(page.locator("#mega-technologies").getByRole("link", { name: /^SAP Business Data Cloud/ })).toBeInViewport({ ratio: 1 });
});

test("cas d'usage : les filtres réduisent la liste", async ({ page }) => {
  await page.goto("/cas-usage", { waitUntil: "networkidle" });
  const cards = page.locator('main a[href^="/cas-usage/"]');
  const all = await cards.count();
  expect(all).toBeGreaterThanOrEqual(18);
  const select = page.locator("main select").first();
  await select.selectOption({ index: 1 });
  await expect.poll(() => cards.count()).toBeLessThan(all);
});

test("SAP : l'offre et la page SAP mènent aux pages dédiées", async ({ page }) => {
  for (const [from, name, to] of [["/technologies/sap", "SAP Datasphere", "sap-datasphere"], ["/offres/sap-enterprise-data", "SAP BW", "sap-bw"], ["/technologies/sap-bw", "SAP Business Data Cloud", "sap-business-data-cloud"]] as const) {
    await page.goto(from, { waitUntil: "networkidle" });
    await page.locator("main").getByRole("link", { name, exact: true }).first().click();
    await expect(page).toHaveURL(new RegExp(`/technologies/${to}$`));
  }
});

test("contact : validation, enregistrement et e-mails", async ({ page, request }) => {
  const email = `qa-${Date.now()}@example.com`;
  await page.setExtraHTTPHeaders({ "X-Forwarded-For": fakeIp() });
  await page.goto("/contact", { waitUntil: "networkidle" });
  await page.getByTestId("button-submit-contact").click();
  await expect(page.getByLabel("Prénom")).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText("Prénom : ce champ est nécessaire.")).toBeVisible();
  await page.getByLabel("Prénom").fill("Test");
  await page.getByLabel("Nom", { exact: true }).fill("Fictif");
  await page.getByLabel("Adresse e-mail professionnelle").fill(email);
  await page.getByLabel("Entreprise", { exact: true }).fill("Société <b>Fictive</b>");
  await page.getByLabel("Description du projet").fill("Demande fictive envoyée par la suite de tests.");
  await page.locator("form input[type=checkbox]").first().check();
  await page.waitForTimeout(3100); // durée minimale anti-robot
  await page.getByTestId("button-submit-contact").click();
  await expect(page.getByTestId("text-contact-success")).toContainText("bien arrivée");
  const receipt = await findMail(request, email, /bien reçu/);
  expect(receipt.HTML).toContain("BEAVER");
  expect(receipt.Text).not.toContain("suite de tests"); // le message du visiteur n'est jamais relayé
  const internal = await findMail(request, "interne@example.com", /Société <b>Fictive/);
  expect(internal.HTML).toContain("&lt;b&gt;Fictive");
  expect(internal.ReplyTo[0]!.Address).toBeTruthy();
});

test("diagnostic complet : score, rapport PDF, envoi par e-mail", async ({ page, request }) => {
  const email = `diag-${Date.now()}@example.com`;
  await page.setExtraHTTPHeaders({ "X-Forwarded-For": fakeIp() });
  await page.goto("/diagnostic-data-ia", { waitUntil: "networkidle" });
  await page.getByTestId("button-start-diagnostic").click();
  for (let i = 0; i < 12; i++) {
    await expect(page.getByText(`Question ${i + 1} sur 12`)).toBeVisible();
    await page.locator('input[type=radio][value="2"]').check();
    await page.getByTestId("button-next").click();
  }
  await expect(page.getByTestId("text-diagnostic-score")).toContainText("50");
  await expect(page.getByTestId("text-diagnostic-level")).toContainText("structuré");
  const form = page.getByTestId("form-report");
  await form.getByLabel("Prénom").fill("Test");
  await form.getByLabel("Nom", { exact: true }).fill("Fictif");
  await form.getByLabel("E-mail professionnel").fill(email);
  await form.getByLabel("Entreprise").fill("Société Fictive");
  await page.getByTestId("button-request-report").click();
  const link = page.getByTestId("link-download-report");
  await expect(link).toBeVisible();
  const pdf = await request.get((await link.getAttribute("href"))!);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  const mail = await findMail(request, email, /diagnostic/);
  expect(mail.Attachments.map((a) => a.ContentType)).toEqual(["application/pdf"]);
});

test("diagnostic : bornes du score et entrées invalides", async ({ request }) => {
  const questions = (await (await request.get("/api/diagnostic/questions")).json()) as { id: string }[];
  const answers = (value: number) => ({ answers: questions.map((q) => ({ questionId: q.id, value })) });
  expect((await (await post(request, "/api/diagnostic/score", answers(4))).json()).score).toBe(100);
  expect((await (await post(request, "/api/diagnostic/score", answers(0))).json()).score).toBe(0);
  expect((await post(request, "/api/diagnostic/score", answers(9))).status()).toBe(400);
  expect((await request.get("/api/diagnostic/report.pdf?id=../../etc")).status()).toBe(404);
});

test("formulaires : pot de miel, doublon et limitation de débit", async ({ request }) => {
  const lead = { firstName: "Test", lastName: "Fictif", email: `dup-${Date.now()}@example.com`, company: "Fictive", message: "Demande fictive ' OR 1=1 --", commercialConsent: false, privacyAcknowledged: true };
  expect(await (await post(request, "/api/leads", { ...lead, website: "http://spam" })).json()).toEqual({ ok: true, duplicate: false, emailSent: false });
  expect(await (await post(request, "/api/leads", lead)).json()).toMatchObject({ duplicate: false });
  expect(await (await post(request, "/api/leads", lead)).json()).toMatchObject({ duplicate: true });
  expect((await post(request, "/api/leads", { ...lead, privacyAcknowledged: false })).status()).toBe(400);
  const ip = { "X-Forwarded-For": fakeIp() };
  const codes: number[] = [];
  for (let i = 0; i < 6; i++) codes.push((await post(request, "/api/leads", { ...lead, website: "x" }, ip)).status());
  expect(codes).toEqual([201, 201, 201, 201, 201, 429]);
});

test("SEO : rendu serveur, sitemap, robots, 404, redirections", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>https:\/\/beaverdatagroup\.fr([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
  expect(urls.length).toBeGreaterThanOrEqual(70);
  const titles = new Set<string>(), descriptions = new Set<string>();
  for (const path of urls) {
    const res = await request.get(path);
    const html = await res.text();
    expect(res.status(), path).toBe(200);
    expect(html.match(/<h1[ >]/g)?.length, `${path} : H1`).toBe(1);
    expect(html, path).toContain(`<link rel="canonical" href="https://beaverdatagroup.fr${path}" />`);
    titles.add(/<title>(.*?)<\/title>/.exec(html)![1]!);
    descriptions.add(/name="description" content="(.*?)"/.exec(html)![1]!);
    const graph = JSON.parse(/<script type="application\/ld\+json">(.*?)<\/script>/s.exec(html)![1]!) as { "@graph": unknown[] };
    expect(graph["@graph"].length, path).toBeGreaterThan(0);
  }
  expect(titles.size).toBe(urls.length);
  expect(descriptions.size).toBe(urls.length);
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /admin");
  expect(await (await request.get("/llms.txt")).text()).toContain("# Beaver Data Group");
  expect((await request.get("/page-inexistante")).status()).toBe(404);
  const slash = await request.get("/offres/?utm_source=x", { maxRedirects: 0 });
  expect([slash.status(), slash.headers().location]).toEqual([301, "/offres?utm_source=x"]);
});

test("en-têtes de sécurité et absence de service tiers", async ({ page, request }) => {
  const h = (await request.get("/")).headers();
  expect(h["content-security-policy"]).toContain("script-src 'self'");
  expect(h["content-security-policy"]).not.toContain("clerk");
  for (const name of ["strict-transport-security", "x-content-type-options", "referrer-policy", "permissions-policy", "x-frame-options"]) expect(h[name], name).toBeTruthy();
  expect(h["x-powered-by"]).toBeUndefined();
  const hosts = new Set<string>();
  page.on("request", (r) => { if (r.url().startsWith("http")) hosts.add(new URL(r.url()).host); });
  for (const p of ["/", "/contact", "/connexion"]) await page.goto(p, { waitUntil: "networkidle" });
  expect([...hosts]).toEqual([new URL(page.url()).host]);
});
