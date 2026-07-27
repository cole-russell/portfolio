import Image from "next/image";
import type { Img } from "@/content/types";
import Reveal from "./Reveal";

const RATIOS: Record<NonNullable<Img["ratio"]>, string> = {
  wide: "aspect-[16/9]",
  standard: "aspect-[4/3]",
  tall: "aspect-[4/5]",
};

type Props = {
  image: Img;
  /** Cycles the subtly irregular corner treatments so frames don't repeat. */
  frame?: "a" | "b" | "c";
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * A photograph mounted like a print: thin border, softly irregular corners,
 * a quiet caption, and a slow veil reveal on scroll.
 */
export default function ImageFrame({ image, frame = "a", className = "", sizes, priority }: Props) {
  const ratio = RATIOS[image.ratio ?? "standard"];
  return (
    <figure className={className}>
      <Reveal className={`frame frame-${frame} img-reveal reveal relative ${ratio}`}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
          priority={priority}
          className="object-cover"
        />
      </Reveal>
      {image.caption ? (
        <figcaption className="mt-3 text-sm text-ink-faint leading-relaxed">{image.caption}</figcaption>
      ) : null}
    </figure>
  );
}
