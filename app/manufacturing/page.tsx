import type { Metadata } from "next";
import Link from "next/link";
import { Light, Stations, UnitSigns } from "@/components/Stand";
import { Breadcrumb, EnquiryBand, PageHead } from "@/components/ui";
import { photos, units } from "@/content/data";

export const metadata: Metadata = {
  title: "Manufacturing",
  description:
    "Veola and Indorama spun yarns are made in Indonesia, Uzbekistan and Turkey, under one quality system. See each unit.",
  alternates: { canonical: "/manufacturing" },
};

export default function ManufacturingPage() {
  return (
    <>
      <div className="wall wall--joints">
        <Breadcrumb items={[{ label: "Manufacturing" }]} />
        <PageHead
          title="Three units, one standard"
          intro="Veola and Indorama spun yarns are made in Indonesia, Uzbekistan and Turkey, under one quality system."
        />
        <div className="wrap">
          <Light
            img={photos.millAisle}
            className="wide-light"
            sizes="(min-width: 1200px) 1200px, 100vw"
            priority
          />
          <p className="plate">
            <span>Spinning hall, Indonesia unit, Purwakarta</span>
          </p>
        </div>
      </div>

      <section className="wall wall-pad" aria-labelledby="units-title">
        <div className="wrap">
          <div className="wall-head">
            <div>
              <h2 id="units-title" className="t-stand">
                West to east, from Thrace to Java
              </h2>
            </div>
          </div>
          <UnitSigns units={units} />
        </div>
      </section>

      <section className="wall wall-pad" aria-labelledby="system-title">
        <div className="wrap">
          <div className="wall-head">
            <h2 id="system-title" className="t-stand">
              One quality system, bale to cone
            </h2>
            <Link href="/quality-traceability" className="text-link">
              Quality and traceability
            </Link>
          </div>
          <Stations />
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
