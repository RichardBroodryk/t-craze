import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { hubs, races, racesInHub, regions, racesInRegion, sortByDate } from "@/data/races";
import RaceCard from "@/components/RaceCard";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = sortByDate(races.filter((r) => r.date && (r.endDate ?? r.date) >= today)).slice(0, 6);
  const majors = sortByDate(races.filter((r) => r.major));
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1 className="hero-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/tcraze-logo.webp" alt="T-CRAZE — Travel Cycle Running Adventure Zone" width={520} height={347} />
          </h1>
          <p className="tagline">{site.tagline}</p>
          <p className="lead">
            The travel guide for people who travel to race. Marathons, ultras,
            cycling, mountain biking, triathlon and open-water swims: where to
            stay near the start, how to reach a 5 a.m. start, the expo, bag
            drop, carb-loading and the best recovery days.
          </p>
          <div className="btn-row">
            <Link className="btn btn-gold" href="/calendar/">Race calendar</Link>
            <Link className="btn btn-ghost" href="/sport/marathons/">Marathon guides</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">Coming up</h2>
          <p className="section-intro">The next races in the guide. Hotels near the start go first — book early, with free cancellation.</p>
          <div className="grid">
            {upcoming.map((r) => <RaceCard key={r.slug} r={r} />)}
          </div>
          <p style={{ marginTop: 16 }}><Link className="btn btn-navy" href="/calendar/">Full race calendar</Link></p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Choose your sport</h2>
          <div className="grid">
            {hubs.map((h) => (
              <Link key={h.slug} href={`/sport/${h.slug}/`} className="card">
                <div className="meta">{racesInHub(h).length} race guides</div>
                <h3>{h.icon} {h.label}</h3>
                <p>{h.intro}</p>
                <div className="more">Open →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">The eight World Marathon Majors</h2>
          <p className="section-intro">
            Cape Town joins in 2027 as Africa&apos;s first Major — its first race as a Major is on 23 May 2027.
          </p>
          <div className="grid">
            {majors.map((r) => <RaceCard key={r.slug} r={r} />)}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Races by region</h2>
          <div className="grid">
            {regions.map((g) => (
              <Link key={g.slug} href={`/regions/${g.slug}/`} className="card">
                <div className="meta">{racesInRegion(g.slug).length} races</div>
                <h3>{g.label}</h3>
                <p>{g.intro}</p>
                <div className="more">Open →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
