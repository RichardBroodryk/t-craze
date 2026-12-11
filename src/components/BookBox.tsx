import { flightsTo, goCityCities, hotelsLink, partnerLinks, toursLink } from "@/lib/booking";

type Props = { hotelSearch: string; label: string; city: string; airport?: string; note?: string };

// "Plan your trip" box on every race page.
export default function BookBox({ hotelSearch, label, city, airport, note = "Hotels near the start sell out first on race weekend — book as soon as you have your entry (choose free cancellation)." }: Props) {
  const goCity = goCityCities.some((c) => city.includes(c));
  return (
    <div className="book-box" id="plan">
      <h3>Plan your {label} trip</h3>
      <p>{note}</p>
      <div className="btn-row">
        <a className="btn btn-gold" href={hotelsLink(hotelSearch)} target="_blank" rel="sponsored noopener">
          Hotels near the start
        </a>
        <a className="btn btn-ghost" href={flightsTo(airport)} target="_blank" rel="sponsored noopener">
          Flights to {city}
        </a>
        <a className="btn btn-ghost" href={toursLink(city)} target="_blank" rel="sponsored noopener">
          Tours &amp; recovery days
        </a>
        <a className="btn btn-ghost" href={partnerLinks.esimAiralo} target="_blank" rel="sponsored noopener">
          eSIM data
        </a>
      </div>
      <div className="more-links">
        <span>More for your trip:</span>
        <a href={partnerLinks.transfersWelcomePickups} target="_blank" rel="sponsored noopener">Airport transfer (Welcome Pickups)</a>
        <a href={partnerLinks.transfersKiwitaxi} target="_blank" rel="sponsored noopener">Transfers with room for a bike box (Kiwitaxi)</a>
        <a href={partnerLinks.carHireQeeq} target="_blank" rel="sponsored noopener">Car hire (QEEQ)</a>
        <a href={partnerLinks.toursKlook} target="_blank" rel="sponsored noopener">Tours &amp; deals (Klook)</a>
        <a href={partnerLinks.esimSaily} target="_blank" rel="sponsored noopener">Saily eSIM</a>
        <a href={partnerLinks.esimYesim} target="_blank" rel="sponsored noopener">Yesim eSIM</a>
        {goCity && (
          <a href={partnerLinks.cityPassGoCity} target="_blank" rel="sponsored noopener">City sightseeing pass (Go City)</a>
        )}
      </div>
      <p className="disclosure">
        Some links may earn T-CRAZE a small commission at no extra cost to you.
        It keeps the guide free.
      </p>
    </div>
  );
}
