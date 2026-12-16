// Carte C-001 : sur téléphone, la page d'accueil « Overview » affiche le solde,
// les revenus et les dépenses (liste des comportements : tests/C-001.md).
// Le nom en « .phone.spec.js » fait que seuls les trois projets « téléphone »
// de playwright.config.js (375 pixels de large) découvrent ce fichier.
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
const phoneHeight = 812;

// Montants de départ (spec.md, section 3), dans l'ordre de la maquette.
const startingPairs = [
  { label: "Current Balance", amount: "$4,836.00" },
  { label: "Income", amount: "$3,814.25" },
  { label: "Expenses", amount: "$1,700.50" },
];

// Jeu modifié où les revenus sont le plus grand montant et les dépenses le
// plus petit : l'ordre des valeurs ne suit pas l'ordre des libellés.
const incomeLargestBalance = { current: 2000, income: 9876.54, expenses: 12.3 };
const incomeLargestPairs = [
  { label: "Current Balance", amount: "$2,000.00" },
  { label: "Income", amount: "$9,876.54" },
  { label: "Expenses", amount: "$12.30" },
];

// Jeu modifié inverse : les dépenses sont le plus grand montant et le solde
// le plus petit.
const expensesLargestBalance = {
  current: 50.25,
  income: 300,
  expenses: 7000.1,
};
const expensesLargestPairs = [
  { label: "Current Balance", amount: "$50.25" },
  { label: "Income", amount: "$300.00" },
  { label: "Expenses", amount: "$7,000.10" },
];

// Jeu modifié pour la règle de format : millions, moins d'un dollar, et un
// montant sous mille (sans virgule).
const formatRuleBalance = { current: 1234567.5, income: 0.5, expenses: 999 };
const formatRulePairs = [
  { label: "Current Balance", amount: "$1,234,567.50" },
  { label: "Income", amount: "$0.50" },
  { label: "Expenses", amount: "$999.00" },
];

