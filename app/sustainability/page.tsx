import type { Metadata } from "next";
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
      <div className="wall wall--joints">
        <Breadcrumb items={[{ label: "Sustainability" }]} />
        <PageHead
          title="Measured, certified, published"
          intro="We only publish what we can measure or certify. Each item links to its evidence."
        />
      </div>
      <section className="wall wall-pad" aria-label="Sustainability items" style={{ paddingTop: 16 }}>
        <div className="wrap">
          <ul className="rule-list rule-list--ink">
            {sustainabilityBlocks.map((b) => (
              <li key={b.heading} className="sus-row">
                <h2 className="t-stand">{b.heading}</h2>
                <div>
                  {b.evidence ? (
                    <p>{b.evidence}</p>
                  ) : (
                    <>
                      <p className="t-slate">
                        Measured data or a valid certificate, with its date and a link to the
                        evidence.
                      </p>
                      <p className="mt-8">
                        <Tbc />
                      </p>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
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
