import type { Metadata } from "next";
import { timeline } from "@/content/story";
import ImageFrame from "@/components/ImageFrame";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "A narrative timeline — South Africa, Boulder, a semester at sea, commercial fishing in the Aleutians, and boat design in Homer, Alaska.",
};

export default function ExperiencePage() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      <SectionHeading
        eyebrow="Experience"
        title="One journey, not a list of jobs."
        lede="Each chapter here set up the next one. Read top to bottom, it explains why a mechanical engineering student from South Africa keeps ending up on boats in Alaska — and where this is all pointed."
      />

      <ol className="relative mt-20 space-y-20 border-l border-line-strong pl-8 md:ml-4 md:space-y-24 md:pl-14">
        {timeline.map((chapter, i) => (
          <li key={chapter.title} className="relative">
            {/* Waypoint marker */}
            <span
              aria-hidden
              className="absolute -left-8 top-2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-bone bg-clay md:-left-14"
            />
            <div className="grid gap-8 md:grid-cols-12">
              <Reveal className={`reveal ${chapter.image ? "md:col-span-7" : "md:col-span-9"}`}>
                <p className="eyebrow mb-2">
                  {chapter.period} · {chapter.place}
                </p>
                <h2 className="font-serif text-2xl leading-tight tracking-tight md:text-3xl">
                  {chapter.title}
                </h2>
                <p className="mt-4 max-w-[62ch] leading-relaxed text-ink-soft">{chapter.body}</p>
              </Reveal>
              {chapter.image ? (
                <div className="md:col-span-5">
                  <ImageFrame
                    image={chapter.image}
                    frame={(["a", "b", "c"] as const)[i % 3]}
                    sizes="(min-width: 768px) 40vw, 100vw"
                  />
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <Reveal className="reveal mt-24 max-w-2xl">
        <hr className="rule mb-8" />
        <p className="font-hand text-2xl text-stone">
          BS Mechanical Engineering, University of Colorado Boulder — class of 2027
        </p>
      </Reveal>
    </section>
  );
}
