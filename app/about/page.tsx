import type { Metadata } from "next";
import { ChapterHead, Plate } from "@/components/Report";
import RunningHead from "@/components/RunningHead";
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
      <RunningHead title="About Veola" />
      <Breadcrumb items={[{ label: "About" }]} />
      <PageHead title="Veola, an Indorama product" />

      <section className="chapter chapter--tight" aria-labelledby="name-h" data-chapter="The name">
        <div className="wrap">
          <ChapterHead id="name-h" title="The name" />
          <div className="spread">
            <p className="t-lead measure">
              Veola takes its name from the violet, Viola, and from the viola, the string
              instrument. Its job is to bring harmony to the fabric.
            </p>
            <dl className="name-defs">
              <div>
                <dt>Viola</dt>
                <dd>The violet. The flower at the top of the Veola &ldquo;V&rdquo;.</dd>
              </div>
              <div>
                <dt>viola</dt>
                <dd>The string instrument, and the harmony Veola brings to the fabric.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="chapter chapter--alt" aria-labelledby="indorama-h" data-chapter="Indorama">
        <div className="wrap">
          <ChapterHead id="indorama-h" title="Indorama" />
          <div className="lead-plate">
            <Plate
              fig={1}
              img={photos.headOffice}
              caption="Office building, Indonesia unit, Purwakarta."
              sizes="(min-width: 1200px) 1200px, 100vw"
            />
          </div>
          <div className="spread">
            <div className="spread__text">
              <p className="t-lead measure">
                Spun yarn is Indorama’s first business, started in 1975. Today Indorama is a global
                materials group: essential materials, better lives.
              </p>
              <p>
                <a className="link-indorama text-link" href={site.indoramaUrl} rel="noopener">
                  Visit indorama.com
                </a>
              </p>
            </div>
            <div>
              <p className="table-cap" id="milestones-h">
                <b>Table 1</b> Milestones
              </p>
              <ol className="rows rows--years" aria-labelledby="milestones-h">
                {timeline.map((t) => (
                  <li key={t.year}>
                    <span className="rows__k">{t.year}</span>
                    <span>{t.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="chapter" aria-labelledby="news-h" data-chapter="News and trade fairs">
        <div className="wrap">
          <ChapterHead id="news-h" title="News and trade fairs" />
          {newsItems ? (
            <ul className="rows">
              {newsItems.map((n) => (
                <li key={n.href}>
                  <span className="t-slate">{n.date}</span>
                  <a href={n.href}>{n.title}</a>
                </li>
              ))}
            </ul>
          ) : (
            <>
              <ul className="rows" aria-label="News, to be supplied">
                {[1, 2, 3].map((n) => (
                  <li key={n} className="news-row">
                    <span className="tbc-bar" style={{ ["--bar" as string]: "88px" }} aria-hidden="true" />
                    <span
                      className="tbc-bar"
                      style={{ ["--bar" as string]: `${260 + n * 40}px` }}
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ul>
              <p className="mt-16">
                <Tbc label="News and the trade-fair calendar to be supplied by Indorama" />
              </p>
            </>
          )}
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
