import Link from "next/link";
import type { Project } from "@/content/types";
import ImageFrame from "./ImageFrame";
import Reveal from "./Reveal";

const FRAMES = ["a", "b", "c"] as const;

type Props = {
  project: Project;
  position: number;
  /** "index" gives the larger editorial row used on /work. */
  variant?: "grid" | "index";
};

export default function ProjectCard({ project, position, variant = "grid" }: Props) {
  const frame = FRAMES[position % FRAMES.length];
  const meta = [project.org, project.location, project.year].filter(Boolean).join(" · ");

  if (variant === "index") {
    const flip = position % 2 === 1;
    return (
      <article className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
        <div className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
          <Link href={`/work/${project.slug}`} className="group block no-underline" aria-label={project.title}>
            <ImageFrame image={project.hero} frame={frame} sizes="(min-width: 768px) 58vw, 100vw" />
          </Link>
        </div>
        <Reveal className={`reveal md:col-span-5 ${flip ? "md:order-1" : ""}`} delay={120}>
          <p className="eyebrow mb-3">
            {project.index} · {project.year}
          </p>
          <h3 className="font-serif text-2xl md:text-3xl leading-tight tracking-tight">
            <Link href={`/work/${project.slug}`} className="no-underline hover:text-clay transition-colors">
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-ink-faint">{meta}</p>
          <p className="mt-4 text-ink-soft leading-relaxed">{project.summary}</p>
          <p className="mt-3 text-sm text-ink-faint">
            {project.role} · {project.disciplines.join(" · ")}
          </p>
          <Link href={`/work/${project.slug}`} className="link-quiet mt-5 inline-block text-sm text-clay">
            Read the case study
          </Link>
        </Reveal>
      </article>
    );
  }

  return (
    <article className={position % 2 === 1 ? "md:mt-16" : ""}>
      <Link href={`/work/${project.slug}`} className="group block no-underline">
        <ImageFrame image={project.hero} frame={frame} sizes="(min-width: 768px) 45vw, 100vw" />
        <Reveal className="reveal mt-5" delay={100}>
          <p className="eyebrow mb-2">
            {project.index} · {project.year}
          </p>
          <h3 className="font-serif text-2xl leading-tight tracking-tight group-hover:text-clay transition-colors">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm text-ink-faint">{meta}</p>
          <p className="mt-3 text-ink-soft leading-relaxed">{project.summary}</p>
          <span className="link-quiet mt-4 inline-block text-sm text-clay">Read the case study</span>
        </Reveal>
      </Link>
    </article>
  );
}
