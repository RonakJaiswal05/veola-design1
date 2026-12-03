import type { Metadata } from "next";
import RunningHead from "@/components/RunningHead";
import { Breadcrumb, EnquiryBand, PageHead, Tbc } from "@/components/ui";
import { sustainabilityBlocks } from "@/content/data";

export const metadata: Metadata = {
  title: "Sustainability",
  description:
    "Measured, certified, published: Veola publishes only sustainability items it can measure or certify, each linked to its evidence.",
  alternates: { canonical: "/sustainability" },
};

export default function SustainabilityPage() {
  return (
    <>
      <RunningHead title="Sustainability" />
      <Breadcrumb items={[{ label: "Sustainability" }]} />
      <PageHead
        title="Measured, certified, published"
        intro="We only publish what we can measure or certify. Each item links to its evidence."
      />
      <section
        className="chapter chapter--tight"
        aria-label="Sustainability items"
        data-chapter="Evidence"
      >
        <div className="wrap">
          <dl className="rows rows--big">
            {sustainabilityBlocks.map((b) => (
              <div key={b.heading}>
                <dt className="rows__k">{b.heading}</dt>
                <dd className="rows__v">
                  {b.evidence ? (
                    <p>{b.evidence}</p>
                  ) : (
                    <>
                      <p className="t-slate">
                        Measured data or a valid certificate, with its date and a link to the
                        evidence.
                      </p>
                      <p>
                        <Tbc />
                      </p>
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="notice mt-40 measure">
            This page stays short until Indorama supplies measured or certified items. Nothing is
            claimed here without its evidence.
          </p>
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
