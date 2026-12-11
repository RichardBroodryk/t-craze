import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";
import MainNav from "@/components/MainNav";
import "./globals.css";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    siteName: `${site.name} — ${site.longName}`,
    type: "website",
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} — ${site.longName}` }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#0b1830" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: `${site.name} — ${site.longName}`,
            alternateName: site.name,
            url: `${site.url}/`,
            sameAs: [site.tiktokUrl],
            description: site.description,
            inLanguage: "en",
          }}
        />
        <header className="site-header">
          <div className="container">
            <Link href="/" className="brand" aria-label="T-CRAZE home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/tcraze-mark.webp" alt="" width={76} height={38} className="brand-logo" />
              <span className="brand-mark">T-CRAZE</span>
              <span className="brand-sub">{site.longName}</span>
            </Link>
            <MainNav />
          </div>
        </header>

        <main>{children}</main>

        {/* Stay22 "Let Me Allez": turns hotel links (Booking.com etc.) into
            Stay22 affiliate links. Same lmaID as the sister sites.
            TODO: add the T-CRAZE Travelpayouts Drive script once the project exists. */}
        <Script id="stay22-lma" strategy="afterInteractive">
          {`window.Stay22 = window.Stay22 || {}; window.Stay22.params = { lmaID: "6b1a6bb610219dc3b9ab3be7" };`}
        </Script>
        <Script id="stay22-lma-src" src="https://lma.stay22.com/letmeallez.js" strategy="afterInteractive" />

        <footer className="site-footer">
          <div className="container footer-grid">
            <div>
              <h4>T-CRAZE</h4>
              <p>{site.tagline}</p>
              <p>
                Sister sites: <a href={site.trazUrl}>T-RAZ</a> (rugby) · <a href={site.tcazUrl}>T-CAZ</a> (cricket)
              </p>
            </div>
            <div>
              <h4>Independent guide</h4>
              <p>
                T-CRAZE is an independent travel guide. It is not affiliated
                with, or endorsed by, any race, organiser, series or
                governing body. Race names are used only to describe the
                events covered.
              </p>
            </div>
            <div>
              <h4>Good to know</h4>
              <p>
                <Link href="/about/">About, privacy &amp; affiliate links</Link>
              </p>
              <p>
                Follow us on{" "}
                <a href={site.tiktokUrl} target="_blank" rel="noopener me">TikTok</a>
              </p>
              <p>© {new Date().getFullYear()} The Rugby Anthem Zone (Pty) Ltd</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
