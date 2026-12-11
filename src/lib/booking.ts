// =====================================================
// BOOKING / AFFILIATE LINKS — every outbound booking link
// on T-CRAZE is built here.
//
// TODO when T-CRAZE has its own Travelpayouts project:
//  - replace the partnerLinks below (still the T-RAZ ones, marker 611836)
//  - replace kiwiAffil with the T-CRAZE Kiwi.com deep link
//  - add the Drive script to src/app/layout.tsx
// =====================================================

export const affiliateIds = {
  bookingAid: "", // Booking.com "aid" — not approved yet (Stay22 converts hotel links meanwhile)
  getYourGuidePartnerId: "4TZE0AU", // shared across the sister sites
  awinPublisherId: "3183487",
};

function withParam(url: string, key: string, value: string) {
  if (!value) return url;
  const u = new URL(url);
  u.searchParams.set(key, value);
  return u.toString();
}

// Hotel search. The Stay22 "Let Me Allez" script in the layout turns
// Booking.com links into Stay22 affiliate links.
export function hotelsLink(place: string) {
  const url = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(place)}`;
  return withParam(url, "aid", affiliateIds.bookingAid);
}

export function toursLink(place: string) {
  const url = `https://www.getyourguide.com/s/?q=${encodeURIComponent(place)}`;
  return withParam(url, "partner_id", affiliateIds.getYourGuidePartnerId);
}

// Awin deep link for an approved advertiser.
export function awinLink(advertiserId: string, destination: string) {
  return `https://www.awin1.com/cread.php?awinmid=${advertiserId}&awinaffid=${affiliateIds.awinPublisherId}&ued=${encodeURIComponent(destination)}`;
}

// Travelpayouts partner short links. STILL THE T-RAZ LINKS (marker 611836)
// until T-CRAZE is added as its own Travelpayouts project.
export const partnerLinks = {
  esimAiralo: "https://airalo.tpx.lu/dYmAmVqK",
  esimYesim: "https://yesim.tpx.lu/nasOmG5c",
  esimSaily: "https://saily.tpx.lu/87sNoMgE",
  toursKlook: "https://klook.tpx.lu/UconrX41",
  flightsKiwi: "https://kiwi.tpx.lu/xX2gVTpj",
  carHireQeeq: "https://qeeq.tpx.lu/4OHzNA0X",
  transfersWelcomePickups: "https://tpx.lu/9DhrSiyn",
  transfersKiwitaxi: "https://kiwitaxi.tpx.lu/foEv2sw8",
  cityPassGoCity: "https://gocity.tpx.lu/RMB4VC7F",
};

// Kiwi.com deep link to the race airport. No departure airport is set,
// so Kiwi.com fills in the visitor's nearest airport (global audience).
// TODO: replace with the T-CRAZE affilid from Travelpayouts.
const kiwiAffil = "affilid=travelpayoutsdeeplink_www.t-raz.co.za_ff3a9cfe222d4ce28e5efaa91-817130&sub1=ff3a9cfe222d4ce28e5efaa91-817130";
export function flightsTo(airport?: string) {
  const code = airport?.match(/\(([A-Z]{3})\)/)?.[1];
  if (!code) return partnerLinks.flightsKiwi;
  return `https://www.kiwi.com/deep?${kiwiAffil}&lang=en&to=${code}`;
}

// Cities where Go City sells a sightseeing pass.
export const goCityCities = ["London", "Paris", "New York", "Chicago", "Boston", "Barcelona", "Rome", "Amsterdam", "Berlin", "Dublin", "Sydney", "Honolulu"];

export function mapsLink(place: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}
