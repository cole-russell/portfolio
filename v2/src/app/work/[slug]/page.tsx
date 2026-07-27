import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import type { CaseBlock } from "@/content/types";
import ImageFrame from "@/components/ImageFrame";
import Reveal from "@/components/Reveal";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary },
  };
}

function Block({ block, position }: { block: CaseBlock; position: number }) {
  switch (block.kind) {
    case "text":
      return (
        <Reveal className="reveal prose-case relative">
          {block.heading ? <h2>{block.heading}</h2> : null}
          {block.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          {block.note ? (
            <p aria-hidden className="hand-note mt-2 xl:absolute xl:-right-56 xl:top-10 xl:mt-0 xl:w-48">
              {block.note}
            </p>
          ) : null}
        </Reveal>
      );
    case "image":
      return (
        <div className={block.fullBleed ? "-mx-6 md:-mx-16" : ""}>
          <ImageFrame
            image={block.image}
            frame={(["a", "b", "c"] as const)[position % 3]}
            sizes="(min-width: 1024px) 760px, 100vw"
          />
        </div>
      );
    case "imagePair":
      return (
        <div className="grid gap-8 sm:grid-cols-2">
          <ImageFrame image={block.images[0]} frame="b" sizes="(min-width: 640px) 50vw, 100vw" />
          <ImageFrame
            image={block.images[1]}
            frame="c"
            className="sm:mt-10"
            sizes="(min-width: 640px) 50vw, 100vw"
          />
        </div>
      );
    case "pull":
      return (
        <Reveal className="reveal border-l-2 border-clay/60 py-1 pl-6 md:pl-8">
          <p className="font-serif text-2xl leading-snug tracking-tight text-ink md:text-[1.7rem]">
            {block.quote}
          </p>
        </Reveal>
      );
  }
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="pt-14 md:pt-20">
      {/* Case header */}
      <header className="mx-auto max-w-3xl px-6">
        <Reveal className="reveal">
          <Link href="/work" className="link-quiet text-sm text-ink-faint">
            ← All work
          </Link>
          <p className="eyebrow mb-4 mt-8">
            {project.index} · {[project.org, project.location].filter(Boolean).join(", ")} · {project.year}
          </p>
          <h1 className="font-serif text-4xl leading-[1.1] tracking-tight md:text-5xl">{project.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{project.intro}</p>
        </Reveal>
        <Reveal className="reveal mt-10" delay={120}>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-5 border-y border-line py-6 sm:grid-cols-4">
            {project.facts.map((f) => (
              <div key={f.label}>
                <dt className="eyebrow !text-[0.68rem]">{f.label}</dt>
                <dd className="mt-1.5 text-sm leading-snug text-ink-soft">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </header>

      {/* Hero image */}
      <div className="mx-auto mt-12 max-w-5xl px-6">
        <ImageFrame image={project.hero} frame="a" priority sizes="(min-width: 1024px) 960px, 100vw" />
      </div>

      {/* Story blocks */}
      <div className="mx-auto mt-8 max-w-3xl space-y-12 px-6">
        {project.blocks.map((block, i) => (
          <Block key={i} block={block} position={i} />
        ))}
      </div>

      {/* Learned / improve */}
      <div className="mx-auto mt-20 max-w-3xl px-6">
        <div className="rounded-2xl border border-line bg-bone-raised p-8 shadow-[var(--shadow-soft)] md:p-10">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="eyebrow mb-4">What I learned</p>
              <ul className="space-y-3.5">
                {project.learned.map((item) => (
                  <li key={item.slice(0, 24)} className="flex gap-3 leading-relaxed text-ink-soft">
                    <span aria-hidden className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">What I'd improve next time</p>
              <ul className="space-y-3.5">
                {project.improve.map((item) => (
                  <li key={item.slice(0, 24)} className="flex gap-3 leading-relaxed text-ink-soft">
                    <span aria-hidden className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full bg-sea" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Next project */}
      <div className="mx-auto mt-20 max-w-3xl px-6">
        <hr className="rule" />
        <Link href={`/work/${next.slug}`} className="group mt-8 block no-underline">
          <p className="eyebrow mb-2">Next</p>
          <p className="font-serif text-2xl tracking-tight transition-colors group-hover:text-clay md:text-3xl">
            {next.title} →
          </p>
        </Link>
      </div>
    </article>
  );
}
