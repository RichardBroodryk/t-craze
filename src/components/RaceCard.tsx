import Link from "next/link";
import type { Race } from "@/data/races";
import { dateLabel, sportLabel } from "@/data/races";
import Flag from "@/components/Flag";

export default function RaceCard({ r }: { r: Race }) {
  return (
    <Link href={`/races/${r.slug}/`} className="card race-card">
      {r.photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="race-card-img" src={r.photo.src} alt={r.photo.alt} width={400} height={225} loading="lazy" />
      )}
      <div className="meta">
        <Flag cc={r.cc} size={14} /> {r.city} · {sportLabel[r.sport]}{r.major ? " · Major" : ""}
      </div>
      <h3>{r.name}</h3>
      <p className="race-date">
        {dateLabel(r)}
        {r.dateStatus === "expected" && <span className="status-chip">expected</span>}
        {r.dateStatus === "paused" && <span className="status-chip">paused</span>}
      </p>
      <p>{r.distance}</p>
      <div className="more">Race travel guide →</div>
    </Link>
  );
}
