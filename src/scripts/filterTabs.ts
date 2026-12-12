// Filter tabs (FilterButton) and the lists they filter. Counts are in the HTML
// from the build; scripts rewrite only those that change after load: the year
// counts (per filter and language) and publications' tab counts.
import { countUnit } from "./i18n";

const ON = ["active", "bg-accent", "text-white", "shadow-lg", "shadow-accent/30"];
const OFF = ["bg-gray-100", "text-gray-700", "hover:bg-gray-200"];

// A visitor's change in a filter bar leaves the page where it is, but for a list
// whose start was up under the (stuck) bar: that comes back to 20 px below it
// (README). Both places are measured before: the change moves the bar's bottom and
// the list alike, and its layout lets the browser's scroll anchoring move the page
// with a card that stays (in WebKit, to between whole pixels). The way to the
// list's start sets out from there, unless that is above the start.
export function land(bar: Element | null, change: () => void) {
  if (!bar) return change();
  const top = () => bar.nextElementSibling!.firstElementChild!.getBoundingClientRect().top;
  const y0 = scrollY;
  const was = top() < bar.getBoundingClientRect().bottom;
  const y = top() + y0 - parseFloat(getComputedStyle(bar).top) - bar.getBoundingClientRect().height - 20;
  change();
  top(); // the layout, and with it the anchoring
  if (was ? scrollY < y : scrollY != y0) scrollTo({ top: y0, behavior: "instant" });
  if (was) scrollTo(0, y);
}

// Buttons matching `selector` form one group: a click turns that button into
// the active pill, the others into inactive ones, and calls onSelect with its
// data-filter. Returns a getter for the current filter.
export function initFilterTabs(
  selector: string,
  onSelect: (filter: string) => void,
): () => string {
  const buttons = document.querySelectorAll<HTMLElement>(selector);
  let current = [...buttons].find((b) => b.matches(".active"))?.dataset.filter ?? "all";
  for (const button of buttons) {
    button.addEventListener("click", (e) => land(e.isTrusted ? button.closest(".filter-bar") : null, () => {
      for (const b of buttons) {
        const on = b === button;
        for (const c of ON) b.classList.toggle(c, on);
        for (const c of OFF) b.classList.toggle(c, !on);
        b.setAttribute("aria-pressed", String(on));
      }
      current = button.dataset.filter ?? "all";
      onSelect(current);
    }));
  }
  return () => current;
}

// Tab groups filtering one list together, kept in the address (#conference&robotics)
export function initFacets(
  items: HTMLElement[],
  groups: [selector: string, attr: string][],
  keep: (item: HTMLElement) => boolean,
  onUpdate: (shown: number) => void,
): () => void {
  let restoring = false;
  const current = groups.map(([selector]) =>
    initFilterTabs(selector, () => {
      update();
      const hash = current.map((get) => get()).filter((f) => f !== "all").join("&");
      if (!restoring) history.replaceState(null, "", Object.assign(new URL(location.href), { hash }));
    }),
  );
  const matching = (filters: string[]) =>
    items.filter((item) => keep(item) && groups.every(([, attr], i) => filters[i] === "all" || item.dataset[attr] === filters[i]));
  function update() {
    const filters = current.map((get) => get());
    groups.forEach(([selector], i) => {
      for (const count of document.querySelectorAll(`${selector} .filter-count`)) {
        const b = count.closest<HTMLElement>(selector)!;
        const n = matching(filters.map((f, j) => (j === i ? b.dataset.filter ?? "" : f))).length;
        count.textContent = String(n);
        b.toggleAttribute("data-empty", !n && !b.matches(".active")); // lighter
      }
    });
    const shown = matching(filters);
    for (const item of items) item.classList.toggle("hidden", !shown.includes(item));
    onUpdate(shown.length);
  }
  // The hash's tabs; a group it does not name goes back to All (README)
  function fromHash() {
    const tab = (selector: string, name: string) => document.querySelector<HTMLElement>(`${selector}[data-filter="${CSS.escape(name)}"]`);
    const hits = groups.map(([selector]) => location.hash.slice(1).split("&").map((name) => tab(selector, name)).find(Boolean));
    restoring = true;
    if (!location.hash || hits.some(Boolean)) groups.forEach(([selector], i) => (hits[i] ?? tab(selector, "all"))?.click());
    restoring = false;
  }
  fromHash();
  addEventListener("hashchange", fromHash);
  return update;
}

// Shows the items whose data-<attr> equals filter ("all": every item), hides
// the others, and returns the items shown.
export function showMatching<T extends Element>(
  items: Iterable<T>,
  filter: string,
  attr = "category",
): T[] {
  const shown: T[] = [];
  for (const item of items) {
    const show = filter === "all" || (item as HTMLElement).dataset[attr] === filter;
    item.classList.toggle("hidden", !show);
    if (show) shown.push(item);
  }
  return shown;
}

// Year groups: writes each group's count of shown items in the current
// language and hides the groups left empty.
export function updateYearGroups(
  groups: string,
  items: string,
  count: string,
  unit: [one: string, many: string, zh: string],
): void {
  for (const group of document.querySelectorAll(groups)) {
    const n = group.querySelectorAll(`${items}:not(.hidden)`).length;
    const el = group.querySelector(count);
    if (el) el.textContent = countUnit(n, ...unit);
    group.classList.toggle("hidden", n === 0);
  }
}
