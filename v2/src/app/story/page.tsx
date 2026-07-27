import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { personalThemes } from "@/content/story";
import ImageFrame from "@/components/ImageFrame";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Story",
  description:
    "From farms and beaches in South Africa to boat shops in Alaska — the background that shapes how I approach engineering.",
};

export default function StoryPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionHeading eyebrow="My story" title={site.intro.heading} />
            <Reveal className="reveal mt-8 space-y-5" delay={120}>
              {site.intro.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="max-w-[62ch] text-lg leading-relaxed text-ink-soft">
                  {p}
                </p>
              ))}
              <p className="max-w-[62ch] text-lg leading-relaxed text-ink-soft">
                The full arc — South Africa to Boulder, a semester at sea, a fishing season in the
                Aleutians, and a boat shop in Homer — is laid out on the{" "}
                <Link href="/experience" className="link-quiet text-clay">
                  Experience
                </Link>{" "}
                page as the journey it actually was.
              </p>
            </Reveal>
          </div>
          <div className="relative md:col-span-4 md:col-start-9">
            <ImageFrame
              image={{
                src: "/images/story-portrait.svg",
                alt: "Cole Russell",
                replaceWith: "A relaxed, honest portrait — outdoors or in the shop beats a studio headshot. 4:5.",
                ratio: "tall",
              }}
              frame="c"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
            <p aria-hidden className="hand-note absolute -bottom-8 left-2 hidden md:block">
              two coastlines, one habit of building
            </p>
          </div>
        </div>
      </section>

      {/* Personal themes — personality in service of the engineering story */}
      <section className="mx-auto max-w-6xl px-6 pt-32">
        <SectionHeading
          eyebrow="Off the clock"
          title="The same person, outdoors."
          lede="None of this is separate from the engineering. The ocean, the mountains, the animals, and the workshop are where the judgment I bring to design work actually comes from."
        />
        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {personalThemes.map((theme, i) => (
            <div key={theme.title} className={i % 2 === 1 ? "lg:mt-12" : ""}>
              {theme.image ? (
                <ImageFrame
                  image={theme.image}
                  frame={(["a", "b", "c"] as const)[i % 3]}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
              ) : null}
              <Reveal className="reveal mt-4" delay={80}>
                <h3 className="font-serif text-xl">{theme.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{theme.body}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-28">
        <Reveal className="reveal max-w-2xl">
          <p className="font-serif text-2xl leading-snug tracking-tight md:text-3xl">
            The short version: I like hard environments, honest materials, and work you can stand back
            and look at.
          </p>
          <Link href="/work" className="link-quiet mt-6 inline-block text-sm text-clay">
            See what that looks like in practice
          </Link>
        </Reveal>
      </section>
    </>
  );
}
