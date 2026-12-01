/* eslint-disable */
/* global WebImporter */

/**
 * Import script for the career-report-2024 template:
 * https://ieu-brochures.ie.edu/.career-report-2024 (IE University Undergraduates Career Report,
 * a 52-page flipbook) imported as ONE page at /index.
 *
 * The live URL only renders 3 spreads at a time, so the import runs on the assembled snapshot
 * tools/importer/bd-snapshots/ieu-brochures.ie.edu/.career-report-2024.html (every spread in
 * reading order + the popup pages), produced by migration-work/capture/capture.mjs and
 * add-popups.py. Order: career-report-spreads (rebuilds each spread as semantic HTML with block
 * placeholders) and cleanup run first, then block discovery, then sections, then the parsers.
 */
import heroCoverParser from './parsers/hero-cover.js';
import columnsMediaParser from './parsers/columns-media.js';
import cardsStatsParser from './parsers/cards-stats.js';
import videoPosterParser from './parsers/video-poster.js';
import cardsLogoGridParser from './parsers/cards-logo-grid.js';
import cardsBarChartParser from './parsers/cards-bar-chart.js';
import accordionPlusParser from './parsers/accordion-plus.js';
import tabsPillsParser from './parsers/tabs-pills.js';
import carouselMediaParser from './parsers/carousel-media.js';
import cardsProfileParser from './parsers/cards-profile.js';
import accordionStackedParser from './parsers/accordion-stacked.js';
import carouselQuoteParser from './parsers/carousel-quote.js';
import spreadsTransformer from './transformers/career-report-spreads.js';
import cleanupTransformer from './transformers/career-report-cleanup.js';
import sectionsTransformer from './transformers/career-report-sections.js';

