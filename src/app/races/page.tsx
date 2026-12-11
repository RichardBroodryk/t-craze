import type { Metadata } from "next";
import { hubs, racesInHub } from "@/data/races";
import RaceCard from "@/components/RaceCard";

export const metadata: Metadata = {
  alternates: { canonical: "/races/" },
  title: "All race travel guides",
  description: "Every race in the T-CRAZE guide: marathons, ultras, cycling, mountain biking, triathlon and open-water swims around the world.",
};

export default function RacesPage() {
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <h1>All race travel guides</h1>
          <p className="lead">One page per race: where to stay near the start, getting there, race-weekend logistics, food and recovery days.</p>
        </div>
      </section>
      {hubs.map((h) => (
        <section key={h.slug} style={{ paddingBottom: 0 }}>
          <div className="container">
            <h2 className="section-title">{h.icon} {h.label}</h2>
            <div className="grid">
              {racesInHub(h).map((r) => <RaceCard key={r.slug} r={r} />)}
            </div>
          </div>
        </section>
      ))}
      <section />
    </>
  );
}
