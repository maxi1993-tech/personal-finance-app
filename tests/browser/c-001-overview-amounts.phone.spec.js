// Tests de la carte C-001 (liste : tests/C-001.md), version 3.
// Max ouvre l'accueil « Overview » sur son téléphone et lit trois montants :
// Current Balance, Income et Expenses. Ce fichier ne tourne que sur les trois
// projets téléphone (375 pixels) de playwright.config.js.
import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

const starterData = JSON.parse(
  readFileSync(
    new URL("../../challenge/starter-code/data.json", import.meta.url),
    "utf8",
  ),
);

const labels = ["Current Balance", "Income", "Expenses"];

// Montants attendus avec les données de départ, dans l'ordre des libellés.
const startingAmounts = ["$4,836.00", "$3,814.25", "$1,700.50"];

// Deux jeux de données où l'ordre des valeurs ne suit pas l'ordre des libellés.
const changedDataSets = [
  {
    description: "revenus les plus élevés, dépenses les plus faibles",
    balance: { current: 2500, income: 1234567.5, expenses: 0.5 },
    amounts: ["$2,500.00", "$1,234,567.50", "$0.50"],
  },
  {
    description: "dépenses les plus élevées, revenus les plus faibles",
    balance: { current: 999, income: 12.3, expenses: 20480.75 },
    amounts: ["$999.00", "$12.30", "$20,480.75"],
  },
];

// Couleur de texte entièrement transparente (dernier nombre, l'opacité, à 0).
const transparentColor =
  /^transparent$|^\w+\([^,)]*,[^,)]*,[^,)]*,\s*0(\.0+)?\)$|\/\s*0(\.0+)?\)$/;

// Sert un fichier de données dont seul le bloc « balance » change, pour
// vérifier que les montants affichés viennent bien de ce fichier.
async function serveBalance(page, balance) {
  await page.route(
    (url) => url.pathname.endsWith("data.json"),
    (route) => route.fulfill({ json: { ...starterData, balance } }),
  );
}

// Ouvre la page d'accueil (le serveur local répond à « / » par une liste de fichiers).
async function openOverview(page) {
  await page.goto("/index.html");
}

