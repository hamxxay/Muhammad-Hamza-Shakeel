import { describe, it, expect } from "vitest";
import { graphDays, publicDays } from "../src/lib/contributions";
const year = Array.from({ length: 365 }, (_, i) => ({
  date: new Date(Date.UTC(2025, 0, i + 1)).toISOString().slice(0, 10),
  contributionCount: i % 2,
  contributionLevel: i % 2 ? "FIRST_QUARTILE" : "NONE",
}));
const html = year
  .map(
    ({ date, contributionCount: n }, i) =>
      `<td data-date="${date}" id="contribution-day-component-${i}" data-level="${n}"></td><tool-tip for="contribution-day-component-${i}">${n || "No"} contributions on a date</tool-tip>`,
  )
  .reverse()
  .join("");
describe("contribution normalization", () => {
  it("joins public tooltip counts by id, sorts dates and agrees with GraphQL", () => {
    const graph = graphDays([{ contributionDays: year }]);
    expect(publicDays(html)).toEqual(graph);
    expect(graph[1]).toEqual({ date: "2025-01-02", count: 1, level: 1 });
  });
  it("rejects missing counts, malformed responses and duplicate dates", () => {
    expect(() =>
      publicDays(html.replace("No contributions", "Unavailable")),
    ).toThrow();
    expect(() => publicDays("<html>Error</html>")).toThrow();
    expect(() =>
      graphDays([{ contributionDays: [...year, year[0]] }]),
    ).toThrow();
  });
});
