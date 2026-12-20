// Build-time checks of the JSON data files in src/data: an entry typed wrong
// fails the build, naming the file, the entry and the problem, instead of
// showing an empty, "undefined" or misplaced text on the page. A file read by
// one page is checked in that page (service, teaching, partners, career,
// joinus), with its type; research.json and projects.json, read by the home
// page too, here.
import { pillarOf, researchPillarKeys, type ResearchPillarKey } from "./pillars";

// Not filled: null, "", only spaces or an empty list.
const blank = (v: unknown) =>
  v == null || (typeof v === "string" && v.trim() === "") || (Array.isArray(v) && v.length === 0);

// Checks one entry and returns a copy without its blank fields, so the pages
// treat a field of only spaces like one left out (a blank _zh shows the
// English text). `entry` must fill every `required` field and may also have
// the `optional` ones. A field holds text (an `id` may also be a number);
// "name[]" is a list of texts and "name{}" a list of entries, which the caller
// checks with checkList. A filled _zh field needs its English field. A field
// starting with "_" ("_note") is a private note; any other field fails: a
// misspelt or misplaced field would otherwise just not show.
export function checkFields<T extends object>(where: string, entry: T, required: string[], optional: string[] = []): T {
  if (typeof entry !== "object" || entry === null || Array.isArray(entry))
    throw new Error(`${where}: not an entry { … } but ${JSON.stringify(entry)}`);
  const fields = entry as Record<string, unknown>;
  const name = (f: string) => f.replace(/\[\]$|\{\}$/, "");
  const req = required.map(name);
  const opt = optional.map(name);
  const absent = req.filter((f) => fields[f] === undefined);
  const empty = req.filter((f) => fields[f] !== undefined && blank(fields[f]));
  const notText = [...required, ...optional].filter((f) => {
    const v = fields[f];
    return name(f) === f && !blank(v) && typeof v !== "string" && !(f === "id" && typeof v === "number");
  });
  const lists = [...required, ...optional].filter((f) => f.endsWith("[]")).map(name);
  const notList = lists.filter((f) => fields[f] != null && !Array.isArray(fields[f]));
  const emptyItem = lists.filter((f) => {
    const v = fields[f];
    return Array.isArray(v) && v.some((s) => typeof s !== "string" || s.trim() === "");
  });
  // Optional pairs only: a required English field left out is reported above.
  const noEnglish = opt.filter(
    (f) => f.endsWith("_zh") && opt.includes(f.slice(0, -3)) && !blank(fields[f]) && blank(fields[f.slice(0, -3)]),
  );
  const unknown = Object.keys(fields).filter((f) => !f.startsWith("_") && !req.includes(f) && !opt.includes(f));
  const problems = [
    absent.length && `missing ${absent.join(", ")}`,
    empty.length && `${empty.join(", ")} ${empty.length > 1 ? "are" : "is"} empty`,
    ...notText.map((f) => `${f} must be ${f === "id" ? "a number or text" : "text"}`),
    ...notList.map((f) => `${f} is not a list ["…", "…"]`),
    ...emptyItem.map((f) => `${f} has an empty or non-text item`),
    ...noEnglish.map((f) => `${f} is filled but ${f.slice(0, -3)} is not (add ${f.slice(0, -3)})`),
    unknown.length && `unknown field ${unknown.join(", ")} (fields: ${[...req, ...opt].join(", ")})`,
  ].filter(Boolean);
  if (problems.length) {
    const json = JSON.stringify(entry);
    throw new Error(`${where}: ${problems.join("; ")} in ${json.length > 200 ? `${json.slice(0, 200)}…` : json}`);
  }
  return Object.fromEntries(Object.entries(fields).filter(([, v]) => !blank(v))) as T;
}

// The entries of a list field (research topics, partners), each checked by
// checkFields; returns their copies.
export function checkList<T extends object>(where: string, list: T[], required: string[], optional: string[] = []) {
  if (!Array.isArray(list)) throw new Error(`${where}: not a list [{ … }, { … }] but ${JSON.stringify(list)}`);
  return list.map((entry, i) => checkFields(`${where}[${i}]`, entry, required, optional));
}

