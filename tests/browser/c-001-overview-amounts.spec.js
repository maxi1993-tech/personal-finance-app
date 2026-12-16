// Carte C-001 : sur téléphone, la page d'accueil « Overview » affiche le solde,
// les revenus et les dépenses (liste des comportements : tests/C-001.md).
// Ces tests ne tournent que dans les projets « téléphone » de playwright.config.js
// (375 pixels de large), sur les trois moteurs.
import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

const starterData = JSON.parse(
  readFileSync(
    new URL("../../challenge/starter-code/data.json", import.meta.url),
    "utf8",
  ),
);

const phoneWidth = 375;
const smallPhoneWidth = 320;

const startingAmounts = [
  { label: "Current Balance", amount: "$4,836.00" },
  { label: "Income", amount: "$3,814.25" },
  { label: "Expenses", amount: "$1,700.50" },
];

// Ne garde que les projets « téléphone » : tablette et ordinateur viennent avec P02.
test.beforeEach(async ({ page }, testInfo) => {
  test.skip(
    !testInfo.project.name.endsWith("-phone"),
    "C-001 ne concerne que le téléphone",
  );
  expect(page.viewportSize()?.width).toBe(phoneWidth);
});

// Remplace les données de départ servies au navigateur par une copie de
// data.json dont seul le bloc « balance » change, pour vérifier que la page
// affiche bien ce qui vient des données.
async function serveChangedBalance(page, balance) {
  await page.route("**/data.json", async (route) => {
    const changedData = structuredClone(starterData);
    changedData.balance = balance;
    await route.fulfill({ json: changedData });
  });
}

// Ouvre la page d'accueil comme Max, et attend que le titre « Overview » soit là.
async function openOverview(page) {
  const response = await page.goto("/index.html");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Overview" })).toBeVisible();
}

// Renvoie, pour chaque libellé et chaque montant, l'élément de la page qui
// porte exactement ce texte.
function locateLabelsAndAmounts(page, amounts) {
  return amounts.flatMap(({ label, amount }) => [
    { text: label, locator: page.getByText(label, { exact: true }) },
    { text: amount, locator: page.getByText(amount, { exact: true }) },
  ]);
}

// Mesure, dans le navigateur, où le texte d'un élément est réellement dessiné,
// et liste ce qui l'empêche d'être lu en entier : coupé par un cadre qui
// masque son débordement, caché (invisible, transparent) ou recouvert par
// un autre élément.
function measureTextInBrowser(element) {
  element.scrollIntoView({ block: "center", inline: "nearest" });

  const range = document.createRange();
  range.selectNodeContents(element);
  const lineBoxes = Array.from(range.getClientRects()).filter(
    (box) => box.width > 0 && box.height > 0,
  );

  const problems = [];
  if (lineBoxes.length === 0) {
    problems.push("aucun texte dessiné");
  }

  const tolerance = 1;
  for (
    let node = element;
    node && node !== document.documentElement;
    node = node.parentElement
  ) {
    const style = getComputedStyle(node);
    const nodeName = `<${node.tagName.toLowerCase()}>`;

    if (style.visibility !== "visible") {
      problems.push(`caché par ${nodeName} (visibility)`);
    }
    if (Number(style.opacity) === 0) {
      problems.push(`caché par ${nodeName} (opacité nulle)`);
    }

    const clipsSideways = style.overflowX !== "visible";
    const clipsVertically = style.overflowY !== "visible";
    if (!clipsSideways && !clipsVertically) {
      continue;
    }
    const frame = node.getBoundingClientRect();
    for (const box of lineBoxes) {
      const cutSideways =
        box.left < frame.left - tolerance ||
        box.right > frame.right + tolerance;
      const cutVertically =
        box.top < frame.top - tolerance ||
        box.bottom > frame.bottom + tolerance;
      if (
        (clipsSideways && cutSideways) ||
        (clipsVertically && cutVertically)
      ) {
        problems.push(`coupé par ${nodeName}`);
      }
    }
  }

  const pageWidth = document.documentElement.clientWidth;
  for (const box of lineBoxes) {
    if (box.left < -tolerance || box.right > pageWidth + tolerance) {
      problems.push("dépasse la largeur de l'écran");
    }
    const centerX = (box.left + box.right) / 2;
    const centerY = (box.top + box.bottom) / 2;
    const topElement = document.elementFromPoint(centerX, centerY);
    if (!topElement || !element.contains(topElement)) {
      const coverName = topElement
        ? `<${topElement.tagName.toLowerCase()}>`
        : "rien (hors écran)";
      problems.push(`recouvert par ${coverName}`);
    }
  }

  const pageBoxes = lineBoxes.map((box) => ({
    left: box.left + window.scrollX,
    right: box.right + window.scrollX,
    top: box.top + window.scrollY,
    bottom: box.bottom + window.scrollY,
  }));

  return {
    problems,
    pageBoxes,
    fontSize: parseFloat(getComputedStyle(element).fontSize),
  };
}