const PAGE_TEMPLATE = {
  "name": "career-report-2024",
  "urls": [
    "https://ieu-brochures.ie.edu/.career-report-2024"
  ],
  "representativeUrl": "https://ieu-brochures.ie.edu/.career-report-2024",
  "description": "IE University Undergraduates Career Report 2024 flipbook (26 spreads) migrated as one long home page at /index. Import source is the assembled snapshot; spreads are normalized into semantic HTML by the career-report-spreads transformer, which emits div.cr-block--<variant> placeholders consumed by the parsers.",
  "blocks": [
    {
      "name": "hero-cover",
      "instances": [
        "div.cr-block--hero-cover"
      ]
    },
    {
      "name": "columns-media",
      "instances": [
        "div.cr-block--columns-media"
      ]
    },
    {
      "name": "cards-stats",
      "instances": [
        "div.cr-block--cards-stats"
      ]
    },
    {
      "name": "video-poster",
      "instances": [
        "div.cr-block--video-poster"
      ]
    },
    {
      "name": "cards-logo-grid",
      "instances": [
        "div.cr-block--cards-logo-grid"
      ]
    },
    {
      "name": "cards-bar-chart",
      "instances": [
        "div.cr-block--cards-bar-chart"
      ]
    },
    {
      "name": "accordion-plus",
      "instances": [
        "div.cr-block--accordion-plus"
      ]
    },
    {
      "name": "tabs-pills",
      "instances": [
        "div.cr-block--tabs-pills"
      ]
    },
    {
      "name": "carousel-media",
      "instances": [
        "div.cr-block--carousel-media"
      ]
    },
    {
      "name": "cards-profile",
      "instances": [
        "div.cr-block--cards-profile"
      ]
    },
    {
      "name": "accordion-stacked",
      "instances": [
        "div.cr-block--accordion-stacked"
      ]
    },
    {
      "name": "carousel-quote",
      "instances": [
        "div.cr-block--carousel-quote"
      ]
    }
  ],
  "urlPattern": "/*",
  "sections": [
    {
      "id": "s00",
      "name": "Cover",
      "selector": [
        "section.cr-spread[data-spread=\"0\"]",
        "[data-spread=\"0\"]"
      ],
      "style": "dark-blue, spread-00",
      "blocks": [
        "hero-cover"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"0\"] .cr-default"
      ]
    },
    {
      "id": "s01",
      "name": "Table of contents",
      "selector": [
        "section.cr-spread[data-spread=\"1\"]",
        "[data-spread=\"1\"]"
      ],
      "style": "dark-blue, spread-01",
      "blocks": [
        "columns-media"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"1\"] .cr-default"
      ]
    },
    {
      "id": "s02",
      "name": "Talent & Careers (intro)",
      "selector": [
        "section.cr-spread[data-spread=\"2\"]",
        "[data-spread=\"2\"]"
      ],
      "style": "split-3, spread-02",
      "blocks": [
        "cards-stats",
        "video-poster"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"2\"] .cr-default"
      ]
    },
    {
      "id": "s03",
      "name": "Class of 2024",
      "selector": [
        "section.cr-spread[data-spread=\"3\"]",
        "[data-spread=\"3\"]"
      ],
      "style": "dark-blue, split-2, spread-03",
      "blocks": [
        "cards-stats"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"3\"] .cr-default"
      ]
    },
    {
      "id": "s04",
      "name": "Key Employability Facts - Employment by Region",
      "selector": [
        "section.cr-spread[data-spread=\"4\"]",
        "[data-spread=\"4\"]"
      ],
      "style": "dark-blue, spread-04",
      "blocks": [
        "columns-media"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"4\"] .cr-default"
      ]
    },
    {
      "id": "s05",
      "name": "Key Employability Facts - Nationalities",
      "selector": [
        "section.cr-spread[data-spread=\"5\"]",
        "[data-spread=\"5\"]"
      ],
      "style": "dark-blue, split-2, spread-05",
      "blocks": [
        "cards-stats",
        "columns-media"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"5\"] .cr-default"
      ]
    },
    {
      "id": "s06",
      "name": "Recruiters (logo wall)",
      "selector": [
        "section.cr-spread[data-spread=\"6\"]",
        "[data-spread=\"6\"]"
      ],
      "style": "heading-navy, heading-small, spread-06",
      "blocks": [
        "cards-logo-grid"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"6\"] .cr-default"
      ]
    },
    {
      "id": "s07",
      "name": "Employment by Sector (bar chart)",
      "selector": [
        "section.cr-spread[data-spread=\"7\"]",
        "[data-spread=\"7\"]"
      ],
      "style": "dark-blue, spread-07",
      "blocks": [
        "cards-bar-chart"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"7\"] .cr-default"
      ]
    },
    {
      "id": "s08",
      "name": "Employment by Sector (sector details)",
      "selector": [
        "section.cr-spread[data-spread=\"8\"]",
        "[data-spread=\"8\"]"
      ],
      "style": "dark-blue, spread-08",
      "blocks": [
        "accordion-plus"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"8\"] .cr-default"
      ]
    },
    {
      "id": "s09",
      "name": "Employment by Function",
      "selector": [
        "section.cr-spread[data-spread=\"9\"]",
        "[data-spread=\"9\"]"
      ],
      "style": "dark-blue, split-2, spread-09",
      "blocks": [
        "tabs-pills",
        "cards-bar-chart"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"9\"] .cr-default"
      ]
    },
    {
      "id": "s10",
      "name": "Entrepreneurship at IE",
      "selector": [
        "section.cr-spread[data-spread=\"10\"]",
        "[data-spread=\"10\"]"
      ],
      "style": "dark-blue, split, spread-10",
      "blocks": [
        "cards-stats"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"10\"] .cr-default"
      ]
    },
    {
      "id": "s11",
      "name": "IE University Rankings",
      "selector": [
        "section.cr-spread[data-spread=\"11\"]",
        "[data-spread=\"11\"]"
      ],
      "style": "dark-blue, spread-11",
      "blocks": [
        "cards-stats"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"11\"] .cr-default"
      ]
    },
    {
      "id": "s12",
      "name": "Partner Companies",
      "selector": [
        "section.cr-spread[data-spread=\"12\"]",
        "[data-spread=\"12\"]"
      ],
      "style": "dark-blue, split-2, heading-white, spread-12",
      "blocks": [
        "carousel-media",
        "video-poster"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"12\"] .cr-default"
      ]
    },
    {
      "id": "s13",
      "name": "Recruiter Testimonies",
      "selector": [
        "section.cr-spread[data-spread=\"13\"]",
        "[data-spread=\"13\"]"
      ],
      "style": "dark-blue, heading-white, spread-13",
      "blocks": [
        "cards-profile"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"13\"] .cr-default"
      ]
    },
    {
      "id": "s14",
      "name": "Graduates say about us",
      "selector": [
        "section.cr-spread[data-spread=\"14\"]",
        "[data-spread=\"14\"]"
      ],
      "style": "split, heading-navy, spread-14",
      "blocks": [
        "cards-profile"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"14\"] .cr-default"
      ]
    },
    {
      "id": "s15",
      "name": "Graduate testimonials (1)",
      "selector": [
        "section.cr-spread[data-spread=\"15\"]",
        "[data-spread=\"15\"]"
      ],
      "style": "spread-15",
      "blocks": [
        "cards-profile"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"15\"] .cr-default"
      ]
    },
    {
      "id": "s16",
      "name": "Graduate testimonials (2)",
      "selector": [
        "section.cr-spread[data-spread=\"16\"]",
        "[data-spread=\"16\"]"
      ],
      "style": "spread-16",
      "blocks": [
        "cards-profile"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"16\"] .cr-default"
      ]
    },
    {
      "id": "s17",
      "name": "Sustainability Corner (graduates)",
      "selector": [
        "section.cr-spread[data-spread=\"17\"]",
        "[data-spread=\"17\"]"
      ],
      "style": "dark-blue, split-4, heading-white, spread-17",
      "blocks": [
        "cards-logo-grid",
        "cards-profile"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"17\"] .cr-default"
      ]
    },
    {
      "id": "s18",
      "name": "Sustainability Corner (initiatives)",
      "selector": [
        "section.cr-spread[data-spread=\"18\"]",
        "[data-spread=\"18\"]"
      ],
      "style": "dark-blue, split-3, heading-white, spread-18",
      "blocks": [
        "video-poster",
        "accordion-stacked"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"18\"] .cr-default"
      ]
    },
    {
      "id": "s19",
      "name": "Our Entrepreneurs",
      "selector": [
        "section.cr-spread[data-spread=\"19\"]",
        "[data-spread=\"19\"]"
      ],
      "style": "dark-blue, split-2, spread-19",
      "blocks": [
        "carousel-quote",
        "accordion-stacked"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"19\"] .cr-default"
      ]
    },
    {
      "id": "s20",
      "name": "Further Education Outlook",
      "selector": [
        "section.cr-spread[data-spread=\"20\"]",
        "[data-spread=\"20\"]"
      ],
      "style": "split-2, spread-20",
      "blocks": [
        "tabs-pills"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"20\"] .cr-default"
      ]
    },
    {
      "id": "s21",
      "name": "IE University & IENYC",
      "selector": [
        "section.cr-spread[data-spread=\"21\"]",
        "[data-spread=\"21\"]"
      ],
      "style": "dark-blue, split, spread-21",
      "blocks": [
        "accordion-plus",
        "columns-media"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"21\"] .cr-default"
      ]
    },
    {
      "id": "s22",
      "name": "Talent & Careers Services for Undergrads",
      "selector": [
        "section.cr-spread[data-spread=\"22\"]",
        "[data-spread=\"22\"]"
      ],
      "style": "dark-blue, split, spread-22",
      "blocks": [
        "cards-stats"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"22\"] .cr-default"
      ]
    },
    {
      "id": "s23",
      "name": "Talent & Careers Services - Pre-internship Programs",
      "selector": [
        "section.cr-spread[data-spread=\"23\"]",
        "[data-spread=\"23\"]"
      ],
      "style": "dark-blue, split, spread-23",
      "blocks": [
        "carousel-media"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"23\"] .cr-default"
      ]
    },
    {
      "id": "s24",
      "name": "Young Corporate Program",
      "selector": [
        "section.cr-spread[data-spread=\"24\"]",
        "[data-spread=\"24\"]"
      ],
      "style": "dark-blue, split-2, spread-24",
      "blocks": [
        "accordion-stacked",
        "cards-bar-chart"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"24\"] .cr-default"
      ]
    },
    {
      "id": "s25",
      "name": "Back cover",
      "selector": [
        "section.cr-spread[data-spread=\"25\"]",
        "[data-spread=\"25\"]"
      ],
      "style": "dark-blue, spread-25",
      "blocks": [
        "columns-media"
      ],
      "defaultContent": [
        "section.cr-spread[data-spread=\"25\"] .cr-default"
      ]
    }
  ]
};

