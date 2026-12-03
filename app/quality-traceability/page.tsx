import type { Metadata } from "next";
import Link from "next/link";
import { Light, Stations } from "@/components/Stand";
import { Breadcrumb, DownloadItem, EnquiryBand, PageHead, Tbc, Value } from "@/components/ui";
import { photos, qualityParameters, resources, units } from "@/content/data";

export const metadata: Metadata = {
  title: "Quality and traceability",
  description:
    "From bale to cone, controlled: optical and ultrasonic contamination control in the blowroom, testing, documented cotton origin and certificates.",
  alternates: { canonical: "/quality-traceability" },
};

const sections = [
  { id: "process", label: "Process" },
  { id: "contamination", label: "Contamination control" },
  { id: "testing", label: "Testing" },
  { id: "origin", label: "Cotton origin" },
  { id: "certificates", label: "Certificates" },
];

export default function QualityPage() {
  const certs = resources.filter((r) => r.type === "Certificate");
  return (
    <>
      <div className="wall wall--joints">
        <Breadcrumb items={[{ label: "Quality & Traceability" }]} />
        <PageHead title="From bale to cone, controlled">
          <nav className="on-page mt-24" aria-label="On this page">
            <ul>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </PageHead>
      </div>

      <section id="process" className="wall wall-pad" aria-labelledby="process-h" style={{ paddingTop: 16 }}>
        <div className="wrap">
          <div className="wall-head">
            <div>
              <h2 id="process-h" className="t-stand">
                Six stages, each removing or controlling something
              </h2>
              <p className="mt-16">
                The sequence Veola follows, from the bale of documented origin to the conditioned
                cone.
              </p>
            </div>
          </div>
          <Stations detail />
        </div>
      </section>

      <section id="contamination" className="floor wall-pad" aria-labelledby="contam-h">
        <div className="wrap split-light">
          <div>
            <h2 id="contam-h" className="t-stand">
              Contamination control
            </h2>
            <p className="t-lead mt-16">
              Coloured contamination is detected optically and colourless contamination
              ultrasonically, in the blowroom, before carding.
            </p>
            <dl className="def-rows mt-32">
              <div>
                <dt className="t-label">Optical detection</dt>
                <dd>Finds coloured contamination</dd>
              </div>
              <div>
                <dt className="t-label">Ultrasonic detection</dt>
                <dd>Finds colourless contamination</dd>
              </div>
            </dl>
            <p className="t-small t-slate mt-16">
              Detection technology at each unit to be confirmed by Indorama.
            </p>
          </div>
          <div>
            <Light
              img={photos.iktBlowroom}
              className="split-light__photo"
              sizes="(min-width: 1200px) 600px, (min-width: 900px) 50vw, 100vw"
            />
            <p className="plate">
              <span>Blowroom, Uzbekistan unit, Kokand</span>
            </p>
          </div>
        </div>
      </section>

      <section id="testing" className="wall wall-pad" aria-labelledby="testing-h">
        <div className="wrap split-light split-light--flip">
          <div>
            <h2 id="testing-h" className="t-stand">
              Testing
            </h2>
            <p className="mt-16">
              The quality parameters published for each Veola yarn. Values, test methods and the
              testing lab come from Indorama’s spec sheets.
            </p>
            <table className="spec mt-32">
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
          <div>
            <Light
              img={photos.labTester}
              className="split-light__photo"
              sizes="(min-width: 1200px) 600px, (min-width: 900px) 50vw, 100vw"
            />
            <p className="plate">
              <span>Quality laboratory, Indonesia unit, Purwakarta</span>
            </p>
          </div>
        </div>
      </section>

      <section id="origin" className="floor wall-pad" aria-labelledby="origin-h">
        <div className="wrap split-light">
          <div>
            <h2 id="origin-h" className="t-stand">
              Cotton origin
            </h2>
            <p className="t-lead mt-16">
              Raw cotton origin is documented and can be shared with your sourcing and compliance
              teams.
            </p>
            <dl className="def-rows mt-32">
              <div>
                <dt className="t-label">What is documented</dt>
                <dd>
                  <Tbc />
                </dd>
              </div>
              <div>
                <dt className="t-label">How documents are supplied</dt>
                <dd>
                  <Tbc />
                </dd>
              </div>
            </dl>
            <p className="mt-24">
              <Link href="/enquire?type=Technical" className="text-link">
                Ask for origin documents for a lot
              </Link>
            </p>
          </div>
          <div>
            <Light
              img={photos.iktField}
              className="split-light__photo"
              sizes="(min-width: 1200px) 600px, (min-width: 900px) 50vw, 100vw"
            />
            <p className="plate">
              <span>Cotton at harvest, Uzbekistan</span>
            </p>
          </div>
        </div>
      </section>

      <section id="certificates" className="wall wall-pad" aria-labelledby="certs-h">
        <div className="wrap">
          <div className="wall-head">
            <h2 id="certs-h" className="t-stand">
              Certificates
            </h2>
            <Link href="/resources" className="text-link">
              All spec sheets and certificates
            </Link>
          </div>
          <div className="cert-wall">
            <div className="empty-light cert-wall__photo">
              <p>Scans of each unit’s current certificates to be supplied by Indorama.</p>
            </div>
            <div className="downloads cert-wall__list">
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
          </div>
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
