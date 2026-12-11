import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero compact">
      <div className="container">
        <h1>Off the map</h1>
        <p className="lead">That page isn&apos;t in the guide (yet).</p>
        <Link className="btn btn-gold" href="/">Back to T-CRAZE</Link>
      </div>
    </section>
  );
}
