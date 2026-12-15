// Tests dans un navigateur (décision 2026-12-15-stack-and-tools) :
// trois moteurs, trois largeurs (celles des maquettes du défi : 375, 768, 1440).
import { defineConfig } from "@playwright/test";

const port = 4173;

const browsers = ["chromium", "firefox", "webkit"];
const sizes = [
  { name: "phone", viewport: { width: 375, height: 812 }, touch: true },
  { name: "tablet", viewport: { width: 768, height: 1024 }, touch: true },
  { name: "desktop", viewport: { width: 1440, height: 900 }, touch: false },
];

export default defineConfig({
  testDir: "tests/browser",
  forbidOnly: true,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${port}`,
  },
  projects: browsers.flatMap((browserName) =>
    sizes.map((size) => ({
      name: `${browserName}-${size.name}`,
      use: {
        browserName,
        viewport: size.viewport,
        hasTouch: size.touch,
        // Firefox ne prend pas en charge isMobile (documentation de Playwright).
        isMobile: size.touch && browserName !== "firefox",
      },
    })),
  ),
  webServer: {
    command: `pnpm run serve`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
  },
});
