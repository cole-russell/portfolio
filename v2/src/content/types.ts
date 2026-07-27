export type Img = {
  /** Path under /public, e.g. "/images/bayweld-hull-rhino.svg" */
  src: string;
  alt: string;
  caption?: string;
  /** Note to Cole: what real photo/screenshot should replace this placeholder. */
  replaceWith: string;
  /** Aspect ratio the frame is designed around. */
  ratio?: "wide" | "standard" | "tall";
};

export type CaseBlock =
  | {
      kind: "text";
      heading?: string;
      paragraphs: string[];
      /** Short handwritten-style margin note. Use sparingly. */
      note?: string;
    }
  | { kind: "image"; image: Img; fullBleed?: boolean }
  | { kind: "imagePair"; images: [Img, Img] }
  | { kind: "pull"; quote: string };

export type Project = {
  slug: string;
  /** Two-digit index used as a quiet editorial label, e.g. "01". */
  index: string;
  title: string;
  summary: string;
  role: string;
  org?: string;
  location?: string;
  year: string;
  disciplines: string[];
  hero: Img;
  /** Lead paragraph at the top of the case study. */
  intro: string;
  facts: { label: string; value: string }[];
  blocks: CaseBlock[];
  learned: string[];
  improve: string[];
  /** Featured projects appear on the homepage. */
  featured: boolean;
};

export type TimelineChapter = {
  period: string;
  place: string;
  title: string;
  body: string;
  image?: Img;
};

export type Principle = {
  title: string;
  body: string;
};

export type SkillGroup = {
  name: string;
  /** How this group of skills shows up in real work. */
  framing: string;
  items: string[];
};

export type PersonalTheme = {
  title: string;
  body: string;
  image?: Img;
};
