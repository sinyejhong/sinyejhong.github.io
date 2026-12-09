// Research pillars and activity categories, shared by NewsCarousel,
// ProjectCard, PublicationItem, MemberCard and the index / research pages.
// Keys are the `pillar` values of news.json, engagements.json and
// projects.json. Server-side only: NewsCarousel's client script must stay
// import-free (see astro.config.mjs). Tailwind only detects complete class
// names, so every class below is a full literal; never build one by
// concatenation.
import type { IconName } from "./icons";

interface Pillar {
  label: string; // English name (watermark label, link title)
  labelZh: string;
  href: string;
  text: string; // watermark / icon colour
  badge: string; // label chip in the news modal
  icon: IconName;
}

export const pillars = {
  perception: { label: "Resilient Perception", labelZh: "韌性感知", href: "/research/#perception", text: "text-blue-700", badge: "bg-blue-100 text-blue-700", icon: "chip" },
  inspection: { label: "Industrial AIoT", labelZh: "工業 AIoT", href: "/research/#inspection", text: "text-emerald-700", badge: "bg-emerald-100 text-emerald-700", icon: "eye" },
  robotics: { label: "Embodied AI", labelZh: "具身智慧 AI", href: "/research/#robotics", text: "text-purple-700", badge: "bg-purple-100 text-purple-700", icon: "user-group" },
  academic: { label: "Academic", labelZh: "學術動態", href: "/about/", text: "text-orange-700", badge: "bg-orange-100 text-orange-700", icon: "academic-cap" },
  invited_talk: { label: "Invited Talk", labelZh: "受邀演講", href: "/about/#pa-talks", text: "text-rose-700", badge: "bg-rose-100 text-rose-700", icon: "speakerphone" },
  session_chair: { label: "Session Chair", labelZh: "議程主持", href: "/about/#pa-conference", text: "text-amber-700", badge: "bg-amber-100 text-amber-700", icon: "clipboard-check" },
  thesis_committee: { label: "Thesis Committee", labelZh: "口試委員", href: "/about/#pa-thesis", text: "text-sky-700", badge: "bg-sky-100 text-sky-700", icon: "document-text" },
  lab_visit: { label: "Lab Visit", labelZh: "實驗室參訪", href: "/about/#professional-activities", text: "text-indigo-700", badge: "bg-indigo-100 text-indigo-700", icon: "office-building" },
  editorial_service: { label: "Editorial Service", labelZh: "編輯與審稿", href: "/about/#reviewer-conference", text: "text-teal-700", badge: "bg-teal-100 text-teal-700", icon: "pencil-alt" },
} satisfies Record<string, Pillar>;

export type PillarKey = keyof typeof pillars;

// The research pillars: the ids of research.json (home page cards, research
// page sections and the keys of its `themes`).
export const researchPillarKeys = ["perception", "inspection", "robotics"] as const satisfies readonly PillarKey[];
export type ResearchPillarKey = (typeof researchPillarKeys)[number];

// publications.json `researchArea` → pillar key
const areaPillar = { perception: "perception", aiot: "inspection", embodied: "robotics" } as const;

// Pillar for a pillar key or a researchArea value; undefined when unknown or empty.
export function pillarOf(key?: string | null): Pillar | undefined {
  if (!key) return undefined;
  const k = Object.hasOwn(areaPillar, key) ? areaPillar[key as keyof typeof areaPillar] : key;
  return Object.hasOwn(pillars, k) ? pillars[k as PillarKey] : undefined;
}

// members.json `research_group` (free text) → pillar key, as MemberCard has matched it.
export function groupPillar(group?: string): PillarKey | undefined {
  const g = group?.toLowerCase() ?? "";
  if (g.includes("perception") || g.includes("driving")) return "perception";
  if (g.includes("inspection") || g.includes("aiot") || g.includes("smart")) return "inspection";
  if (g.includes("embodied") || g.includes("robot")) return "robotics";
  return undefined;
}
