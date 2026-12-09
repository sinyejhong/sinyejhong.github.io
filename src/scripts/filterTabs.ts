// Filter tabs (FilterButton) and the lists they filter. Counts are in the HTML
// from the build; scripts rewrite only those that change after load: the year
// counts (per filter and language) and publications' search counts.
import { countUnit } from "./i18n";

const ON = ["active", "bg-accent", "text-white", "shadow-lg", "shadow-accent/30"];
const OFF = ["bg-gray-100", "text-gray-700", "hover:bg-gray-200"];

// Buttons matching `selector` form one group: a click turns that button into
// the active pill, the others into inactive ones, and calls onSelect with its
// data-filter. Returns a getter for the current filter.
export function initFilterTabs(
  selector: string,
  onSelect: (filter: string) => void,
): () => string {
  const buttons = document.querySelectorAll<HTMLElement>(selector);
  const initial = [...buttons].find((b) => b.classList.contains("active"));
  let current = initial?.dataset.filter ?? "all";
  for (const button of buttons) {
    button.addEventListener("click", () => {
      for (const b of buttons) {
        const on = b === button;
        for (const c of ON) b.classList.toggle(c, on);
        for (const c of OFF) b.classList.toggle(c, !on);
        b.setAttribute("aria-pressed", String(on));
      }
      current = button.dataset.filter ?? "all";
      onSelect(current);
    });
  }
  return () => current;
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
    const show = filter === "all" || item.getAttribute(`data-${attr}`) === filter;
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

// Writes counts[data-filter] into each button's .filter-count (the number
// only: the parentheses stay outside it).
export function setCounts(selector: string, counts: Record<string, number>): void {
  for (const button of document.querySelectorAll<HTMLElement>(selector)) {
    const el = button.querySelector(".filter-count");
    if (el) el.textContent = String(counts[button.dataset.filter ?? ""] ?? 0);
  }
}
