import type { Metadata } from "next";
import Link from "next/link";
import { CompactDiagram, RingDiagram } from "@/components/SpinningDiagram";
import { ChapterHead, Plate } from "@/components/Report";
import RunningHead from "@/components/RunningHead";
import { YarnMacroStill } from "@/components/YarnMacro";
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
      <RunningHead title="Why compact yarn runs better" />
      <Breadcrumb items={[{ label: "Why Veola" }]} />
      <PageHead
        title="Why compact yarn runs better"
        intro="In conventional ring spinning, the edge fibres escape the twist and stick out of the yarn. Compact spinning condenses the fibres before they are twisted, so they are bound into the core."
      />
      <div className="wrap lead-plate">
        <Plate
          fig={1}
          img={photos.draftingArms}
          caption="Drafting arms on a spinning frame, Indonesia unit, Purwakarta."
          className="lead-plate__plate"
          sizes="(min-width: 1200px) 1200px, 100vw"
          priority
        />
      </div>

      <section
        id="fig-2"
        className="macro macro--still on-dark"
        aria-labelledby="macro-title"
        data-chapter="Fig. 2, the same cotton, two yarns"
      >
        <YarnMacroStill fig={2} link={false} />
      </section>

      <section className="chapter" aria-labelledby="how-title" data-chapter="Where the difference is made">
        <div className="wrap">
          <ChapterHead
            id="how-title"
            title="Where the difference is made"
            intro="The fibres leave the drafting rollers as a flat ribbon and are twisted into yarn. In ring spinning the ribbon is twisted while it is still wide. In compact spinning it is condensed first."
          />
          <div className="diagrams">
            <figure className="diagram" id="fig-3a">
              <div className="diagram__box">
                <RingDiagram />
              </div>
              <figcaption className="plate__cap">
                <a href="#fig-3a" className="plate__fig">
                  Fig. 3a
                </a>{" "}
                Ring spinning: the ribbon is twisted while it is still wide.
              </figcaption>
            </figure>
            <figure className="diagram" id="fig-3b">
              <div className="diagram__box">
                <CompactDiagram />
              </div>
              <figcaption className="plate__cap">
                <a href="#fig-3b" className="plate__fig">
                  Fig. 3b
                </a>{" "}
                Compact spinning: the ribbon is condensed first.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section
        className="chapter chapter--alt"
        aria-labelledby="benefits-title"
        data-chapter="What it changes in your mill"
      >
        <div className="wrap">
          <ChapterHead
            id="benefits-title"
            title="What it changes in your mill"
            link={{ href: "/yarns", label: "Explore the yarns" }}
          />
          <dl className="rows rows--big">
            {benefits.map((b) => (
              <div key={b.heading}>
                <dt className="rows__k">{b.heading}</dt>
                <dd className="rows__v">
                  <p className="t-lead">{b.text}</p>
                  <p>
                    <Tbc label="Measured outcome to come from Indorama’s test data" />
                  </p>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-32">
            <Link href="/quality-traceability" className="text-link">
              How each stage is controlled
            </Link>
          </p>
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
