import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getHub, hubs, racesInHub } from "@/data/races";
import RaceCard from "@/components/RaceCard";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return hubs.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const h = getHub(slug);
  if (!h) return {};
  return { alternates: { canonical: `/sport/${h.slug}/` }, title: h.title, description: h.intro };
}

export default async function HubPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const h = getHub(slug);
  if (!h) notFound();
  const list = racesInHub(h);
  const majors = list.filter((r) => r.major);
  const others = list.filter((r) => !r.major);
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <div className="breadcrumb"><Link href="/races/">All races</Link> › {h.label}</div>
          <h1>{h.icon} {h.title}</h1>
          <p className="lead">{h.intro}</p>
        </div>
      </section>
      {majors.length > 0 && (
        <section>
          <div className="container">
            <h2 className="section-title">World Marathon Majors</h2>
            <div className="grid">{majors.map((r) => <RaceCard key={r.slug} r={r} />)}</div>
          </div>
        </section>
      )}
      <section id="more" style={majors.length ? { paddingTop: 0 } : undefined}>
        <div className="container">
          {majors.length > 0 && <h2 className="section-title">More marathons</h2>}
          <div className="grid">{others.map((r) => <RaceCard key={r.slug} r={r} />)}</div>
          <p className="fine" style={{ marginTop: 16 }}>Sorted by date of the next edition. Dates marked &ldquo;expected&rdquo; are the usual weekend, not yet confirmed by the organiser.</p>
        </div>
      </section>
    </>
  );
}