// Protège un texte pour l'utiliser tel quel dans un motif de recherche.
function escapeForPattern(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Motif « Current Balance $… Income $… Expenses $… » : chaque libellé suivi
// directement de son montant, seulement des espaces ou retours à la ligne
// entre eux ; un signe ou un caractère en plus fait donc échouer.
function pairsInOrder(amounts) {
  const pairs = labels.map(
    (label, index) =>
      escapeForPattern(label).replace(" ", "\\s+") +
      "\\s*" +
      escapeForPattern(amounts[index]),
  );
  return new RegExp(pairs.join("\\s*") + "(?=\\s|$)");
}

// Le plus petit bloc de la page qui contient les trois libellés : le résumé.
function summaryOf(page) {
  let block = page.locator("body *");
  for (const label of labels) {
    block = block.filter({ has: page.getByText(label) });
  }
  return block.last();
}

// Les six textes que Max doit lire : trois libellés, puis trois montants.
function sixTexts(page, amounts) {
  const summary = summaryOf(page);
  return [...labels, ...amounts].map((text) => summary.getByText(text));
}

// Vérifie ce que Max voit : les trois couples dans l'ordre, d'après le texte
// rendu par le navigateur (innerText), quelle que soit la mise en page.
async function expectPairsShown(page, amounts) {
  await expect(page.locator("body")).toContainText(pairsInOrder(amounts), {
    useInnerText: true,
  });
}

// Tout ce qui contient « $ » dans le résumé affiché, avec ce qui y est collé.
async function amountsShownIn(page) {
  const text = await summaryOf(page).innerText();
  return text.match(/\S*\$\S*/g) ?? [];
}

// Texte que la page transmet au lecteur d'écran (arbre d'accessibilité de
// Playwright), débarrassé des rôles, des guillemets et des attributs.
async function spokenText(page) {
  const snapshot = await page.locator("body").ariaSnapshot();
  return snapshot
    .split("\n")
    .filter((line) => !line.trim().startsWith("- /"))
    .map((line) =>
      line
        .replace(/^\s*-\s+[a-z]+/, "")
        .replace(/\[[^\]]*\]/g, "")
        .replace(/["']/g, "")
        .replace(/^\s*:|:\s*$/g, ""),
    )
    .join("\n");
}

// Vérifie qu'un texte se lit : visible, couleur non transparente, et ni lui
// ni aucun bloc autour en opacité nulle (Playwright compte opacity: 0 comme visible).
async function expectReadable(text) {
  await expect(text).toBeVisible();
  await expect(text).not.toHaveCSS("color", transparentColor);
  for (const block of await text.locator("xpath=ancestor-or-self::*").all()) {
    await expect(block).not.toHaveCSS("opacity", "0");
  }
}

// Vérifie qu'un texte se lit en entier : rien ne le recouvre en son centre
// (contrôle de Playwright avant un clic, sans cliquer), et aucun bloc autour
// ne coupe son contenu, ni en largeur, ni en hauteur (par exemple une hauteur
// fixe trop petite pour le texte agrandi, avec le surplus caché).
// La page elle-même peut défiler vers le bas : en hauteur, on ne compte donc
// pas l'élément racine ni le corps de page.
async function expectWhole(text) {
  await text.click({ trial: true, timeout: 5000 });
  for (const block of await text.locator("xpath=ancestor-or-self::*").all()) {
    const cut = await block.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        inWidth:
          style.overflowX !== "visible" &&
          element.scrollWidth > element.clientWidth,
        inHeight:
          style.overflowY !== "visible" &&
          element !== document.documentElement &&
          element !== document.body &&
          element.scrollHeight > element.clientHeight,
      };
    });
    expect(cut.inWidth, "un bloc autour du texte le coupe en largeur").toBe(
      false,
    );
    expect(cut.inHeight, "un bloc autour du texte le coupe en hauteur").toBe(
      false,
    );
  }
}

// Vérifie qu'aucun bloc autour du texte n'est rétréci (transform, scale ou
// zoom plus petit que 1) : un texte rapetissé passerait sinon pour lisible.
async function expectNotShrunk(text) {
  for (const block of await text.locator("xpath=ancestor-or-self::*").all()) {
    const isShrunk = await block.evaluate((element) => {
      const style = getComputedStyle(element);
      const transform = new DOMMatrixReadOnly(
        style.transform === "none" ? undefined : style.transform,
      );
      const scale = style.scale === "none" ? [] : style.scale.split(" ");
      const factors = [transform.a, transform.d, ...scale, style.zoom];
      return factors.map(Number).some((factor) => factor < 1);
    });
    expect(isShrunk, "un bloc autour du texte est rétréci").toBe(false);
  }
}

// La page ne défile pas sur le côté : son contenu tient dans la largeur de l'écran.
async function expectNoSideScroll(page) {
  const widths = await page.evaluate(() => ({
    content: document.documentElement.scrollWidth,
    screen: document.documentElement.clientWidth,
  }));
  expect(widths.content).toBeLessThanOrEqual(widths.screen);
}

// Taille de police calculée d'un élément, en pixels.
async function fontSizeOf(locator) {
  return locator.evaluate((element) =>
    parseFloat(getComputedStyle(element).fontSize),
  );
}

test("1. à 375 pixels, l'accueil Overview affiche Current Balance $4,836.00, Income $3,814.25 et Expenses $1,700.50, dans cet ordre", async ({
  page,
}) => {
  await openOverview(page);
  await expect(
    page.getByRole("heading", { name: "Overview", exact: true }),
  ).toBeVisible();
  await expectPairsShown(page, startingAmounts);
  for (const text of sixTexts(page, startingAmounts)) {
    await expectReadable(text);
  }
});

