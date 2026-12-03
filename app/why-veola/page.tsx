import type { Metadata } from "next";
import Link from "next/link";
import Strand from "@/components/Strand";
import { CompactDiagram, RingDiagram } from "@/components/SpinningDiagram";
import { Light } from "@/components/Stand";
import { Breadcrumb, EnquiryBand, PageHead, Tbc } from "@/components/ui";
import { benefits, photos } from "@/content/data";

export const metadata: Metadata = {
  title: "Why compact yarn runs better",
  description:
    "Compact spinning condenses cotton fibres before twist, so they are bound into the core. What that means in knitting, weaving and wet processing.",
  alternates: { canonical: "/why-veola" },
};

export default function WhyVeolaPage() {
  return (
    <>
      <div className="wall wall--joints">
        <Breadcrumb items={[{ label: "Why Veola" }]} />
        <PageHead
          title="Why compact yarn runs better"
          intro="In conventional ring spinning, the edge fibres escape the twist and stick out of the yarn. Compact spinning condenses the fibres before they are twisted, so they are bound into the core."
        />
        <div className="wrap">
          <Light
            img={photos.draftingArms}
            className="wide-light"
            sizes="(min-width: 1200px) 1200px, 100vw"
            priority
          />
          <p className="plate">
            <span>Drafting arms on a spinning frame, Indonesia unit, Purwakarta</span>
          </p>
        </div>
      </div>

      <section className="wall wall-pad" aria-labelledby="compare-title">
        <div className="wrap">
          <div className="wall-head">
            <h2 id="compare-title" className="t-stand">
              The same cotton, two yarns
            </h2>
          </div>
          <div className="compare">
            <figure className="compare__item">
              <figcaption>
                <h3>Conventional ring yarn</h3>
                <p>More protruding fibres, more hairiness.</p>
              </figcaption>
              <div className="compare__fig">
                <Strand variant="ring" />
              </div>
            </figure>
            <figure className="compare__item compare__item--veola">
              <figcaption>
                <h3>Veola compact yarn</h3>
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

      <section className="floor wall-pad" aria-labelledby="how-title">
        <div className="wrap">
          <div className="wall-head">
            <div>
              <h2 id="how-title" className="t-stand">
                Where the difference is made
              </h2>
              <p className="mt-16">
                The fibres leave the drafting rollers as a flat ribbon and are twisted into yarn. In
                ring spinning the ribbon is twisted while it is still wide. In compact spinning it
                is condensed first.
              </p>
            </div>
          </div>
          <div className="compare">
            <figure className="compare__item diagram">
              <h3>Ring spinning</h3>
              <RingDiagram />
            </figure>
            <figure className="compare__item compare__item--veola diagram">
              <h3>Compact spinning</h3>
              <CompactDiagram />
            </figure>
          </div>
        </div>
      </section>

      <section className="wall wall--joints wall-pad" aria-labelledby="benefits-title">
        <div className="wrap">
          <div className="wall-head">
            <h2 id="benefits-title" className="t-stand">
              What it changes in your mill
            </h2>
            <Link href="/yarns" className="text-link">
              Explore the yarns
            </Link>
          </div>
          <div className="panels">
            {benefits.map((b) => (
              <div key={b.heading} className="panel">
                <h3>{b.heading}</h3>
                <p>{b.text}</p>
                <p className="mt-16">
                  <Tbc label="Measured outcome to come from Indorama’s test data" />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
