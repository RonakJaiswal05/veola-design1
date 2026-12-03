import type { Metadata } from "next";
import { Light } from "@/components/Stand";
import { Breadcrumb, EnquiryBand, PageHead, Tbc } from "@/components/ui";
import { newsItems, photos, site } from "@/content/data";

export const metadata: Metadata = {
  title: "About Veola",
  description:
    "Veola, an Indorama product: the name, the yarn, and Indorama, whose first business, started in 1975, was spun yarn.",
  alternates: { canonical: "/about" },
};

const timeline = [
  { year: "1975", text: "Spun yarn becomes Indorama’s first business" },
  { year: "2008", text: "First Veola compact cotton plant, Purwakarta, West Java" },
  { year: "2016", text: "Second Veola plant, Indonesia" },
];

export default function AboutPage() {
  return (
    <>
      <div className="wall wall--joints">
        <Breadcrumb items={[{ label: "About" }]} />
        <PageHead title="Veola, an Indorama product" />
      </div>

      <section className="wall wall-pad" aria-labelledby="name-h" style={{ paddingTop: 16 }}>
        <div className="wrap split-light">
          <div>
            <h2 id="name-h" className="t-stand">
              The name
            </h2>
            <p className="t-lead mt-16 measure">
              Veola takes its name from the violet, Viola, and from the viola, the string
              instrument. Its job is to bring harmony to the fabric.
            </p>
          </div>
          <dl className="name-defs">
            <div>
              <dt className="t-display t-violet">Viola</dt>
              <dd>The violet. The flower at the top of the Veola &ldquo;V&rdquo;.</dd>
            </div>
            <div>
              <dt className="t-display t-violet">viola</dt>
              <dd>The string instrument, and the harmony Veola brings to the fabric.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="floor wall-pad" aria-labelledby="indorama-h">
        <div className="wrap">
          <Light
            img={photos.headOffice}
            className="wide-light"
            sizes="(min-width: 1200px) 1200px, 100vw"
            priority
          />
          <p className="plate">
            <span>Office building, Indonesia unit, Purwakarta</span>
          </p>
        </div>
        <div className="wrap split-light mt-48">
          <div>
            <h2 id="indorama-h" className="t-stand">
              Indorama
            </h2>
            <p className="t-lead mt-16 measure">
              Spun yarn is Indorama’s first business, started in 1975. Today Indorama is a
              global materials group: essential materials, better lives.
            </p>
            <p className="mt-24">
              <a className="link-indorama text-link" href={site.indoramaUrl} rel="noopener">
                Visit indorama.com
              </a>
            </p>
          </div>
          <ol className="timeline" aria-label="Milestones">
            {timeline.map((t) => (
              <li key={t.year}>
                <span className="timeline__year">{t.year}</span>
                <span className="timeline__text">{t.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wall wall-pad" aria-labelledby="news-h">
        <div className="wrap">
          <h2 id="news-h" className="t-stand">
            News and trade fairs
          </h2>
          {newsItems ? (
            <ul className="rule-list mt-24">
              {newsItems.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.title}</a> <span className="t-slate">{n.date}</span>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="rule-list mt-24" aria-label="News, to be supplied">
              {[1, 2, 3].map((n) => (
                <li key={n} className="news-row">
                  <span className="tbc-bar" style={{ ["--bar" as string]: "88px" }} aria-hidden="true" />
                  <span className="tbc-bar" style={{ ["--bar" as string]: `${260 + n * 40}px` }} aria-hidden="true" />
                </li>
              ))}
            </ul>
          )}
          {!newsItems ? (
            <p className="mt-16">
              <Tbc label="News and the trade-fair calendar to be supplied by Indorama" />
            </p>
          ) : null}
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
