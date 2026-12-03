import type { Metadata } from "next";
import Link from "next/link";
import Strand from "@/components/Strand";
import { CompactDiagram, RingDiagram } from "@/components/SpinningDiagram";
import { Breadcrumb, EnquiryBand, PageHead, Tbc } from "@/components/ui";
import { benefits } from "@/content/data";

export const metadata: Metadata = {
  title: "Why compact yarn runs better",
  description:
    "Compact spinning condenses cotton fibres before twist, so they are bound into the core. What that means in knitting, weaving and wet processing.",
  alternates: { canonical: "/why-veola" },
};

export default function WhyVeolaPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Why Veola" }]} />
      <PageHead
        title="Why compact yarn runs better"
        intro="In conventional ring spinning, the edge fibres escape the twist and stick out of the yarn. Compact spinning condenses the fibres before they are twisted, so they are bound into the core."
      />

      <section className="section section--rule" aria-labelledby="compare-title" style={{ paddingTop: 48 }}>
        <div className="wrap">
          <h2 id="compare-title" className="sr-only">
            Conventional ring yarn and Veola compact yarn compared
          </h2>
          <div className="compare">
            <figure className="compare__panel">
              <figcaption>
                <span className="t-h2">Conventional ring yarn</span>
                <p>More protruding fibres, more hairiness.</p>
              </figcaption>
              <div className="compare__fig">
                <Strand variant="ring" />
              </div>
            </figure>
            <figure className="compare__panel">
              <figcaption>
                <span className="t-h2" style={{ color: "var(--veola-teal-deep)" }}>
                  Veola compact yarn
                </span>
                <p>Fibres bound in, smoother surface.</p>
              </figcaption>
              <div className="compare__fig">
                <Strand variant="compact" />
              </div>
            </figure>
          </div>
          <p className="t-small t-slate mt-16">
            Drawn illustrations. Macro photographs of both yarns, side by side, are to be supplied
            by Indorama.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" className="t-h1">
            Where the difference is made
          </h2>
          <p className="mt-16 measure t-slate">
            The fibres leave the drafting rollers as a flat ribbon and are twisted into yarn. In
            ring spinning the ribbon is twisted while it is still wide. In compact spinning it is
            condensed first.
          </p>
          <div className="compare mt-40">
            <figure className="diagram compare__panel">
              <span className="t-h3">Ring spinning</span>
              <RingDiagram />
            </figure>
            <figure className="diagram compare__panel">
              <span className="t-h3" style={{ color: "var(--veola-teal-deep)" }}>
                Compact spinning
              </span>
              <CompactDiagram />
            </figure>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="benefits-title">
        <div className="wrap">
          <h2 id="benefits-title" className="t-h1">
            What it changes in your mill
          </h2>
          <div className="def-rows mt-32">
            {benefits.map((b) => (
              <div key={b.heading}>
                <h3 className="t-h2">{b.heading}</h3>
                <div>
                  <p className="t-lead">{b.text}</p>
                  <p className="mt-8">
                    <Tbc label="Measured outcome to come from Indorama’s test data" />
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-32">
            <Link href="/yarns" className="text-link">
              Explore the yarns
            </Link>
          </p>
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
