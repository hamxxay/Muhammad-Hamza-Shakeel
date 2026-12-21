import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/profile";
import { Container, Button } from "@/components/ui";
import { Scene } from "@/components/three/Scene";
import { Preview } from "@/components/three/Preview";
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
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
        <Link className="accent" href="/#work">
          ↖ Selected work
        </Link>
        <h1>{p.name}</h1>
        <p>{p.overview}</p>
        <small>{p.stack}</small>
        {!p.url && <Preview slug={slug}/>}
        {p.concept && (
          <figure>
            <Image
              src={"/projects/" + slug + ".png"}
              alt={p.concept}
              width={1536}
              height={1024}
            />
            <figcaption>
              AI-generated interface concept · {p.concept}
            </figcaption>
          </figure>
        )}
        {p.url && (
          <>
            <Scene name="devices" />
            <Button href={p.url}>Visit {p.name} ↗</Button>
          </>
        )}
        {Object.entries(p.sections).map(([label, value]) => (
          <section key={label}>
            <h2 className="label">{label}</h2>
            <p>{value}</p>
          </section>
        ))}
        <Link className="accent" href={"/projects/" + next.slug}>
          Next project · {next.name} ↗
        </Link>
      </article>
    </Container>
  );
}
