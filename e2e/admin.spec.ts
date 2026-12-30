import { expect, test } from "@playwright/test";
import { ORIGIN, fakeIp, findMail, initialAdmin, post, signIn, totp } from "./helpers";

test("sans session : toutes les routes d'administration sont refusées", async ({ page, request }) => {
  for (const p of ["me", "stats", "leads", "leads.csv", "leads/1", "content", "content/1", "settings", "users", "audit"]) expect((await request.get(`/api/admin/${p}`)).status(), p).toBe(401);
  for (const p of ["leads/1/notes", "content", "users", "users/x/reset-password", "smtp-test"]) expect((await post(request, `/api/admin/${p}`, {})).status(), p).toBe(401);
  expect((await request.delete("/api/admin/leads/1", { headers: { Origin: ORIGIN } })).status()).toBe(401);
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/connexion$/);
});

test("passerelle d'authentification : inscription et routes annexes fermées, origine contrôlée", async ({ request }) => {
  const account = { email: "intrus@example.com", password: "motdepasse-tres-long", name: "x" };
  for (const p of ["sign-up/email", "update-user", "sign-in/social", "delete-user", "change-email", "two-factor/send-otp"]) expect((await post(request, `/api/auth/${p}`, account)).status(), p).toBe(404);
  expect((await request.get("/api/auth/get-session")).status()).toBe(404);
  for (const Origin of ["https://malveillant.example", ""]) expect((await post(request, "/api/auth/sign-in/email", account, { Origin })).status()).toBe(403);
});

test("connexion : dixième échec au plus, puis blocage", async ({ request }) => {
  const ip = { "X-Forwarded-For": fakeIp() };
  const codes: number[] = [];
  for (let i = 0; i < 11; i++) codes.push((await post(request, "/api/auth/sign-in/email", { email: "inconnu@example.com", password: "mauvais-mot-de-passe" }, ip)).status());
  expect(codes.slice(0, 10).every((c) => c === 401)).toBe(true);
  expect(codes[10]).toBe(429);
});

