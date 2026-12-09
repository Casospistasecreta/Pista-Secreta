const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const artifactDir = path.resolve(__dirname, "..");
const outputDir = path.join(artifactDir, "dist", "public");
const translationsPath = path.join(outputDir, "upsell", "i18n.js");
const translationsSource = fs.readFileSync(translationsPath, "utf8");

const routes = {
  upsell: {
    file: path.join(outputDir, "upsell", "index.html"),
    kiwifyId: "GsjGxdn",
  },
  upsell2: {
    file: path.join(outputDir, "upsell2", "index.html"),
    kiwifyId: "rHmD3pb",
  },
};

const languages = ["pt-BR", "en", "es"];
const expectedLabels = {
  "pt-BR": {
    accept: "Evoluir para Kit Premium Impresso",
    decline: "Manter Digitalmente",
  },
  en: {
    accept: "Upgrade to the Premium Printed Kit",
    decline: "Keep the Digital Version",
  },
  es: {
    accept: "Pasar al Kit Premium Impreso",
    decline: "Conservar la versión digital",
  },
};

const expectedOffer = {
  "pt-BR": {
    pageTitle: "Pista Secreta — Arquivo Complementar Desbloqueado",
    metaDescription:
      "Uma parte deste caso não cabe na tela. Acesse o Kit Investigador Premium.",
    title: "Kit Investigador Premium",
    description:
      "Este arquivo complementar é oferecido uma única vez, logo após a confirmação da compra. Ao sair desta página, ele deixa de aparecer — não por estratégia, mas porque a experiência foi pensada para acontecer neste exato momento da investigação.",
    priceNote: "ou em até 12x",
  },
  en: {
    pageTitle: "Pista Secreta — Bonus Case File Unlocked",
    metaDescription:
      "Part of this case goes beyond the screen. Discover the Premium Investigator Kit.",
    title: "Premium Investigator Kit",
    description:
      "This bonus file is offered once, right after your purchase is confirmed. Once you leave this page, it will no longer appear — not as a sales tactic, but because the experience is designed to happen at this exact moment in the investigation.",
    priceNote: "or up to 12 installments",
  },
  es: {
    pageTitle: "Pista Secreta — Archivo complementario desbloqueado",
    metaDescription:
      "Hay una parte de este caso que va más allá de la pantalla. Descubre el Kit Investigador Premium.",
    title: "Kit Investigador Premium",
    description:
      "Este archivo complementario se ofrece una sola vez, justo después de confirmar la compra. Al salir de esta página, dejará de aparecer; no como estrategia, sino porque la experiencia está pensada para este momento exacto de la investigación.",
    priceNote: "o hasta en 12 cuotas",
  },
};

function elementByClass(html, className) {
  const pattern = new RegExp(
    `<([a-z][\\w:-]*)\\b[^>]*\\bclass=["'][^"']*\\b${className}\\b[^"']*["'][^>]*>([\\s\\S]*?)<\\/\\1>`,
    "i",
  );
  const match = html.match(pattern);
  assert.ok(match, `offer page is missing .${className}`);
  return { innerHTML: match[2].trim() };
}

