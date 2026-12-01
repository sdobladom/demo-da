/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: career-report spreads.
 * Source: https://ieu-brochures.ie.edu/.career-report-2024 — a Webpublication.fr flipbook whose
 * pages are InDesign fixed-layout HTML (absolutely positioned div#_idContainerNNN, no semantic
 * headings, links or lists). The import runs on the assembled snapshot
 * (tools/importer/bd-snapshots/ieu-brochures.ie.edu/.career-report-2024.html) where every spread is
 * section.cr-spread[data-spread="N"] in reading order.
 *
 * beforeTransform: each spread is replaced by the output of its recipe
 * (tools/importer/spreads/spread-NN.js): default content plus div.cr-block--<variant> placeholders
 * that the parsers turn into block tables. Runs before block discovery.
 */
import { makeHelpers } from '../spreads/helpers.js';
import spread00 from '../spreads/spread-00.js';
import spread01 from '../spreads/spread-01.js';
import spread02 from '../spreads/spread-02.js';
import spread03 from '../spreads/spread-03.js';
import spread04 from '../spreads/spread-04.js';
import spread05 from '../spreads/spread-05.js';
import spread06 from '../spreads/spread-06.js';
import spread07 from '../spreads/spread-07.js';
import spread08 from '../spreads/spread-08.js';
import spread09 from '../spreads/spread-09.js';
import spread10 from '../spreads/spread-10.js';
import spread11 from '../spreads/spread-11.js';
import spread12 from '../spreads/spread-12.js';
import spread13 from '../spreads/spread-13.js';
import spread14 from '../spreads/spread-14.js';
import spread15 from '../spreads/spread-15.js';
import spread16 from '../spreads/spread-16.js';
import spread17 from '../spreads/spread-17.js';
import spread18 from '../spreads/spread-18.js';
import spread19 from '../spreads/spread-19.js';
import spread20 from '../spreads/spread-20.js';
import spread21 from '../spreads/spread-21.js';
import spread22 from '../spreads/spread-22.js';
import spread23 from '../spreads/spread-23.js';
import spread24 from '../spreads/spread-24.js';
import spread25 from '../spreads/spread-25.js';

const RECIPES = [
  spread00, spread01, spread02, spread03, spread04, spread05, spread06, spread07, spread08,
  spread09, spread10, spread11, spread12, spread13, spread14, spread15, spread16, spread17,
  spread18, spread19, spread20, spread21, spread22, spread23, spread24, spread25,
];

export default function transform(hookName, element, payload) {
  if (hookName !== 'beforeTransform') return;
  const { document } = payload;
  const spreads = [...element.querySelectorAll('section.cr-spread[data-spread]')];
  spreads.forEach((sec) => {
    if (sec.getAttribute('data-cr-done')) return;
    const n = Number(sec.getAttribute('data-spread'));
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
    sec.setAttribute('data-cr-done', 'true');
    // Source CTAs ("Learn more →", "Take a look") are outlined pill buttons: author them as
    // <p><em><a></a></em></p>, which the site decorates as a (secondary) button.
    sec.querySelectorAll('p > a[href]').forEach((a) => {
      const p = a.parentElement;
      if (p.children.length !== 1 || p.textContent.trim() !== a.textContent.trim()) return;
      if (!CTA.test(a.textContent.trim())) return;
      const em = document.createElement('em');
      a.replaceWith(em);
      em.append(a);
    });
  });
}

const CTA = /^(learn more|take a look|see more|read more|discover more|more info|download( the)? .*|watch( the)? video)$/i;
