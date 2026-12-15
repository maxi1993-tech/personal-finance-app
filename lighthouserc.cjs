// Lighthouse CI (décision 2026-12-15-stack-and-tools) : chaque page de app/,
// trois mesures par page, la médiane compte. Seuils jamais baissés sans décision.
module.exports = {
  ci: {
    collect: {
      staticDistDir: "./app",
      numberOfRuns: 3,
      settings: {
        // Les pages portent noindex jusqu'à la publication officielle (carte P34) :
        // l'audit d'indexation est mis de côté d'ici là, le reste du référencement compte.
        skipAudits: ["is-crawlable"],
      },
    },
    assert: {
      aggregationMethod: "median",
      assertions: {
        "categories:accessibility": ["error", { minScore: 1 }],
        "categories:best-practices": ["error", { minScore: 1 }],
        "categories:seo": ["error", { minScore: 0.9 }],
        "categories:performance": ["error", { minScore: 0.9 }],
        // Règles de « bonnes pratiques » contrôlées une à une : un échec dit laquelle.
        "errors-in-console": "error",
        "inspector-issues": "error",
        deprecations: "error",
        // Mesures de laboratoire au chargement : LCP et CLS (Core Web Vitals, seuils « bons » de web.dev),
        // TBT (approximation de laboratoire de la réactivité, ce n'est pas l'INP), poids maximal d'une page.
        "largest-contentful-paint": ["error", { maxNumericValue: 2500 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
        "total-blocking-time": ["error", { maxNumericValue: 200 }],
        "total-byte-weight": ["error", { maxNumericValue: 500000 }],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: ".lighthouseci/reports",
    },
  },
};