test("2. les montants de départ s'écrivent exactement $4,836.00, $3,814.25 et $1,700.50, sans signe ni caractère en plus, à l'écran et pour le lecteur d'écran", async ({
  page,
}) => {
  await openOverview(page);
  await expectPairsShown(page, startingAmounts);
  expect(await amountsShownIn(page)).toEqual(startingAmounts);
  await expect
    .poll(() => spokenText(page))
    .toMatch(pairsInOrder(startingAmounts));
});

for (const dataSet of changedDataSets) {
  test(`3. données changées (${dataSet.description}) : chaque libellé affiche son seul nouveau montant ${dataSet.amounts.join(", ")}, à la place de l'ancien, lisible`, async ({
    page,
  }) => {
    await serveBalance(page, dataSet.balance);
    await openOverview(page);
    await expectPairsShown(page, dataSet.amounts);
    expect(await amountsShownIn(page)).toEqual(dataSet.amounts);
    for (const oldAmount of startingAmounts) {
      await expect(summaryOf(page)).not.toContainText(oldAmount, {
        useInnerText: true,
      });
    }
    for (const text of sixTexts(page, dataSet.amounts)) {
      await expectReadable(text);
    }
  });

  test(`4. données changées (${dataSet.description}) : le lecteur d'écran annonce chaque libellé avec son nouveau montant, dans l'ordre`, async ({
    page,
  }) => {
    await serveBalance(page, dataSet.balance);
    await openOverview(page);
    await expect
      .poll(() => spokenText(page))
      .toMatch(pairsInOrder(dataSet.amounts));
  });
}

test("4. le lecteur d'écran annonce Current Balance $4,836.00, puis Income $3,814.25, puis Expenses $1,700.50", async ({
  page,
}) => {
  await openOverview(page);
  await expect
    .poll(() => spokenText(page))
    .toMatch(pairsInOrder(startingAmounts));
});

// Contrôle du test lui-même : un montant caché au lecteur d'écran doit être repéré.
test("4. un montant caché au lecteur d'écran (aria-hidden) n'est plus annoncé avec son libellé", async ({
  page,
}) => {
  await openOverview(page);
  await expect
    .poll(() => spokenText(page))
    .toMatch(pairsInOrder(startingAmounts));
  await summaryOf(page)
    .getByText("$3,814.25")
    .evaluate((amount) => amount.setAttribute("aria-hidden", "true"));
  expect(await spokenText(page)).not.toMatch(pairsInOrder(startingAmounts));
});

for (const width of [375, 320]) {
  test(`5. à ${width} pixels, les trois libellés et montants se lisent en entier, sans défilement horizontal ni page rétrécie`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 812 });
    await openOverview(page);
    await expectPairsShown(page, startingAmounts);
    expect(await page.evaluate(() => window.innerWidth)).toBe(width);
    for (const text of sixTexts(page, startingAmounts)) {
      await expectReadable(text);
      await expectWhole(text);
      await expectNotShrunk(text);
    }
    await expectNoSideScroll(page);
  });
}

test("6. texte doublé (200 %) : chaque libellé et montant double de taille, reste lisible en entier, et la page ne défile pas sur le côté", async ({
  page,
}) => {
  await openOverview(page);
  await expectPairsShown(page, startingAmounts);
  const texts = sixTexts(page, startingAmounts);
  const sizesBefore = [];
  for (const text of texts) {
    sizesBefore.push(await fontSizeOf(text));
  }

  const rootSize = await fontSizeOf(page.locator("html"));
  await page.addStyleTag({
    content: `html { font-size: ${rootSize * 2}px !important; }`,
  });

  for (const [index, text] of texts.entries()) {
    expect(await fontSizeOf(text)).toBeGreaterThanOrEqual(
      sizesBefore[index] * 2 - 0.1,
    );
    await expectReadable(text);
    await expectWhole(text);
    await expectNotShrunk(text);
  }
  await expectPairsShown(page, startingAmounts);
  await expectNoSideScroll(page);
});
