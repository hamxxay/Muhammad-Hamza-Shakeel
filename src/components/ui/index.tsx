import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  siAngular,
  siReact,
  siDotnet,
  siMicrosoftsqlserver,
  siFlutter,
  siPython,
} from "simple-icons";
import type { Project, Job } from "@/types";
import type { ComponentProps, ReactNode } from "react";
export function Container({ children }: { children: ReactNode }) {
  return (
    <main className="shell" id="content">
      {children}
    </main>
  );
}
export function Button(props: ComponentProps<"a">) {
  return <a className="action" {...props} />;
}
export function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 data-title="">
      <span className="mask">
        <span>{children}</span>
      </span>
    </h2>
  );
}
export function Divider() {
  return <hr />;
}
export function ProjectRow({
  project: p,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <Link href={"/projects/" + p.slug} className="row" data-preview={p.slug}>
      <small>0{index}</small>
      <h3>
        {p.name} <ArrowUpRight />
      </h3>
      <span>{p.line}</span>
    </Link>
  );
}
export function TimelineItem({
  job: [role, company, time, details, type],
}: {
  job: Job;
}) {
  return (
    <details className="job">
      <summary>
        <span>
          <strong>{role}</strong>
          <br />
          {company}
          {type && <span className="tag">{type}</span>}
        </span>
        <small>{time}</small>
      </summary>
      <p>{details}</p>
    </details>
  );
}
const icons = {
  Angular: siAngular,
  React: siReact,
  "React Native": siReact,
  ".NET Core": siDotnet,
  "SQL Server": siMicrosoftsqlserver,
  Flutter: siFlutter,
  Python: siPython,
};
export function TechnologyIcons() {
  return (
    <ul className="icons">
      {Object.entries(icons).map(([name, icon]) => (
        <li key={name}>
          <svg aria-hidden viewBox="0 0 24 24" fill="currentColor">
            <path d={icon.path} />
          </svg>
          {name}
        </li>
      ))}
    </ul>
  );
}
