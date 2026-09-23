import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/e2e",
  use: {
    baseURL: "http://127.0.0.1:4181",
    viewport: { width: 1512, height: 982 },
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
      args: ["--use-angle=swiftshader"],
    },
  },
  webServer: {
    command: "npm run dev --workspace @craftman/web -- --port 4181",
    url: "http://127.0.0.1:4181",
    reuseExistingServer: false,
  },
  reporter: "list",
});
