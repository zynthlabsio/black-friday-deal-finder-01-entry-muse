// Boot for the deal board: reads the filter state from the hash, wires the
// search box, category/store/discount/sort controls, and renders the board or
// a single deal's detail page. Filter state lives in the hash, so a filtered
// view is a link you can share: #/category/TVs, #/store/Amazon,
// #/discount/50, #/search/airpods, #/deal/<id>.

import { CATEGORIES, STORES } from "./deals.js";
import { renderBoard, renderDetail } from "./render.js";

const root = document.getElementById("app");
const searchBox = document.getElementById("search");
const categorySel = document.getElementById("category");
const storeSel = document.getElementById("store");
const discountSel = document.getElementById("discount");
const sortSel = document.getElementById("sort");

function fillSelect(sel, values) {
  for (const v of values) {
    const o = document.createElement("option");
    o.value = v;
    o.textContent = v;
    sel.appendChild(o);
  }
}
fillSelect(categorySel, ["All", ...CATEGORIES]);
fillSelect(storeSel, ["All", ...STORES]);

function readHash() {
  const parts = location.hash.replace(/^#\/?/, "").split("/");
  const opts = { search: "", category: "All", store: "All", minDiscount: 0, verdict: "All", sort: "verdict", deal: null };
  for (let i = 0; i + 1 < parts.length; i += 2) {
    const key = decodeURIComponent(parts[i]);
    const val = decodeURIComponent(parts[i + 1]);
    if (key === "search") opts.search = val;
    if (key === "category") opts.category = val;
    if (key === "store") opts.store = val;
    if (key === "discount") opts.minDiscount = Number(val) || 0;
    if (key === "verdict") opts.verdict = val;
    if (key === "sort") opts.sort = val;
    if (key === "deal") opts.deal = val;
  }
  return opts;
}

function writeHash(opts) {
  const bits = [];
  if (opts.search) bits.push("search/" + encodeURIComponent(opts.search));
  if (opts.category !== "All") bits.push("category/" + encodeURIComponent(opts.category));
  if (opts.store !== "All") bits.push("store/" + encodeURIComponent(opts.store));
  if (opts.minDiscount) bits.push("discount/" + opts.minDiscount);
  if (opts.verdict !== "All") bits.push("verdict/" + encodeURIComponent(opts.verdict));
  if (opts.sort !== "verdict") bits.push("sort/" + encodeURIComponent(opts.sort));
  location.hash = "#/" + bits.join("/");
}

function render() {
  const opts = readHash();
  searchBox.value = opts.search;
  categorySel.value = opts.category;
  storeSel.value = opts.store;
  discountSel.value = String(opts.minDiscount || 0);
  sortSel.value = opts.sort;
  if (opts.deal) {
    renderDetail(root, opts.deal);
  } else {
    renderBoard(root, opts);
  }
}

let debounce = 0;
searchBox.addEventListener("input", () => {
  clearTimeout(debounce);
  debounce = setTimeout(() => {
    const opts = readHash();
    opts.search = searchBox.value;
    opts.deal = null;
    writeHash(opts);
  }, 200);
});
for (const [sel, key] of [
  [categorySel, "category"],
  [storeSel, "store"],
  [sortSel, "sort"],
]) {
  sel.addEventListener("change", () => {
    const opts = readHash();
    opts[key] = sel.value;
    opts.deal = null;
    writeHash(opts);
  });
}
discountSel.addEventListener("change", () => {
  const opts = readHash();
  opts.minDiscount = Number(discountSel.value) || 0;
  opts.deal = null;
  writeHash(opts);
});
document.getElementById("clear-filters").addEventListener("click", () => {
  location.hash = "#/";
});

window.addEventListener("hashchange", render);
render();
