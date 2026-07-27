import Link from "next/link";
import { site } from "@/content/site";

export default function SiteFooter() {
  return (
    <footer className="mt-28 border-t border-line bg-bone-deep/50">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div className="max-w-md">
            <p className="font-serif text-2xl leading-snug tracking-tight">
              Engineering close to the real world.
            </p>
            <p className="mt-3 text-ink-soft leading-relaxed">{site.contact.invitation}</p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow mb-4">Explore</p>
            <ul className="space-y-2.5">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-quiet text-ink-soft">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow mb-4">Reach me</p>
            <ul className="space-y-2.5">
              <li>
                <a href={`mailto:${site.email}`} className="link-quiet text-ink-soft">
                  Email
                </a>
              </li>
              <li>
                <a href={site.linkedin} rel="noopener noreferrer" className="link-quiet text-ink-soft">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={site.resumeUrl} download className="link-quiet text-ink-soft">
                  Résumé
                </a>
              </li>
            </ul>
          </div>
        </div>
        <hr className="rule my-10" />
        <div className="flex flex-col gap-2 text-sm text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.location}
          </p>
          <p className="font-hand text-lg text-stone">made slowly, like most good things</p>
        </div>
      </div>
    </footer>
  );
}
