import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dateLabel, getRace, hubFor, races, regions, sportLabel, statusLabel, sortByDate } from "@/data/races";
import type { Item } from "@/data/types";
import { mapsLink, partnerLinks, toursLink } from "@/lib/booking";
import BookBox from "@/components/BookBox";
import DraftNotice from "@/components/DraftNotice";
import JsonLd from "@/components/JsonLd";
import Flag from "@/components/Flag";
import RaceCard from "@/components/RaceCard";
import { heroStyle, PhotoCredit } from "@/components/HeroPhoto";
import { site } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return races.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getRace(slug);
  if (!r) return {};
  const year = r.date ? r.date.slice(0, 4) + " " : "";
  return {
    alternates: { canonical: `/races/${r.slug}/` },
    title: `${r.name} ${year}travel guide: where to stay, getting to the start`,
    description: `Travelling to the ${r.name}${r.date ? ` (${dateLabel(r)})` : ""}? Where to stay near the start, getting there from ${r.airport.split(/[;,(]/)[0].trim()}, the expo, race morning, carb-loading and recovery days in ${r.city}.`,
  };
}

function List({ items, place }: { items: Item[]; place?: string }) {
  return (
    <ul className="list">
      {items.map((i) => (
        <li key={i.name}>
          <strong>
            {place ? (
              <a href={mapsLink(`${i.name}, ${place}`)} target="_blank" rel="noopener">{i.name}</a>
            ) : (
              i.name
            )}
          </strong>
          <span>{i.why}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function RacePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const r = getRace(slug);
  if (!r) notFound();
  const hub = hubFor(r.sport);
  const region = regions.find((g) => g.slug === r.region)!;
  const place = `${r.city}, ${r.country}`;
  const related = sortByDate(races.filter((x) => x.slug !== r.slug && (x.region === r.region || x.sport === r.sport))).slice(0, 3);

  return (
    <>
      {r.date && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "SportsEvent",
            name: r.name,
            sport: sportLabel[r.sport],
            startDate: r.date,
            ...(r.endDate ? { endDate: r.endDate } : {}),
            eventStatus: "https://schema.org/EventScheduled",
            location: { "@type": "Place", name: r.start, address: { "@type": "PostalAddress", addressLocality: r.city, addressCountry: r.cc.toUpperCase() } },
            url: `${site.url}/races/${r.slug}/`,
          }}
        />
      )}
      <section className="hero compact" style={heroStyle(r.photo)}>
        <div className="container">
          <div className="breadcrumb">
            <Link href={`/sport/${hub.slug}/`}>{hub.label}</Link> › <Link href={`/regions/${region.slug}/`}>{region.label}</Link> › {r.short}
          </div>
          <h1>{r.name}</h1>
          <p className="tagline">Race travel guide</p>
          <p className="lead">{r.intro}</p>
          <div className="info-row">
            <span className="pill"><Flag cc={r.cc} size={14} /> {r.country}</span>
            <span className="pill">📅 {dateLabel(r)}</span>
            <span className="pill">{sportLabel[r.sport]}{r.major ? " · World Marathon Major" : ""}</span>
            <span className="pill">{r.distance}</span>
          </div>
          <div className="btn-row" style={{ marginTop: 18 }}>
            <a className="btn btn-gold" href="#plan">Plan your trip</a>
            <a className="btn btn-ghost" href={r.officialUrl} target="_blank" rel="noopener">Official race site ↗</a>
          </div>
          <PhotoCredit photo={r.photo} />
        </div>
      </section>

      <section>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Race date &amp; entry</h2>
            <ul className="list">
              <li>
                <strong>{dateLabel(r)}</strong>
                <span>
                  {r.dateNote ? `${r.dateNote}. ` : ""}
                  {statusLabel(r)}.
                </span>
              </li>
              {r.field && <li><strong>Field</strong><span>{r.field}</span></li>}
              {r.entry.map((e) => (
                <li key={e}><span>{e}</span></li>
              ))}
              <li>
                <a href={r.officialUrl} target="_blank" rel="noopener">Check entry details on the official site ↗</a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="section-title">Start &amp; finish</h2>
            <ul className="list">
              <li>
                <strong>Start</strong>
                <span>{r.start}</span>
              </li>
              <li>
                <strong>Finish</strong>
                <span>{r.finish}</span>
              </li>
              <li>
                <a href={mapsLink(`${r.start.split("(")[0]}, ${place}`)} target="_blank" rel="noopener">Start area in Google Maps →</a>
              </li>
            </ul>
            <h2 className="section-title" style={{ marginTop: 28 }}>Getting there</h2>
            <ul className="list">
              <li><strong>Nearest airport</strong><span>{r.airport}</span></li>
              {r.gettingThere.map((t) => (
                <li key={t}><span>{t}</span></li>
              ))}
              <li>
                <span className="inline-links">
                  <a href={partnerLinks.transfersWelcomePickups} target="_blank" rel="sponsored noopener">Book an airport transfer →</a>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Where to stay near the start</h2>
            <List items={r.stay} place={place} />
          </div>
          <div>
            <h2 className="section-title">Race-weekend logistics</h2>
            <List items={r.raceWeekend} />
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Before &amp; after: see and do</h2>
            <List items={r.seeDo} />
            <p style={{ marginTop: 12 }}>
              <a href={toursLink(r.city)} target="_blank" rel="sponsored noopener">Tours and activities in {r.city} (GetYourGuide) →</a>
            </p>
          </div>
          <div>
            <h2 className="section-title">Day trips &amp; recovery days</h2>
            <List items={r.dayTrips} />
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Where to eat (carb-loading &amp; recovery)</h2>
            <List items={r.eat} place={place} />
          </div>
          <div>
            <h2 className="section-title">Weather</h2>
            <ul className="list">
              <li><span>{r.weather}</span></li>
            </ul>
            {r.goodToKnow && (
              <>
                <h2 className="section-title" style={{ marginTop: 28 }}>Good to know</h2>
                <ul className="list">
                  {r.goodToKnow.map((t) => (
                    <li key={t}><span>{t}</span></li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <BookBox hotelSearch={r.hotelSearch} label={r.short} city={r.city} airport={r.airport} />
          {!r.verified && <DraftNotice />}
        </div>
      </section>

      {related.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="container">
            <h2 className="section-title">More races to travel for</h2>
            <div className="grid">
              {related.map((x) => (
                <RaceCard key={x.slug} r={x} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
