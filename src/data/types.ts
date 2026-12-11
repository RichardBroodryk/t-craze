// =====================================================
// T-CRAZE race data types
// One Race = one race guide page at /races/<slug>/
// =====================================================

export type Sport = "marathon" | "ultra" | "cycling" | "mtb" | "triathlon" | "swim";
export type RegionKey = "africa" | "europe" | "north-america" | "asia" | "oceania";

// announced: date reported from the organiser's announcement or listing
// expected: the usual weekend, not yet confirmed by the organiser
// paused: the event is on hold; no date
export type DateStatus = "announced" | "expected" | "paused";

export type Photo = {
  src: string;
  alt: string;
  credit: string;
  sourceUrl?: string;
  license?: { name: string; url: string };
  modified?: string;
  position?: string;
};

export type Item = { name: string; why: string };

export type Race = {
  slug: string;
  name: string; // descriptive name (no sponsor needed)
  short: string; // short label for cards and menus
  sport: Sport;
  major?: boolean; // Abbott World Marathon Major
  country: string;
  cc: string; // ISO 3166-1 alpha-2, lower case (flag-icons file name)
  city: string;
  region: RegionKey;
  date?: string; // ISO date of the main race day (next edition)
  endDate?: string; // last day for multi-day events
  dateNote?: string; // shown next to the date
  dateStatus: DateStatus;
  distance: string;
  field?: string;
  officialUrl: string;
  intro: string;
  entry: string[];
  start: string;
  finish: string;
  airport: string; // must contain "(IATA)" for the flights deep link
  gettingThere: string[];
  stay: Item[]; // where to stay near the start / expo
  raceWeekend: Item[]; // expo, bib pickup, start transport, bag drop
  seeDo: Item[]; // before / after, recovery
  dayTrips: Item[];
  eat: Item[]; // carb-loading & recovery meals
  weather: string;
  goodToKnow?: string[];
  hotelSearch: string; // Booking.com search text for "hotels near the start"
  photo?: Photo;
  verified?: boolean;
};