// Dit si deux rectangles du texte se chevauchent (au-delà d'un pixel).
function boxesOverlap(first, second) {
  const tolerance = 1;
  return (
    first.left < second.right - tolerance &&
    second.left < first.right - tolerance &&
    first.top < second.bottom - tolerance &&
    second.top < first.bottom - tolerance
  );
}

// Vérifie que la page ne défile pas sur le côté et qu'elle est mise en page
// à la largeur du téléphone (et non à une largeur d'ordinateur rétrécie).
async function expectNoSidewaysScroll(page) {
  const screenWidth = page.viewportSize()?.width;
  const widths = await page.evaluate(() => ({
    layoutWidth: document.documentElement.clientWidth,
    contentWidth: document.documentElement.scrollWidth,
  }));
  expect(widths.layoutWidth, "largeur de mise en page").toBeLessThanOrEqual(
    screenWidth,
  );
  expect(
    widths.contentWidth,
    "contenu plus large que l'écran",
  ).toBeLessThanOrEqual(widths.layoutWidth);
}

// Vérifie que chaque libellé et chaque montant se lit en entier : visible,
// ni coupé, ni caché, ni recouvert, et sans chevaucher un autre de ces textes.
// Renvoie les mesures, pour d'autres vérifications.
async function expectAllTextsReadable(page, amounts) {
  const measures = [];
  for (const { text, locator } of locateLabelsAndAmounts(page, amounts)) {
    await expect(locator, `« ${text} » visible`).toBeVisible();
    const measure = await locator.evaluate(measureTextInBrowser);
    expect(measure.problems, `« ${text} » lisible en entier`).toEqual([]);
    measures.push({ text, ...measure });
  }

  for (const [index, first] of measures.entries()) {
    for (const second of measures.slice(index + 1)) {
      const overlap = first.pageBoxes.some((firstBox) =>
        second.pageBoxes.some((secondBox) => boxesOverlap(firstBox, secondBox)),
      );
      expect(
        overlap,
        `« ${first.text} » et « ${second.text} » se superposent`,
      ).toBe(false);
    }
  }

  await expectNoSidewaysScroll(page);
  return measures;
}

// Lit l'arbre d'accessibilité de la page (ce que reçoit un lecteur d'écran)
// et renvoie ses textes dans l'ordre de lecture, en une seule phrase.
async function readAsScreenReader(page) {
  const snapshot = await page.locator("body").ariaSnapshot();
  const linePattern =
    /^\s*- (?!\/)[a-z]+(?: "((?:[^"\\]|\\.)*)")?(?: \[[^\]]*\])*:?(?: (.*))?$/;
  const pieces = [];
  for (const line of snapshot.split("\n")) {
    const match = line.match(linePattern);
    if (!match) {
      continue;
    }
    const [, name, value] = match;
    if (name) {
      pieces.push(JSON.parse(`"${name}"`));
    }
    if (value) {
      pieces.push(value.startsWith('"') ? JSON.parse(value) : value);
    }
  }
  return pieces.join(" ").replace(/\s+/g, " ");
}

