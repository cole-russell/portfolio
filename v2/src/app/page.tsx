import Link from "next/link";
import { site } from "@/content/site";
import { featuredProjects } from "@/content/projects";
import { principles } from "@/content/philosophy";
import ImageFrame from "@/components/ImageFrame";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export default function HomePage() {
  return (
    <>
      {/* Opening hero — an exhibition cover, not a corporate banner */}
      <section className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
        <div className="grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal className="reveal">
              <p className="eyebrow mb-5">
                {site.name} · Mechanical Engineering, CU Boulder
              </p>
              <h1 className="font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
                {site.hero.headline}
              </h1>
            </Reveal>
            <Reveal className="reveal" delay={150}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">{site.hero.supporting}</p>
            </Reveal>
            <Reveal className="reveal mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" delay={280}>
              <Link
                href="/work"
                className="rounded-full bg-ink px-7 py-3 text-sm tracking-wide text-bone no-underline transition-colors hover:bg-clay-deep"
              >
                View selected work
              </Link>
              <Link href="/story" className="link-quiet text-sm text-ink-soft">
                Read my story
              </Link>
              <a href={site.resumeUrl} download className="link-quiet text-sm text-ink-soft">
                Download résumé
              </a>
            </Reveal>
          </div>
          <div className="relative md:col-span-5">
            <ImageFrame
              image={{ ...site.hero.image, ratio: "tall" }}
              frame="b"
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
            />
            <p aria-hidden className="hand-note absolute -bottom-7 right-2 hidden md:block">
              somewhere between the shop and the sea
            </p>
          </div>
        </div>
      </section>

      {/* Personal introduction — editorial, not a résumé summary */}
      <section className="mx-auto max-w-6xl px-6 pt-32">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionHeading eyebrow="A short introduction" title={site.intro.heading} />
          </div>
          <Reveal className="reveal md:col-span-7 md:col-start-6" delay={120}>
            {site.intro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mb-5 max-w-[62ch] text-lg leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
            <Link href="/story" className="link-quiet text-sm text-clay">
              The longer version
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Selected work */}
      <section className="mx-auto max-w-6xl px-6 pt-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Selected work"
            title="From the drawing to the water."
            lede="Three projects that show the same engineer from different ends of the process: designing boats, keeping one alive at sea, and leading a build where the tolerances did the grading."
          />
          <Reveal className="reveal pb-1" delay={150}>
            <Link href="/work" className="link-quiet text-sm text-clay">
              All six projects
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {featuredProjects.slice(0, 2).map((project, i) => (
            <ProjectCard key={project.slug} project={project} position={i} />
          ))}
        </div>
        {featuredProjects[2] ? (
          <div className="mt-20">
            <ProjectCard project={featuredProjects[2]} position={2} variant="index" />
          </div>
        ) : null}
      </section>

      {/* Philosophy excerpt */}
      <section className="mt-32 border-y border-line bg-bone-deep/40">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading
            eyebrow="How I work"
            title="A few working principles."
            lede="Formed on boats, farms, and shop floors — the long version lives on the About page."
          />
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {principles.slice(0, 3).map((p, i) => (
              <Reveal key={p.title} className="reveal" delay={i * 100} as="div">
                <hr className="rule mb-5" />
                <h3 className="font-serif text-xl leading-snug">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact invitation */}
      <section className="mx-auto max-w-6xl px-6 pt-28">
        <Reveal className="reveal max-w-3xl">
          <p className="eyebrow mb-4">Get in touch</p>
          <p className="font-serif text-3xl leading-snug tracking-tight md:text-4xl">
            “{site.contact.invitation}”
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/contact"
              className="rounded-full bg-ink px-7 py-3 text-sm tracking-wide text-bone no-underline transition-colors hover:bg-clay-deep"
            >
              Start a conversation
            </Link>
            <a href={`mailto:${site.email}`} className="link-quiet text-sm text-ink-soft">
              {site.email}
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
