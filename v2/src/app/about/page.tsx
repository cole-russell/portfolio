import type { Metadata } from "next";
import Link from "next/link";
import { principles } from "@/content/philosophy";
import { skillGroups } from "@/content/skills";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Engineering philosophy and a plain-spoken account of skills and tools — grouped by how I actually work, not by percentage bars.",
};

export default function AboutPage() {
  return (
    <>
      {/* Engineering philosophy */}
      <section className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
        <SectionHeading
          eyebrow="Engineering philosophy"
          title="What I believe about the work."
          lede="Principles I've actually paid for — on boats, in shops, and at first assemblies that didn't turn."
        />
        <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} className="reveal" delay={(i % 3) * 90}>
              <hr className="rule mb-5" />
              <p className="eyebrow mb-3">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="font-serif text-xl leading-snug">{p.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills & tools */}
      <section className="mt-32 border-y border-line bg-bone-deep/40">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading
            eyebrow="Skills & tools"
            title="Grouped by how I work."
            lede="No progress bars, no percentages. Where something is exposure rather than experience, it says so — I'd rather you trust the rest of the list."
          />
          <div className="mt-14 space-y-12">
            {skillGroups.map((group, i) => (
              <Reveal key={group.name} className="reveal grid gap-4 md:grid-cols-12" delay={i * 60}>
                <div className="md:col-span-4">
                  <h2 className="font-serif text-xl leading-snug">{group.name}</h2>
                  <p className="mt-1.5 text-sm italic text-ink-faint">{group.framing}</p>
                </div>
                <ul className="flex flex-wrap gap-x-2.5 gap-y-2.5 md:col-span-8 md:content-start">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-bone-raised px-4 py-1.5 text-sm text-ink-soft"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-28">
        <Reveal className="reveal max-w-2xl">
          <p className="font-serif text-2xl leading-snug tracking-tight md:text-3xl">
            The proof for all of the above is in the work itself.
          </p>
          <Link href="/work" className="link-quiet mt-6 inline-block text-sm text-clay">
            Go to selected work
          </Link>
        </Reveal>
      </section>
    </>
  );
}
