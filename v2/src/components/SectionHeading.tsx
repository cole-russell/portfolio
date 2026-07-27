import Reveal from "./Reveal";

type Props = {
  eyebrow?: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
};

export default function SectionHeading({ eyebrow, title, lede, align = "left" }: Props) {
  return (
    <Reveal className={`reveal max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
      <h2 className="font-serif text-3xl md:text-4xl leading-tight tracking-tight">{title}</h2>
      {lede ? <p className="mt-4 text-ink-soft leading-relaxed text-lg">{lede}</p> : null}
    </Reveal>
  );
}
