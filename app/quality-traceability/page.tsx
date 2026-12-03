import type { Metadata } from "next";
import Link from "next/link";
import { Contents, ProcessTable } from "@/components/Chapters";
import { ChapterHead, EmptyPlate, Plate } from "@/components/Report";
import RunningHead from "@/components/RunningHead";
import { Breadcrumb, DownloadItem, EnquiryBand, PageHead, Tbc, Value } from "@/components/ui";
import { photos, qualityParameters, resources, units } from "@/content/data";

export const metadata: Metadata = {
  title: "Quality and traceability",
  description:
    "From bale to cone, controlled: optical and ultrasonic contamination control in the blowroom, testing, documented cotton origin and certificates.",
  alternates: { canonical: "/quality-traceability" },
};

const sections = [
  { href: "#process", label: "Process" },
  { href: "#contamination", label: "Contamination control" },
  { href: "#testing", label: "Testing" },
  { href: "#origin", label: "Cotton origin" },
  { href: "#certificates", label: "Certificates" },
];

export default function QualityPage() {
  const certs = resources.filter((r) => r.type === "Certificate");
  return (
    <>
      <RunningHead title="Quality and traceability" />
      <Breadcrumb items={[{ label: "Quality & Traceability" }]} />
      <PageHead title="From bale to cone, controlled">
        <Contents items={sections} />
      </PageHead>

      <section id="process" className="chapter chapter--tight" aria-labelledby="process-h" data-chapter="Process">
        <div className="wrap">
          <ChapterHead
            id="process-h"
            title="Six stages, each removing or controlling something"
            intro="The sequence Veola follows, from the bale of documented origin to the conditioned cone."
          />
          <ProcessTable fig={1} />
        </div>
      </section>

      <section
        id="contamination"
        className="chapter chapter--alt"
        aria-labelledby="contam-h"
        data-chapter="Contamination control"
      >
        <div className="wrap">
          <ChapterHead id="contam-h" title="Contamination control" />
          <div className="spread">
            <div className="spread__text">
              <p className="t-lead">
                Coloured contamination is detected optically and colourless contamination
                ultrasonically, in the blowroom, before carding.
              </p>
              <dl className="rows">
                <div>
                  <dt>Optical detection</dt>
                  <dd>Finds coloured contamination</dd>
                </div>
                <div>
                  <dt>Ultrasonic detection</dt>
                  <dd>Finds colourless contamination</dd>
                </div>
                <div>
                  <dt>Detection at each unit</dt>
                  <dd>
                    <Tbc />
                  </dd>
                </div>
              </dl>
            </div>
            <Plate
              fig={2}
              img={photos.iktBlowroom}
              caption="Blowroom, Uzbekistan unit, Kokand."
              sizes="(min-width: 1200px) 520px, (min-width: 900px) 45vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section id="testing" className="chapter" aria-labelledby="testing-h" data-chapter="Testing">
        <div className="wrap">
          <ChapterHead
            id="testing-h"
            title="Testing"
            intro="The quality parameters published for each Veola yarn. Values, test methods and the testing lab come from Indorama’s spec sheets."
          />
          <div className="spread spread--flip">
            <div className="spread__text">
              <p className="table-cap" aria-hidden="true">
                <b>Table 1</b> Quality parameters
              </p>
              <table className="spec">
                <caption className="sr-only">Quality parameters</caption>
                <tbody>
                  {qualityParameters.map((q) => (
                    <tr key={q.short}>
                      <th scope="row">
                        {q.name}
                        {q.short !== q.name ? ` (${q.short})` : ""}
                      </th>
                      <td>
                        <Value v={q.value} bar width={150} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Plate
              fig={3}
              img={photos.labTester}
              caption="Quality laboratory, Indonesia unit, Purwakarta."
              sizes="(min-width: 1200px) 520px, (min-width: 900px) 45vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section id="origin" className="chapter chapter--alt" aria-labelledby="origin-h" data-chapter="Cotton origin">
        <div className="wrap">
          <ChapterHead id="origin-h" title="Cotton origin" />
          <div className="spread">
            <div className="spread__text">
              <p className="t-lead">
                Raw cotton origin is documented and can be shared with your sourcing and compliance
                teams.
              </p>
              <dl className="rows">
                <div>
                  <dt>What is documented</dt>
                  <dd>
                    <Tbc />
                  </dd>
                </div>
                <div>
                  <dt>How documents are supplied</dt>
                  <dd>
                    <Tbc />
                  </dd>
                </div>
              </dl>
              <p>
                <Link href="/enquire?type=Technical" className="text-link">
                  Ask for origin documents for a lot
                </Link>
              </p>
            </div>
            <Plate
              fig={4}
              img={photos.iktField}
              caption="Cotton at harvest, Uzbekistan."
              sizes="(min-width: 1200px) 520px, (min-width: 900px) 45vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section id="certificates" className="chapter" aria-labelledby="certs-h" data-chapter="Certificates">
        <div className="wrap">
          <ChapterHead
            id="certs-h"
            title="Certificates"
            intro="Held by each unit, with validity dates."
            link={{ href: "/resources", label: "All spec sheets and certificates" }}
          />
          <div className="spread spread--flip">
            <div className="downloads">
              {certs.map((c) => (
                <DownloadItem
                  key={c.id}
                  type="Certificate"
                  title={c.title ?? c.fallbackTitle}
                  href={c.href}
                  meta={`${units.find((u) => u.slug === c.unit)?.country ?? "All units"} · ${
                    c.validUntil ? `valid until ${c.validUntil}` : "validity date to come"
                  }`}
                />
              ))}
            </div>
            <EmptyPlate
              fig={5}
              caption="Current certificates, by unit."
              text="Scans of each unit’s current certificates to be supplied by Indorama"
            />
          </div>
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
