import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  use: {
    baseURL: "http://127.0.0.1:3010",
    headless: true,
  },
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3010",
    url: "http://127.0.0.1:3010",
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
