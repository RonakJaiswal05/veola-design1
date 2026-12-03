import type { Metadata } from "next";
import { ProcessTable, UnitsGrid } from "@/components/Chapters";
import { ChapterHead, Plate } from "@/components/Report";
import RunningHead from "@/components/RunningHead";
import { Breadcrumb, EnquiryBand, PageHead } from "@/components/ui";
import { photos } from "@/content/data";

export const metadata: Metadata = {
  title: "Manufacturing",
  description:
    "Veola and Indorama spun yarns are made in Indonesia, Uzbekistan and Turkey, under one quality system. See each unit.",
  alternates: { canonical: "/manufacturing" },
};

export default function ManufacturingPage() {
  return (
    <>
      <RunningHead title="Manufacturing" />
      <Breadcrumb items={[{ label: "Manufacturing" }]} />
      <PageHead
        title="Three units, one standard"
        intro="Veola and Indorama spun yarns are made in Indonesia, Uzbekistan and Turkey, under one quality system."
      />
      <div className="wrap lead-plate">
        <Plate
          fig={1}
          img={photos.millAisle}
          caption="Spinning hall, Indonesia unit, Purwakarta."
          sizes="(min-width: 1200px) 1200px, 100vw"
          priority
        />
      </div>

      <section className="chapter chapter--tight" aria-labelledby="units-title" data-chapter="The units">
        <div className="wrap">
          <ChapterHead id="units-title" title="West to east, from Thrace to Java" />
          <UnitsGrid fig={2} />
        </div>
      </section>

      <section
        className="chapter chapter--alt"
        aria-labelledby="system-title"
        data-chapter="One quality system"
      >
        <div className="wrap">
          <ChapterHead
            id="system-title"
            title="One quality system, bale to cone"
            link={{ href: "/quality-traceability", label: "Quality and traceability" }}
          />
          <ProcessTable fig={3} />
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
