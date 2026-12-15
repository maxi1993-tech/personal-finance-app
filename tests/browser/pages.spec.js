// Contrôles communs à chaque page de app/, sur chaque moteur et chaque largeur :
// la page se charge sans erreur, a un titre, et axe n'y trouve aucune violation.
import { readdirSync } from "node:fs";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = readdirSync(new URL("../../app/", import.meta.url)).filter(
  (file) => file.endsWith(".html"),
);

test("app/ contient au moins une page", () => {
  expect(pages.length).toBeGreaterThan(0);
});

for (const file of pages) {
  test(`${file} : se charge sans erreur, a un titre, aucune violation d'accessibilité`, async ({
    page,
  }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    const response = await page.goto(`/${file}`);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/\S/);
    // Langue anglaise (exigence B11) et encodage UTF-8 déclaré dans la page (exigence I04).
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("meta[charset]")).toHaveAttribute(
      "charset",
      /^utf-8$/i,
    );
    expect(await page.evaluate(() => document.characterSet)).toBe("UTF-8");

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
    expect(errors).toEqual([]);
  });
}