// Échappe un texte pour le chercher tel quel dans une expression régulière.
function escapeForPattern(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

test("1. Sur téléphone, la page d'accueil « Overview » affiche Current Balance $4,836.00, Income $3,814.25 et Expenses $1,700.50", async ({
  page,
}) => {
  await openOverview(page);
  for (const { text, locator } of locateLabelsAndAmounts(
    page,
    startingAmounts,
  )) {
    await expect(locator, `« ${text} » affiché`).toBeVisible();
  }
});

test("2. Les trois montants de départ sont écrits au format de la maquette : $4,836.00, $3,814.25, $1,700.50", async ({
  page,
}) => {
  await openOverview(page);
  for (const { amount } of startingAmounts) {
    await expect(page.getByText(amount, { exact: true })).toBeVisible();
  }
  const pageText = await page.locator("body").innerText();
  expect(pageText).not.toMatch(/4\s?836,00|3\s?814,25|1\s?700,50/);
  expect(pageText).not.toMatch(/(?<![$,\d])(4836|3814|1700)(\.\d+)?(?![,\d])/);
});

test("2. Le format de la maquette s'applique à tout montant : signe dollar devant, virgule des milliers, deux chiffres après le point", async ({
  page,
}) => {
  await serveChangedBalance(page, {
    current: 1234567.5,
    income: 0.5,
    expenses: 999,
  });
  await openOverview(page);
  await expect(page.getByText("$1,234,567.50", { exact: true })).toBeVisible();
  await expect(page.getByText("$0.50", { exact: true })).toBeVisible();
  await expect(page.getByText("$999.00", { exact: true })).toBeVisible();
});

test("3. Si le bloc « balance » de data.json change, la page affiche les nouveaux montants, au même format", async ({
  page,
}) => {
  await serveChangedBalance(page, {
    current: 5000,
    income: 1234.5,
    expenses: 99.99,
  });
  await openOverview(page);

  const changedAmounts = [
    { label: "Current Balance", amount: "$5,000.00" },
    { label: "Income", amount: "$1,234.50" },
    { label: "Expenses", amount: "$99.99" },
  ];
  for (const { text, locator } of locateLabelsAndAmounts(
    page,
    changedAmounts,
  )) {
    await expect(locator, `« ${text} » affiché`).toBeVisible();
  }
  for (const { amount } of startingAmounts) {
    await expect(page.getByText(amount, { exact: true })).toHaveCount(0);
  }
});

test("4. Un lecteur d'écran annonce chaque libellé avec son montant, dans l'ordre : Current Balance, Income, Expenses", async ({
  page,
}) => {
  await openOverview(page);
  await expect(page.getByText("$1,700.50", { exact: true })).toBeVisible();
  const spokenText = await readAsScreenReader(page);

  let previousPosition = -1;
  for (const { label, amount } of startingAmounts) {
    const announcement = new RegExp(
      `${escapeForPattern(label)}[,:]? ${escapeForPattern(amount)}`,
    );
    const position = spokenText.search(announcement);
    expect(
      position,
      `« ${label}, ${amount} » annoncé ensemble ; lu : ${spokenText}`,
    ).toBeGreaterThanOrEqual(0);
    expect(position, `« ${label} » annoncé dans l'ordre`).toBeGreaterThan(
      previousPosition,
    );
    previousPosition = position;
  }
});

test("5. À 375 pixels, les trois libellés et montants se lisent en entier, sans défilement horizontal", async ({
  page,
}) => {
  await openOverview(page);
  await expectAllTextsReadable(page, startingAmounts);
});

test("5. À 320 pixels, les trois libellés et montants se lisent en entier, sans défilement horizontal", async ({
  page,
}) => {
  await page.setViewportSize({ width: smallPhoneWidth, height: 812 });
  await openOverview(page);
  await expectAllTextsReadable(page, startingAmounts);
});

// Simulation du réglage « taille du texte » du navigateur poussé à 200 % :
// la taille de texte de base de la page est doublée.
test("6. À 375 pixels avec le texte agrandi à 200 %, les trois libellés et montants grandissent et restent lisibles en entier, sans défilement horizontal", async ({
  page,
}) => {
  await openOverview(page);
  const normalMeasures = await expectAllTextsReadable(page, startingAmounts);

  await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
  const enlargedMeasures = await expectAllTextsReadable(page, startingAmounts);

  for (const [index, normal] of normalMeasures.entries()) {
    const enlarged = enlargedMeasures[index];
    expect(
      enlarged.fontSize,
      `« ${normal.text} » agrandi au double`,
    ).toBeGreaterThanOrEqual(normal.fontSize * 2 - 0.5);
  }
});
