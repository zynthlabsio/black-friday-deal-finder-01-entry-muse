// Filtering and sorting for the deal board. Pure functions over the deals list:
// filterDeals applies search text, category, store and a minimum discount;
// sortDeals orders the result by the shopper's chosen key. Discount and saving
// are always computed from price and was, never typed in by hand.

export function discountPct(deal) {
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function saving(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function filterDeals(all, opts) {
  const q = (opts.search || "").trim().toLowerCase();
  return all.filter((d) => {
    if (q) {
      const hay = (d.title + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (opts.category && opts.category !== "All" && d.category !== opts.category) return false;
    if (opts.store && opts.store !== "All" && d.store !== opts.store) return false;
    if (opts.minDiscount && discountPct(d) < opts.minDiscount) return false;
    if (opts.verdict && opts.verdict !== "All" && d.verdict !== opts.verdict) return false;
    return true;
  });
}

const VERDICT_RANK = { "new-low": 0, strong: 1, decent: 2, routine: 3 };

export function sortDeals(list, key) {
  const arr = [...list];
  switch (key) {
    case "discount":
      return arr.sort((a, b) => discountPct(b) - discountPct(a) || saving(b) - saving(a));
    case "saving":
      return arr.sort((a, b) => saving(b) - saving(a));
    case "price-low":
      return arr.sort((a, b) => a.price - b.price);
    case "price-high":
      return arr.sort((a, b) => b.price - a.price);
    case "verdict":
    default:
      return arr.sort(
        (a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountPct(b) - discountPct(a),
      );
  }
}

export function bestDeal(all) {
  return sortDeals(all, "discount")[0];
}

export function totalSaving(all) {
  return all.reduce((sum, d) => sum + saving(d), 0);
}