function visibleText(element) {
  return element.innerHTML.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function createPageHarness(html, routeName) {
  const controls = new Map();
  const buttonPattern =
    /<(button|div)\b[^>]*\bid="(kiwify-upsell-(?:trigger|cancel-trigger)-[^"]+)"[^>]*>([\s\S]*?)<\/\1>/g;

  for (const match of html.matchAll(buttonPattern)) {
    controls.set(match[2], {
      id: match[2],
      tagName: match[1],
      innerHTML: match[3].trim(),
    });
  }

  const offerElements = new Map(
    [
      "offer__title",
      "offer__text",
      "offer__price-note",
      "offer__price-was",
      "offer__price-now",
    ].map((className) => [className, elementByClass(html, className)]),
  );
  const languageSelect = {
    value: "pt-BR",
    attributes: new Map(),
    listeners: new Map(),
    addEventListener(name, listener) {
      this.listeners.set(name, listener);
    },
    setAttribute(name, value) {
      this.attributes.set(name, value);
    },
  };
  const documentListeners = new Map();
  const documentElement = { lang: "" };
  const description = { content: "" };
  const contentNodes = new Map(
    [...offerElements].map(([className, element]) => [`.${className}`, [element]]),
  );

  const document = {
    documentElement,
    title: "",
    addEventListener(name, listener) {
      documentListeners.set(name, listener);
    },
    querySelector(selector) {
      if (selector === ".language-select") return languageSelect;
      if (selector === 'meta[name="description"]') return description;
      if (selector === ".case-bar__id") return { textContent: "" };

      const idPrefix = selector.match(/^\[id\^="([^"]+)"\]$/)?.[1];
      if (idPrefix) {
        return (
          [...controls.values()].find((control) =>
            control.id.startsWith(idPrefix),
          ) ?? null
        );
      }
      return null;
    },
    querySelectorAll(selector) {
      if (selector === ".section[data-pin]") return [];
      return contentNodes.get(selector) ?? [];
    },
  };

  const storage = new Map();
  const window = {
    dispatchEvent() {},
  };

  vm.runInNewContext(
    translationsSource,
    {
      document,
      window,
      localStorage: {
        getItem(key) {
          return storage.get(key) ?? null;
        },
        setItem(key, value) {
          storage.set(key, value);
        },
      },
      Event: class Event {
        constructor(type) {
          this.type = type;
        }
      },
    },
    { filename: translationsPath },
  );

  const expectedIds = {
    accept: `kiwify-upsell-trigger-${routes[routeName].kiwifyId}`,
    decline: `kiwify-upsell-cancel-trigger-${routes[routeName].kiwifyId}`,
  };

  for (const [action, id] of Object.entries(expectedIds)) {
    assert.ok(
      controls.has(id),
      `/${routeName} is missing the ${action} Kiwify control with ID "${id}"`,
    );
  }

  const unchangedIds = [...controls.keys()];
  const offerSnapshots = [];
  const onReady = documentListeners.get("DOMContentLoaded");
  assert.equal(
    typeof onReady,
    "function",
    "upsell translations must initialize on DOMContentLoaded",
  );
  onReady();

  for (const language of languages) {
    languageSelect.value = language;
    languageSelect.listeners.get("change")();

    assert.equal(
      documentElement.lang,
      language,
      `/${routeName} must apply ${language}`,
    );
    const offer = expectedOffer[language];
    assert.equal(
      document.title,
      offer.pageTitle,
      `/${routeName} ${language} page title must be localized`,
    );
    assert.equal(
      description.content,
      offer.metaDescription,
      `/${routeName} ${language} meta description must be localized`,
    );

    assert.equal(
      visibleText(offerElements.get("offer__title")),
      offer.title,
      `/${routeName} ${language} offer title must be localized`,
    );
    assert.equal(
      visibleText(offerElements.get("offer__text")),
      offer.description,
      `/${routeName} ${language} offer description must be localized`,
    );
    assert.equal(
      visibleText(offerElements.get("offer__price-note")),
      offer.priceNote,
      `/${routeName} ${language} installment note must be localized`,
    );
    assert.equal(
      visibleText(offerElements.get("offer__price-was")),
      "R$ 424",
      `/${routeName} ${language} reference price must remain in Brazilian reais`,
    );
    assert.equal(
      visibleText(offerElements.get("offer__price-now")),
      "R$ 197",
      `/${routeName} ${language} offer price must remain in Brazilian reais`,
    );
    offerSnapshots.push({
      language,
      title: visibleText(offerElements.get("offer__title")),
      description: visibleText(offerElements.get("offer__text")),
      referencePrice: visibleText(offerElements.get("offer__price-was")),
      price: visibleText(offerElements.get("offer__price-now")),
    });

    for (const action of ["accept", "decline"]) {
      const id = expectedIds[action];
      const control = controls.get(id);
      const label = expectedLabels[language][action];
      assert.equal(
        control.innerHTML,
        label,
        `/${routeName} ${language} ${action} translation did not reach its Kiwify control "${id}"`,
      );
      assert.equal(
        control.id,
        id,
        `/${routeName} ${language} must preserve the ${action} Kiwify ID`,
      );
    }
    assert.deepEqual(
      [...controls.keys()],
      unchangedIds,
      `/${routeName} ${language} must not add, remove, or replace Kiwify control IDs`,
    );
  }

  return offerSnapshots;
}

const routeOfferSnapshots = {};
for (const [routeName, route] of Object.entries(routes)) {
  assert.ok(
    fs.existsSync(route.file),
    `production page for /${routeName} must exist`,
  );
  routeOfferSnapshots[routeName] = createPageHarness(
    fs.readFileSync(route.file, "utf8"),
    routeName,
  );
}

assert.deepEqual(
  routeOfferSnapshots.upsell,
  routeOfferSnapshots.upsell2,
  "both route-specific Kiwify IDs currently render the same product name, description, and price",
);

console.log(
  "Upsell checks passed: localized title, description, metadata, installment copy, and accept/decline labels; R$ prices and route-specific Kiwify IDs are preserved on both routes.",
);
console.warn(
  "Audit note: both Kiwify IDs render the same Premium Investigator Kit offer at R$197 (reference R$424); confirm in Kiwify whether this shared offer is intentional.",
);
