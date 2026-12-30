import { defineConfig, devices } from "@playwright/test";

// Pile de validation uniquement : la suite crée des prospects et des comptes fictifs.
const baseURL = process.env.BASE_URL ?? "http://127.0.0.1:18700";
if (/beaverdatagroup\.fr/.test(baseURL)) throw new Error("Ne lancez jamais cette suite contre la production.");

const launchOptions = process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {};
export default defineConfig({
  testDir: "./e2e",
  timeout: 45_000,
  workers: 2,
  fullyParallel: true,
  reporter: "line",
  use: { baseURL, launchOptions, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", testIgnore: /mobile/, use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 }, launchOptions } },
    { name: "mobile", testMatch: /(pages|mobile)\.spec/, use: { ...devices["Pixel 7"], launchOptions } },
  ],
});
