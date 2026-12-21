"use client";
import { useEffect, useRef, useState } from "react";
import type { Contribution } from "@/types";
import { asset } from "@/lib/site";
const format = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
function describe(day: Contribution) {
  return (
    format.format(new Date(day.date)) +
    " · " +
    day.count +
    " contribution" +
    (day.count === 1 ? "" : "s")
  );
}
export function Calendar() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [days, set] = useState<Contribution[] | null>();
  const [active, highlight] = useState(-1);
  const total = days?.reduce((sum, d) => sum + d.count, 0) ?? 0;
  useEffect(() => {
    const cancel = new AbortController();
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        fetch(asset("/api/activity"), { signal: cancel.signal })
          .then((r) => r.json())
          .then((res) => set(res.days?.length ? res.days : null))
          .catch(() => {
            if (!cancel.signal.aborted) set(null);
          });
      },
      { rootMargin: "500px" },
    );
    watch.observe(root.current!);
    return () => {
      watch.disconnect();
      cancel.abort();
    };
  }, []);
  useEffect(() => {
    if (!days) return;
    const node = root.current!,
      counter = count.current!;
    let frame = 0;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watch.disconnect();
      node.classList.add("show-days");
      if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
      const start = performance.now();
      function run(time: number) {
        const t = Math.min(1, Math.max(0, (time - start) / 850));
        counter.textContent = Math.round(
          total * (1 - (1 - t) ** 3),
        ).toLocaleString("en");
        if (t < 1) frame = requestAnimationFrame(run);
      }
      frame = requestAnimationFrame(run);
    });
    watch.observe(node);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [days, total]);
  const first = days ? new Date(days[0].date).getUTCDay() : 0;
  const selected = days?.[active];
  return (
    <div ref={root} className="calendar">
      <div
        className="heat"
        role="group"
        aria-label="Daily GitHub contributions. Use arrow keys to explore dates."
        onPointerLeave={() => highlight(-1)}
        onBlur={() => highlight(-1)}
      >
        {days?.map((day, i) => (
          <button
            type="button"
            key={day.date}
            style={{
              gridRow: ((first + i) % 7) + 1,
              animationDelay: Math.floor((first + i) / 7) * 12 + "ms",
            }}
            data-level={day.level}
            aria-label={describe(day)}
            title={describe(day)}
            tabIndex={i === (active < 0 ? days.length - 1 : active) ? 0 : -1}
            onFocus={() => highlight(i)}
            onPointerEnter={() => highlight(i)}
            onClick={() => highlight(i)}
            onKeyDown={(e) => {
              const shifts: Record<string, number> = {
                ArrowLeft: -7,
                ArrowRight: 7,
                ArrowDown: 1,
                ArrowUp: -1,
                Home: -i,
                End: days.length - i - 1,
              };
              if (!(e.key in shifts)) return;
              e.preventDefault();
              const index = Math.max(
                0,
                Math.min(days.length - 1, i + shifts[e.key]),
              );
              (
                e.currentTarget.parentElement!.children[
                  index
                ] as HTMLButtonElement
              ).focus();
            }}
          />
        ))}
      </div>
      <div className="stats">
        {days ? (
          <>
            <span aria-label={total + " contributions in the last year"}>
              <span ref={count} aria-hidden>
                {total.toLocaleString("en")}
              </span>{" "}
              contributions in the last year
            </span>
            <output>{selected ? describe(selected) : ""}</output>
          </>
        ) : (
          <span role="status">
            {days === null
              ? "Contribution data is currently unavailable."
              : "Loading contributions…"}
          </span>
        )}
      </div>
    </div>
  );
}
