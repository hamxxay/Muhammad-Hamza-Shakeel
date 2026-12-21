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
import { Marquee } from "@/components/sections/Showcase";
import { GraduationCap, Award } from "lucide-react";
import { asset, siteUrl } from "@/lib/site";
import type { Metadata } from "next";
export const metadata: Metadata = { alternates: { canonical: "/" } };
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: p.name,
  jobTitle: p.title,
  description: p.about,
  url: siteUrl.href,
  address: { "@type": "PostalAddress", addressLocality: p.location },
  alumniOf: { "@type": "CollegeOrUniversity", name: p.degree[1] },
  sameAs: [p.github, p.linkedin],
};
export default function Home() {
  return (
    <Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <section className="hero grid-base">
        <Reveal>
          <h1>
            <span className="mask">
              <span>{p.name.split(" ")[0]}</span>
            </span>{" "}
            <span className="mask">
              <span>{p.name.slice(p.name.indexOf(" ") + 1)}</span>
            </span>
          </h1>
          <p>
            <span>{p.title}</span>
            <span>{p.location}</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-5">
            <Button href="#work">
              View work <span>↘</span>
            </Button>
            <a download href={asset("/documents/CV_Hamza.pdf")}>
              Download CV <span>↓</span>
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
          <p>
            {p.about.split(" ").map((word, i) => (
              <span
                key={i}
                data-key={["web", "mobile", "deployment."].includes(word)}
              >
                {word}{" "}
              </span>
            ))}
          </p>
        </Reveal>
        <Scene name="stack" />
      </section>
      <Divider />
      <section className="skills">
        <h2 className="label">Technical skills</h2>
        <Marquee>
          <TechnologyIcons />
        </Marquee>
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
          <h3>
            <GraduationCap aria-hidden />
            {p.degree[0]}
          </h3>
          <p>{p.degree.slice(1).join(" · ")}</p>
        </div>
        <div>
          <Heading>Certifications</Heading>
          {p.certificates.map(([title, org]) => (
            <div key={title}>
              <h3>
                <Award aria-hidden />
                {title}
              </h3>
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
