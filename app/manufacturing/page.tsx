import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LongitudeLine from "@/components/LongitudeLine";
import ProcessLine from "@/components/ProcessLine";
import { Breadcrumb, EnquiryBand, PageHead, Value } from "@/components/ui";
import { units } from "@/content/data";

export const metadata: Metadata = {
  title: "Manufacturing",
  description:
    "Veola and Indorama spun yarns are made in Indonesia, Uzbekistan and Turkey, under one quality system. See each unit.",
  alternates: { canonical: "/manufacturing" },
};

export default function ManufacturingPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Manufacturing" }]} />
      <PageHead
        title="Three units, one standard"
        intro="Veola and Indorama spun yarns are made in Indonesia, Uzbekistan and Turkey, under one quality system."
      >
        <LongitudeLine />
      </PageHead>

      <section className="section section--rule" aria-label="Units">
        <div className="wrap">
          <ul className="unit-rows">
            {units.map((u) => (
              <li key={u.slug} className="unit-row">
                <div className="photo photo--3x2">
                  <Image
                    src={u.photo.src}
                    alt={u.photo.alt}
                    width={u.photo.width}
                    height={u.photo.height}
                    sizes="(min-width: 900px) 460px, 100vw"
                  />
                </div>
                <div className="unit-row__body">
                  <h2 className="t-h1">{u.country}</h2>
                  <p className="t-lead">{u.city}</p>
                  <dl className="unit-row__dl">
                    <div>
                      <dt>Unit</dt>
                      <dd>{u.entity}</dd>
                    </div>
                    <div>
                      <dt>Products</dt>
                      <dd><Value v={u.facts.products} /></dd>
                    </div>
                  </dl>
                  <div className="unit-row__links">
                    <Link href={`/manufacturing/${u.slug}`} className="text-link">
                      Visit the {u.country} unit
                    </Link>
                    <Link href={`/enquire?unit=${u.slug}`} className="text-link">
                      Enquire with this unit
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="system-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="system-title" className="t-h1">
              One quality system, bale to cone
            </h2>
            <Link href="/quality-traceability" className="text-link">
              Quality and traceability
            </Link>
          </div>
          <ProcessLine layout="row" />
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
