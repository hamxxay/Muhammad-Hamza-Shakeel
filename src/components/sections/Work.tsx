import Link from "next/link";
import { projects } from "@/data/profile";
import { Heading, ProjectRow } from "../ui";
import { Deck } from "./Deck";
import { Rows, InlinePreview } from "./Showcase";
export function Work() {
  const featured = projects.filter((p) => p.screens);
  const rest = projects.filter((p) => !p.screens);
  return (
    <section id="work">
      <Heading>Selected work</Heading>
      {featured.map(({ slug, name, line, stack, screens }, i) => (
        <article key={slug} className="feature">
          <Deck slug={slug} name={name} screens={screens!} />
          <div>
            <small className="project-index">0{i + 1}</small>
            <h3>
              <i aria-hidden>{"//"}</i> {name}
            </h3>
            <p>{line}</p>
            <small>{stack}</small>
            <Link className="accent" href={"/projects/" + slug}>
              View case study ↗
            </Link>
          </div>
        </article>
      ))}
      <Rows>
        {rest.map((item, i) => (
          <div key={item.slug} className="project-line">
            <ProjectRow project={item} index={featured.length + i + 1} />
            <InlinePreview name={item.name} slug={item.slug} />
          </div>
        ))}
      </Rows>
    </section>
  );
}
