import { jobs, profile as p } from "@/data/profile";
import {
  Container,
  Button,
  Divider,
  Heading,
  TechnologyIcons,
  TimelineItem,
} from "@/components/ui";
import { Reveal } from "@/components/animations/Reveal";
import { Scene } from "@/components/three/Scene";
import { Footer } from "@/components/layout/Footer";
import { Work } from "@/components/sections/Work";
import { Activity } from "@/components/sections/Activity";
export default function Home() {
  return (
    <Container>
      <section className="hero grid-base">
        <Reveal>
          <h1>
            {p.name.split(" ")[0]}
            <br />
            {p.name.slice(p.name.indexOf(" ") + 1)}
          </h1>
          <p>
            {p.title}
            <br />
            {p.location}
          </p>
          <div className="flex flex-wrap items-center gap-x-5">
            <Button href="#work">View work ↘</Button>
            <a download href="/documents/CV_Hamza.pdf">
              Download CV ↓
            </a>
          </div>
        </Reveal>
        <Scene name="office" />
        <small>01 / WorkNest</small>
      </section>
      <Divider />
      <section id="about" className="grid-base">
        <Reveal>
          <h2 className="label">About me</h2>
          <p>{p.about}</p>
        </Reveal>
        <Scene name="stack" />
      </section>
      <Divider />
      <section className="skills">
        <h2 className="label">Technical skills</h2>
        <TechnologyIcons />
        <details>
          <summary>More skills</summary>
          {Object.entries(p.skills).map(([k, v]) => (
            <p key={k}>
              <strong>{k}</strong> · {v}
            </p>
          ))}
        </details>
      </section>
      <Divider />
      <Work />
      <Divider />
      <section id="experience">
        <Heading>Experience</Heading>
        {jobs.map((j) => (
          <TimelineItem key={j[0]} job={j} />
        ))}
      </section>
      <Divider />
      <section className="credentials grid-base">
        <div>
          <Heading>Education</Heading>
          <h3>{p.degree[0]}</h3>
          {p.degree.slice(1).join(" · ")}
        </div>
        <div>
          <Heading>Certifications</Heading>
          {p.certificates.map(([title, org]) => (
            <div key={title}>
              <h3>{title}</h3>
              {org}
            </div>
          ))}
        </div>
      </section>
      <Divider />
      <Activity />
      <Divider />
      <Footer />
    </Container>
  );
}
