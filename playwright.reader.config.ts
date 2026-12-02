import { defineConfig, devices } from "@playwright/test";

const port = 4388;
export default defineConfig({
  testDir: "./tests/audit",
  testMatch: "reader-v2.spec.ts",
  reporter: [["list"], ["html", { open: "never", outputFolder: "audit-report/reader" }]],
  use: { baseURL: "http://127.0.0.1:" + port, trace: "retain-on-failure", screenshot: "only-on-failure" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: {
    command: "npm run build && npx -y serve@latest -l " + port + " -L out",
    url: "http://127.0.0.1:" + port,
    timeout: 180_000,
    reuseExistingServer: !process.env.CI,
  },
});
