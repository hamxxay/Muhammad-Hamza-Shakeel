import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/profile";
import { Container, Button } from "@/components/ui";
import { Scene } from "@/components/three/Scene";
import { Preview } from "@/components/three/Preview";
import { Gallery } from "@/components/sections/Gallery";
import { asset } from "@/lib/site";
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
export const dynamicParams = false;
export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((item) => item.slug === slug);
  if (!p) return {};
  const { openGraph, twitter } = await parent;
  const title = p.name + " case study";
  const path = "/projects/" + slug;
  return {
    title,
    description: p.overview,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: openGraph?.siteName,
      title,
      description: p.overview,
      url: path,
      images: openGraph?.images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: p.overview,
      images: twitter?.images,
    },
  };
}
export default async function Study({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((item) => item.slug === slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <Container>
      <article className="study">
        <Link className="accent" data-back="" href="/#work">
          ↖ Selected work
        </Link>
        <small className="project-index">Project 0{projects.indexOf(p)+1} / 0{projects.length}</small>
        <h1>{p.name}</h1>
        <p className="lead">{p.overview}</p>
        <small className="tools">{p.stack}</small>
        {/* The devices scene shows WorkNest screens. */}
        {slug === "worknest" ? <Scene name="devices" /> : <Preview slug={slug}/>}
        {p.url && <Button href={p.url}>Visit {p.name} ↗</Button>}
        {Object.entries(p.sections).map(([label, value]) => (
          <section key={label}>
            <h2 className="label">{label}</h2>
            <p>{value}</p>
          </section>
        ))}
        <section>
          <h2 className="label">{p.url?"System architecture":"How it works"}</h2>
          <ol className="diagram">{p.flow.map((node,i)=><li key={node}>
          {i>0&&<svg viewBox="0 0 100 12" aria-hidden><path d="M0 6H96" stroke="currentColor"/><path className="pulse" d="M0 6H96" strokeWidth="3" stroke="var(--lime)"/><path d="M90 1L98 6L90 11" stroke="var(--lime)" fill="none"/></svg>}
          <span>{node}</span></li>)}</ol>
        </section>
        {p.screens&&<Gallery slug={slug} name={p.name} screens={p.screens}/>}
        {p.concept && <figure>
            <Image src={asset("/projects/" + slug + ".webp")} alt={p.concept} width={1536} height={1024} sizes="(max-width: 1087px) 92vw, 1000px"/>
            <figcaption>{p.concept}</figcaption>
          </figure>}
        <div className="study-links">
        <Link className="accent" data-back="" href="/#work">↖ Selected work</Link>
        <Link className="accent" href={"/projects/" + next.slug}>
          Next project · {next.name} ↗
        </Link>
        </div>
      </article>
    </Container>
  );
}
