// Rendering for the deal board: cards, the detail view, and the counts line.
// Every deal card shows the product, store, sale price, usual price, discount,
// the store link, when the price was checked, where it was read, and the
// honest verdict. Nothing here fetches anything — all data comes from deals.js.

import { deals, VERDICTS, CATEGORIES, STORES, CHECKED_AT } from "./deals.js";
import { discountPct, saving, money, filterDeals, sortDeals, bestDeal, totalSaving } from "./filters.js";

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export function checkTime(iso) {
  const d = new Date(iso);
  return d.toUTCString().replace(" GMT", " UTC");
}

export function cardHTML(d) {
  const v = VERDICTS[d.verdict];
  return `
<article class="card" data-id="${esc(d.id)}">
  <div class="card-top">
    <span class="verdict verdict-${esc(d.verdict)}">${esc(v.label)}</span>
    <span class="discount">−${discountPct(d)}%</span>
  </div>
  <h3 class="card-title"><a href="#/deal/${esc(d.id)}">${esc(d.title)}</a></h3>
  <p class="card-meta">${esc(d.store)} · ${esc(d.category)}</p>
  <p class="card-prices"><span class="price">${money(d.price)}</span> <s class="was">${money(d.was)}</s> <span class="save">save ${money(saving(d))}</span></p>
  <p class="card-verdict">${esc(d.verdictNote)}</p>
  <p class="card-checked">Checked ${esc(checkTime(d.checked))}</p>
  <a class="store-link" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
</article>`;
}

export function detailHTML(d) {
  const v = VERDICTS[d.verdict];
  const same = deals.filter((x) => x.title === d.title && x.id !== d.id);
  const compare = same.length
    ? `<section class="compare"><h3>Same product, other stores</h3><ul>${same
        .map(
          (x) =>
            `<li><a href="#/deal/${esc(x.id)}">${esc(x.store)}</a> — ${money(x.price)} (was ${money(x.was)}, −${discountPct(x)}%)</li>`,
        )
        .join("")}</ul></section>`
    : "";
  return `
<section class="detail">
  <p class="back"><a href="#/">← Back to all deals</a></p>
  <span class="verdict verdict-${esc(d.verdict)}">${esc(v.label)}</span>
  <h2>${esc(d.title)}</h2>
  <p class="detail-meta">${esc(d.store)} · ${esc(d.category)}</p>
  <p class="detail-prices"><span class="price big">${money(d.price)}</span> <s class="was big">${money(d.was)}</s></p>
  <p class="detail-save">You save ${money(saving(d))} — ${discountPct(d)}% off the usual price.</p>
  <h3>Is it really a deal?</h3>
  <p><strong>${esc(v.label)} — ${esc(v.blurb)}.</strong> ${esc(d.verdictNote)}</p>
  <h3>Where the price was read</h3>
  <p>Price checked ${esc(checkTime(d.checked))}. Source: ${esc(d.source)}.</p>
  <p class="detail-note">Prices move during Black Friday weekend — confirm the price at checkout before you buy.</p>
  <p><a class="store-link big-link" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a></p>
  ${compare}
</section>`;
}

export function renderBoard(root, opts) {
  const filtered = sortDeals(filterDeals(deals, opts), opts.sort);
  const best = bestDeal(deals);
  root.innerHTML = `
<section class="hero">
  <p class="kicker">Black Friday · 27–30 Nov 2026 · ${deals.length} deals checked today</p>
  <h2>Best deal of the day</h2>
  <p class="hero-deal"><a href="#/deal/${esc(best.id)}">${esc(best.title)}</a> — ${money(best.price)} at ${esc(best.store)}, was ${money(best.was)} (−${discountPct(best)}%, save ${money(saving(best))})</p>
  <p class="hero-total">All ${deals.length} deals together save ${money(totalSaving(deals))} off usual prices.</p>
</section>
<section class="results-line" aria-live="polite">Showing ${filtered.length} of ${deals.length} deals${opts.search ? ` for “${esc(opts.search)}”` : ""}${opts.category && opts.category !== "All" ? ` in ${esc(opts.category)}` : ""}${opts.store && opts.store !== "All" ? ` at ${esc(opts.store)}` : ""}${opts.minDiscount ? `, ${opts.minDiscount}% off or more` : ""}.</section>
<section class="grid">${filtered.map(cardHTML).join("") || `<p class="empty">No deals match those filters. Try clearing the search or lowering the discount.</p>`}</section>
<section class="method">
  <h2>How these deals were checked</h2>
  <p>Every price on this page was read by the maker on 28 Nov 2026 from the named source for that deal — a deals roundup that names the store, or the store's own listing. The check time and the source sit on every card. The verdict on each deal is the maker's honest call: NEW LOW means the lowest price ever tracked, STRONG PRICE a deep cut on a real street price, DECENT DEAL a fair saving, ROUTINE SALE a small cut or a cut off a list price the product rarely sells at. Prices change fast on Black Friday weekend — always confirm at checkout.</p>
  <p>All prices checked ${esc(checkTime(CHECKED_AT))}.</p>
</section>`;
}

export function renderDetail(root, id) {
  const d = deals.find((x) => x.id === id);
  root.innerHTML = d ? detailHTML(d) : `<p class="empty">No deal with that name. <a href="#/">Back to all deals</a></p>`;
}

export { CATEGORIES, STORES, VERDICTS };
