// Build-time checks of the JSON data files in src/data: an entry typed wrong
// fails the build, naming the file, the entry and the problem, instead of
// showing an empty, "undefined" or misplaced text on the page.
import type research from "../data/research.json";
import { pillars } from "./pillars";

// `entry` must fill every `required` field (null, "" and [] count as not
// filled) and may also have the `optional` ones. Any other field fails too:
// a misspelt or misplaced field would otherwise just not show.
export function checkFields(where: string, entry: object, required: string[], optional: string[] = []) {
  const fields = entry as Record<string, unknown>;
  const empty = (v: unknown) => v == null || v === "" || (Array.isArray(v) && v.length === 0);
  const missing = required.filter((f) => empty(fields[f]));
  const unknown = Object.keys(fields).filter((f) => !required.includes(f) && !optional.includes(f));
  const problems = [
    missing.length && `missing ${missing.join(", ")}`,
    unknown.length && `unknown field ${unknown.join(", ")} (fields: ${[...required, ...optional].join(", ")})`,
  ].filter(Boolean);
  if (problems.length) {
    const json = JSON.stringify(entry);
    throw new Error(`${where}: ${problems.join("; ")} in ${json.length > 200 ? `${json.slice(0, 200)}…` : json}`);
  }
}

// research.json feeds the home page cards and the research page: an id must
// be a pillar key (icon, link and colour come from src/utils/pillars.ts).
export function checkResearch(areas: typeof research) {
  areas.forEach((area, i) => {
    const where = `research.json [${i}]`;
    checkFields(where, area, ["id", "title", "overview", "image", "topics"], ["title_zh", "overview_zh", "keywords"]);
    if (!Object.hasOwn(pillars, area.id))
      throw new Error(`${where}: id "${area.id}" is not a pillar key in src/utils/pillars.ts`);
    area.topics.forEach((topic, j) =>
      checkFields(`${where}.topics[${j}]`, topic, ["title", "description"], ["title_zh", "description_zh"]),
    );
  });
}
