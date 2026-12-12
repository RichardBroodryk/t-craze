import type { Race, RegionKey, Sport } from "./types";
import { majors } from "./racesMajors";
import { marathons } from "./racesMarathons";
import { rides, triSwim, ultras } from "./racesMore";
import { heroPhotos } from "./photos";

export type { Race, RegionKey, Sport } from "./types";

export const races: Race[] = [...majors, ...marathons, ...ultras, ...rides, ...triSwim].map((r) => ({ ...r, photo: r.photo ?? heroPhotos[r.slug] }));

export const getRace = (slug: string) => races.find((r) => r.slug === slug);

// ---------- sports hubs ----------
export type Hub = { slug: string; label: string; title: string; sports: Sport[]; intro: string; icon: string };
export const hubs: Hub[] = [
  { slug: "marathons", label: "Marathons", title: "Marathon travel guides", sports: ["marathon"], icon: "🏃", intro: "The eight World Marathon Majors and the big city marathons runners travel for: where to stay near the start, how to get there on race morning, the expo and the best recovery days." },
  { slug: "ultras", label: "Ultras & trail", title: "Ultramarathon travel guides", sports: ["ultra"], icon: "⛰️", intro: "Comrades, Two Oceans and UTMB: early starts, long days and big race weeks. Where to sleep, how to reach the start and how to recover." },
  { slug: "cycling", label: "Cycling & MTB", title: "Cycling and mountain-bike event travel guides", sports: ["cycling", "mtb"], icon: "🚴", intro: "Closed-road sportives and stage races: bike transport, where to stay near the start and what to do when you are off the bike." },
  { slug: "triathlon", label: "Triathlon", title: "Triathlon travel guides", sports: ["triathlon"], icon: "🏊", intro: "IRONMAN and long-distance triathlons around the world: where to stay near transition, airport transfers with a bike box, and race-week logistics." },
  { slug: "swims", label: "Open-water swims", title: "Open-water swim travel guides", sports: ["swim"], icon: "🌊", intro: "Mass-participation open-water swims worth travelling for." },
];
export const getHub = (slug: string) => hubs.find((h) => h.slug === slug);
export const hubFor = (sport: Sport) => hubs.find((h) => h.sports.includes(sport))!;
export const racesInHub = (h: Hub) => sortByDate(races.filter((r) => h.sports.includes(r.sport)));

export const sportLabel: Record<Sport, string> = {
  marathon: "Marathon",
  ultra: "Ultra",
  cycling: "Cycling",
  mtb: "Mountain bike",
  triathlon: "Triathlon",
  swim: "Open-water swim",
};

// ---------- regions ----------
export const regions: { slug: RegionKey; label: string; intro: string }[] = [
  { slug: "africa", label: "Africa", intro: "South Africa is the continent's endurance capital: Comrades, Two Oceans, the new Cape Town Major, the Cycle Tour, Cape Epic, IRONMAN and the Midmar Mile." },
  { slug: "europe", label: "Europe", intro: "From London and Berlin to Paris, Valencia and the Alps: Europe has the most big races a short flight apart." },
  { slug: "north-america", label: "North America", intro: "Boston, Chicago and New York — three of the Majors — plus Honolulu and the IRONMAN world championships." },
  { slug: "asia", label: "Asia", intro: "Tokyo is Asia's Major; more Asian races will be added." },
  { slug: "oceania", label: "Australia & Oceania", intro: "Sydney, the newest established Major, and the Gold Coast's fast winter marathon." },
];
export const getRegion = (slug: string) => regions.find((r) => r.slug === slug);
export const racesInRegion = (slug: RegionKey) => sortByDate(races.filter((r) => r.region === slug));

// ---------- dates ----------
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const parse = (iso: string) => new Date(`${iso}T12:00:00Z`);

export function formatDate(iso: string, withDay = true) {
  const d = parse(iso);
  const s = `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  return withDay ? `${days[d.getUTCDay()].slice(0, 3)} ${s}` : s;
}

export function dateLabel(r: Race) {
  if (!r.date) return "No date announced";
  if (r.endDate) {
    const a = parse(r.date);
    const b = parse(r.endDate);
    if (a.getUTCMonth() === b.getUTCMonth())
      return `${a.getUTCDate()}–${b.getUTCDate()} ${months[a.getUTCMonth()]} ${a.getUTCFullYear()}`;
    return `${formatDate(r.date, false)} – ${formatDate(r.endDate, false)}`;
  }
  return formatDate(r.date);
}

export const statusLabel = (r: Race) =>
  r.dateStatus === "announced" ? "Date announced" : r.dateStatus === "expected" ? "Expected date — check the official site" : "Paused";

export function sortByDate(list: Race[]) {
  return [...list].sort((a, b) => (a.date ?? "9999").localeCompare(b.date ?? "9999"));
}

export function byMonth() {
  const out: { key: string; label: string; races: Race[] }[] = [];
  for (const r of sortByDate(races)) {
    if (!r.date) continue;
    const d = parse(r.date);
    const key = r.date.slice(0, 7);
    let g = out.find((x) => x.key === key);
    if (!g) out.push((g = { key, label: `${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`, races: [] }));
    g.races.push(r);
  }
  return out;
}

export const monthShort = (iso: string) => months[parse(iso).getUTCMonth()].slice(0, 3);