// Vérifie au départ de chaque test qu'il tourne bien à la largeur d'un
// téléphone, comme le demande la liste.
test.beforeEach(async ({ page }) => {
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

// Transforme les couples libellé → montant en une liste de textes à chercher.
function textsToFind(pairs) {
  return pairs.flatMap(({ label, amount }) => [
    { text: label, kind: "label" },
    { text: amount, kind: "amount" },
  ]);
}

// Dans le navigateur : cherche chaque texte attendu dans la page, quel que
// soit le balisage (un libellé peut partager son élément avec son montant),
// et mesure s'il se lit en entier. Toutes les positions sont lues avant tout
// défilement ; seule la page défile ensuite, verticalement, pour vérifier que
// rien ne recouvre le texte. Renvoie, pour chaque texte, l'occurrence
// retenue (la première lisible, sinon la première trouvée) et ses problèmes.
function inspectTextsInBrowser(expectedTexts) {
  const tolerance = 1;
  const ignoredTags = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE"]);

  // Dit si un nœud de texte est dans une balise qui ne s'affiche jamais.
  function isInIgnoredTag(node) {
    for (
      let parent = node.parentElement;
      parent;
      parent = parent.parentElement
    ) {
      if (ignoredTags.has(parent.tagName)) {
        return true;
      }
    }
    return false;
  }

  // Lit l'opacité d'une couleur calculée (0 = transparente).
  function colorAlpha(color) {
    if (color === "transparent") {
      return 0;
    }
    const slashPart = color.match(/\/\s*([\d.]+)(%?)\s*\)$/);
    if (slashPart) {
      const value = parseFloat(slashPart[1]);
      return slashPart[2] === "%" ? value / 100 : value;
    }
    const rgbaPart = color.match(/^rgba\(([^)]+)\)$/);
    if (rgbaPart) {
      const values = rgbaPart[1].split(",");
      if (values.length === 4) {
        return parseFloat(values[3]);
      }
    }
    return 1;
  }

  // Liste les éléments d'un élément jusqu'à la racine du document, compris.
  function selfAndAncestors(element) {
    const chain = [];
    for (let node = element; node; node = node.parentElement) {
      chain.push(node);
    }
    return chain;
  }

  const textNodes = [];
  let fullText = "";
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (isInIgnoredTag(node)) {
      continue;
    }
    textNodes.push({ node, start: fullText.length });
    fullText += node.data;
  }

  // Retrouve le nœud de texte et la position qui correspondent à une
  // position dans le texte complet de la page.
  function positionAt(offset, isEnd) {
    for (let index = textNodes.length - 1; index >= 0; index -= 1) {
      const { node, start } = textNodes[index];
      const inside = isEnd ? offset > start : offset >= start;
      if (inside) {
        return { node, offset: offset - start };
      }
    }
    return { node: textNodes[0].node, offset: 0 };
  }

  // Dit si le texte trouvé à cette position est un mot entier (libellé) ou
  // un montant entier (pas le morceau d'un nombre plus long).
  function isWholeMatch(start, end, kind) {
    const before = fullText.charAt(start - 1);
    const after = fullText.charAt(end);
    const afterNext = fullText.charAt(end + 1);
    if (kind === "label") {
      return !/\p{L}/u.test(before) && !/\p{L}/u.test(after);
    }
    const continuesNumber = /[.,]/.test(after) && /\d/.test(afterNext);
    return !/[\d$.,]/.test(before) && !/\d/.test(after) && !continuesNumber;
  }

  // Trouve toutes les occurrences entières d'un texte dans la page.
  function findOccurrences(text, kind) {
    const ranges = [];
    let start = fullText.indexOf(text);
    while (start !== -1) {
      const end = start + text.length;
      if (isWholeMatch(start, end, kind)) {
        const range = document.createRange();
        const rangeStart = positionAt(start, false);
        const rangeEnd = positionAt(end, true);
        range.setStart(rangeStart.node, rangeStart.offset);
        range.setEnd(rangeEnd.node, rangeEnd.offset);
        ranges.push(range);
      }
      start = fullText.indexOf(text, start + 1);
    }
    return ranges;
  }

  // Mesure une occurrence sans rien faire défiler : où elle est dessinée,
  // et ce qui la coupe, la cache, la réduit ou la fait défiler sur le côté.
  function measureOccurrence(range) {
    const problems = [];
    const lineBoxes = Array.from(range.getClientRects()).filter(
      (box) => box.width > 0 && box.height > 0,
    );
    if (lineBoxes.length === 0) {
      problems.push("aucun texte dessiné");
    }

    const container = range.commonAncestorContainer;
    const owner =
      container.nodeType === Node.TEXT_NODE
        ? container.parentElement
        : container;
    const textParents = new Set([
      range.startContainer.parentElement,
      range.endContainer.parentElement,
    ]);

    let fontSize = 0;
    for (const parent of textParents) {
      const style = getComputedStyle(parent);
      fontSize = Math.max(fontSize, parseFloat(style.fontSize));
      if (style.visibility !== "visible") {
        problems.push("caché (visibility)");
      }
      if (colorAlpha(style.color) === 0) {
        problems.push("couleur du texte transparente");
      }
      const fillColor = style.webkitTextFillColor || style.color;
      const clipsToText =
        style.backgroundClip === "text" ||
        style.webkitBackgroundClip === "text";
      if (colorAlpha(fillColor) === 0 && !clipsToText) {
        problems.push("remplissage du texte transparent");
      }
    }

    for (const box of lineBoxes) {
      if (box.height < fontSize * 0.9) {
        problems.push("texte dessiné plus petit que sa taille");
      }
    }

    const pageWidth = document.documentElement.clientWidth;
    for (const box of lineBoxes) {
      if (box.left < -tolerance || box.right > pageWidth + tolerance) {
        problems.push("dépasse la largeur de l'écran");
      }
    }

    for (const node of selfAndAncestors(owner)) {
      const style = getComputedStyle(node);
      const nodeName = `<${node.tagName.toLowerCase()}>`;

      if (Number(style.opacity) === 0) {
        problems.push(`caché par ${nodeName} (opacité nulle)`);
      }
      if (style.clip && style.clip !== "auto") {
        problems.push(`masqué par ${nodeName} (clip)`);
      }
      if (style.clipPath && style.clipPath !== "none") {
        problems.push(`masqué par ${nodeName} (clip-path)`);
      }
      const zoom = parseFloat(style.zoom);
      if (zoom < 1) {
        problems.push(`réduit par ${nodeName} (zoom)`);
      }

      const drawn = node.getBoundingClientRect();
      if (node instanceof HTMLElement) {
        const shrunkWidth =
          node.offsetWidth > 10 && drawn.width < node.offsetWidth * 0.95;
        const shrunkHeight =
          node.offsetHeight > 10 && drawn.height < node.offsetHeight * 0.95;
        if (shrunkWidth || shrunkHeight) {
          problems.push(`réduit par ${nodeName} (transformation)`);
        }
      }

      if (style.display !== "inline") {
        if (node.scrollLeft !== 0) {
          problems.push(`${nodeName} a défilé sur le côté`);
        }
        if (node.scrollWidth > node.clientWidth + tolerance) {
          problems.push(`${nodeName} plus large que sa place (défilement)`);
        }
      }

      const clipsSideways = style.overflowX !== "visible";
      const clipsVertically = style.overflowY !== "visible";
      if (node === document.documentElement) {
        continue;
      }
      for (const box of lineBoxes) {
        const cutSideways =
          box.left < drawn.left - tolerance ||
          box.right > drawn.right + tolerance;
        const cutVertically =
          box.top < drawn.top - tolerance ||
          box.bottom > drawn.bottom + tolerance;
        if (
          (clipsSideways && cutSideways) ||
          (clipsVertically && cutVertically)
        ) {
          problems.push(`coupé par ${nodeName}`);
        }
      }
    }

    const pageBoxes = lineBoxes.map((box) => ({
      left: box.left + window.scrollX,
      right: box.right + window.scrollX,
      top: box.top + window.scrollY,
      bottom: box.bottom + window.scrollY,
    }));

    return { owner, problems, pageBoxes, fontSize };
  }

  // Fait défiler la page (seulement verticalement) pour amener chaque ligne
  // du texte au milieu de l'écran, puis vérifie en plusieurs points de la
  // ligne que c'est bien ce texte qui est au premier plan.
  function findCoveringElements(measure) {
    const problems = [];
    const horizontalPoints = [0.1, 0.3, 0.5, 0.7, 0.9];
    const verticalPoints = [0.3, 0.5, 0.7];
    for (const box of measure.pageBoxes) {
      const height = box.bottom - box.top;
      const targetTop = Math.max(
        0,
        box.top - (window.innerHeight - height) / 2,
      );
      window.scrollTo({
        left: window.scrollX,
        top: targetTop,
        behavior: "instant",
      });
      for (const across of horizontalPoints) {
        for (const down of verticalPoints) {
          const pointX =
            box.left + (box.right - box.left) * across - window.scrollX;
          const pointY = box.top + height * down - window.scrollY;
          const topElement = document.elementFromPoint(pointX, pointY);
          if (!topElement || !measure.owner.contains(topElement)) {
            const coverName = topElement
              ? `<${topElement.tagName.toLowerCase()}>`
              : "rien (hors écran)";
            problems.push(`recouvert par ${coverName}`);
          }
        }
      }
    }
    return problems;
  }

  const startScrollX = window.scrollX;
  const startScrollY = window.scrollY;
  const pageState = {
    layoutWidth: document.documentElement.clientWidth,
    contentWidth: document.documentElement.scrollWidth,
    scrollX: startScrollX,
  };

  const measured = expectedTexts.map(({ text, kind }) => ({
    text,
    kind,
    occurrences: findOccurrences(text, kind).map(measureOccurrence),
  }));

  for (const entry of measured) {
    for (const occurrence of entry.occurrences) {
      if (occurrence.pageBoxes.length > 0) {
        occurrence.problems.push(...findCoveringElements(occurrence));
      }
    }
  }
  window.scrollTo({
    left: startScrollX,
    top: startScrollY,
    behavior: "instant",
  });

  const texts = measured.map(({ text, kind, occurrences }) => {
    const chosen =
      occurrences.find((occurrence) => occurrence.problems.length === 0) ??
      occurrences[0];
    if (!chosen) {
      return {
        text,
        kind,
        found: false,
        problems: [],
        pageBoxes: [],
        fontSize: 0,
      };
    }
    return {
      text,
      kind,
      found: true,
      problems: [...new Set(chosen.problems)],
      pageBoxes: chosen.pageBoxes,
      fontSize: chosen.fontSize,
    };
  });

  return { pageState, texts };
}

