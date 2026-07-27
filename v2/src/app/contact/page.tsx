import type { Metadata } from "next";
import { site } from "@/content/site";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about marine engineering, boat design, product development, or field engineering work.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      <div className="grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal className="reveal">
            <p className="eyebrow mb-4">Contact</p>
            <h1 className="font-serif text-4xl leading-[1.1] tracking-tight md:text-5xl">
              Let's talk about real things.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">“{site.contact.invitation}”</p>
            <p className="mt-4 leading-relaxed text-ink-soft">{site.contact.body}</p>
          </Reveal>
          <Reveal className="reveal mt-10" delay={140}>
            <dl className="space-y-5 border-t border-line pt-8">
              <div>
                <dt className="eyebrow !text-[0.68rem]">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${site.email}`} className="link-quiet text-ink-soft">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow !text-[0.68rem]">LinkedIn</dt>
                <dd className="mt-1">
                  <a href={site.linkedin} rel="noopener noreferrer" className="link-quiet text-ink-soft">
                    linkedin.com/in/cole-russell
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow !text-[0.68rem]">Résumé</dt>
                <dd className="mt-1">
                  <a href={site.resumeUrl} download className="link-quiet text-ink-soft">
                    Download PDF
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow !text-[0.68rem]">Location</dt>
                <dd className="mt-1 text-ink-soft">
                  {site.location} · {site.relocation}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
        <Reveal className="reveal md:col-span-6 md:col-start-7" delay={120}>
          <div className="rounded-2xl border border-line bg-bone-raised p-7 shadow-[var(--shadow-soft)] md:p-9">
            <p className="font-serif text-xl">Write to me</p>
            <p className="mb-6 mt-1.5 text-sm text-ink-faint">
              Short and direct is perfect. I read everything.
            </p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
