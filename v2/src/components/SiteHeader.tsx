"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the menu on navigation and lock scroll while it's open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    // The blur lives on the inner bar, not <header>: a backdrop-filter ancestor
    // becomes the containing block for the fixed full-screen mobile menu.
    <header className="sticky top-0 z-50">
      <div className="relative z-50 border-b border-line bg-bone/85 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-lg tracking-tight text-ink no-underline">
          Cole Russell
          <span aria-hidden className="text-clay">
            .
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`link-quiet text-sm tracking-wide ${
                    isActive(item.href) ? "text-clay" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="md:hidden -mr-2 p-2 text-ink-soft"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
            {open ? (
              <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            ) : (
              <path d="M3 6.5h16M3 11h16M3 15.5h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            )}
          </svg>
        </button>
        </div>
      </div>

      {/* Full-screen mobile menu in the same warm editorial language */}
      {open ? (
        <div id="mobile-menu" className="fixed inset-0 z-40 bg-bone pt-[57px] md:hidden">
          <nav aria-label="Mobile" className="flex h-full flex-col justify-between px-8 py-12">
            <ul className="space-y-6">
              {site.nav.map((item, i) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`font-serif text-4xl tracking-tight no-underline ${
                      isActive(item.href) ? "text-clay" : "text-ink"
                    }`}
                    style={{ transitionDelay: `${i * 40}ms` }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-1 text-sm text-ink-faint">
              <p>{site.location}</p>
              <a href={`mailto:${site.email}`} className="link-quiet text-ink-soft">
                {site.email}
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