test.describe.serial("parcours d'administration", () => {
  const owner = initialAdmin();
  const password = `Nouveau-${Date.now()}-secret`;
  const editor = { email: `editeur-${Date.now()}@example.com`, password: "" };
  let secret = "", backup = "";

  test("mot de passe temporaire : aucun accès avant son remplacement", async ({ page }) => {
    await signIn(page, owner.email, owner.password);
    await expect(page.getByRole("heading", { name: "Choisissez votre mot de passe" })).toBeVisible();
    expect((await page.request.get("/api/admin/leads")).status()).toBe(403);
    const cookie = (await page.context().cookies()).find((c) => c.name.includes("session_token"))!;
    expect(cookie).toMatchObject({ httpOnly: true, sameSite: "Strict" });
    await page.getByLabel("Mot de passe actuel").fill(owner.password);
    await page.getByLabel(/^Nouveau mot de passe/).fill(password);
    await page.getByLabel("Confirmer le nouveau mot de passe").fill(password);
    await page.getByRole("button", { name: "Changer le mot de passe" }).click();
    await expect(page.getByRole("heading", { name: "Vue d’ensemble" })).toBeVisible();
    expect((await page.request.get("/api/admin/leads")).status()).toBe(200);
  });

  test("double authentification : activation, connexion par code, code de récupération à usage unique", async ({ page, browser }) => {
    await signIn(page, owner.email, password);
    await expect(page.getByRole("heading", { name: "Vue d’ensemble" })).toBeVisible();
    await page.goto("/admin/compte");
    await page.getByLabel("Votre mot de passe").fill(password);
    await page.getByRole("button", { name: "Configurer" }).click();
    secret = (await page.getByTestId("text-totp-secret").textContent())!;
    await page.getByLabel("Code à six chiffres").fill(totp(secret));
    await page.getByRole("button", { name: "Activer" }).click();
    backup = (await page.getByTestId("list-backup-codes").locator("li").first().textContent())!;
    await expect(page.getByText("État : active")).toBeVisible();

    const other = await browser.newPage({ baseURL: ORIGIN });
    await signIn(other, owner.email, password);
    await expect(other.getByRole("heading", { name: "Vérification" })).toBeVisible();
    expect((await other.request.get("/api/admin/me")).status()).toBe(401);
    await other.getByRole("button", { name: "Utiliser un code de récupération" }).click();
    await other.getByLabel("Code de récupération").fill(backup);
    await other.getByRole("button", { name: "Continuer" }).click();
    await expect(other.getByRole("heading", { name: "Vue d’ensemble" })).toBeVisible();
    await other.close();

    const again = await browser.newPage({ baseURL: ORIGIN });
    await signIn(again, owner.email, password);
    await again.getByRole("button", { name: "Utiliser un code de récupération" }).click();
    await again.getByLabel("Code de récupération").fill(backup);
    await again.getByRole("button", { name: "Continuer" }).click();
    await expect(again.getByRole("alert")).toContainText("incorrect");
    await again.close();
  });

  test("super administrateur : comptes, contenus, prospects, export, journal, déconnexion", async ({ page, request }) => {
    await post(request, "/api/leads", { firstName: "=cmd", lastName: "Fictif", email: "export@example.com", company: "Export Fictif", message: `Demande fictive ${Date.now()}`, commercialConsent: false, privacyAcknowledged: true });
    await signIn(page, owner.email, password);
    await page.getByLabel("Code à six chiffres").fill(totp(secret));
    await page.getByRole("button", { name: "Continuer" }).click();
    await expect(page.getByRole("heading", { name: "Vue d’ensemble" })).toBeVisible();

    await page.goto("/admin/utilisateurs");
    await page.getByLabel("Adresse e-mail").fill(editor.email);
    await page.getByRole("button", { name: "Enregistrer" }).click();
    editor.password = (await page.getByTestId("text-temporary-password").textContent())!;
    expect(editor.password.length).toBeGreaterThanOrEqual(20);

    await page.goto("/admin/prospects");
    await page.getByRole("link", { name: /Ouvrir le prospect =cmd/ }).first().click();
    await expect(page.getByText(/Accusé de réception : envoyé/)).toBeVisible();
    await page.getByLabel("Nouvelle note").fill("Note fictive");
    await page.getByRole("button", { name: "Ajouter" }).click();
    await expect(page.getByText("Note fictive")).toBeVisible();
    const csv = await (await page.request.get("/api/admin/leads.csv")).text();
    expect(csv).toContain(`"'=cmd"`);

    const items = (await (await page.request.get("/api/admin/content?type=article")).json()) as Record<string, unknown>[];
    const { id, createdAt: _c, updatedAt: _u, locale: _l, ...item } = items[0]!;
    const marker = `Résumé modifié ${Date.now()}`;
    const headers = { Origin: ORIGIN };
    expect((await page.request.put(`/api/admin/content/${id}`, { headers, data: { ...item, summary: marker } })).status()).toBe(200);
    expect(await (await request.get("/insights")).text()).toContain(marker);
    expect((await page.request.put(`/api/admin/content/${id}`, { headers, data: { ...item, status: "draft" } })).status()).toBe(200);
    expect((await request.get(`/insights/${item.slug}`)).status()).toBe(404);
    expect((await page.request.put(`/api/admin/content/${id}`, { headers, data: item })).status()).toBe(200);
    expect((await page.request.put(`/api/admin/content/${id}`, { headers: { Origin: "https://malveillant.example" }, data: item })).status()).toBe(403);

    await page.goto("/admin/parametres");
    await expect(page.getByText("configurée", { exact: true })).toBeVisible();
    await page.goto("/admin/journal");
    await expect(page.getByText("creation_compte").first()).toBeVisible();
    await page.getByTestId("button-sign-out").last().click();
    await expect(page).toHaveURL(/\/connexion$/);
    expect((await page.request.get("/api/admin/me")).status()).toBe(401);
  });

  test("éditeur : contenus seulement", async ({ page }) => {
    await signIn(page, editor.email, editor.password);
    const own = `Editeur-${Date.now()}-secret`;
    await page.getByLabel("Mot de passe actuel").fill(editor.password);
    await page.getByLabel(/^Nouveau mot de passe/).fill(own);
    await page.getByLabel("Confirmer le nouveau mot de passe").fill(own);
    await page.getByRole("button", { name: "Changer le mot de passe" }).click();
    await expect(page.getByRole("heading", { name: "Vue d’ensemble" })).toBeVisible();
    editor.password = own;
    const status = async (p: string) => (await page.request.get(`/api/admin/${p}`)).status();
    expect(await Promise.all(["content", "leads", "leads.csv", "settings", "users", "audit"].map(status))).toEqual([200, 403, 403, 403, 403, 403]);
    await expect(page.getByRole("link", { name: "Prospects" })).toHaveCount(0);
  });

  test("mot de passe oublié : lien unique reçu par e-mail, sessions fermées", async ({ page, request }) => {
    await signIn(page, editor.email, editor.password);
    await expect(page.getByRole("heading", { name: "Vue d’ensemble" })).toBeVisible();
    const session = page.request;
    expect((await post(request, "/api/auth/request-password-reset", { email: "inconnu@example.com" })).status()).toBe(200);
    expect((await post(request, "/api/auth/request-password-reset", { email: editor.email })).status()).toBe(200);
    const mail = await findMail(request, editor.email, /Réinitialisation/);
    const url = /https?:\/\/\S+reinitialisation#jeton=\S+/.exec(mail.Text)![0];
    const renewed = `Reinit-${Date.now()}-secret`;
    const tab = await page.context().browser()!.newPage();
    await tab.goto(url);
    await tab.getByLabel("Nouveau mot de passe").fill(renewed);
    await tab.getByLabel("Confirmer le mot de passe").fill(renewed);
    await tab.getByRole("button", { name: "Enregistrer" }).click();
    await expect(tab.getByRole("heading", { name: "Mot de passe enregistré" })).toBeVisible();
    expect((await session.get("/api/admin/me")).status()).toBe(401);
    const token = decodeURIComponent(url.split("jeton=")[1]!);
    expect((await post(request, "/api/auth/reset-password", { token, newPassword: `${renewed}2` })).status()).toBe(400);
    await signIn(tab, editor.email, renewed);
    await expect(tab.getByRole("heading", { name: "Vue d’ensemble" })).toBeVisible();
    await tab.close();
  });
});
