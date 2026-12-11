import { hubs, racesInHub, races, regions, racesInRegion, sortByDate } from "@/data/races";

export type MenuItem = { label: string; href?: string; note?: string; cc?: string };
export type MenuSection = { label: string; href?: string; items?: MenuItem[] };

const raceItem = (slug: string): MenuItem => {
  const r = races.find((x) => x.slug === slug)!;
  return { label: r.short, href: `/races/${r.slug}/`, cc: r.cc, note: r.city };
};

const marathonHub = hubs[0];
const majorsSorted = sortByDate(races.filter((r) => r.major));

export const menu: MenuSection[] = [
  {
    label: "Marathons",
    items: [
      { label: "All marathons", href: "/sport/marathons/", note: `${racesInHub(marathonHub).length} race guides` },
      ...majorsSorted.map((r) => ({ ...raceItem(r.slug), note: `World Marathon Major · ${r.city}` })),
      { label: "More marathons…", href: "/sport/marathons/#more", note: "Paris, Valencia, Rome, Amsterdam and more" },
    ],
  },
  {
    label: "Ultras",
    items: [
      { label: "All ultras", href: "/sport/ultras/" },
      ...racesInHub(hubs[1]).map((r) => raceItem(r.slug)),
    ],
  },
  {
    label: "Cycling",
    items: [
      { label: "All cycling & MTB", href: "/sport/cycling/" },
      ...racesInHub(hubs[2]).map((r) => raceItem(r.slug)),
    ],
  },
  {
    label: "Tri & Swim",
    items: [
      { label: "All triathlons", href: "/sport/triathlon/" },
      ...racesInHub(hubs[3]).map((r) => raceItem(r.slug)),
      { label: "Open-water swims", href: "/sport/swims/" },
      ...racesInHub(hubs[4]).map((r) => raceItem(r.slug)),
    ],
  },
  {
    label: "Calendar",
    items: [
      { label: "Race calendar", href: "/calendar/", note: "Every race by month" },
      ...regions.map((g) => ({ label: g.label, href: `/regions/${g.slug}/`, note: `${racesInRegion(g.slug).length} races` })),
    ],
  },
  { label: "About", href: "/about/" },
];
