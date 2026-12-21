import Link from "next/link";
import { projects } from "@/data/profile";
import { Heading, ProjectRow } from "../ui";
import { Scene } from "../three/Scene";
import { Rows, InlinePreview } from "./Showcase";
export function Work() {
  const [p, ...rest] = projects;
  return (
    <section id="work">
      <Heading>Selected work</Heading>
      <article className="feature">
        <Scene name="devices" />
        <div>
          <small className="project-index">01</small>
          <h3>
            <i aria-hidden>{"//"}</i> {p.name}
          </h3>
          <p>{p.line}</p>
          <small>{p.stack}</small>
          <Link className="accent" href={"/projects/" + p.slug}>
            View case study ↗
          </Link>
        </div>
      </article>
      <Rows>
        {rest.map((item, i) => (
          <div key={item.slug} className="project-line">
            <ProjectRow project={item} index={i + 2} />
            <InlinePreview name={item.name} slug={item.slug} />
          </div>
        ))}
      </Rows>
    </section>
  );
}