// Lance la mesure dans la page, après avoir attendu que tous les textes
// attendus y soient (les montants arrivent après le chargement des données).
async function inspectTexts(page, pairs) {
  const expectedTexts = textsToFind(pairs);
  await expect
    .poll(
      async () => {
        const { texts } = await page.evaluate(
          inspectTextsInBrowser,
          expectedTexts,
        );
        return texts.filter((entry) => !entry.found).map((entry) => entry.text);
      },
      { message: "textes absents de la page" },
    )
    .toEqual([]);
  return page.evaluate(inspectTextsInBrowser, expectedTexts);
}

// Distance entre deux textes : le plus petit écart entre leurs lignes.
function distanceBetween(firstBoxes, secondBoxes) {
  let smallest = Infinity;
  for (const first of firstBoxes) {
    for (const second of secondBoxes) {
      const gapX = Math.max(
        0,
        first.left - second.right,
        second.left - first.right,
      );
      const gapY = Math.max(
        0,
        first.top - second.bottom,
        second.top - first.bottom,
      );
      smallest = Math.min(smallest, Math.hypot(gapX, gapY));
    }
  }
  return smallest;
}

// Vérifie que chaque montant est affiché à côté de son propre libellé :
// parmi les trois libellés, le plus proche de chaque montant est le sien.
async function expectAmountsBesideTheirLabels(page, pairs) {
  const { texts } = await inspectTexts(page, pairs);
  const byText = new Map(texts.map((entry) => [entry.text, entry]));
  for (const { text } of texts) {
    expect(
      byText.get(text).pageBoxes.length,
      `« ${text} » dessiné`,
    ).toBeGreaterThan(0);
  }
  for (const { label, amount } of pairs) {
    const amountBoxes = byText.get(amount).pageBoxes;
    const closestLabel = pairs
      .map((pair) => ({
        label: pair.label,
        distance: distanceBetween(
          amountBoxes,
          byText.get(pair.label).pageBoxes,
        ),
      }))
      .sort((first, second) => first.distance - second.distance)[0].label;
    expect(closestLabel, `libellé affiché à côté de ${amount}`).toBe(label);
  }
}

