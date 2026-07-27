import type { Metadata } from "next";
import { projects } from "@/content/projects";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Boat design, field engineering, fabrication, and research — six projects, told as stories rather than spec sheets.",
};

export default function WorkPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      <SectionHeading
        eyebrow="Selected work"
        title="Projects, told properly."
        lede="Not a highlight reel — each of these pages walks through context, constraints, decisions, and what I'd do differently. I've tried to be precise about what I led, what I contributed to, and where I was learning."
      />
      <div className="mt-20 space-y-24 md:space-y-28">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} position={i} variant="index" />
        ))}
      </div>
    </section>
  );
}