// Pages that read the same file share its check: it runs once per build.
const checked = new WeakMap<object, unknown>();
function once<R>(data: object, check: () => R): R {
  if (!checked.has(data)) checked.set(data, check());
  return checked.get(data) as R;
}

interface ResearchArea {
  id: string;
  title: string;
  title_zh?: string;
  overview: string;
  overview_zh?: string;
  image: string;
  topics: { title: string; title_zh?: string; description: string; description_zh?: string }[];
  keywords?: string[];
}

// research.json feeds the home page cards and the research page: an id must
// be a research pillar key (icon, link and colour come from src/utils/pillars.ts).
export const checkResearch = (areas: ResearchArea[]) =>
  once(areas, () =>
    areas.map((entry, i) => {
      const where = `research.json [${i}]`;
      const area = checkFields(
        where,
        entry,
        ["id", "title", "overview", "image", "topics{}"],
        ["title_zh", "overview_zh", "keywords[]"],
      );
      if (!(researchPillarKeys as readonly string[]).includes(area.id))
        throw new Error(
          `${where}: id "${area.id}" is not a research pillar (${researchPillarKeys.join(", ")} in src/utils/pillars.ts)`,
        );
      const topics = checkList(`${where}.topics`, area.topics, ["title", "description"], ["title_zh", "description_zh"]);
      return { ...area, id: area.id as ResearchPillarKey, topics };
    }),
  );

export interface Project {
  id: number;
  title: string;
  funder: string;
  funder_zh?: string;
  duration: string;
  role: string;
  role_zh?: string;
  type: string;
  description?: string;
  description_zh?: string;
  pillar?: string;
  logo?: string;
  status?: string; // not read: it follows from duration
}

// "YYYY.MM" (month 1-12, leading zero optional) -> YYYYMM, else undefined.
const ym = (s?: string) => {
  const m = s?.match(/^(\d{4})\.(0?[1-9]|1[0-2])$/);
  return m ? Number(m[1]) * 100 + Number(m[2]) : undefined;
};

// projects.json, for the projects page and the count on the home page. Each
// project gets its start and end as YYYYMM and its status: duration is
// "YYYY.MM - YYYY.MM", "YYYY.MM - Present" or "YYYY.MM" (the dash may also be
// "–"); without an end, or with "Present", it is ongoing and its end sorts
// after every date. A project is ongoing through its last month, counted in
// Taiwan time whatever the build machine's time zone (CI runs on UTC).
export const checkProjects = (projects: Project[]) =>
  once(projects, () => {
    const now = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Taipei", year: "numeric", month: "numeric" })
        .formatToParts()
        .map((part) => [part.type, part.value]),
    );
    const thisMonth = Number(now.year) * 100 + Number(now.month);
    return projects.map((entry, i) => {
      const where = `projects.json ${blank(entry?.id) ? `[${i}]` : `(id=${entry.id})`}`;
      const project = checkFields(
        where,
        entry,
        ["id", "title", "funder", "duration", "role", "type"],
        ["funder_zh", "role_zh", "description", "description_zh", "pillar", "logo", "status"],
      );
      if (!["industry", "government", "university"].includes(project.type))
        throw new Error(`${where}: type "${project.type}" is not industry, government or university`);
      if (project.pillar && !pillarOf(project.pillar))
        throw new Error(`${where}: pillar "${project.pillar}" is not a key in src/utils/pillars.ts`);
      const [, from, to] = project.duration.trim().match(/^(\S+?)(?:\s*[-–]\s*(\S+))?$/) ?? [];
      const start = ym(from);
      const end = to === undefined || to.toLowerCase() === "present" ? Number.MAX_SAFE_INTEGER : ym(to);
      if (!start || !end)
        throw new Error(`${where}: duration "${project.duration}" is not "YYYY.MM - YYYY.MM", "YYYY.MM - Present" or "YYYY.MM"`);
      if (start > end) throw new Error(`${where}: duration "${project.duration}" ends before it starts`);
      const status: "ongoing" | "completed" = end >= thisMonth ? "ongoing" : "completed";
      return { ...project, status, start, end };
    });
  });