// Dit si deux lignes de texte se chevauchent (au-delà d'un pixel).
function boxesOverlap(first, second) {
  const tolerance = 1;
  return (
    first.left < second.right - tolerance &&
    second.left < first.right - tolerance &&
    first.top < second.bottom - tolerance &&
    second.top < first.bottom - tolerance
  );
}

// Vérifie que chaque libellé et chaque montant se lit en entier : dessiné,
// ni coupé, ni caché, ni réduit, ni recouvert, sans chevaucher un autre de ces
// textes, et sans que la page ou un de ses blocs défile sur le côté.
// Renvoie les mesures, pour d'autres vérifications.
async function expectAllTextsReadable(page, pairs) {
  const { pageState, texts } = await inspectTexts(page, pairs);
  const screenWidth = page.viewportSize()?.width;

  expect(pageState.scrollX, "page défilée sur le côté").toBe(0);
  expect(pageState.layoutWidth, "largeur de mise en page").toBeLessThanOrEqual(
    screenWidth,
  );
  expect(
    pageState.contentWidth,
    "contenu plus large que l'écran",
  ).toBeLessThanOrEqual(pageState.layoutWidth);

  for (const { text, problems } of texts) {
    expect(problems, `« ${text} » lisible en entier`).toEqual([]);
  }

  for (const [index, first] of texts.entries()) {
    for (const second of texts.slice(index + 1)) {
      const overlap = first.pageBoxes.some((firstBox) =>
        second.pageBoxes.some((secondBox) => boxesOverlap(firstBox, secondBox)),
      );
      expect(
        overlap,
        `« ${first.text} » et « ${second.text} » se superposent`,
      ).toBe(false);
    }
  }
  return texts;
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

// Vérifie qu'un lecteur d'écran lit chaque libellé suivi aussitôt de son
// montant (seuls des espaces ou de la ponctuation entre les deux), et les
// trois couples dans l'ordre de la liste.
async function expectAnnouncedInOrder(page, pairs) {
  await inspectTexts(page, pairs);
  const spokenText = await readAsScreenReader(page);
  let previousPosition = -1;
  for (const { label, amount } of pairs) {
    const announcement = new RegExp(
      `${escapeForPattern(label)}[\\s\\p{P}]*${escapeForPattern(amount)}(?!\\d)`,
      "u",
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
}

test("1. Sur téléphone, la page « Overview » affiche Current Balance $4,836.00, Income $3,814.25 et Expenses $1,700.50, chaque montant à côté de son libellé", async ({
  page,
}) => {
  await openOverview(page);
  await expectAmountsBesideTheirLabels(page, startingPairs);
});

test("2. Les montants de départ sont écrits au format de la maquette : $4,836.00, $3,814.25, $1,700.50", async ({
  page,
}) => {
  await openOverview(page);
  const { texts } = await inspectTexts(page, startingPairs);
  const amountsFound = texts
    .filter((entry) => entry.kind === "amount" && entry.found)
    .map((entry) => entry.text);
  expect(amountsFound).toEqual(["$4,836.00", "$3,814.25", "$1,700.50"]);
});

test("2. Le format s'applique à tout montant : signe dollar devant, virgule des milliers, deux chiffres après le point", async ({
  page,
}) => {
  await serveChangedBalance(page, formatRuleBalance);
  await openOverview(page);
  await expectAmountsBesideTheirLabels(page, formatRulePairs);
});

test("3. Données changées, revenus les plus grands et dépenses les plus petites : chaque nouveau montant s'affiche à côté de son libellé", async ({
  page,
}) => {
  await serveChangedBalance(page, incomeLargestBalance);
  await openOverview(page);
  await expectAmountsBesideTheirLabels(page, incomeLargestPairs);
});

test("3. Données changées, dépenses les plus grandes et solde le plus petit : chaque nouveau montant s'affiche à côté de son libellé", async ({
  page,
}) => {
  await serveChangedBalance(page, expensesLargestBalance);
  await openOverview(page);
  await expectAmountsBesideTheirLabels(page, expensesLargestPairs);
});

test("4. Un lecteur d'écran annonce chaque libellé avec son montant, dans l'ordre : Current Balance, Income, Expenses", async ({
  page,
}) => {
  await openOverview(page);
  await expectAnnouncedInOrder(page, startingPairs);
});

test("4. Avec des données changées, le lecteur d'écran annonce toujours chaque libellé avec son propre montant", async ({
  page,
}) => {
  await serveChangedBalance(page, incomeLargestBalance);
  await openOverview(page);
  await expectAnnouncedInOrder(page, incomeLargestPairs);
});

test("5. À 375 pixels, les trois libellés et montants se lisent en entier, sans défilement horizontal", async ({
  page,
}) => {
  await openOverview(page);
  await expectAllTextsReadable(page, startingPairs);
});

test("5. À 320 pixels, les trois libellés et montants se lisent en entier, sans défilement horizontal", async ({
  page,
}) => {
  await page.setViewportSize({ width: smallPhoneWidth, height: phoneHeight });
  await openOverview(page);
  await expectAllTextsReadable(page, startingPairs);
});

// Simulation du réglage « taille du texte » du navigateur poussé à 200 % :
// la taille de texte de la racine de la page, quelle qu'elle soit, est doublée.
test("6. À 375 pixels avec le texte agrandi à 200 %, les trois libellés et montants doublent de taille et restent lisibles en entier, sans défilement horizontal", async ({
  page,
}) => {
  await openOverview(page);
  const normalTexts = await expectAllTextsReadable(page, startingPairs);

  const rootFontSize = await page.evaluate(() =>
    parseFloat(getComputedStyle(document.documentElement).fontSize),
  );
  await page.addStyleTag({
    content: `html { font-size: ${rootFontSize * 2}px !important; }`,
  });
  const enlargedTexts = await expectAllTextsReadable(page, startingPairs);

  for (const [index, normal] of normalTexts.entries()) {
    expect(
      enlargedTexts[index].fontSize,
      `« ${normal.text} » agrandi au double`,
    ).toBeGreaterThanOrEqual(normal.fontSize * 2 - 0.5);
  }
});
