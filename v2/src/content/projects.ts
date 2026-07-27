import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "aluminum-boat-design",
    index: "01",
    title: "Aluminum Boat Design & Manufacturing",
    summary:
      "Hull surfaces, general arrangements, and production drawings for welded aluminum workboats — modeled in Rhino, checked against what the shop floor can actually form and weld.",
    role: "Design Engineering Intern",
    org: "Bay Weld Boats",
    location: "Homer, Alaska",
    year: "2026 — present",
    disciplines: ["Rhino / NURBS", "General arrangements", "Marine systems", "Fabrication"],
    hero: {
      src: "/images/bayweld-hull-rhino.svg",
      alt: "NURBS hull surface model of an aluminum workboat in Rhino",
      replaceWith:
        "Wide Rhino viewport screenshot of a hull surface model, or a shop-floor photo of a hull in fabrication. 16:9.",
      ratio: "wide",
    },
    intro:
      "Bay Weld builds welded aluminum workboats in Homer, Alaska — pilot boats, landing craft, and commercial vessels that go straight from the shop into hard service. I work on the design side: hull surfaces, general arrangement drawings, layouts, and the constant negotiation between the shape a boat wants to be and the shapes aluminum plate will agree to become.",
    facts: [
      { label: "Role", value: "Design Engineering Intern" },
      { label: "Where", value: "Homer, Alaska" },
      { label: "Tools", value: "Rhino, SolidWorks, shop drawings" },
      { label: "Focus", value: "Hull development, GAs, layouts" },
    ],
    blocks: [
      {
        kind: "text",
        heading: "Context",
        paragraphs: [
          "A workboat is not a styling exercise. The boats Bay Weld builds run in all weather and are expected to earn their keep for decades. Design decisions here get audited by real conditions — sea state, corrosion, load, and the daily habits of the people running the boat — usually within weeks of launch.",
          "I came to this work from the operating side, having spent a season keeping a commercial fishing vessel running in the Aleutians. That turned out to be the most useful qualification I brought: I had lived inside the consequences of other people's drawings.",
        ],
      },
      {
        kind: "text",
        heading: "My responsibility",
        paragraphs: [
          "I build and revise hull surfaces in Rhino, develop general arrangement drawings and interior layouts, and produce documentation the fabrication team works from. I contribute to marine systems layout — where tanks, machinery, and runs of pipe and cable actually fit — and I spend deliberate time on the shop floor with the fabricators who have to build what I draw.",
          "To be precise about scope: the naval architecture decisions on these boats are made by people far more experienced than I am. My drawings and surfaces feed that process; they don't lead it. What I own is the quality and buildability of the modeling and drawing work itself.",
        ],
        note: "The shop floor is fifty feet from the design office. Use that.",
      },
      {
        kind: "image",
        image: {
          src: "/images/bayweld-ga-drawing.svg",
          alt: "General arrangement drawing of a workboat deck plan",
          caption: "General arrangement development — every space claim is an argument someone has to win.",
          replaceWith: "A GA drawing sheet or layout screenshot you're allowed to share (redact client details).",
          ratio: "wide",
        },
      },
      {
        kind: "text",
        heading: "Constraints",
        paragraphs: [
          "Aluminum plate will only take so much compound curvature before it has to be rolled, pressed, or broken into more panels — each option with its own cost in labor, weld length, and fairness. A hull surface that looks beautiful in a viewport can be an expensive argument on the shop floor. So the modeling work is really a three-way reconciliation: the hydrodynamics the hull needs, the fairness the eye demands, and the forming operations the shop can actually perform.",
          "Weight is the other constant. On a working aluminum boat every pound of structure is a pound of payload, fuel, or stability margin given up. It disciplines the layout work more than any style guide could.",
        ],
      },
      {
        kind: "pull",
        quote: "A hull surface is a promise you make to a welder. I try not to make promises the plate can't keep.",
      },
      {
        kind: "text",
        heading: "Working with fabricators",
        paragraphs: [
          "The habit I've built here is walking drawings out to the floor before they're finished. A fabricator will find the unbuildable detail in a layout in about ninety seconds — the flange no one can reach with a gun, the tank fitting that lands behind a stringer. Every one of those conversations makes the next drawing better, and it's changed how I model: I now think about weld access and forming sequence while the surface is still being shaped, not after.",
        ],
      },
      {
        kind: "imagePair",
        images: [
          {
            src: "/images/bayweld-shop-floor.svg",
            alt: "Aluminum hull sections in fabrication at the Bay Weld shop",
            caption: "Where the model meets the plate.",
            replaceWith: "Shop-floor photo — hull sections, welding in progress, or plate forming. 4:3.",
            ratio: "standard",
          },
          {
            src: "/images/bayweld-hull-sections.svg",
            alt: "Hull surface sections and curvature analysis in Rhino",
            caption: "Section curvature checks before anything is committed to metal.",
            replaceWith: "Rhino screenshot: hull sections, curvature graph, or developability analysis. 4:3.",
            ratio: "standard",
          },
        ],
      },
      {
        kind: "text",
        heading: "What changed along the way",
        paragraphs: [
          "My early surfaces were faired for the screen. The versions that survive now are faired for the shop: fewer, more deliberate surface patches, seams placed where plate breaks want to happen, and layouts drawn around the maintenance access someone will need in year eight. Less elegant in wireframe. Much more elegant in aluminum.",
        ],
      },
    ],
    learned: [
      "Buildability is a design input, not a downstream problem — forming limits and weld access belong in the first sketch.",
      "Drawings are a conversation with the shop floor. The fastest way to improve them is to go stand next to the person using them.",
      "Time spent operating boats translates directly into better layout decisions — access, drainage, and maintenance stop being abstractions.",
    ],
    improve: [
      "Go deeper on structural sizing so I can carry more of the scantling conversation myself rather than only supporting it.",
      "Build a personal library of forming-limit rules of thumb, checked against what the shop actually achieves, instead of relearning them per project.",
    ],
    featured: true,
  },

  {
    slug: "fishing-vessel-engineering",
    index: "02",
    title: "Commercial Fishing Vessel Engineering",
    summary:
      "A season keeping a commercial fishing vessel's engine room, hydraulics, refrigeration, and electrical systems running in the Aleutian Islands — where every repair has to work with what's aboard.",
    role: "Engineering crew",
    org: "F/V Taurus",
    location: "Aleutian Islands, Alaska",
    year: "2025",
    disciplines: ["Diesel & generators", "Hydraulics", "Refrigeration", "Marine electrical"],
    hero: {
      src: "/images/taurus-at-sea.svg",
      alt: "Commercial fishing vessel underway in the Aleutian Islands",
      replaceWith: "Your best wide shot of the boat or the Aleutian conditions. 16:9.",
      ratio: "wide",
    },
    intro:
      "For a summer season I worked aboard a commercial seiner operating out of the Aleutian Islands, responsible with the crew for keeping its mechanical, hydraulic, refrigeration, and electrical systems working. There is no service tech to call at sea. There is the boat, the spares aboard, and whoever is standing in the engine room — which, for ninety days, included me.",
    facts: [
      { label: "Role", value: "Engineering crew" },
      { label: "Where", value: "Aleutian Islands, AK" },
      { label: "Season", value: "~90 days aboard" },
      { label: "Systems", value: "Diesel, hydraulics, RSW, electrical" },
    ],
    blocks: [
      {
        kind: "text",
        heading: "Context",
        paragraphs: [
          "A seiner is a floating industrial plant: an 800-horsepower main engine, generators, a hydraulic system driving winches and deck machinery under continuous load, and a refrigerated sea water (RSW) plant that the entire economics of the trip depend on. When the RSW system falters, the value of the catch starts draining away by the hour.",
          "The Aleutians add the rest of the problem: weather that doesn't negotiate, a moving engine room, and a supply chain that is, functionally, whatever crossed the gangway before departure.",
        ],
      },
      {
        kind: "text",
        heading: "The work",
        paragraphs: [
          "Before the season I worked through preparation: servicing the main engine and generators, repairing hydraulic pumps and valves, and rewiring sections of the AC/DC electrical system — coordinating with the hydraulic specialists, refrigeration techs, and diesel mechanics who came aboard in port. That was my apprenticeship in how professionals in each trade think.",
          "At sea, the work became diagnosis and repair under real constraints: RSW faults traced and fixed with the parts aboard, pump and piping repairs done in a seaway, LED lighting rewired to make night operations safer, and the constant tending that hydraulic systems demand under heavy cycling. I also stood navigation watches and managed fuel and vessel load as catch weight shifted — 12 to 16 hour days, for the season.",
        ],
        note: "No shop. No parts store. No one else to call.",
      },
      {
        kind: "image",
        image: {
          src: "/images/taurus-engine-room.svg",
          alt: "Engine room of the fishing vessel during maintenance",
          caption: "The engine room: classroom, workshop, and occasionally adversary.",
          replaceWith: "Engine-room photo — main engine, RSW plant, or a repair in progress. 4:3.",
          ratio: "standard",
        },
      },
      {
        kind: "text",
        heading: "How you actually fix things at sea",
        paragraphs: [
          "The discipline I learned was systematic analysis before action. When a system fails offshore you get one good attempt with the materials aboard, so the diagnosis has to be right before the wrenches come out: trace the system, isolate the fault, understand why it failed — not just that it failed — and only then commit. A valve either holds or it doesn't. There is no partial credit.",
          "The other discipline was noticing. Standing watch on a boat you maintain teaches you to hear a bearing going, feel a vibration that wasn't there yesterday, and act before the failure chooses its own timing. That's a skill I now think of as part of engineering, not separate from it.",
        ],
      },
      {
        kind: "pull",
        quote:
          "Every system I repaired was once a design decision made in an office. I've been the person that decision lands on. It permanently changed how I design.",
      },
      {
        kind: "imagePair",
        images: [
          {
            src: "/images/taurus-deck-hydraulics.svg",
            alt: "Hydraulic deck machinery on the fishing vessel",
            caption: "Deck hydraulics under the kind of load cycling that finds every weak seal.",
            replaceWith: "Deck photo — winches, hydraulic gear, or the seine in operation. 4:3.",
            ratio: "standard",
          },
          {
            src: "/images/taurus-aleutian-weather.svg",
            alt: "Heavy weather in the Aleutian Islands",
            caption: "The operating environment, unedited.",
            replaceWith: "Weather/landscape shot from the season — the rougher the better. 4:3.",
            ratio: "standard",
          },
        ],
      },
      {
        kind: "text",
        heading: "What it did to me as a designer",
        paragraphs: [
          "I now design for the person in the engine room at 0300: the fitting they have to reach, the label they have to read by headlamp, the spare they realistically have aboard. Time in the environment where a design will operate isn't a nice-to-have for me anymore — it's the difference between engineering that models well and engineering that survives.",
        ],
      },
    ],
    learned: [
      "Diagnosis is the expensive part; the repair is usually the cheap part. Get the first one right.",
      "Reliability lives in details drawings rarely show — access, labeling, spares, and the habits of the crew.",
      "Confidence in my own technical judgment, built the honest way: by being the only one there to exercise it.",
    ],
    improve: [
      "Formal refrigeration training — I learned RSW systems by necessity and want the theory underneath the practice.",
      "Better documentation habits mid-season; the fixes lived in my head, and the next crew deserved a written record.",
    ],
    featured: true,
  },

  {
    slug: "single-piston-air-motor",
    index: "03",
    title: "Single-Piston Air Motor",
    summary:
      "Leading a team through the design, drawing, machining, and assembly of a single-piston air motor — where tolerance decisions made on paper either spin freely or seize in your hand.",
    role: "Team lead",
    org: "University of Colorado Boulder",
    location: "Boulder, Colorado",
    year: "2025",
    disciplines: ["SolidWorks", "GD&T", "Machining", "Assembly & test"],
    hero: {
      src: "/images/airmotor-assembly.svg",
      alt: "Machined single-piston air motor assembly",
      replaceWith: "Photo of the finished air motor, ideally on the bench mid-test. 16:9 or 4:3.",
      ratio: "wide",
    },
    intro:
      "A single-piston air motor is a small machine with no tolerance for hand-waving: a piston, a cylinder, a crank, and a valving arrangement that either breathes correctly or doesn't run at all. I led our team through the full arc — design, manufacturing drawings, machining, assembly, and test — and learned how much distance there is between a dimensioned drawing and a part that spins.",
    facts: [
      { label: "Role", value: "Team lead" },
      { label: "Tools", value: "SolidWorks, manual machining" },
      { label: "Scope", value: "Design → drawings → fabrication → test" },
      { label: "The judge", value: "It runs, or it doesn't" },
    ],
    blocks: [
      {
        kind: "text",
        heading: "Context & challenge",
        paragraphs: [
          "The assignment sounds simple: build a small air motor that runs on shop air. The physics is forgiving; the fits are not. The piston-cylinder clearance has to seal well enough to make power but run free enough not to gall. The crank geometry has to be square. The timing of intake and exhaust has to happen exactly where the design says it will — machined into metal by students, on manual machines, with real cutting tools that deflect and wear.",
        ],
      },
      {
        kind: "text",
        heading: "Leading the build",
        paragraphs: [
          "I led the team: splitting the design into parts people could own, setting the drawing standards so mating parts actually mated, and sequencing the machining so we'd discover problems while there was still time to fix them. The management challenge was the same as the engineering challenge — interfaces. Every place two parts met was also a place two people's work met.",
          "The drawings were where I put the most care. Every tolerance was a deliberate decision with a machining cost attached: which fits were critical (piston bore, crank bearing seats), which could be generous, and which dimensions should be left to fit-at-assembly. Tolerancing everything tightly is just a way of saying you haven't decided what matters.",
        ],
        note: "Tolerance everything tight = deciding nothing.",
      },
      {
        kind: "imagePair",
        images: [
          {
            src: "/images/airmotor-drawings.svg",
            alt: "Manufacturing drawings for the air motor components",
            caption: "The drawing set — every tolerance a decision, every decision a machining cost.",
            replaceWith: "A drawing sheet from the project — the piston or cylinder drawing works well. 4:3.",
            ratio: "standard",
          },
          {
            src: "/images/airmotor-machining.svg",
            alt: "Machining the air motor cylinder on a lathe",
            caption: "Where the tolerance stack meets the tool.",
            replaceWith: "Photo of parts being machined, or the parts laid out before assembly. 4:3.",
            ratio: "standard",
          },
        ],
      },
      {
        kind: "text",
        heading: "What changed during the process",
        paragraphs: [
          "First assembly didn't run — a bind traced to accumulated squareness error between the cylinder mount and crank axis, exactly the kind of stack-up that looks fine when each part measures in-spec individually. We reworked the mounting interface with a locating feature instead of relying on fastener position, and the motor ran. That failure taught me more about GD&T than the course did: tolerances exist to control relationships between features, not to decorate dimensions.",
          "The finished motor ran smoothly on shop air. But the artifact I actually value is the second-revision drawing set, because it encodes everything the first build taught us.",
        ],
      },
      {
        kind: "pull",
        quote: "A part can be in-spec and still be wrong. The drawing has to control what matters, not just what's easy to measure.",
      },
    ],
    learned: [
      "Tolerances control relationships, not dimensions — datum strategy is the real design decision.",
      "Leading a build means owning the interfaces: between parts, and between the people making them.",
      "Plan the machining sequence to surface errors early, while rework is still cheap.",
    ],
    improve: [
      "Prototype the critical fit (piston-cylinder) first, alone, before committing the full drawing set.",
      "Budget the tolerance stack formally at design time instead of discovering it at first assembly.",
    ],
    featured: true,
  },

  {
    slug: "hydrofoil-research",
    index: "04",
    title: "Hydrofoil Research",
    summary:
      "Research into hydrofoil performance — lift, cavitation limits, control, and stability — and what foiling means for the next generation of efficient marine transportation.",
    role: "Independent research",
    location: "Boulder, Colorado",
    year: "2025 — present",
    disciplines: ["Hydrodynamics", "Research synthesis", "MATLAB", "Technical writing"],
    hero: {
      src: "/images/hydrofoil-diagram.svg",
      alt: "Hydrofoil lift and cavitation diagram",
      replaceWith: "Your best hydrofoil figure — a foil section diagram, MATLAB plot, or annotated sketch. 16:9.",
      ratio: "wide",
    },
    intro:
      "Hydrofoils are where my marine background points next: boats that fly. Companies like Navier and Arc are betting that lifting a hull out of the water — cutting drag by an order of magnitude — is the future of efficient marine transport. I've been building the technical foundation to work on that problem: the hydrodynamics of lift and cavitation, the control problem of keeping a foiling craft stable, and the system trade-offs that decide whether a foiling vessel is practical or just impressive.",
    facts: [
      { label: "Role", value: "Independent research" },
      { label: "Focus", value: "Cavitation, control, stability" },
      { label: "Tools", value: "MATLAB, literature synthesis" },
      { label: "Status", value: "Ongoing" },
    ],
    blocks: [
      {
        kind: "text",
        heading: "Why foils, and why now",
        paragraphs: [
          "A displacement hull pushes water aside; a foiling hull leaves it almost undisturbed. The efficiency gain is dramatic enough to make electric propulsion viable for real routes — which is why the most interesting marine startups right now are foiling companies. But the physics is unforgiving: a foil that works beautifully at cruise can cavitate at speed, ventilate near the surface, and lose lift exactly when the control system needs it most.",
          "My research so far is synthesis and first-principles analysis rather than original experimentation, and I'm careful to frame it that way. I've worked through the classical foil theory, studied how modern foiling craft handle ride control, and built simple MATLAB models of foil loading across speed ranges to develop intuition for the trade space.",
        ],
      },
      {
        kind: "text",
        heading: "What I'm building toward",
        paragraphs: [
          "The goal is to bring this together with what I already have — hull design from Bay Weld, marine systems from the fishing fleet — into the profile a foiling boat company actually needs: someone who understands the foil, the hull it lifts, and the systems that keep the whole thing running in salt water. The next step I want is contact with real test data and real hardware.",
        ],
        note: "Foiling is where design, controls, and seamanship collide. That's the appeal.",
      },
    ],
    learned: [
      "Cavitation is the hard ceiling on foil design — most of the interesting engineering happens in respecting it.",
      "Ride control is as much a sensing and software problem as a hydrodynamic one.",
      "Honest framing matters: knowing the literature is not the same as owning test data, and I say so.",
    ],
    improve: [
      "Get hands-on: build and instrument a small foil test rig rather than staying in the literature.",
      "Extend the MATLAB models toward unsteady behavior — waves, not flat water.",
    ],
    featured: false,
  },

  {
    slug: "structural-architectural",
    index: "05",
    title: "Structural & Architectural Exploration",
    summary:
      "Construction fieldwork and structural engineering shadowing — foundations, reinforcement, and the conversation between architecture and the engineering that holds it up.",
    role: "Shadowing & fieldwork",
    location: "South Africa & Colorado",
    year: "2023 — 2024",
    disciplines: ["Structures", "Construction", "Revit exposure", "Site work"],
    hero: {
      src: "/images/structural-site.svg",
      alt: "Construction site with foundation reinforcement",
      replaceWith: "Site photo — rebar, formwork, foundations, or a building under construction. 16:9.",
      ratio: "wide",
    },
    intro:
      "Before boats claimed most of my attention, buildings had it. I've worked construction with my hands, shadowed structural engineers through design reviews and site visits, and gained working exposure to Revit and the documentation that moves a building from drawing to dirt. It left me with a structural way of seeing that I now carry into everything — including hulls, which are just structures that move.",
    facts: [
      { label: "Role", value: "Shadowing & hands-on fieldwork" },
      { label: "Exposure", value: "Foundations, reinforcement, Revit" },
      { label: "Where", value: "South Africa & Colorado" },
      { label: "Carries into", value: "Hull structure, load paths" },
    ],
    blocks: [
      {
        kind: "text",
        heading: "The site and the drawing",
        paragraphs: [
          "The construction work came first and was entirely practical: foundations, formwork, the physical reality of getting reinforcement placed the way a drawing assumes it will be. Shadowing structural engineers afterward closed the loop — watching them size members, argue load paths, and negotiate with architects showed me the design half of work I'd only known from the labor side.",
          "I'm deliberate about calling this exposure rather than experience: I haven't stamped anything or owned a structural calc package. What I took from it is durable anyway — an instinct for load paths, respect for the gap between drawn and as-built, and a real interest in how architecture and engineering shape each other's decisions.",
        ],
      },
      {
        kind: "text",
        heading: "Why it matters for marine work",
        paragraphs: [
          "A hull is a structure in the worst load environment there is — cyclic, dynamic, corrosive, and inhabited. The framing logic I absorbed from buildings (where loads originate, how they travel, where they concentrate) maps directly onto stringers, frames, and plating. It's one of the reasons the structural conversation at a boatbuilder feels familiar rather than foreign.",
        ],
      },
    ],
    learned: [
      "Load paths are a way of seeing, not a calculation — once you have it, you read every structure you walk through.",
      "As-built never equals as-drawn; good engineers design for that gap instead of being surprised by it.",
      "Architecture taught me that constraints from another discipline are design fuel, not friction.",
    ],
    improve: [
      "Take formal structures coursework further — plates and shells, toward marine structural analysis.",
      "Turn Revit exposure into genuine competence with a self-directed modeling project.",
    ],
    featured: false,
  },

  {
    slug: "product-development",
    index: "06",
    title: "Product Development Projects",
    summary:
      "Human-centered mechanical design and prototyping — coursework and personal projects where the user's hands, not the CAD viewport, are the final review.",
    role: "Designer & builder",
    location: "Boulder, Colorado",
    year: "2024 — present",
    disciplines: ["Mechanical design", "Prototyping", "SolidWorks", "User testing"],
    hero: {
      src: "/images/product-prototypes.svg",
      alt: "Bench of mechanical prototypes in progress",
      replaceWith: "Photo of your prototypes — the messier bench shot is usually the better one. 16:9.",
      ratio: "wide",
    },
    intro:
      "Alongside the marine work, I keep a steady practice of smaller product development projects — coursework and self-directed builds that move from a person's problem, through sketches and CAD, into prototypes someone can actually pick up and criticize. They're where I practice the full loop at small scale: observe, design, build, hand it to someone, and watch what happens.",
    facts: [
      { label: "Role", value: "Designer & builder" },
      { label: "Tools", value: "SolidWorks, 3D printing, shop tools" },
      { label: "Method", value: "Sketch → CAD → prototype → user" },
      { label: "Cadence", value: "Ongoing" },
    ],
    blocks: [
      {
        kind: "text",
        heading: "The practice",
        paragraphs: [
          "The pattern I follow is consistent: start with observation of a real person's friction, sketch broadly before modeling anything, get to a physical prototype as fast as the idea allows, and then put it in the user's hands and stay quiet. The prototype always loses arguments the CAD model was winning — a grip that's wrong for gloved hands, a latch that needs two hands where the user only has one free.",
          "These projects are deliberately modest in scale so the iteration count can be high. What compounds isn't any single object; it's the judgment about what to prototype, what to model, and what to just go build and find out.",
        ],
        note: "Hand it over. Stay quiet. Watch.",
      },
      {
        kind: "text",
        heading: "Connection to the bigger work",
        paragraphs: [
          "Everything I care about in the marine work shows up here in miniature: design for the builder, respect for the operating environment, and the belief that the user's experience is engineering data. A deck fitting on a workboat and a hand tool have the same final examiner — a human being, usually cold, wet, and in a hurry.",
        ],
      },
    ],
    learned: [
      "Prototypes end arguments that CAD reviews prolong — build earlier than feels justified.",
      "Users tell the truth with their hands, not their words; watch what they do with the thing.",
      "High iteration count at small scale builds judgment that transfers to large scale.",
    ],
    improve: [
      "Document the iterations properly — photograph every version, not just the ones that worked.",
      "Push more projects through to a durable, finished standard rather than stopping at proven-concept.",
    ],
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
