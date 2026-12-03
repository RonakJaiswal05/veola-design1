import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Strand from "@/components/Strand";
import ProcessLine from "@/components/ProcessLine";
import { EnquiryBand } from "@/components/ui";
import { certificateMarks, fabrics, site, units } from "@/content/data";

export const metadata: Metadata = {
  title: { absolute: site.homeTitle },
  description: site.homeDescription,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      {/* 1. The strand: the whole idea in one viewport */}
      <section className="strand-hero" aria-labelledby="hero-title">
        <div className="wrap strand-hero__labels" aria-hidden="true">
          <p className="strand-hero__label strand-hero__label--ring">
            <span className="long">Conventional ring yarn</span>
            <span className="short">Ring yarn</span>
          </p>
          <p className="strand-hero__label strand-hero__label--compact">
            <span className="long">Veola compact yarn</span>
            <span className="short">Veola compact</span>
          </p>
        </div>
        <div className="strand">
          <Strand variant="hero" settle />
        </div>
        <p className="sr-only">
          Illustration: one cotton yarn strand. On the left, conventional ring yarn, grey with loose
          fibres standing out from its core. On the right, Veola compact yarn, clean and tight.
        </p>
        <div className="wrap strand-hero__body">
          <p className="strand-hero__caption">
            Loose fibres stand out from the core of ordinary ring yarn. They shed, break and pill.
            Compact spinning binds them in.
          </p>
          <div className="strand-hero__main">
            <h1 id="hero-title" className="t-hero">
              Cotton yarn, without the fuzz.
            </h1>
            <p className="t-lead">
              Veola is combed, compact-spun cotton from contamination-controlled, traceable fibre.
              Fewer loose fibres means fewer breaks on the machine and a cleaner fabric.
            </p>
            <div className="btn-row btn-row--stack">
              <Link href="/enquire" className="btn btn--primary">
                {site.primaryCta}
              </Link>
              <Link href="/yarns" className="btn btn--secondary">
                {site.secondaryCta}
              </Link>
            </div>
            <p className="strand-hero__small">
              An Indorama product. Spun in Indonesia, Uzbekistan and Turkey.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Bale to cone */}
      <section className="section section--tint" aria-labelledby="process-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="process-title" className="t-h1" style={{ maxWidth: "20em" }}>
              From bale to cone, every stage removes something.
            </h2>
            <Link href="/quality-traceability" className="text-link">
              How each stage is controlled
            </Link>
          </div>
          <ProcessLine layout="row" />
        </div>
      </section>

      {/* 3. Range, as the fabrics buyers make */}
      <section className="section" aria-labelledby="range-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="range-title" className="t-h1">
              Made for what you make
            </h2>
            <Link href="/yarns" className="text-link">
              View all yarns
            </Link>
          </div>
          <div className="range">
            {[fabrics.knitting, fabrics.weaving].map((g) => (
              <div className="range__col" key={g.label}>
                <h3 className="t-label">{g.label}</h3>
                <ul className="range__fabrics">
                  {g.items.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link href={g.href} className="text-link">
                  {g.linkLabel}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Units, west to east */}
      <section className="section section--alt" aria-labelledby="units-title">
        <div className="wrap">
          <h2 id="units-title" className="t-h1">
            Three units, one standard
          </h2>
          <p className="mt-8 t-slate">West to east, from Thrace to Java.</p>
          <ol className="units">
            {units.map((u) => (
              <li key={u.slug} className="unit-col">
                <div className="unit-col__photo">
                  <Image
                    src={u.photo.src}
                    alt={u.photo.alt}
                    width={u.photo.width}
                    height={u.photo.height}
                    sizes="(min-width: 1200px) 384px, (min-width: 768px) 31vw, 100vw"
                  />
                </div>
                <div className="unit-col__body">
                  <h3 className="t-h3">{u.country}</h3>
                  <p>{u.city}</p>
                  <Link href={`/manufacturing/${u.slug}`}>Visit the unit</Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Certificates */}
      <section className="cert-strip" aria-labelledby="cert-title">
        <div className="wrap cert-strip__inner">
          <div>
            <h2 id="cert-title" className="t-h3">
              Certificates
            </h2>
            <p className="t-slate">
              Held by each unit, with validity dates.
            </p>
            <Link href="/resources" className="text-link">
              Certificate library
            </Link>
          </div>
          {certificateMarks ? (
            <ul className="cert-strip__slots">
              {certificateMarks.map((c) => (
                <li key={c.name} className="cert-slot">
                  <a href={c.href}>{c.name}</a>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="cert-strip__slots" aria-label="Certificate marks, to be supplied">
              {[1, 2, 3, 4, 5].map((n) => (
                <li key={n} className="cert-slot">
                  Certificate mark to be supplied
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 6. Enquiry */}
      <EnquiryBand />
    </>
  );
}