const parsers = {
  'hero-cover': heroCoverParser,
  'columns-media': columnsMediaParser,
  'cards-stats': cardsStatsParser,
  'video-poster': videoPosterParser,
  'cards-logo-grid': cardsLogoGridParser,
  'cards-bar-chart': cardsBarChartParser,
  'accordion-plus': accordionPlusParser,
  'tabs-pills': tabsPillsParser,
  'carousel-media': carouselMediaParser,
  'cards-profile': cardsProfileParser,
  'accordion-stacked': accordionStackedParser,
  'carousel-quote': carouselQuoteParser,
};

// Late transformers change the DOM (section <hr> markers), so their beforeTransform runs after
// block discovery.
const sectionTransformers = [sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
const correctionTransformers = [];
const transformers = [spreadsTransformer, cleanupTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      pageBlocks.push({ name: blockDef.name, selector, element });
    });
  };
  template.blocks.forEach((blockDef) => {
    const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
    (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
  });
  template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
  return pageBlocks;
}

function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute('data-excat-section', String(i));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);
    main.querySelectorAll('[data-excat-block],[data-excat-section]').forEach((e) => {
      e.removeAttribute('data-excat-block');
      e.removeAttribute('data-excat-section');
    });

    main.appendChild(document.createElement('hr'));
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    params.fragments.forEach(({ element }) => {
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    // The user asked for this report to become the site's home page.
    const path = WebImporter.FileUtils.sanitizePath('/index');

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
