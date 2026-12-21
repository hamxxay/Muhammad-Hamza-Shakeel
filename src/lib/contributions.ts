import type { Contribution } from "../types";

const levels = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];
function validate(days: Contribution[]) {
  days.sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 365 || days.length > 371)
    throw Error("Incomplete calendar");
  let previous = 0;
  for (const day of days) {
    const time = Date.parse(day.date);
    if (
      !Number.isFinite(time) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(day.date) ||
      (previous && time - previous !== 86400000) ||
      !Number.isSafeInteger(day.count) ||
      day.count < 0 ||
      !Number.isInteger(day.level) ||
      day.level < 0 ||
      day.level > 4
    )
      throw Error("Invalid day");
    previous = time;
  }
  return days;
}
export function graphDays(
  weeks: {
    contributionDays: {
      date: string;
      contributionCount: number;
      contributionLevel: string;
    }[];
  }[],
) {
  return validate(
    weeks.flatMap((w) =>
      w.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: levels.indexOf(day.contributionLevel) as Contribution["level"],
      })),
    ),
  );
}
// Public GitHub renders calendar dates in cells and the counts in associated tooltips.
// Reject partial or unfamiliar markup instead of interpreting missing counts as zero.
export function publicDays(source: string) {
  const counts = new Map<string, number>();
  for (const [, id, n] of source.matchAll(
    /<tool-tip\b[^>]*\bfor="(contribution-day-component-[\d-]+)"[^>]*>(No|[\d,]+) contributions? on /g,
  )) {
    counts.set(id, n === "No" ? 0 : Number(n.replaceAll(",", "")));
  }
  const days: Contribution[] = [];
  for (const [tag] of source.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const date = tag.match(/data-date="([^"]+)"/)?.[1];
    const level = tag.match(/data-level="([0-4])"/)?.[1];
    const count = counts.get(tag.match(/\bid="([^"]+)"/)?.[1] ?? "");
    if (!date || level === undefined || count === undefined)
      throw Error("Missing contribution metadata");
    days.push({ date, count, level: Number(level) as Contribution["level"] });
  }
  return validate(days);
}
