import Link from "next/link";
import type { Metadata } from "next";
import Counter from "@/components/Counter";
import { Light, Stations, UnitSigns } from "@/components/Stand";
import { EnquiryBand, TbcBar } from "@/components/ui";
import { certificateMarks, fabrics, photos, site, units, yarns } from "@/content/data";

export const metadata: Metadata = {
  title: { absolute: site.homeTitle },
  description: site.homeDescription,
  alternates: { canonical: "/" },
};

const shelf = [
  { group: fabrics.knitting, yarn: yarns[0] },
  { group: fabrics.weaving, yarn: yarns[1] },
];

export default function Home() {
  return (
    <>
      {/* The stand: the wall, the lightbox, and the counter in front of them */}
      <section className="wall wall--joints stand-hero" aria-labelledby="hero-title">
        <div className="wrap">
          <div className="stand-hero__grid">
            <div className="stand-hero__copy">
              <h1 id="hero-title" className="t-hero">
                Cotton yarn, without the fuzz.
              </h1>
              <p className="t-lead">
                Veola is combed, compact-spun cotton from contamination-controlled, traceable
                fibre. Fewer loose fibres means fewer breaks on the machine and a cleaner fabric.
              </p>
              <p className="stand-hero__small">
                An Indorama product. Spun in Indonesia, Uzbekistan and Turkey.
              </p>
            </div>
            <Light
              img={photos.spindles}
              className="stand-hero__photo"
              sizes="(min-width: 900px) 55vw, 100vw"
              priority
            />
          </div>
          <Counter lift />
        </div>
      </section>

      {/* The back wall: bale to cone */}
      <section className="wall wall-pad" aria-labelledby="process-title">
        <div className="wrap">
          <div className="wall-head">
            <h2 id="process-title" className="t-stand">
              From bale to cone, every stage removes something.
            </h2>
            <Link href="/quality-traceability" className="text-link">
              How each stage is controlled
            </Link>
          </div>
          <Stations />
        </div>
      </section>

      {/* The shelf: what buyers make */}
      <section className="floor wall-pad" aria-labelledby="range-title">
        <div className="wrap">
          <div className="wall-head">
            <h2 id="range-title" className="t-stand">
              Made for what you make
            </h2>
            <Link href="/yarns" className="text-link">
              View all yarns
            </Link>
          </div>
          <div className="shelf">
            <Light
              img={photos.conesStack}
              className="shelf__photo"
              sizes="(min-width: 1200px) 1200px, 100vw"
            />
            <p className="plate">
              <span>Cones at the Indonesia unit, Purwakarta</span>
            </p>
            <div className="shelf__cards">
              {shelf.map(({ group, yarn }) => (
                <article key={group.label} className="plinth__card">
                  <h3 className="sr-only">{group.label}</h3>
                  <ul className="plinth__fabrics">
                    {group.items.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <p className="plinth__yarn">{yarn.line}</p>
                  <Link href={`/yarns/${yarn.slug}`}>{yarn.name}</Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hanging signs: three units, west to east */}
      <section className="wall wall-pad" aria-labelledby="units-title">
        <div className="wrap">
          <div className="wall-head">
            <div>
              <h2 id="units-title" className="t-stand">
                Three units, one standard
              </h2>
              <p className="mt-8">West to east, from Thrace to Java.</p>
            </div>
            <Link href="/manufacturing" className="text-link">
              About the units
            </Link>
          </div>
          <UnitSigns units={units} />
        </div>
      </section>

      {/* The certificate wall */}
      <section className="floor wall-pad" aria-labelledby="cert-title">
        <div className="wrap cert-wall">
          <div className="cert-wall__photo-wrap">
            <Light
              img={photos.labTester}
              className="cert-wall__photo"
              sizes="(min-width: 1200px) 568px, (min-width: 900px) 46vw, 100vw"
            />
            <p className="plate">
              <span>Quality laboratory, Indonesia unit, Purwakarta</span>
            </p>
          </div>
          <div className="cert-wall__list">
            <h2 id="cert-title" className="t-stand">
              Certificates
            </h2>
            <p className="mt-8 t-slate">Held by each unit, with validity dates.</p>
            {certificateMarks ? (
              <ul className="cert-rows">
                {certificateMarks.map((c) => (
                  <li key={c.name}>
                    <a href={c.href}>{c.name}</a>
                    <span>Valid until {c.validUntil}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="cert-rows" aria-label="Certificates, to be supplied by Indorama">
                {units.map((u) => (
                  <li key={u.slug}>
                    <span>{u.country} unit</span>
                    <span className="t-small t-slate">
                      Certificates and validity dates to be confirmed by Indorama
                    </span>
                  </li>
                ))}
                <li>
                  <span>Veola yarns</span>
                  <TbcBar width={120} />
                </li>
              </ul>
            )}
            <p className="mt-16">
              <Link href="/resources" className="text-link">
                Certificate library
              </Link>
            </p>
          </div>
        </div>
      </section>

      <EnquiryBand />
    </>
  );
}
