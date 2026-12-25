import { defineConfig, devices } from "@playwright/test";

// Not 3000, so the tests never reach a development server by mistake.
const port = 3100;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  workers: "75%",
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${port}`,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } },
    },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  // Always a fresh production build, so old code is never tested.
  webServer: {
    command: `npm run build && npm run start -- -p ${port}`,
    url: `http://localhost:${port}`,
    // Overrides .env.local, so the tests can never send a real email.
    env: { RESEND_API_KEY: "" },
    timeout: 240_000,
    reuseExistingServer: false,
  },
});
