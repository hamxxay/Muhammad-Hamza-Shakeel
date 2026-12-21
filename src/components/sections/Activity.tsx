import { profile } from "@/data/profile";
import type { Contribution } from "@/types";
import { Heading } from "../ui";
export function Activity({ days }: { days?: Contribution[] }) {
  return (
    <section>
      <Heading>GitHub activity</Heading>
      <div
        className="heat"
        aria-label={
          days?.length ? "Daily contributions" : "Contribution data unavailable"
        }
        role="img"
      >
        {days?.map((day) => (
          <span
            key={day.date}
            data-level={day.level}
            title={day.date + " · " + day.count}
          />
        ))}
      </div>
      <a className="accent" href={profile.github}>
        View GitHub ↗
      </a>
    </section>
  );
}
