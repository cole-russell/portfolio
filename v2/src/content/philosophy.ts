import type { Principle } from "./types";

export const principles: Principle[] = [
  {
    title: "Design for the person who has to build it",
    body:
      "Every surface I model is a set of instructions to a fabricator. If the weld can't be reached or the plate can't be formed, the design is wrong — no matter how it looks in the viewport.",
  },
  {
    title: "Understand the system beyond the drawing",
    body:
      "A pump exists inside a piping system, a schedule, a spares inventory, and a crew's habits. Decisions made at the component level and judged at the system level are how things fail.",
  },
  {
    title: "Spend time where the design will operate",
    body:
      "The engine room at sea taught me more about reliability than any course. If I'm designing for an environment, I want to have stood in it — cold, moving, and badly lit.",
  },
  {
    title: "Simplicity is often harder, and better",
    body:
      "The elegant-looking solution with more parts is usually the easier one to design and the worse one to own. Removing a part takes more engineering than adding one.",
  },
  {
    title: "Good engineering requires communication",
    body:
      "Drawings that fabricators trust, explanations that clients follow, questions asked early instead of assumptions defended late. Most engineering failures I've seen up close were communication failures first.",
  },
  {
    title: "Let drawing, calculation, fabrication, and operation inform one another",
    body:
      "These aren't phases; they're a conversation. My best work has come when the shop floor changed the model and the sea changed the layout.",
  },
  {
    title: "Curiosity over pretending",
    body:
      "I'd rather ask the obvious question than nod through it. The people I've learned the most from — fishermen, fabricators, engineers — all seemed to run on the same fuel: honest curiosity and no bluffing.",
  },
];
