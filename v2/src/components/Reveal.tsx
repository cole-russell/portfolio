"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Transition delay in ms, for gentle staggering. */
  delay?: number;
  /** Set when the element itself is an image frame using the veil reveal. */
  as?: "div" | "figure" | "section" | "li";
};

/**
 * Adds `.is-visible` when the element enters the viewport, driving the calm
 * fade/veil transitions defined in globals.css. Respects prefers-reduced-motion
 * (the CSS disables the transition; content is always readable without JS).
 */
export default function Reveal({ children, className = "", delay = 0, as = "div" }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as;
  return (
    <Tag
      // @ts-expect-error -- ref type narrows per tag; all are HTMLElements
      ref={ref}
      className={`${className} ${visible ? "is-visible" : ""}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
