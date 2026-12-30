import { createHmac, randomInt } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, type APIRequestContext, type Page } from "@playwright/test";

export const ORIGIN = process.env.BASE_URL ?? "http://127.0.0.1:18700";
export const MAIL = process.env.MAILPIT_URL ?? "http://127.0.0.1:18701";
/** Adresse IP fictive : isole les compteurs de limitation entre tests. En production, Traefik réécrit cet en-tête. */
export const fakeIp = () => `198.51.${randomInt(256)}.${randomInt(1, 255)}`;
export const post = (request: APIRequestContext, path: string, data: object, headers: Record<string, string> = {}) =>
  request.post(path, { data, headers: { Origin: ORIGIN, "X-Forwarded-For": fakeIp(), ...headers } });

export const initialAdmin = () => {
  const text = readFileSync(process.env.ACCESS_FILE ?? "runtime/beaverdatagroup-val.acces", "utf8");
  return { email: /Identifiant : (.+)/.exec(text)![1]!, password: /temporaire : (.+)/.exec(text)![1]! };
};

/** TOTP (RFC 6238) : SHA-1, 30 s, 6 chiffres. */
export function totp(secret: string, at = Date.now()) {
  let bits = "";
  for (const c of secret.replace(/=+$/, "")) bits += "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567".indexOf(c).toString(2).padStart(5, "0");
  const key = Buffer.from(bits.match(/.{8}/g)!.map((b) => parseInt(b, 2)));
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(at / 30_000)));
  const h = createHmac("sha1", key).update(counter).digest();
  const o = h[19]! & 15;
  return String((h.readUInt32BE(o) & 0x7fffffff) % 1_000_000).padStart(6, "0");
}

interface MailMessage { ID: string; Subject: string }
export async function findMail(request: APIRequestContext, to: string, subject: RegExp) {
  let found: MailMessage | undefined;
  await expect.poll(async () => {
    const list = (await (await request.get(`${MAIL}/api/v1/search?query=${encodeURIComponent(`to:"${to}"`)}`)).json()) as { messages: MailMessage[] };
    found = list.messages.find((m) => subject.test(m.Subject));
    return Boolean(found);
  }, { timeout: 10_000 }).toBe(true);
  return (await (await request.get(`${MAIL}/api/v1/message/${found!.ID}`)).json()) as { HTML: string; Text: string; Attachments: { FileName: string; ContentType: string }[]; ReplyTo: { Address: string }[] };
}

export async function signIn(page: Page, email: string, password: string) {
  await page.setExtraHTTPHeaders({ "X-Forwarded-For": fakeIp() });
  await page.goto("/connexion");
  await page.getByLabel("Adresse e-mail").fill(email);
  await page.getByLabel("Mot de passe", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Se connecter" }).click();
}
