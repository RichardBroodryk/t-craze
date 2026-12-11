import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/about/" },
  title: "About T-CRAZE, privacy & affiliate links",
  description: "Who makes T-CRAZE, how the guide is funded, and how we handle your privacy.",
};

export default function AboutPage() {
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <span className="eyebrow">{site.longName}</span>
          <h1>About T-CRAZE</h1>
          <p className="tagline">{site.tagline}</p>
        </div>
      </section>
      <section>
        <div className="container prose">
          <h2>What T-CRAZE is</h2>
          <p>
            T-CRAZE (Travel Cycle Running Adventure Zone) is a free travel guide
            for people who travel to take part in races: marathons, ultras,
            cycling events, mountain-bike stage races, triathlons and open-water
            swims. Each race has one page with the practical details: where to
            stay near the start, how to get there on race morning, the expo,
            bag drop, where to eat and how to spend the recovery days.
          </p>
          <p>
            It is a sister site of <a href={site.trazUrl}>T-RAZ</a>, the rugby
            fan&apos;s travel guide, and <a href={site.tcazUrl}>T-CAZ</a>, the
            cricket fan&apos;s travel guide.
          </p>

          <h2>Independent</h2>
          <p>
            T-CRAZE is independent. It is not affiliated with, or endorsed by,
            any race, race organiser, the Abbott World Marathon Majors, IRONMAN,
            UTMB, the Tour de France or any other series, sponsor or governing
            body. Race names are used only to describe the events the guide
            covers. T-CRAZE does not use official race logos or emblems. For
            entries and official information, always use the official race site.
          </p>

          <h2>How the guide stays free (affiliate disclosure)</h2>
          <p>
            Some links on T-CRAZE — for example to hotels, flights, tours,
            airport transfers, car hire and eSIMs — are affiliate links. If you
            book through them, T-CRAZE may earn a small commission at no extra
            cost to you. These links are marked as sponsored. This never changes
            what we recommend. The affiliate networks we work with or have
            applied to include Travelpayouts, Stay22, GetYourGuide and Awin.
          </p>

          <h2>Privacy</h2>
          <p>
            T-CRAZE does not ask you to create an account and does not collect
            personal information such as your name or email address.
          </p>
          <p>
            To earn commission, T-CRAZE uses affiliate networks including
            Stay22 and Travelpayouts. Their scripts recognise links to booking
            partners (for example hotels) and may use cookies or similar
            technology so that a booking can be credited to T-CRAZE. When you
            follow a link to a booking partner, that partner&apos;s own privacy
            policy applies.
          </p>

          <h2>Credits</h2>
          <p>
            Race photos: Wikimedia Commons contributors, credited on each page
            with the author, licence and any changes. Photos supplied to us are
            credited &ldquo;Photo supplied to T-CRAZE&rdquo;. Flags:{" "}
            <a href="https://github.com/lipis/flag-icons" target="_blank" rel="noopener">flag-icons</a>{" "}
            (MIT licence) and{" "}
            <a href="https://github.com/jdecked/twemoji" target="_blank" rel="noopener">Twemoji</a> flag
            emoji (CC BY 4.0). The T-CRAZE logo is our own design.
          </p>

          <h2>Contact</h2>
          <p>
            Questions, corrections or partnership enquiries:{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>. This one address
            is shared by T-CRAZE and its sister sites T-RAZ and T-CAZ.
          </p>
          <p>
            Follow us on TikTok:{" "}
            <a href={site.tiktokUrl} target="_blank" rel="noopener me">@raz69148</a>
          </p>
          <p>Site builder: RF Broodryk.</p>

          <h2>Accuracy</h2>
          <p>
            We check race dates against official announcements, but dates,
            entry rules, start venues, transport and visa rules change, and
            races are sometimes cancelled (for example because of weather).
            Please confirm with the official race site before you book travel,
            and choose free-cancellation bookings where you can.
          </p>
        </div>
      </section>
    </>
  );
}
