import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRegion, regions, racesInRegion } from "@/data/races";
import RaceCard from "@/components/RaceCard";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return regions.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getRegion(slug);
  if (!g) return {};
  return { alternates: { canonical: `/regions/${g.slug}/` }, title: `Races in ${g.label}: travel guides`, description: g.intro };
}

export default async function RegionPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const g = getRegion(slug);
  if (!g) notFound();
  const list = racesInRegion(g.slug);
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <div className="breadcrumb"><Link href="/calendar/">Calendar</Link> › {g.label}</div>
          <h1>Races in {g.label}</h1>
          <p className="lead">{g.intro}</p>
        </div>
      </section>
      <section>
        <div className="container">
          <div className="grid">{list.map((r) => <RaceCard key={r.slug} r={r} />)}</div>
          <p style={{ marginTop: 20 }}>
            Other regions:{" "}
            {regions.filter((x) => x.slug !== g.slug).map((x, i) => (
              <span key={x.slug}>{i > 0 && " · "}<Link href={`/regions/${x.slug}/`}>{x.label}</Link></span>
            ))}
          </p>
        </div>
      </section>
    </>
  );
}
