// Every display form of an ISO date (YYYY-MM-DD), computed in UTC so the day
// never shifts with the build machine's time zone. For "2026-03-28":
//   y 2026, m 3, d 28, monthEn "MAR", monthZh "3月",
//   shortEn "Mar 28, 2026", longEn "March 28, 2026", zh "2026年3月28日",
//   isRecent: within the last 60 days and not in the future (at build time).
export function dateInfo(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const time = Date.UTC(y, m - 1, d);
  const utc = new Date(time);
  // Fail the build on a mistyped date instead of printing "Invalid Date".
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || utc.getUTCMonth() !== m - 1 || utc.getUTCDate() !== d)
    throw new Error(`dateInfo: "${iso}" is not a valid YYYY-MM-DD date`);
  const en = (o: Intl.DateTimeFormatOptions) =>
    new Date(time).toLocaleDateString("en-US", { timeZone: "UTC", ...o });
  const age = Date.now() - time;
  return {
    y,
    m,
    d,
    monthEn: en({ month: "short" }).toUpperCase(),
    monthZh: `${m}月`,
    shortEn: en({ year: "numeric", month: "short", day: "numeric" }),
    longEn: en({ year: "numeric", month: "long", day: "numeric" }),
    zh: `${y}年${m}月${d}日`,
    isRecent: age >= 0 && age < 60 * 86400000,
  };
}
