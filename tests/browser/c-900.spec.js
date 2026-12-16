// Carte C-900 : ligne temporaire d'essai sur la page d'accueil (liste : tests/C-900.md).
// Tests sur chaque moteur et chaque largeur, comme le reste du dépôt.
import { test, expect } from "@playwright/test";

const qualificationLine = "Essai de qualification de la chaîne, temporaire";

// Donne la langue qu'un lecteur d'écran utilise pour lire un élément :
// celle de l'attribut lang le plus proche, sur l'élément ou un de ses parents.
async function readingLanguageOf(locator) {
  return locator.evaluate((element) => {
    const elementWithLanguage = element.closest("[lang]");
    return elementWithLanguage ? elementWithLanguage.getAttribute("lang") : "";
  });
}

test("1. Sur la page d'accueil « Overview », Max voit la ligne « Essai de qualification de la chaîne, temporaire »", async ({
  page,
}) => {
  await page.goto("/index.html");

  await expect(
    page.getByRole("heading", { level: 1, name: "Overview" }),
  ).toBeVisible();
  await expect(
    page.getByText(qualificationLine, { exact: true }),
  ).toBeVisible();
});

test("2. Le lecteur d'écran lit la ligne d'essai en français", async ({
  page,
}) => {
  await page.goto("/index.html");

  const line = page.getByText(qualificationLine, { exact: true });
  await expect(line).toBeVisible();

  // Le texte doit être donné aux lecteurs d'écran : s'il est caché par
  // aria-hidden, sur la ligne ou sur un parent, il manque dans cet arbre.
  const accessibilityTree = await page.locator("body").ariaSnapshot();
  expect(accessibilityTree).toContain(qualificationLine);

  const lineLanguage = await readingLanguageOf(line);
  expect(lineLanguage).toMatch(/^fr(-|$)/i);
});

test("2. Le reste de la page d'accueil reste en anglais pour le lecteur d'écran", async ({
  page,
}) => {
  await page.goto("/index.html");

  // La ligne doit exister, sinon ce test passerait sur la page d'aujourd'hui.
  await expect(
    page.getByText(qualificationLine, { exact: true }),
  ).toBeVisible();

  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  const heading = page.getByRole("heading", { level: 1, name: "Overview" });
  const headingLanguage = await readingLanguageOf(heading);
  expect(headingLanguage).toMatch(/^en(-|$)/i);
});
