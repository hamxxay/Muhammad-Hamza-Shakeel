import { profile } from "@/data/profile";
import { Heading } from "../ui";
import { Calendar } from "./Calendar";
export function Activity() {
  return (
    <section>
      <Heading>GitHub activity</Heading>
      <Calendar />
      <a className="accent" href={profile.github}>
        View GitHub ↗
      </a>
    </section>
  );
}
