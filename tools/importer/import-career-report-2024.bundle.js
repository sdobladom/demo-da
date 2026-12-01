/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target2, all) => {
    for (var name in all)
      __defProp(target2, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-career-report-2024.js
  var import_career_report_2024_exports = {};
  __export(import_career_report_2024_exports, {
    default: () => import_career_report_2024_default
  });

  // tools/importer/parsers/hero-cover.js
  function parse(element, { document }) {
    const rows = [...element.children].filter((r) => r.classList.contains("cr-row"));
    const cells = rows.map((row) => [...row.children].filter((c) => c.classList.contains("cr-cell")).map((cell) => [...cell.childNodes]));
    if (!cells.length) {
      element.remove();
      return;
    }
    const options = (element.getAttribute("data-options") || "").trim();
    const name = options ? `Hero Cover (${options.split(/\s+/).join(", ")})` : "Hero Cover";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-media.js
  function parse2(element, { document }) {
    const rows = [...element.children].filter((r) => r.classList.contains("cr-row"));
    const cells = rows.map((row) => [...row.children].filter((c) => c.classList.contains("cr-cell")).map((cell) => [...cell.childNodes]));
    if (!cells.length) {
      element.remove();
      return;
    }
    const options = (element.getAttribute("data-options") || "").trim();
    const name = options ? `Columns Media (${options.split(/\s+/).join(", ")})` : "Columns Media";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-stats.js
  function parse3(element, { document }) {
    const rows = [...element.children].filter((r) => r.classList.contains("cr-row"));
    const cells = rows.map((row) => [...row.children].filter((c) => c.classList.contains("cr-cell")).map((cell) => [...cell.childNodes]));
    if (!cells.length) {
      element.remove();
      return;
    }
    const options = (element.getAttribute("data-options") || "").trim();
    const name = options ? `Cards Stats (${options.split(/\s+/).join(", ")})` : "Cards Stats";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/video-poster.js
  function parse4(element, { document }) {
    const rows = [...element.children].filter((r) => r.classList.contains("cr-row"));
    const cells = rows.map((row) => [...row.children].filter((c) => c.classList.contains("cr-cell")).map((cell) => [...cell.childNodes]));
    if (!cells.length) {
      element.remove();
      return;
    }
    const options = (element.getAttribute("data-options") || "").trim();
    const name = options ? `Video Poster (${options.split(/\s+/).join(", ")})` : "Video Poster";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-logo-grid.js
  function parse5(element, { document }) {
    const rows = [...element.children].filter((r) => r.classList.contains("cr-row"));
    const cells = rows.map((row) => [...row.children].filter((c) => c.classList.contains("cr-cell")).map((cell) => [...cell.childNodes]));
    if (!cells.length) {
      element.remove();
      return;
    }
    const options = (element.getAttribute("data-options") || "").trim();
    const name = options ? `Cards Logo Grid (${options.split(/\s+/).join(", ")})` : "Cards Logo Grid";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-bar-chart.js
  function parse6(element, { document }) {
    const rows = [...element.children].filter((r) => r.classList.contains("cr-row"));
    const cells = rows.map((row) => [...row.children].filter((c) => c.classList.contains("cr-cell")).map((cell) => [...cell.childNodes]));
    if (!cells.length) {
      element.remove();
      return;
    }
    const options = (element.getAttribute("data-options") || "").trim();
    const name = options ? `Cards Bar Chart (${options.split(/\s+/).join(", ")})` : "Cards Bar Chart";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-plus.js
  function parse7(element, { document }) {
    const rows = [...element.children].filter((r) => r.classList.contains("cr-row"));
    const cells = rows.map((row) => [...row.children].filter((c) => c.classList.contains("cr-cell")).map((cell) => [...cell.childNodes]));
    if (!cells.length) {
      element.remove();
      return;
    }
    const options = (element.getAttribute("data-options") || "").trim();
    const name = options ? `Accordion Plus (${options.split(/\s+/).join(", ")})` : "Accordion Plus";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-pills.js
  function parse8(element, { document }) {
    const rows = [...element.children].filter((r) => r.classList.contains("cr-row"));
    const cells = rows.map((row) => [...row.children].filter((c) => c.classList.contains("cr-cell")).map((cell) => [...cell.childNodes]));
    if (!cells.length) {
      element.remove();
      return;
    }
    const options = (element.getAttribute("data-options") || "").trim();
    const name = options ? `Tabs Pills (${options.split(/\s+/).join(", ")})` : "Tabs Pills";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/carousel-media.js
  function parse9(element, { document }) {
    const rows = [...element.children].filter((r) => r.classList.contains("cr-row"));
    const cells = rows.map((row) => [...row.children].filter((c) => c.classList.contains("cr-cell")).map((cell) => [...cell.childNodes]));
    if (!cells.length) {
      element.remove();
      return;
    }
    const options = (element.getAttribute("data-options") || "").trim();
    const name = options ? `Carousel Media (${options.split(/\s+/).join(", ")})` : "Carousel Media";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-profile.js
  function parse10(element, { document }) {
    const rows = [...element.children].filter((r) => r.classList.contains("cr-row"));
    const cells = rows.map((row) => [...row.children].filter((c) => c.classList.contains("cr-cell")).map((cell) => [...cell.childNodes]));
    if (!cells.length) {
      element.remove();
      return;
    }
    const options = (element.getAttribute("data-options") || "").trim();
    const name = options ? `Cards Profile (${options.split(/\s+/).join(", ")})` : "Cards Profile";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-stacked.js
  function parse11(element, { document }) {
    const rows = [...element.children].filter((r) => r.classList.contains("cr-row"));
    const cells = rows.map((row) => [...row.children].filter((c) => c.classList.contains("cr-cell")).map((cell) => [...cell.childNodes]));
    if (!cells.length) {
      element.remove();
      return;
    }
    const options = (element.getAttribute("data-options") || "").trim();
    const name = options ? `Accordion Stacked (${options.split(/\s+/).join(", ")})` : "Accordion Stacked";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/carousel-quote.js
  function parse12(element, { document }) {
    const rows = [...element.children].filter((r) => r.classList.contains("cr-row"));
    const cells = rows.map((row) => [...row.children].filter((c) => c.classList.contains("cr-cell")).map((cell) => [...cell.childNodes]));
    if (!cells.length) {
      element.remove();
      return;
    }
    const options = (element.getAttribute("data-options") || "").trim();
    const name = options ? `Carousel Quote (${options.split(/\s+/).join(", ")})` : "Carousel Quote";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/spreads/helpers.js
  var ws = (s) => (s || "").replace(/[ \s]+/g, " ").trim();
  function slug(text) {
    return ws(text).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  function makeHelpers(sec, document, payload = null) {
    const base = "https://ieu-brochures.ie.edu/.career-report-2024/";
    const abs = (u) => {
      if (!u) return u;
      try {
        return new URL(u, base).href;
      } catch (e) {
        return u;
      }
    };
    const byId = (id) => typeof id === "string" ? sec.querySelector(`[id="${id}"]`) : id;
    const $ = (sel, root = sec) => root.querySelector(sel);
    const $$ = (sel, root = sec) => [...root.querySelectorAll(sel)];
    const normal = (ref) => {
      const e = byId(ref);
      return e && e.querySelector('[class*="Appearance-Normal"]') || e;
    };
    const paraText = (pEl) => {
      const spans = $$('span[id^="_idTextSpan"]', pEl);
      if (!spans.length) return ws(pEl.textContent);
      let out = "";
      let prevTop = null;
      spans.forEach((sp) => {
        const t = sp.textContent;
        const m = (sp.getAttribute("style") || "").match(/top:\s*([-\d.]+)px/);
        const top = m ? m[1] : prevTop;
        if (out && prevTop !== null && top !== prevTop && !/\s$/.test(out) && !/^\s/.test(t) && !/-$/.test(out)) out += " ";
        out += t;
        prevTop = top;
      });
      return ws(out);
    };
    const paras = (ref) => {
      const e = byId(ref);
      if (!e) return [];
      const ps = (e.tagName === "P" ? [e] : $$("p", e)).map(paraText).filter(Boolean);
      if (ps.length) return ps;
      const t = ws(e.textContent);
      return t ? [t] : [];
    };
    const text = (ref) => {
      const e = byId(ref);
      if (!e) return "";
      return paras(e).join(" ");
    };
    const el = (tag, attrs, ...children) => {
      const node = document.createElement(tag);
      if (attrs && (typeof attrs !== "object" || attrs.nodeType || Array.isArray(attrs))) {
        children.unshift(attrs);
      } else if (attrs) {
        Object.entries(attrs).forEach(([k, v]) => {
          if (v !== void 0 && v !== null && v !== false) node.setAttribute(k, v);
        });
      }
      const add = (c) => {
        if (c === void 0 || c === null || c === false) return;
        if (Array.isArray(c)) {
          c.forEach(add);
          return;
        }
        node.append(c.nodeType ? c : document.createTextNode(String(c)));
      };
      children.forEach(add);
      return node;
    };
    const h = (level, content, id) => el(`h${level}`, id ? { id } : null, content);
    const p = (...content) => el("p", null, ...content);
    const strong = (...content) => el("strong", null, ...content);
    const em = (...content) => el("em", null, ...content);
    const a = (href, ...content) => el("a", { href: href && !href.startsWith("#") ? abs(href) : href }, ...content);
    const ul = (items) => el("ul", null, items.map((i) => el("li", null, i)));
    const ol = (items) => el("ol", null, items.map((i) => el("li", null, i)));
    const br = () => document.createElement("br");
    const img = (src, alt = "") => el("img", { src: abs(src), alt });
    const imgSrcs = (ref) => {
      const e = byId(ref);
      if (!e) return [];
      const out = [];
      [e, ...$$("*", e)].forEach((n) => {
        if (n.tagName === "IMG" && n.getAttribute("src")) out.push(abs(n.getAttribute("src")));
        const st = n.getAttribute && n.getAttribute("style");
        if (st && st.includes("url(")) {
          const m = st.match(/url\((['"]?)([^'")]+)\1\)/);
          if (m) out.push(abs(m[2]));
        }
      });
      return out;
    };
    const imgSrc = (ref) => imgSrcs(ref)[0] || null;
    const imgFrom = (ref, alt = "") => {
      const s = imgSrc(ref);
      return s ? img(s, alt) : null;
    };
    const video = (ref) => {
      const e = byId(ref);
      const v = e && (e.tagName === "VIDEO" ? e : $("video", e));
      if (!v) return null;
      const src = v.getAttribute("src") || v.querySelector("source") && v.querySelector("source").getAttribute("src");
      return { src: abs(src), poster: abs(v.getAttribute("poster")) };
    };
    const actions = (ref) => {
      const e = byId(ref);
      if (!e) return [];
      return [e, ...$$("[data-clickactions],[data-releaseactions]", e)].flatMap((n) => [n.getAttribute("data-clickactions"), n.getAttribute("data-releaseactions")]).filter(Boolean);
    };
    const actionUrls = (ref) => [...new Set(actions(ref).join(" ").replace(/&quot;/g, '"').replace(/\\\//g, "/").match(/(https?:\/\/|mailto:)[^"'\s\\)]+/g) || [])];
    const block = (variant, rows, options = []) => el(
      "div",
      {
        class: `cr-block cr-block--${variant}`,
        "data-block": variant,
        "data-options": options.length ? options.join(" ") : null
      },
      rows.map((row) => el("div", { class: "cr-row" }, row.map((cell) => el("div", { class: "cr-cell" }, cell))))
    );
    const fragment = (path, nodes) => {
      const params = payload && payload.params;
      if (!params) return;
      params.fragments = params.fragments || [];
      const element = document.createElement("div");
      nodes.filter(Boolean).forEach((n) => element.append(n === "---" ? document.createElement("hr") : n));
      if (typeof WebImporter !== "undefined") {
        element.querySelectorAll("div.cr-block").forEach((ph) => {
          const name = ph.getAttribute("data-block").split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
          const cells = [...ph.children].map((row) => [...row.children].map((cell) => [...cell.childNodes]));
          ph.replaceWith(WebImporter.Blocks.createBlock(document, { name, cells }));
        });
      }
      params.fragments.push({ element, path });
    };
    const sectionBreak = (style) => {
      const nodes = [];
      if (style && typeof WebImporter !== "undefined") {
        nodes.push(WebImporter.Blocks.createBlock(document, { name: "Section Metadata", cells: { style } }));
      }
      nodes.push(document.createElement("hr"));
      return nodes;
    };
    return {
      fragment,
      sectionBreak,
      sec,
      document,
      abs,
      byId,
      normal,
      $,
      $$,
      text,
      paras,
      el,
      h,
      p,
      strong,
      em,
      a,
      ul,
      ol,
      br,
      img,
      imgSrc,
      imgSrcs,
      imgFrom,
      video,
      actions,
      actionUrls,
      block,
      slug,
      ws
    };
  }

  // tools/importer/spreads/spread-00.js
  function spread00(h) {
    return [
      h.block("hero-cover", [
        [h.imgFrom("_idContainer000", "IE University students around a meeting table")],
        [[h.h(1, h.text("_idContainer002")), h.p(h.text("_idContainer001"))]]
      ])
    ];
  }

  // tools/importer/spreads/spread-01.js
  var CHAPTERS = [
    ["_idContainer084", "#talent-careers"],
    // Intro -> page 6 (spread 2)
    ["_idContainer077", "#class-of-2024"],
    // page 8 (spread 3)
    ["_idContainer063", "#key-employability-facts"],
    // page 9 (spread 4)
    ["_idContainer021", "#entrepreneurship-at-ie"],
    // page 21 (spread 10)
    ["_idContainer056", "#ie-university-rankings"],
    // page 23 (spread 11)
    ["_idContainer070", "#partner-companies"],
    // page 25 (spread 12)
    ["_idContainer049", "#learn-what-our-2024-graduates-say-about-us"],
    // page 29 (spread 14)
    ["_idContainer035", "#sustainability-corner"],
    // page 35 (spread 17)
    ["_idContainer014", "#our-entrepreneurs"],
    // page 39 (spread 19)
    ["_idContainer042", "#further-education-outlook"],
    // page 42 (spread 20)
    ["_idContainer028", "#talent-careers-services-for-undergrads"]
    // page 46 (spread 22)
  ];
  function spread01(h) {
    const photo = h.imgSrcs("_idContainer006").find((u) => /170A9012/.test(u)) || h.imgSrc("_idContainer006");
    const links = CHAPTERS.map(([id, href]) => h.a(href, h.text(h.normal(id))));
    return [
      h.block("columns-media", [
        [
          [h.h(2, h.text("_idContainer004")), photo && h.img(photo, "IE University students in class")],
          h.ul(links)
        ]
      ])
    ];
  }

  // tools/importer/spreads/spread-02.js
  var ytWatch = (u) => {
    const m = u && u.match(/youtube\.com\/embed\/([\w-]+)/);
    return m ? `https://www.youtube.com/watch?v=${m[1]}` : u;
  };
  function spread02(h) {
    const v = h.video("_idContainer092");
    const yt = h.actionUrls("_idContainer097").find((u) => /youtube/.test(u));
    const nodes = [
      h.h(2, h.text("_idContainer090")),
      ...h.paras("_idContainer087").map((t) => h.p(t)),
      h.block("cards-stats", [
        [[h.p(h.text("_idContainer088")), h.p(h.text("_idContainer089"))]]
      ]),
      h.p(h.em(h.text("_idContainer091")))
    ];
    if (v) {
      const cell = [];
      if (v.poster) cell.push(h.p(h.img(v.poster, "IE University Talent & Careers video")));
      cell.push(h.p(h.a(v.src, v.src)));
      if (yt) cell.push(h.p(h.a(ytWatch(yt), ytWatch(yt))));
      nodes.push(h.block("video-poster", [[cell]]));
    }
    return nodes;
  }

  // tools/importer/spreads/spread-03.js
  function spread03(h) {
    const counter = (id) => {
      const digits = h.$$("p", h.byId(id)).map((p) => h.ws(p.textContent)).filter(Boolean);
      return digits.filter((d, i) => d !== digits[i - 1]).join("");
    };
    const firstP = (id) => h.paras(h.normal(id))[0] || "";
    const stat = (value, label) => [[h.p(value), h.p(label)]];
    return [
      h.h(2, h.text("_idContainer107")),
      h.p(":graphic-class-of-2024-ring:"),
      // left page: graduates + nationalities under the graphic; right page: the other figures
      h.block("cards-stats", [
        stat(firstP("_idContainer121"), h.text("_idContainer110")),
        stat(firstP("_idContainer116"), h.text("_idContainer113"))
      ]),
      h.block("cards-stats", [
        stat(counter("_idContainer991"), h.text("_idContainer985")),
        stat(h.text("_idContainer993"), h.text("_idContainer994")),
        stat(h.paras("_idContainer998")[0], h.paras("_idContainer998").slice(1).join(" "))
      ]),
      h.p(h.em(h.text("_idContainer984")))
    ];
  }

  // tools/importer/spreads/spread-04.js
  function spread04(h) {
    const [title, sub] = h.paras("_idContainer1009");
    const countries = ["_idContainer1070", "_idContainer1082", "_idContainer1083"].flatMap((id) => h.paras(id));
    const pop = h.document.querySelector('[data-cr-popup="2438332"]');
    const full = pop ? h.paras(pop).filter((t) => !/^Some destinations/i.test(t)) : [];
    return [
      h.h(2, title),
      h.h(3, sub),
      // map with its location pins (pins are glyph buttons on both pages of the spread): rendered
      // once from the flipbook into the site icon graphic-employment-map
      h.p(":graphic-employment-map:"),
      // "Some destinations include..." + country list sit in a bordered panel (columns-media boxed)
      h.block("columns-media", [[[h.h(4, h.text("_idContainer1069")), h.ul(countries)]]], ["boxed"]),
      full.length > countries.length && h.block("accordion-plus", [[h.p("See full list"), h.ul(full)]]),
      h.p(h.text("_idContainer1085"))
    ];
  }

  // tools/importer/spreads/spread-05.js
  function spread05(h) {
    const list = (id) => {
      const [title, ...items] = h.paras(id);
      return [h.h(3, title), h.ul(items)];
    };
    const photo = h.imgFrom("_idContainer1161", "IE University students talking in a corridor");
    return [
      h.h(2, h.text("_idContainer1163")),
      photo && h.p(photo),
      // both nationality lists sit side by side in one bordered panel (columns-media boxed)
      h.block("columns-media", [[list("_idContainer1167"), list("_idContainer1171")]], ["boxed"]),
      h.block("cards-stats", [
        [[h.p(h.text("_idContainer1174")), h.p(h.text("_idContainer1176"))]],
        [[h.p(h.text("_idContainer1191")), h.p(h.text("_idContainer1192"))]],
        [[h.p(h.text("_idContainer1177")), h.p(h.text("_idContainer1179"))]]
      ]),
      h.p(h.em(h.text("_idContainer1181")))
    ];
  }

  // tools/importer/spreads/spread-06.js
  var LOGOS = [
    ["_idContainer1238", "J.P. Morgan"],
    ["_idContainer1199", "Morgan Stanley"],
    ["_idContainer1232", "Citi"],
    ["_idContainer1354", "Samsung"],
    ["_idContainer1372", "Warner Music Group"],
    ["_idContainer1413", "Publicis Groupe"],
    ["_idContainer1245", "Bank of America"],
    ["_idContainer1237", "CBRE"],
    ["_idContainer1250", "Arup"],
    ["_idContainer1335", "Eversheds Sutherland"],
    ["_idContainer1343", "L'Or\xE9al Paris"],
    ["_idContainer1414", "P&G"],
    ["_idContainer1226", "McKinsey & Company"],
    ["_idContainer1200", "BCG"],
    ["_idContainer1198", "LVMH"],
    ["_idContainer1417", "Signify"],
    ["_idContainer1436", "Radisson Hotels"],
    ["_idContainer1443", "Sandoz"],
    ["_idContainer1261", "Deloitte"],
    ["_idContainer1287", "World Economic Forum"],
    ["_idContainer1302", "ICRC"],
    ["_idContainer1342", "Roche"],
    ["_idContainer1444", "Heidrick & Struggles"],
    ["_idContainer1486", "UNFPA"],
    ["_idContainer1309", "Google"],
    ["_idContainer1315", "Salesforce"],
    ["_idContainer1209", "Amazon"],
    ["_idContainer1458", "Bain & Company"],
    ["_idContainer1487", "The Walt Disney Company"],
    ["_idContainer1488", "Andersen Legal"]
  ];
  var slugify = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  function logoRows(h, logos, suffix = "") {
    return logos.map(([id, name]) => {
      const srcs = id ? [...new Set(h.imgSrcs(id))] : [];
      if (srcs.length === 1) return [h.img(srcs[0], name)];
      return [[h.p(`:logo-${slugify(name)}${suffix}:`), h.p(name)]];
    });
  }
  function spread06(h) {
    return [
      h.h(2, h.text("_idContainer1193")),
      h.block("cards-logo-grid", logoRows(h, LOGOS)),
      h.p(h.em(h.text("_idContainer1344")))
    ];
  }

  // tools/importer/spreads/spread-07.js
  function spacedParas(h, ref) {
    const e = h.byId(ref);
    if (!e) return [];
    return h.$$("p", e).map((p) => {
      const spans = h.$$('span[id^="_idTextSpan"]', p);
      if (!spans.length) return h.ws(p.textContent);
      let out = "";
      let prevTop = null;
      spans.forEach((sp) => {
        const t = sp.textContent;
        const m = (sp.getAttribute("style") || "").match(/top:\s*([-\d.]+)px/);
        const top = m ? m[1] : prevTop;
        if (out && prevTop !== null && top !== prevTop && !/\s$/.test(out) && !/^\s/.test(t) && !/-$/.test(out)) out += " ";
        out += t;
        prevTop = top;
      });
      return h.ws(out);
    }).filter(Boolean);
  }
  function spread07(h) {
    const bar = (value, label) => [[h.p(value), h.p(label)]];
    const grouped = (id) => {
      const ps = h.paras(id);
      const value = ps.find((t) => /^\d+%$/.test(t)) || "";
      return bar(value, ps.filter((t) => t !== value).join(" "));
    };
    return [
      h.h(2, spacedParas(h, "_idContainer1489").join(" ")),
      h.block("cards-bar-chart", [
        bar(h.text("_idContainer1499"), h.text("_idContainer1496")),
        bar(h.text("_idContainer1500"), h.text("_idContainer1497")),
        bar(h.text("_idContainer1501"), h.text("_idContainer1498")),
        grouped("_idContainer1511"),
        grouped("_idContainer1506"),
        grouped("_idContainer1525"),
        bar(h.text("_idContainer1527"), h.text("_idContainer1520")),
        bar(h.text("_idContainer1526"), h.text("_idContainer1519"))
      ]),
      ...h.paras("_idContainer1514").map((t) => h.p(h.em(t))),
      ...h.paras("_idContainer1538").map((t) => h.p(h.em(t)))
    ];
  }

  // tools/importer/spreads/spread-08.js
  var SUBHEAD = /^(IEU students in this sector studied|Some positions include|Some locations include|Top locations|Some nationalities working in this sector|Top 5 nationalities ?working in this sector)$/i;
  var RECRUITERS = /^Some of this year.s recruiters:?$/i;
  var LOGO_NAMES = {
    PricewaterhouseCoopers_Logo: "PwC",
    "Repsol-Logo": "Repsol",
    KraftHeinz: "Kraft Heinz",
    "logo-Lexinter_small": "Lexinter",
    "cropped-SA_Logo-with-Tagline_ENG": "SA",
    EEAS_Logo: "European External Action Service (EEAS)"
  };
  function sectorPanel(h, state, title) {
    const panel2 = [];
    const imgs = [...new Set(h.imgSrcs(state))];
    const file = (u) => decodeURIComponent(u.split("/").pop());
    const photos = imgs.filter((u) => /^(IMG_|170A)/i.test(file(u)));
    const logos = imgs.filter((u) => !photos.includes(u) && !/^\d+\.(png|webp|jpe?g)$/i.test(file(u)));
    if (photos[0]) panel2.push(h.p(h.img(photos[0], title.replace(/\*/g, ""))));
    const titleKey = h.slug(title.replace(/\*/g, ""));
    const ps = spacedParas(h, state).filter((t, i, a) => t !== a[i - 1]);
    let list = null;
    const notes = [];
    ps.forEach((t) => {
      if (h.slug(t.replace(/\*/g, "")) === titleKey || titleKey.startsWith(h.slug(t))) return;
      if (RECRUITERS.test(t)) return;
      if (/^\*/.test(t)) {
        notes.push(t);
        return;
      }
      if (SUBHEAD.test(t)) {
        panel2.push(h.h(4, t.replace(/nationalitiesworking/, "nationalities working")));
        list = h.el("ul");
        panel2.push(list);
        return;
      }
      if (list) list.append(h.el("li", null, t));
      else panel2.push(h.p(t));
    });
    if (logos.length) {
      panel2.push(h.h(4, "Some of this year\u2019s recruiters"));
      panel2.push(h.p(logos.map((u) => {
        const base = file(u).replace(/(\.svg)?\.(webp|png|jpe?g)$/i, "").replace(/\.wine$/, "");
        return h.img(u, LOGO_NAMES[base] || base.replace(/[-_]+/g, " "));
      })));
    }
    notes.forEach((t) => panel2.push(h.p(h.em(t))));
    return [[h.p(title)], panel2];
  }
  var SECTORS = [
    ["_idContainer1763", "Finance", "_idContainer1541"],
    ["_idContainer1763", "Consulting", "_idContainer1556"],
    ["_idContainer1763", "Diversified Industries", "_idContainer1557"],
    ["_idContainer1763", "Consumer, Luxury", "_idContainer1591"],
    ["_idContainer2141", "Technology", "_idContainer1540"],
    ["_idContainer2141", "Legal Services", "_idContainer1555"],
    ["_idContainer2141", "Architecture", "_idContainer1542"],
    ["_idContainer2141", "Global Impact", "_idContainer1539"]
  ];
  function spread08(h) {
    const rows = SECTORS.map(([mso, stateName, titleId]) => {
      const state = h.$(`[data-idgenobjectstate="${stateName}"]`, h.byId(mso));
      return sectorPanel(h, state, spacedParas(h, titleId).join(" "));
    });
    return [
      h.h(2, spacedParas(h, "_idContainer1554").join(" ")),
      h.block("accordion-plus", rows),
      ...spacedParas(h, "_idContainer1764").map((t) => h.p(h.em(t))),
      ...spacedParas(h, "_idContainer2309").map((t) => h.p(h.em(t)))
    ];
  }

  // tools/importer/spreads/spread-09.js
  var BARS = [
    ["_idContainer2465", "_idContainer2464"],
    ["_idContainer2467", "_idContainer2466"],
    ["_idContainer2469", "_idContainer2468"],
    ["_idContainer2471", "_idContainer2470"],
    ["_idContainer2473", "_idContainer2472"],
    ["_idContainer2475", "_idContainer2474"],
    ["_idContainer2477", "_idContainer2476"],
    ["_idContainer2479", "_idContainer2478"],
    ["_idContainer2481", "_idContainer2480"],
    ["_idContainer2483", "_idContainer2482"],
    ["_idContainer2485", "_idContainer2484"]
  ];
  function spread09(h) {
    const [title, sub] = spacedParas(h, "_idContainer2310");
    const states = h.$$(":scope > [data-idgenobjectstate]", h.byId("_idContainer2321"));
    const tabs = states.map((st) => {
      const [name, ...positions] = spacedParas(h, st);
      return [name, [h.h(4, name), h.ul(positions)]];
    });
    return [
      h.h(2, title),
      h.h(3, sub),
      h.block("tabs-pills", tabs),
      h.block("cards-bar-chart", BARS.map(([v, l]) => [[h.p(h.text(v)), h.p(spacedParas(h, l).join(" "))]]))
    ];
  }

  // tools/importer/spreads/spread-10.js
  function spread10(h) {
    const stats = [
      ["_idContainer2499", "_idContainer2502"],
      // 85% — students choose IE to study entrepreneurship
      ["_idContainer2506", "_idContainer2508"],
      // +2,000 — startup teams in the Venture Lab
      ["_idContainer2503", "_idContainer2505"],
      // 30% — alumni become entrepreneurs
      ["_idContainer2507", "_idContainer2509"]
      // +1,400 — startups in Venture Days
    ];
    return [
      h.h(2, h.text("_idContainer2486")),
      ...h.paras("_idContainer2487").map((t) => h.p(t)),
      h.imgFrom("_idContainer2488", "IE University student working on a laptop"),
      h.block("cards-stats", stats.map(([value, label]) => [[h.p(h.text(value)), h.p(h.text(label))]])),
      h.p(h.em(h.text("_idContainer2510")))
    ];
  }

  // tools/importer/spreads/spread-11.js
  function spread11(h) {
    const card = (eyebrow, title, value, label) => [[
      h.p(h.text(eyebrow)),
      h.p(h.strong(h.text(title))),
      h.p(h.text(value)),
      h.p(h.text(label))
    ]];
    return [
      h.h(2, h.text("_idContainer2514")),
      h.block("cards-stats", [
        card("_idContainer2511", "_idContainer2512", "_idContainer2515", "_idContainer2519"),
        card("_idContainer2521", "_idContainer2522", "_idContainer2523", "_idContainer2527"),
        card("_idContainer2511", "_idContainer2513", "_idContainer2516", "_idContainer2520"),
        card("_idContainer2521", "_idContainer2522", "_idContainer2524", "_idContainer2528")
      ])
    ];
  }

  // tools/importer/spreads/spread-13.js
  function popupParam(h, buttonRef) {
    if (!buttonRef) return null;
    const m = h.actions(buttonRef).join(" ").replace(/&quot;/g, '"').match(/"param":\s*"(\d+)\/?"/);
    return m ? m[1] : null;
  }
  function popupContent(h, id, known = []) {
    if (!id) return null;
    const pop = h.document.querySelector(`[data-cr-popup="${id}"]`);
    if (!pop) return null;
    const ps = h.paras(pop);
    const norm = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "");
    const seen = known.map(norm);
    const quote = ps.filter((t) => t.length > 80);
    const extra = ps.filter((t) => t.length <= 80 && !seen.includes(norm(t)));
    return { quote, extra };
  }
  function boldRuns(h, pEl) {
    const spans = h.$$('span[id^="_idTextSpan"]', pEl);
    if (!spans.length) return [h.ws(pEl.textContent)];
    const runs3 = [];
    let prevTop = null;
    spans.forEach((sp) => {
      let t = sp.textContent.replace(/Bridgeand/g, "Bridge and");
      const m = (sp.getAttribute("style") || "").match(/top:\s*([-\d.]+)px/);
      const top = m ? m[1] : prevTop;
      const last = runs3.length ? runs3[runs3.length - 1].text : "";
      if (last && prevTop !== null && top !== prevTop && !/\s$/.test(last) && !/^\s/.test(t) && !/-$/.test(last)) t = ` ${t}`;
      prevTop = top;
      const cs = sp.ownerDocument.defaultView ? sp.ownerDocument.defaultView.getComputedStyle(sp) : null;
      const bold = !!cs && (/bold/i.test(cs.fontFamily) || Number(cs.fontWeight) >= 600);
      if (runs3.length && runs3[runs3.length - 1].bold === bold) runs3[runs3.length - 1].text += t;
      else runs3.push({ text: t, bold });
    });
    const nodes = [];
    runs3.forEach((r, i) => {
      let text = r.text.replace(/\s+/g, " ");
      if (i === 0) text = text.trimStart();
      if (i === runs3.length - 1) text = text.trimEnd();
      if (i > 0 && runs3[i - 1].bold) text = text.replace(/^\s+(?=[,.;:])/, "");
      if (!r.bold || !text.trim()) {
        nodes.push(text);
        return;
      }
      const lead = text.match(/^\s*/)[0];
      const trail = text.match(/\s*$/)[0];
      if (lead) nodes.push(lead);
      nodes.push(h.strong(text.trim()));
      if (trail) nodes.push(trail);
    });
    return nodes;
  }
  function boldParas(h, ref) {
    const el = h.byId(ref);
    if (!el) return [];
    return h.$$("p", el).filter((pe) => h.ws(pe.textContent)).map((pe) => h.p(...boldRuns(h, pe)));
  }
  var QUOTE = (t) => /^[“"«]/.test(t) ? t : `\u201C${t.replace(/^[“"]|[”"]$/g, "")}\u201D`;
  function profileRow(h, imgRef, textRef = imgRef, buttonRef = null, alt = null, opts = {}) {
    let lines = h.paras(textRef).map((t) => t.replace(/Bridgeand/g, "Bridge and"));
    const lineEls = h.$$("p", h.byId(textRef)).filter((pe) => h.ws(pe.textContent));
    let rich = lines.length === lineEls.length;
    if (lines.length === 2) {
      const ps = h.$$("p", h.byId(textRef)).filter((pe) => h.ws(pe.textContent));
      const spans = ps[1] ? h.$$('span[id^="_idTextSpan"]', ps[1]) : [];
      const cut = spans.findIndex((sp) => sp.className !== spans[0].className);
      if (spans.length && cut > 0) {
        const first = h.ws(spans.slice(0, cut).map((sp) => sp.textContent).join(""));
        const second = h.ws(spans.slice(cut).map((sp) => sp.textContent).join(""));
        if (first.length > 10 && second.length > 10) {
          lines = [lines[0], first, second];
          rich = false;
        }
      }
    }
    const [name, ...rest] = lines;
    const pop = popupContent(h, popupParam(h, buttonRef), lines);
    const lineNodes = rest.map((t, i) => h.p(...rich ? boldRuns(h, lineEls[i + 1]) : [t]));
    if (opts.roleInQuote) {
      const [company, ...roles] = lineNodes;
      const popup = [
        ...pop ? pop.quote.map((t) => h.p(QUOTE(t))) : [],
        ...roles,
        ...pop ? pop.extra.map((t) => h.p(t)) : []
      ];
      const card = [h.p(h.strong(name || "")), company];
      if (popup.length) card.push(h.el("blockquote", null, popup));
      const srcR = h.imgSrcs(imgRef).find((u) => !/\.png(\?|$)/i.test(u)) || h.imgSrc(imgRef);
      return [srcR ? h.img(srcR, alt || (name ? `Portrait of ${name}` : "")) : null, card];
    }
    const body = [h.p(h.strong(name || "")), ...lineNodes];
    if (pop) {
      pop.extra.forEach((t) => body.push(h.p(t)));
      pop.quote.forEach((t) => body.push(h.p(QUOTE(t))));
    }
    const src = h.imgSrcs(imgRef).find((u) => !/\.png(\?|$)/i.test(u)) || h.imgSrc(imgRef);
    const image = src ? h.img(src, alt || (name ? `Portrait of ${name}` : "")) : null;
    return [image, body];
  }
  function spread13(h) {
    const cards = [
      ["_idContainer2704", "_idContainer2704", "_idContainer2721"],
      // Rodrigo Albero — Goldman Sachs
      ["_idContainer2710", "_idContainer2710", "_idContainer2743"],
      // Francesca Maria Cometti — AlphaSights
      ["_idContainer2707", "_idContainer2707", "_idContainer2732"],
      // Silvia Munté — One Trust
      ["_idContainer2639", "_idContainer2639", "_idContainer2650"],
      // Laura Borja Mendoza — BNP Paribas
      ["_idContainer2625", "_idContainer2625", "_idContainer2636"],
      // Ahmed El Gamal — Jumeirah Hotels
      ["_idContainer2611", "_idContainer2611", "_idContainer2622"],
      // Gabriela Ramos — UNESCO
      ["_idContainer2662", "_idContainer2663", "_idContainer2674"],
      // Fernando Palomo Toledo — Holcim España
      ["_idContainer2675", "_idContainer2676", "_idContainer2687"],
      // Gonzalo Astolfi Espinosa — Resify
      ["_idContainer2690", "_idContainer2690", "_idContainer2701"]
      // María Lara Pecero — Design Bridge and Partners
    ];
    return [
      h.h(2, h.text("_idContainer2607")),
      ...h.paras("_idContainer2608").map((t) => h.p(t)),
      // the spread: title + intro beside the first 3 cards, then the row of 6 cards below
      // (two cards-profile blocks; the layout comes from the spread-13 section style)
      h.block("cards-profile", cards.slice(0, 3).map(([img, txt, btn]) => profileRow(h, img, txt, btn, null, { roleInQuote: true }))),
      h.block("cards-profile", cards.slice(3).map(([img, txt, btn]) => profileRow(h, img, txt, btn, null, { roleInQuote: true })))
    ];
  }

  // tools/importer/spreads/spread-12.js
  var BOLD = "CharOverride-48";
  function richPara(h, pEl) {
    const segs = [];
    h.$$('span[id^="_idTextSpan"]', pEl).forEach((span) => {
      const bold = span.classList.contains(BOLD);
      const t = span.textContent.replace(/\s+/g, " ");
      const last = segs[segs.length - 1];
      if (last && last.bold === bold) last.text += t;
      else segs.push({ bold, text: t });
    });
    const out = h.el("p");
    segs.forEach(({ bold, text }, i) => {
      let t = text;
      if (i === 0) t = t.trimStart();
      if (i === segs.length - 1) t = t.trimEnd();
      if (!bold) {
        out.append(t);
        return;
      }
      const lead = t.match(/^\s*/)[0];
      const trail = t.match(/\s*$/)[0];
      if (lead) out.append(" ");
      out.append(h.strong(t.trim()));
      if (trail) out.append(" ");
    });
    return out;
  }
  function spread12(h) {
    const states = h.$$("[data-idgenobjectstate]", h.byId("_idContainer2575"));
    const slides = states.map((state) => {
      const caption = h.$$("p", state).map((p) => richPara(h, p)).filter((p) => p.textContent.trim());
      const alt = caption.length ? h.ws(caption[0].textContent) : "";
      return [h.imgFrom(state, alt), caption];
    });
    const v = h.video("_idContainer2591");
    return [
      h.h(2, h.text("_idContainer2538")),
      ...h.paras("_idContainer2576").map((t) => h.p(h.strong(t))),
      h.block("carousel-media", slides),
      h.block("video-poster", [[[
        h.img(v.poster, "Top employers meet top talent at IE University\u2019s Career Forum"),
        h.p(h.a(v.src, v.src)),
        h.p(h.a("https://ieu-brochures.ie.edu/2429964.mp4", "https://ieu-brochures.ie.edu/2429964.mp4")),
        ...boldParas(h, "_idContainer2606")
        // "IE University’s Career Forum." is bold in the source
      ]]])
    ];
  }

  // tools/importer/spreads/spread-14.js
  function spread14(h) {
    const cards = [
      ["_idContainer2791", "_idContainer2790", "_idContainer2802"],
      // Charlotte Wayaffe — FAO
      ["_idContainer2765", "_idContainer2764", "_idContainer2776"],
      // Tomas de Santa Rita — Mastercard
      ["_idContainer2816", "_idContainer2816", "_idContainer2816"],
      // Svietlana Serheieva — KPMG
      ["_idContainer2830", "_idContainer2830", "_idContainer2830"],
      // Leyan N. Almaqousi — Eversheds Sutherland
      ["_idContainer2844", "_idContainer2844", "_idContainer2844"],
      // Ricardo Marcano Marin — Google
      ["_idContainer2778", "_idContainer2777", "_idContainer2789"]
      // Araceli Pfeiffer — Salesforce
    ];
    const learnMore = h.actionUrls("_idContainer2754")[0];
    return [
      h.h(2, h.text("_idContainer2744")),
      ...h.paras("_idContainer2745").map((t) => h.p(t)),
      learnMore ? h.p(h.a(learnMore, h.text(h.normal("_idContainer2754")))) : null,
      h.block("cards-profile", cards.map(([img, txt, btn]) => profileRow(h, img, txt, btn)))
    ];
  }

  // tools/importer/spreads/spread-15.js
  var SPREAD_ORDER = [0, 1, 2, 6, 7, 8, 3, 4, 5, 9, 10, 11];
  function spread15(h) {
    const cards = [
      ["_idContainer2848", "_idContainer2846", "_idContainer2859"],
      // Anisha Kumar — Celonis
      ["_idContainer2872", "_idContainer2871", "_idContainer2883"],
      // Anna Ioseliani — Barclays
      ["_idContainer2925", "_idContainer2925", "_idContainer2925"],
      // Thea Cathrin Hellebostad Urke — UNDP
      ["_idContainer2897", "_idContainer2897", "_idContainer2897"],
      // Camille Monique Lois Molinari — Minsait
      ["_idContainer2847", "_idContainer2845", "_idContainer2870"],
      // Carlos Diaz Galindo — World Economic Forum
      ["_idContainer2911", "_idContainer2911", "_idContainer2911"],
      // Antonio Morro — PwC
      ["_idContainer2938", "_idContainer2937", "_idContainer2990"],
      // Arianna Marrou — Arup
      ["_idContainer2954", "_idContainer2953", "_idContainer2965"],
      // Ida Nydelius — P&G
      ["_idContainer2939", "_idContainer2966", "_idContainer3001"],
      // Carlos (Charlie) Loaiza
      ["_idContainer2936", "_idContainer2935", "_idContainer2950"],
      // Claudia Alonso Calvo
      ["_idContainer2952", "_idContainer2951", "_idContainer3012"],
      // Iriana Marmol — DP World
      ["_idContainer2968", "_idContainer2967", "_idContainer2979"]
      // Isabel Perales — CBRE
    ];
    return [
      // read across the spread: top row of both pages, then bottom row (6 per row)
      h.block("cards-profile", SPREAD_ORDER.map((i) => cards[i]).filter(Boolean).map(([img, txt, btn]) => profileRow(h, img, txt, btn)))
    ];
  }

  // tools/importer/spreads/spread-16.js
  var SPREAD_ORDER2 = [0, 1, 2, 6, 7, 8, 3, 4, 5, 9, 10, 11];
  function spread16(h) {
    const cards = [
      ["_idContainer3078", "_idContainer3078", "_idContainer3078"],
      // Hamzah Aladwan — KPMG
      ["_idContainer3042", "_idContainer3013", "_idContainer3053"],
      // Iván Manuel Luque Borovsky — EPO
      ["_idContainer3029", "_idContainer3028", "_idContainer3040"],
      // Juan Emilio Jurado — Qualitas Funds
      ["_idContainer3041", "_idContainer3015", "_idContainer3064"],
      // Maria Luna Mazocchi — Brunswick Group
      ["_idContainer3016", "_idContainer3014", "_idContainer3027"],
      // Miguel Serrano Maroto — BBVA
      ["_idContainer3080", "_idContainer3079", "_idContainer3091"],
      // Saba Akroush — IPSOS
      ["_idContainer3168", "_idContainer3167", "_idContainer3179"],
      // Ziad Mitwally — EFG Hermes
      ["_idContainer3131", "_idContainer3129", "_idContainer3142"],
      // Luciano Consolini — CBRE
      ["_idContainer3116", "_idContainer3115", "_idContainer3127"],
      // Luis Benatuil — PwC
      ["_idContainer3155", "_idContainer3154", "_idContainer3166"],
      // Sara Luna Abou El Mona — Lexinter Abogados
      ["_idContainer3114", "_idContainer3114", "_idContainer3114"],
      // Isaura Lorente — VanEck
      ["_idContainer3130", "_idContainer3128", "_idContainer3153"]
      // Tancrede Thoma — Landor
    ];
    return [
      // read across the spread: top row of both pages, then bottom row (6 per row)
      h.block("cards-profile", SPREAD_ORDER2.map((i) => cards[i]).filter(Boolean).map(([img, txt, btn]) => profileRow(h, img, txt, btn)))
    ];
  }

  // tools/importer/spreads/spread-17.js
  var LOGOS2 = [
    [null, "Green Energy Consumers Alliance"],
    // _idContainer3260 (glyph composite)
    ["_idContainer3194", "Astara"],
    [null, "EY"],
    // _idContainer3197 (glyph composite)
    ["_idContainer3225", "Santander"],
    [null, "World Economic Forum"],
    // _idContainer3224 (glyph composite)
    ["_idContainer3198", "Brambles"],
    ["_idContainer3191", "Meteco"],
    ["_idContainer3193", "Natra"],
    ["_idContainer3189", "Food and Agriculture Organization of the United Nations"],
    ["_idContainer3190", "Ocean Born"],
    ["_idContainer3192", "Credibl"],
    [null, "Xcalibur Smart Mapping"],
    // _idContainer3289 (glyph composite)
    [null, "Greenalia"],
    // _idContainer3315 (glyph composite)
    [null, "Cubro"]
    // _idContainer3267 (glyph composite)
  ];
  function spread17(h) {
    const logos = LOGOS2.map(([id, name]) => {
      const image = id ? h.imgFrom(id, name) : null;
      return image ? [image] : [[h.p(`:logo-${slugify(name)}-white:`), h.p(name)]];
    });
    const [eyebrow, title] = h.paras("_idContainer3338");
    return [
      h.h(2, h.text("_idContainer3180")),
      // roles and locations lists side by side (columns-media, no box)
      h.block("columns-media", [[
        [h.h(3, h.text("_idContainer3181")), h.ul(h.paras("_idContainer3188"))],
        [h.h(3, h.text("_idContainer3183")), h.ul(["_idContainer3184", "_idContainer3185", "_idContainer3186", "_idContainer3187"].map((id) => h.text(id)))]
      ]]),
      h.h(3, h.text("_idContainer3182")),
      h.block("cards-logo-grid", logos),
      // right page: serif sky eyebrow, bold sans title, regular body (as in the spread)
      h.h(3, eyebrow),
      h.h(4, title),
      ...h.paras("_idContainer3339").map((t) => h.p(t)),
      h.block("cards-profile", [profileRow(h, "_idContainer3326", "_idContainer3325", "_idContainer3337")]),
      h.p(h.imgFrom("_idContainer3340", "Aire Verde"))
    ];
  }

  // tools/importer/spreads/spread-18.js
  function msoItems(h, msoId) {
    const mso = h.byId(msoId);
    if (!mso) return [];
    const inButton = (n) => !!n.closest("._idGenButton");
    return [...mso.children].map((state) => {
      const titleCls = new Set(h.$$("._idGenButton p", state).map((p) => p.classList[0]));
      const own = h.$$("p", state).filter((p) => !inButton(p) && h.ws(p.textContent));
      const titleP = own.find((p) => titleCls.has(p.classList[0])) || own[0];
      const title = titleP ? h.ws(titleP.textContent) : "";
      const body = own.filter((p) => p !== titleP).map((p) => h.ws(p.textContent)).filter((t) => t.length > 2);
      const links = h.$$("._idGenButton", state).filter((b) => /goToDestination\('https?:/.test(b.getAttribute("data-releaseactions") || b.getAttribute("data-clickactions") || "")).map((b) => {
        const act = b.getAttribute("data-releaseactions") || b.getAttribute("data-clickactions");
        const href = act.match(/goToDestination\('([^']+)'/)[1];
        const label = h.ws((b.querySelector('[class*="Appearance-Normal"]') || b).textContent);
        return { href, label };
      });
      return { title, body, links };
    }).filter((i) => i.title);
  }
  var youtubeWatch = (u) => {
    const m = (u || "").match(/youtube\.com\/embed\/([\w-]+)/);
    return m ? `https://www.youtube.com/watch?v=${m[1]}` : u;
  };
  function spread18(h) {
    const v = h.video("_idContainer3342");
    const full = youtubeWatch(h.actionUrls("_idContainer3342").concat(h.actionUrls(h.byId("_idContainer3342").nextElementSibling || "_idContainer3346")).find((u) => /youtube/.test(u)));
    const items = msoItems(h, "_idContainer3508");
    return [
      h.h(2, h.text("_idContainer3348")),
      h.block("video-poster", [[[
        h.img(v.poster, "Sustainability initiatives at IE University video"),
        h.p(h.a(v.src, v.src)),
        full ? h.p(h.a(full, full)) : null
      ]]]),
      h.p(h.strong("Sustainability initiatives"), " on campus that make IE a hub for sustainable growth and learning."),
      h.block("accordion-stacked", items.map((i) => [
        i.title,
        [...i.body.map((t) => h.p(t)), ...i.links.map((l) => h.p(h.a(l.href, l.label)))]
      ]))
    ];
  }

  // tools/importer/spreads/spread-19.js
  function msoItems2(h, msoId) {
    const mso = h.byId(msoId);
    if (!mso) return [];
    const inButton = (n) => !!n.closest("._idGenButton");
    return [...mso.children].map((state) => {
      const titleCls = new Set(h.$$("._idGenButton p", state).map((p) => p.classList[0]));
      const own = h.$$("p", state).filter((p) => !inButton(p) && h.ws(p.textContent));
      const titleP = own.find((p) => titleCls.has(p.classList[0])) || own[0];
      const title = titleP ? h.ws(titleP.textContent) : "";
      const body = own.filter((p) => p !== titleP).map((p) => h.ws(p.textContent)).filter((t) => t.length > 2);
      const links = h.$$("._idGenButton", state).filter((b) => /goToDestination\('https?:/.test(b.getAttribute("data-releaseactions") || b.getAttribute("data-clickactions") || "")).map((b) => {
        const act = b.getAttribute("data-releaseactions") || b.getAttribute("data-clickactions");
        const href = act.match(/goToDestination\('([^']+)'/)[1];
        const label = h.ws((b.querySelector('[class*="Appearance-Normal"]') || b).textContent);
        return { href, label };
      });
      return { title, body, links };
    }).filter((i) => i.title);
  }
  function quoteSlides(h, msoId) {
    const mso = h.byId(msoId);
    if (!mso) return [];
    return [...mso.children].map((state) => {
      const quoteP = h.$('p[class^="Quote_"]', state);
      const people = h.$$('p[class^="Body_Gotham"]:not([class^="Body_Gotham_Azul"])', state).map((p) => h.ws(p.textContent)).filter(Boolean);
      const src = h.imgSrc(state);
      if (!quoteP) return null;
      const [name, ...rest] = people;
      return [
        src ? h.img(src, name ? `Portrait of ${name}` : "") : "",
        [h.p(h.ws(quoteP.textContent)), name ? h.p(h.strong(name)) : null, ...rest.map((t) => h.p(t))]
      ];
    }).filter(Boolean);
  }
  function spread19(h) {
    const items = msoItems2(h, "_idContainer3701");
    return [
      h.h(2, h.text("_idContainer3575")),
      h.block("carousel-quote", quoteSlides(h, "_idContainer3574")),
      h.p(h.imgFrom("_idContainer3586", "IE University students working together")),
      h.block("accordion-stacked", items.map((i) => [
        i.title,
        [...i.body.map((t) => h.p(t)), ...i.links.map((l) => h.p(h.a(l.href, l.label)))]
      ]))
    ];
  }

  // tools/importer/spreads/spread-20.js
  var TAB_LABELS = [
    "_idContainer3706",
    "_idContainer3710",
    "_idContainer3714",
    "_idContainer3718",
    "_idContainer3722",
    "_idContainer3726",
    "_idContainer3730"
  ];
  function runs(h, p) {
    const out = [];
    [...p.children].filter((s) => s.tagName === "SPAN").forEach((s) => {
      const cls = s.className;
      const t = s.textContent;
      if (out.length && out[out.length - 1].cls === cls) out[out.length - 1].text += t;
      else out.push({ cls, text: t });
    });
    return out.map((r) => __spreadProps(__spreadValues({}, r), { text: h.ws(r.text) })).filter((r) => r.text);
  }
  function spread20(h) {
    var _a;
    const [title, subtitle] = h.paras("_idContainer3702");
    const states = [...((_a = h.byId("_idContainer3787")) == null ? void 0 : _a.children) || []];
    const tabs = TAB_LABELS.map((id, i) => {
      const ps = states[i] ? h.paras(states[i]) : [];
      const [panelTitle, ...items] = ps;
      return [h.text(id), [h.h(4, panelTitle), h.ul(items)]];
    });
    const schools = ["_idContainer3793", "_idContainer3794", "_idContainer3795"].flatMap((id) => h.$$("p", h.byId(id))).map((p) => {
      const [name, ...rest] = runs(h, p);
      if (!name) return null;
      const country = rest.map((r) => r.text).join(" ");
      return [h.strong(name.text), country ? [h.br(), country] : null];
    }).filter(Boolean);
    return [
      h.h(2, title),
      h.h(3, subtitle),
      h.block("tabs-pills", tabs),
      h.h(3, h.text("_idContainer3792")),
      h.ul(schools),
      h.p(h.imgFrom("_idContainer3805", "IE University graduates on campus"))
    ];
  }

  // tools/importer/spreads/spread-21.js
  var LEARN_MORE = "https://www.ie.edu/university/studies/ie-university-and-ienyc-global-partnership/";
  function runs2(h, p) {
    const out = [];
    [...p.children].filter((s) => s.tagName === "SPAN").forEach((s) => {
      if (out.length && out[out.length - 1].cls === s.className) out[out.length - 1].text += s.textContent;
      else out.push({ cls: s.className, text: s.textContent });
    });
    return out.map((r) => r.text.replace(/\s+/g, " ").trim()).filter(Boolean);
  }
  function panel(h, ps) {
    const out = [];
    let list = null;
    ps.filter((p) => !p.closest("._idGenButton")).forEach((p) => {
      const t = h.ws(p.textContent);
      if (!t) return;
      if (/^Quote_/.test(p.classList[0] || "")) {
        out.push(h.h(4, t));
        list = [];
        out.push(list);
      } else if (list) list.push(t);
      else out.push(h.p(t));
    });
    return out.map((x) => Array.isArray(x) ? h.ul(x) : x);
  }
  function spread21(h) {
    const [title, intro] = h.paras("_idContainer3812");
    const choose = h.$("p", h.byId("_idContainer3862"));
    const [chooseTitle, chooseSub] = choose ? runs2(h, choose) : [];
    const accTitle = h.paras(h.normal("_idContainer3839"));
    const accPs = h.$$("p", h.byId("_idContainer3895")).slice(1);
    const accLink = (h.actions("_idContainer3894").join(" ").match(/goToDestination\('([^']+)'/) || [])[1];
    const comTitle = h.paras(h.normal("_idContainer3859"));
    const comPs = h.$$("p", h.byId("_idContainer3910")).slice(1);
    return [
      h.p(h.text("_idContainer3813")),
      h.h(2, title),
      h.p(intro),
      h.p(":logo-ienyc-white:"),
      // IENYC wordmark (glyph composite in the source, rendered to an icon)
      h.p(h.imgFrom("_idContainer3811", "Street in New York City")),
      // right page: flag photo, "Choose your path:" (bold sans) + bold subtitle + Learn more, then
      // the two programmes; grouped in a one-cell columns-media so they open the right column
      h.block("columns-media", [[[
        h.p(h.imgFrom("_idContainer3840", "IENYC building with IENYC flags in New York")),
        h.h(4, chooseTitle),
        h.p(h.strong(chooseSub)),
        h.p(h.em(h.a(LEARN_MORE, "Learn more")))
      ]]], ["intro"]),
      h.block("accordion-plus", [
        [accTitle.map((t) => h.p(t)), [...panel(h, accPs), accLink ? h.p(h.a(accLink, "Learn more")) : null]],
        [comTitle.map((t) => h.p(t)), panel(h, comPs)]
      ])
    ];
  }

  // tools/importer/spreads/spread-22.js
  var STATS = [
    // [value, label] in the order the stats appear on screen
    ["_idContainer3917", "_idContainer3928"],
    // 185 workshops
    ["_idContainer3920", "_idContainer3931"],
    // +1,200 drop-in visits
    ["_idContainer3918", "_idContainer3929"],
    // 81% rated
    ["_idContainer3919", "_idContainer3930"],
    // 552 companies on campus
    ["_idContainer3921", "_idContainer3932"],
    // 1,490 internship agreements
    ["_idContainer3922", "_idContainer3933"],
    // +380 recruiters
    ["_idContainer3923", "_idContainer3934"],
    // 1,691 early careers students
    ["_idContainer3924", "_idContainer3935"],
    // 1,000 advising sessions
    ["_idContainer3925", "_idContainer3936"],
    // 13,296 job postings
    ["_idContainer3926", "_idContainer3937"]
    // 70 staff members
  ];
  function spread22(h) {
    return [
      h.h(2, h.text("_idContainer3916")),
      h.p(h.imgFrom("_idContainer3915", "IE University students working on a laptop on the campus lawn")),
      h.h(3, h.text("_idContainer3927")),
      h.block("cards-stats", STATS.map(([v, l]) => [[h.p(h.text(v)), h.p(h.text(l))]]))
    ];
  }

  // tools/importer/spreads/spread-23.js
  var SLIDES = [
    {
      // Young Corporate Program — video slide
      text: "_idContainer3985",
      video: "_idContainer3986",
      play: "_idContainer4015",
      stats: [["_idContainer4018", "_idContainer4019"], ["_idContainer4017", "_idContainer4016"]],
      logo: "logo-ycp-white"
      // _idContainer4011 (glyph composite, rendered to an icon)
    },
    {
      // Micro-Internship Program — partner logos as media
      text: "_idContainer4050",
      logos: [
        ["_idContainer4057", "Asisa"],
        ["_idContainer4058", "Beyond Campus"],
        ["_idContainer4059", "Caldos Cooldo"],
        ["_idContainer4060", "Deepfarm"],
        ["_idContainer4061", "Eniax"],
        ["_idContainer4062", "Fundaci\xF3n Puentes Globales"],
        ["_idContainer4063", "Partner company"],
        ["_idContainer4064", "Project Worldwide"],
        ["_idContainer4065", "Quevana"],
        ["_idContainer4066", "U4Impact"]
      ],
      stats: [["_idContainer4052", "_idContainer4053"], ["_idContainer4054", "_idContainer4055"]],
      logo: "logo-mip-white"
      // _idContainer4047
    },
    {
      // IE Shadowing
      text: "_idContainer4070",
      image: ["_idContainer4072", "IE University staff member mentoring a student"],
      stats: [["_idContainer4077", "_idContainer4078"], ["_idContainer4074", "_idContainer4075"]]
    },
    {
      // IE Projects
      text: "_idContainer4082",
      image: ["_idContainer4096", "IE University students working on a project"],
      stats: [["_idContainer4100", "_idContainer4101"], ["_idContainer4097", "_idContainer4098"]],
      logo: "logo-ie-projects-white"
      // _idContainer4095
    },
    {
      // Young Volunteer Experience
      text: "_idContainer4105",
      image: ["_idContainer4106", "IE University students volunteering"],
      stats: [["_idContainer4141", "_idContainer4143"], ["_idContainer4142", "_idContainer4144"], ["_idContainer4146", "_idContainer4147"]],
      logo: "logo-yve-white"
      // _idContainer4140
    }
  ];
  var youtubeWatch2 = (u) => {
    const m = (u || "").match(/youtube\.com\/embed\/([\w-]+)/);
    return m ? `https://www.youtube.com/watch?v=${m[1]}` : u;
  };
  function spread23(h) {
    const [intro, ...introBody] = h.paras("_idContainer3958");
    const rows = SLIDES.map((s) => {
      const [title, ...desc] = h.paras(s.text).filter((t) => !/^\d+ of \d+$/.test(t));
      let media;
      if (s.video) {
        const v = h.video(s.video);
        const full = youtubeWatch2(h.actionUrls(s.play).find((u) => /youtube/.test(u)));
        media = [h.img(v.poster, `${title} video`), h.p(h.a(v.src, v.src)), full ? h.p(h.a(full, full)) : null];
      } else if (s.logos) {
        media = s.logos.map(([id, alt]) => h.imgFrom(id, alt));
      } else {
        media = h.imgFrom(s.image[0], s.image[1]);
      }
      const stats = s.stats.map(([v, l]) => h.p(h.strong(h.text(v)), " ", h.text(l)));
      return [media, [h.h(3, title), ...desc.map((t) => h.p(t)), ...stats, s.logo ? h.p(`:${s.logo}:`) : null]];
    });
    return [
      h.h(2, h.text("_idContainer3959")),
      h.h(3, intro),
      ...introBody.map((t) => h.p(t)),
      h.block("carousel-media", rows)
    ];
  }

  // tools/importer/spreads/spread-24.js
  function spread24(h) {
    const yearMso = h.byId("_idContainer4297");
    const years = [...(yearMso == null ? void 0 : yearMso.children) || []].map((state, i) => {
      const ps = h.$$("p", state).map((p) => h.ws(p.textContent)).filter(Boolean);
      const [year, v1, v2, l1, l2] = ps.slice(i * 5, i * 5 + 5);
      if (!year) return null;
      return [year, [h.p(h.strong(v1), " ", l1), h.p(h.strong(v2), " ", l2)]];
    }).filter(Boolean);
    const barMso = h.byId("_idContainer4423");
    const bars = [...(barMso == null ? void 0 : barMso.children) || []].map((state) => {
      const value = h.$('p[class^="Quote_"]', state);
      const label = h.$('p[class^="Body_"]', state);
      if (!value) return null;
      return [h.p(h.ws(value.textContent)), label ? h.p(...boldRuns(h, label)) : h.p("")];
    }).filter(Boolean);
    const pdf = (h.actions("_idContainer4433").join(" ").match(/goToDestination\('([^']+)'/) || [])[1];
    return [
      h.h(2, h.text("_idContainer4151")),
      h.p(h.text("_idContainer4299")),
      h.block("accordion-stacked", years),
      h.block("cards-bar-chart", bars),
      h.p(h.text("_idContainer4301")),
      pdf ? h.p(h.a(pdf, "Learn more")) : null
    ];
  }

  // tools/importer/spreads/spread-25.js
  function target(h, id) {
    const act = h.actions(id).join(" ").replace(/&quot;/g, '"');
    const param = act.match(/"param":\s*"((?:mailto|tel|https?):[^"]+)"/);
    if (param) return param[1];
    const dest = act.match(/goToDestination\('(https?:[^']+)'/);
    return dest ? dest[1] : null;
  }
  var clean = (u) => u && /[?&]__hs/.test(u) ? u.split("?")[0] : u;
  var PILLS = [
    ["_idContainer4511", "Talent & Careers"],
    ["_idContainer4502", "Check out our blog"],
    ["_idContainer4520", null],
    // university@ie.edu
    ["_idContainer4529", null]
    // recruit@ie.edu
  ];
  var SOCIAL = [
    ["_idContainer4471", "Facebook"],
    ["_idContainer4481", "X"],
    ["_idContainer4462", "LinkedIn"],
    ["_idContainer4468", "YouTube"],
    ["_idContainer4465", "TikTok"],
    ["_idContainer4478", "Podcast"],
    ["_idContainer4459", "Instagram"]
  ];
  var CAMPUSES = [
    // [address, phone button]
    ["_idContainer4493", "_idContainer4538"],
    // Segovia
    ["_idContainer4492", "_idContainer4547"]
    // Madrid
  ];
  function spread25(h) {
    const label = (id) => h.ws(h.text(h.normal(id)));
    const pills = PILLS.map(([id, text]) => {
      const href = clean(target(h, id));
      return href ? h.a(href, text || label(id)) : null;
    }).filter(Boolean);
    const social = SOCIAL.map(([id, text]) => {
      const href = target(h, id);
      return href ? h.a(href, text) : null;
    }).filter(Boolean);
    const insta = SOCIAL.find(([, t]) => t === "Instagram");
    const handle = label(insta[0]);
    const campuses = CAMPUSES.flatMap(([addr, phone]) => {
      const [name, ...lines] = h.paras(addr);
      const tel = target(h, phone);
      return [
        h.p(h.strong(name)),
        h.p(...lines.flatMap((l, i) => i ? [h.br(), l] : [l])),
        tel ? h.p(h.a(tel, label(phone))) : null
      ];
    });
    h.fragment("/footer", [
      h.block("columns-media", [[
        [h.ul(social), handle ? h.p(h.a(target(h, insta[0]), handle)) : null, h.p(h.text("_idContainer4446"))],
        campuses
      ]])
    ]);
    return [
      h.h(2, h.text("_idContainer4444")),
      h.block("columns-media", [
        [h.imgFrom("_idContainer4445", "IE University graduates celebrating on campus"), h.ul(pills)]
      ])
    ];
  }

  // tools/importer/transformers/career-report-spreads.js
  var RECIPES = [
    spread00,
    spread01,
    spread02,
    spread03,
    spread04,
    spread05,
    spread06,
    spread07,
    spread08,
    spread09,
    spread10,
    spread11,
    spread12,
    spread13,
    spread14,
    spread15,
    spread16,
    spread17,
    spread18,
    spread19,
    spread20,
    spread21,
    spread22,
    spread23,
    spread24,
    spread25
  ];
  function transform(hookName, element, payload) {
    if (hookName !== "beforeTransform") return;
    const { document } = payload;
    const spreads = [...element.querySelectorAll("section.cr-spread[data-spread]")];
    spreads.forEach((sec) => {
      if (sec.getAttribute("data-cr-done")) return;
      const n = Number(sec.getAttribute("data-spread"));
      const recipe = RECIPES[n];
      let nodes = [];
      if (recipe) {
        try {
          nodes = (recipe(makeHelpers(sec, document, payload)) || []).filter(Boolean);
        } catch (e) {
          console.error(`career-report-spreads: recipe for spread ${n} failed`, e);
        }
      }
      sec.replaceChildren(...nodes);
      sec.setAttribute("data-cr-done", "true");
      sec.querySelectorAll("p > a[href]").forEach((a) => {
        const p = a.parentElement;
        if (p.children.length !== 1 || p.textContent.trim() !== a.textContent.trim()) return;
        if (!CTA.test(a.textContent.trim())) return;
        const em = document.createElement("em");
        a.replaceWith(em);
        em.append(a);
      });
    });
  }
  var CTA = /^(learn more|take a look|see more|read more|discover more|more info|download( the)? .*|watch( the)? video)$/i;

  // tools/importer/transformers/career-report-cleanup.js
  var CHROME = [
    "#cr-popups",
    "[data-cr-popup]",
    "#onetrust-consent-sdk",
    ".webpub-topnav-v4",
    ".webpub-pagination",
    '[class*="webpub-pagination__"]',
    '[class*="webpub-lightbox"]',
    '[class*="webpub-search"]',
    '[class*="webpub-share"]',
    "style",
    "link",
    "script",
    "noscript",
    "iframe"
  ];
  function transform2(hookName, element, payload) {
    if (hookName === "beforeTransform") {
      WebImporter.DOMUtils.remove(element, CHROME);
    }
    if (hookName === "afterTransform") {
      WebImporter.DOMUtils.remove(element, ["#cr-popups", "[data-cr-popup]", "style", "link", "script", "noscript"]);
      element.querySelectorAll("[data-cr-done]").forEach((e) => e.removeAttribute("data-cr-done"));
    }
  }

  // tools/importer/transformers/career-report-sections.js
  function transform3(hookName, element, payload) {
    if (hookName !== "beforeTransform") return;
    const { document } = payload;
    const sections = payload.template && payload.template.sections || [];
    let first = true;
    sections.forEach((section) => {
      const target2 = (section.selector || []).map((s) => {
        try {
          return element.querySelector(s);
        } catch (e) {
          return null;
        }
      }).find(Boolean);
      if (!target2) return;
      if (!first) target2.before(document.createElement("hr"));
      first = false;
      if (section.style) {
        const meta = WebImporter.Blocks.createBlock(document, {
          name: "Section Metadata",
          cells: { style: section.style }
        });
        target2.append(meta);
      }
    });
  }

  // tools/importer/import-career-report-2024.js
  var PAGE_TEMPLATE = {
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
          'section.cr-spread[data-spread="0"]',
          '[data-spread="0"]'
        ],
        "style": "dark-blue, spread-00",
        "blocks": [
          "hero-cover"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="0"] .cr-default'
        ]
      },
      {
        "id": "s01",
        "name": "Table of contents",
        "selector": [
          'section.cr-spread[data-spread="1"]',
          '[data-spread="1"]'
        ],
        "style": "dark-blue, spread-01",
        "blocks": [
          "columns-media"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="1"] .cr-default'
        ]
      },
      {
        "id": "s02",
        "name": "Talent & Careers (intro)",
        "selector": [
          'section.cr-spread[data-spread="2"]',
          '[data-spread="2"]'
        ],
        "style": "split-3, spread-02",
        "blocks": [
          "cards-stats",
          "video-poster"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="2"] .cr-default'
        ]
      },
      {
        "id": "s03",
        "name": "Class of 2024",
        "selector": [
          'section.cr-spread[data-spread="3"]',
          '[data-spread="3"]'
        ],
        "style": "dark-blue, split-2, spread-03",
        "blocks": [
          "cards-stats"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="3"] .cr-default'
        ]
      },
      {
        "id": "s04",
        "name": "Key Employability Facts - Employment by Region",
        "selector": [
          'section.cr-spread[data-spread="4"]',
          '[data-spread="4"]'
        ],
        "style": "dark-blue, spread-04",
        "blocks": [
          "columns-media"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="4"] .cr-default'
        ]
      },
      {
        "id": "s05",
        "name": "Key Employability Facts - Nationalities",
        "selector": [
          'section.cr-spread[data-spread="5"]',
          '[data-spread="5"]'
        ],
        "style": "dark-blue, split-2, spread-05",
        "blocks": [
          "cards-stats",
          "columns-media"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="5"] .cr-default'
        ]
      },
      {
        "id": "s06",
        "name": "Recruiters (logo wall)",
        "selector": [
          'section.cr-spread[data-spread="6"]',
          '[data-spread="6"]'
        ],
        "style": "heading-navy, heading-small, spread-06",
        "blocks": [
          "cards-logo-grid"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="6"] .cr-default'
        ]
      },
      {
        "id": "s07",
        "name": "Employment by Sector (bar chart)",
        "selector": [
          'section.cr-spread[data-spread="7"]',
          '[data-spread="7"]'
        ],
        "style": "dark-blue, spread-07",
        "blocks": [
          "cards-bar-chart"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="7"] .cr-default'
        ]
      },
      {
        "id": "s08",
        "name": "Employment by Sector (sector details)",
        "selector": [
          'section.cr-spread[data-spread="8"]',
          '[data-spread="8"]'
        ],
        "style": "dark-blue, spread-08",
        "blocks": [
          "accordion-plus"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="8"] .cr-default'
        ]
      },
      {
        "id": "s09",
        "name": "Employment by Function",
        "selector": [
          'section.cr-spread[data-spread="9"]',
          '[data-spread="9"]'
        ],
        "style": "dark-blue, split-2, spread-09",
        "blocks": [
          "tabs-pills",
          "cards-bar-chart"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="9"] .cr-default'
        ]
      },
      {
        "id": "s10",
        "name": "Entrepreneurship at IE",
        "selector": [
          'section.cr-spread[data-spread="10"]',
          '[data-spread="10"]'
        ],
        "style": "dark-blue, split, spread-10",
        "blocks": [
          "cards-stats"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="10"] .cr-default'
        ]
      },
      {
        "id": "s11",
        "name": "IE University Rankings",
        "selector": [
          'section.cr-spread[data-spread="11"]',
          '[data-spread="11"]'
        ],
        "style": "dark-blue, spread-11",
        "blocks": [
          "cards-stats"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="11"] .cr-default'
        ]
      },
      {
        "id": "s12",
        "name": "Partner Companies",
        "selector": [
          'section.cr-spread[data-spread="12"]',
          '[data-spread="12"]'
        ],
        "style": "dark-blue, split-2, heading-white, spread-12",
        "blocks": [
          "carousel-media",
          "video-poster"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="12"] .cr-default'
        ]
      },
      {
        "id": "s13",
        "name": "Recruiter Testimonies",
        "selector": [
          'section.cr-spread[data-spread="13"]',
          '[data-spread="13"]'
        ],
        "style": "dark-blue, heading-white, spread-13",
        "blocks": [
          "cards-profile"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="13"] .cr-default'
        ]
      },
      {
        "id": "s14",
        "name": "Graduates say about us",
        "selector": [
          'section.cr-spread[data-spread="14"]',
          '[data-spread="14"]'
        ],
        "style": "split, heading-navy, spread-14",
        "blocks": [
          "cards-profile"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="14"] .cr-default'
        ]
      },
      {
        "id": "s15",
        "name": "Graduate testimonials (1)",
        "selector": [
          'section.cr-spread[data-spread="15"]',
          '[data-spread="15"]'
        ],
        "style": "spread-15",
        "blocks": [
          "cards-profile"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="15"] .cr-default'
        ]
      },
      {
        "id": "s16",
        "name": "Graduate testimonials (2)",
        "selector": [
          'section.cr-spread[data-spread="16"]',
          '[data-spread="16"]'
        ],
        "style": "spread-16",
        "blocks": [
          "cards-profile"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="16"] .cr-default'
        ]
      },
      {
        "id": "s17",
        "name": "Sustainability Corner (graduates)",
        "selector": [
          'section.cr-spread[data-spread="17"]',
          '[data-spread="17"]'
        ],
        "style": "dark-blue, split-4, heading-white, spread-17",
        "blocks": [
          "cards-logo-grid",
          "cards-profile"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="17"] .cr-default'
        ]
      },
      {
        "id": "s18",
        "name": "Sustainability Corner (initiatives)",
        "selector": [
          'section.cr-spread[data-spread="18"]',
          '[data-spread="18"]'
        ],
        "style": "dark-blue, split-3, heading-white, spread-18",
        "blocks": [
          "video-poster",
          "accordion-stacked"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="18"] .cr-default'
        ]
      },
      {
        "id": "s19",
        "name": "Our Entrepreneurs",
        "selector": [
          'section.cr-spread[data-spread="19"]',
          '[data-spread="19"]'
        ],
        "style": "dark-blue, split-2, spread-19",
        "blocks": [
          "carousel-quote",
          "accordion-stacked"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="19"] .cr-default'
        ]
      },
      {
        "id": "s20",
        "name": "Further Education Outlook",
        "selector": [
          'section.cr-spread[data-spread="20"]',
          '[data-spread="20"]'
        ],
        "style": "split-2, spread-20",
        "blocks": [
          "tabs-pills"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="20"] .cr-default'
        ]
      },
      {
        "id": "s21",
        "name": "IE University & IENYC",
        "selector": [
          'section.cr-spread[data-spread="21"]',
          '[data-spread="21"]'
        ],
        "style": "dark-blue, split, spread-21",
        "blocks": [
          "accordion-plus",
          "columns-media"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="21"] .cr-default'
        ]
      },
      {
        "id": "s22",
        "name": "Talent & Careers Services for Undergrads",
        "selector": [
          'section.cr-spread[data-spread="22"]',
          '[data-spread="22"]'
        ],
        "style": "dark-blue, split, spread-22",
        "blocks": [
          "cards-stats"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="22"] .cr-default'
        ]
      },
      {
        "id": "s23",
        "name": "Talent & Careers Services - Pre-internship Programs",
        "selector": [
          'section.cr-spread[data-spread="23"]',
          '[data-spread="23"]'
        ],
        "style": "dark-blue, split, spread-23",
        "blocks": [
          "carousel-media"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="23"] .cr-default'
        ]
      },
      {
        "id": "s24",
        "name": "Young Corporate Program",
        "selector": [
          'section.cr-spread[data-spread="24"]',
          '[data-spread="24"]'
        ],
        "style": "dark-blue, split-2, spread-24",
        "blocks": [
          "accordion-stacked",
          "cards-bar-chart"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="24"] .cr-default'
        ]
      },
      {
        "id": "s25",
        "name": "Back cover",
        "selector": [
          'section.cr-spread[data-spread="25"]',
          '[data-spread="25"]'
        ],
        "style": "dark-blue, spread-25",
        "blocks": [
          "columns-media"
        ],
        "defaultContent": [
          'section.cr-spread[data-spread="25"] .cr-default'
        ]
      }
    ]
  };
  var parsers = {
    "hero-cover": parse,
    "columns-media": parse2,
    "cards-stats": parse3,
    "video-poster": parse4,
    "cards-logo-grid": parse5,
    "cards-bar-chart": parse6,
    "accordion-plus": parse7,
    "tabs-pills": parse8,
    "carousel-media": parse9,
    "cards-profile": parse10,
    "accordion-stacked": parse11,
    "carousel-quote": parse12
  };
  var sectionTransformers = [transform3];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, transform2, ...lateTransformers, ...correctionTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
  function executeTransformers(hookName, element, payload, list = transformers) {
    var _a, _b;
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: ((_b = (_a = payload.params) == null ? void 0 : _a.targets) == null ? void 0 : _b.template) || PAGE_TEMPLATE });
    list.forEach((fn) => {
      try {
        fn(hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template, url) {
    const pageBlocks = [];
    const pageKey = (u) => {
      try {
        const { origin, pathname } = new URL(u);
        return `${origin}${pathname.replace(/\/$/, "")}`;
      } catch (e) {
        return u;
      }
    };
    const key = pageKey(url);
    const claim = (blockDef, selector) => {
      let matches = [];
      try {
        matches = document.querySelectorAll(selector);
      } catch (e) {
        return;
      }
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
    executeTransformers("beforeTransform", document.body, payload, earlyTransformers);
    const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
      element.setAttribute("data-excat-block", String(i));
      return { name, selector };
    });
    const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
      const target2 = (section.selector || []).map((s) => {
        try {
          return document.querySelector(s);
        } catch (e) {
          return null;
        }
      }).find(Boolean);
      if (!target2) return section;
      target2.setAttribute("data-excat-section", String(i));
      return __spreadProps(__spreadValues({}, section), { selector: [`[data-excat-section="${i}"]`] });
    });
    params.targets = { blocks, template: __spreadProps(__spreadValues({}, PAGE_TEMPLATE), { sections }) };
  }
  var import_career_report_2024_default = {
    preprocess: (payload) => {
      if (CATALOG) markPageTargets(payload);
    },
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      params.fragments = [];
      if (!params.targets) markPageTargets(payload);
      const pageBlocks = params.targets.blocks.map((block, i) => __spreadProps(__spreadValues({}, block), { element: document.querySelector(`[data-excat-block="${i}"]`) })).filter((block) => block.element);
      executeTransformers("beforeTransform", main, __spreadProps(__spreadValues({}, payload), { pageBlocks }), lateTransformers);
      pageBlocks.forEach((block) => {
        if (!main.contains(block.element)) return;
        const parser = parsers[block.name];
        if (!parser) return;
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      });
      executeTransformers("afterTransform", main, payload);
      main.querySelectorAll("[data-excat-block],[data-excat-section]").forEach((e) => {
        e.removeAttribute("data-excat-block");
        e.removeAttribute("data-excat-section");
      });
      main.appendChild(document.createElement("hr"));
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      params.fragments.forEach(({ element }) => {
        executeTransformers("afterTransform", element, payload, earlyTransformers);
        WebImporter.rules.transformBackgroundImages(element, document);
        WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
      });
      const path = WebImporter.FileUtils.sanitizePath("/index");
      return [{
        element: main,
        path,
        report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) }
      }, ...params.fragments];
    }
  };
  return __toCommonJS(import_career_report_2024_exports);
})();
