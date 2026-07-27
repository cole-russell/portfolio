import type { TimelineChapter, PersonalTheme } from "./types";

export const timeline: TimelineChapter[] = [
  {
    period: "Beginnings",
    place: "South Africa",
    title: "Growing up around things that had to work",
    body:
      "Farms, beaches, machinery, horses, and construction sites. I learned to work with my hands before I knew there was a discipline called engineering — fixing what broke, building what was needed, and absorbing the unglamorous truth that the physical world doesn't care how good your intentions were. The landscape gave me the rest: an ocean I've never really left, and a habit of being outdoors that still shapes what I want from work.",
    image: {
      src: "/images/story-south-africa.svg",
      alt: "South African coastal landscape",
      replaceWith: "A photo from home — the coast, the farm, or you working as a kid. 4:3.",
      ratio: "standard",
    },
  },
  {
    period: "The move",
    place: "Boulder, Colorado",
    title: "Crossing an ocean to study mechanical engineering",
    body:
      "I moved to the United States to study mechanical engineering at the University of Colorado Boulder. The classroom gave the practical instincts I'd grown up with their proper names — statics, thermodynamics, mechanics of materials — and the mountains gave me a new outdoors to learn. But I noticed early that I understood things best when I could connect the equation to something I'd once held, fixed, or broken.",
  },
  {
    period: "At sea",
    place: "Around the world",
    title: "Semester at Sea",
    body:
      "A semester aboard a ship circling the globe, working as an IT assistant while studying. It sounds unrelated to mechanical engineering, and it wasn't: I lived inside a large operating vessel for months, watched how a floating community depends on its systems, and got comfortable being the person people came to when something stopped working. It also confirmed something simpler — I think clearly on the water.",
  },
  {
    period: "The season",
    place: "Aleutian Islands, Alaska",
    title: "Commercial fishing",
    body:
      "A season on a commercial seiner in the Aleutians — engines, hydraulics, refrigeration, electrical, watches, weather. This is where practical ability hardened into engineering judgment: systematic diagnosis, repairs that had to work the first time, and a permanent understanding of what design decisions feel like from the receiving end. I stepped off the boat knowing what kind of engineer I wanted to become.",
    image: {
      src: "/images/story-aleutians.svg",
      alt: "Fishing vessel in Aleutian weather",
      replaceWith: "A photo from the season — the boat, the crew, or the weather. 4:3.",
      ratio: "standard",
    },
  },
  {
    period: "The shop",
    place: "Homer, Alaska",
    title: "Boat design at Bay Weld",
    body:
      "The fishing season led to the design office: modeling hull surfaces in Rhino, drawing general arrangements, and learning aluminum boatbuilding from people who've spent their lives at it — with the shop floor close enough to keep every drawing honest. This is the work that fits: design informed by fabrication, checked by operation, in an industry where the product goes to sea.",
    image: {
      src: "/images/story-homer.svg",
      alt: "Boatbuilding shop in Homer, Alaska",
      replaceWith: "Shop or harbor photo from Homer. 4:3.",
      ratio: "standard",
    },
  },
  {
    period: "Widening",
    place: "Colorado & beyond",
    title: "Structures, architecture, and product design",
    body:
      "Alongside the marine thread I've kept pulling others: construction fieldwork and structural engineering shadowing, exposure to architecture and Revit, product development projects, and research into hydrofoils. Not restlessness — triangulation. Each discipline is another angle on the same question of how designed things get built, used, and endure.",
  },
  {
    period: "Heading",
    place: "Wherever the work is real",
    title: "The career I'm building toward",
    body:
      "I want to build vehicles and vessels for the real world — boats that fly on foils, workboats that earn their keep, machines that operate where conditions are hard. Companies like Navier, Arc, Lightship, and Rivian are building exactly at the intersection I've been training for: design, fabrication, systems, and field reality in one room. I graduate in 2027. Until then, every season, shop, and project is aimed at that.",
  },
];

export const personalThemes: PersonalTheme[] = [
  {
    title: "The ocean",
    body:
      "Surfing is the through-line from South Africa to now. It's also quietly professional development: nobody who surfs needs cavitation explained to them twice.",
    image: {
      src: "/images/personal-surfing.svg",
      alt: "Surfing",
      replaceWith: "A surfing photo — anywhere, any era. 4:5.",
      ratio: "tall",
    },
  },
  {
    title: "Mountains",
    body:
      "Colorado's compensation for being landlocked: hiking, mountaineering, and mountain biking. Long days in weather, moving carefully through terrain that punishes bad judgment — familiar territory.",
    image: {
      src: "/images/personal-mountains.svg",
      alt: "Mountaineering in Colorado",
      replaceWith: "A mountain photo — summit, trail, or bike. 4:5.",
      ratio: "tall",
    },
  },
  {
    title: "Horses & farms",
    body:
      "I grew up riding, and around animals and machinery in roughly equal measure. Horses teach the same thing boats do: pay attention to the system you're part of, because it's paying attention to you.",
    image: {
      src: "/images/personal-horses.svg",
      alt: "Horseback riding",
      replaceWith: "A riding or farm photo from South Africa. 4:5.",
      ratio: "tall",
    },
  },
  {
    title: "Building things",
    body:
      "The default state. If I'm not designing or studying, I'm usually making something — and the making feeds directly back into how I design.",
    image: {
      src: "/images/personal-building.svg",
      alt: "Workshop project in progress",
      replaceWith: "A photo of you building something, any scale. 4:5.",
      ratio: "tall",
    },
  },
];
