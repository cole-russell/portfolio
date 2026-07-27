import type { SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  {
    name: "Design & visualization",
    framing: "How ideas become geometry someone can build from.",
    items: [
      "SolidWorks",
      "Rhino",
      "Revit (exposure)",
      "Engineering drawings",
      "General arrangements",
      "Layout development",
      "CAD modeling",
    ],
  },
  {
    name: "Engineering",
    framing: "The analysis underneath the geometry.",
    items: [
      "Mechanical design",
      "Mechanics of materials",
      "Structural thinking",
      "Thermodynamics",
      "Heat transfer",
      "Manufacturing",
      "Marine systems",
      "Stability & vessel design (exposure)",
    ],
  },
  {
    name: "Analysis & computation",
    framing: "Making the numbers earn their place.",
    items: [
      "MATLAB",
      "C++",
      "Engineering calculations",
      "Research synthesis",
      "Technical documentation",
    ],
  },
  {
    name: "Hands-on",
    framing: "Earned on boats, farms, and job sites — not in a lab section.",
    items: [
      "Fabrication",
      "Construction",
      "Machinery",
      "Hydraulic systems",
      "Engine-room systems",
      "Electrical troubleshooting",
      "Maintenance",
      "Field testing",
    ],
  },
  {
    name: "Communication",
    framing: "The part of engineering that happens between people.",
    items: [
      "Working with fabricators",
      "Technical presentations",
      "Team leadership",
      "Client-facing drawings",
      "Translating technical ideas clearly",
    ],
  },
];
