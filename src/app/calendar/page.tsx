import type { Metadata } from "next";
import Link from "next/link";
import { byMonth, dateLabel, races, sportLabel } from "@/data/races";
import Flag from "@/components/Flag";

export const metadata: Metadata = {
  alternates: { canonical: "/calendar/" },
  title: "Race calendar 2027: marathons, ultras, cycling, triathlon",
  description: "Every race in the T-CRAZE guide by month, from the Midmar Mile and Tokyo to Comrades, UTMB, Berlin, Kona and Valencia.",
};

export default function CalendarPage() {
  const paused = races.filter((r) => !r.date);
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <h1>Race calendar</h1>
          <p className="lead">The next edition of every race in the guide, month by month. Book flights and hotels near the start as soon as your entry is confirmed.</p>
        </div>
      </section>
      <section>
        <div className="container">
          {byMonth().map((m) => (
            <div key={m.key} className="cal-month">
              <h2 className="section-title">{m.label}</h2>
              <ul className="list cal-list">
                {m.races.map((r) => (
                  <li key={r.slug}>
                    <strong>
                      <Link href={`/races/${r.slug}/`}><Flag cc={r.cc} size={14} /> {r.name}</Link>
                    </strong>
                    <span>
                      {dateLabel(r)} · {r.city} · {sportLabel[r.sport]}
                      {r.dateStatus === "expected" && <span className="status-chip">expected</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {paused.length > 0 && (
            <div className="cal-month">
              <h2 className="section-title">Paused / no date yet</h2>
              <ul className="list cal-list">
                {paused.map((r) => (
                  <li key={r.slug}>
                    <strong><Link href={`/races/${r.slug}/`}><Flag cc={r.cc} size={14} /> {r.name}</Link></strong>
                    <span>{r.dateNote}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="fine">&ldquo;Expected&rdquo; means the usual weekend, not yet confirmed by the organiser. Always check the official race site.</p>
        </div>
      </section>
    </>
  );
}
