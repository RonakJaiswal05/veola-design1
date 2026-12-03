import type { Metadata } from "next";
import Link from "next/link";
import ProcessLine from "@/components/ProcessLine";
import { Breadcrumb, DownloadItem, EnquiryBand, PageHead, Tbc, Value } from "@/components/ui";
import { qualityParameters, resources, units } from "@/content/data";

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

      <section id="process" className="section section--tint" aria-labelledby="process-h">
        <div className="wrap split split--5-7">
          <div>
            <h2 id="process-h" className="t-h1">
              Six stages, each removing or controlling something
            </h2>
            <p className="mt-16 t-slate measure">
              The sequence Veola follows, from the bale of documented origin to the
              conditioned cone.
            </p>
          </div>
          <ProcessLine layout="column" detailed />
        </div>
      </section>

      <section id="contamination" className="section" aria-labelledby="contam-h">
        <div className="wrap">
          <h2 id="contam-h" className="t-h1">
            Contamination control
          </h2>
          <p className="t-lead mt-16 measure">
            Coloured contamination is detected optically and colourless contamination
            ultrasonically, in the blowroom, before carding.
          </p>
          <ol className="flow mt-40" aria-label="Where contamination is removed">
            <li className="flow__node">
              <span className="flow__name">Bale</span>
              <span className="flow__text">Cotton of documented origin</span>
            </li>
            <li className="flow__node flow__node--main">
              <span className="flow__name">Blowroom</span>
              <div className="flow__sensors">
                <div>
                  <span className="flow__sensor">Optical detection</span>
                  <span className="flow__text">Finds coloured contamination</span>
                </div>
                <div>
                  <span className="flow__sensor">Ultrasonic detection</span>
                  <span className="flow__text">Finds colourless contamination</span>
                </div>
              </div>
            </li>
            <li className="flow__node">
              <span className="flow__name">Carding</span>
              <span className="flow__text">Fibres opened and parallelised</span>
            </li>
          </ol>
          <p className="t-small t-slate mt-16">
            Detection technology at each unit to be confirmed by Indorama.
          </p>
        </div>
      </section>

      <section id="testing" className="section section--alt" aria-labelledby="testing-h">
        <div className="wrap split split--5-7">
          <div>
            <h2 id="testing-h" className="t-h1">
              Testing
            </h2>
            <p className="mt-16 t-slate measure">
              The quality parameters published for each Veola yarn. Values, test methods and the
              testing lab come from Indorama’s spec sheets.
            </p>
          </div>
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
      </section>

      <section id="origin" className="section" aria-labelledby="origin-h">
        <div className="wrap split split--5-7">
          <h2 id="origin-h" className="t-h1">
            Cotton origin
          </h2>
          <div>
            <p className="t-lead measure">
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
        </div>
      </section>

      <section id="certificates" className="section section--rule" aria-labelledby="certs-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="certs-h" className="t-h1">
              Certificates
            </h2>
            <Link href="/resources" className="text-link">
              All spec sheets and certificates
            </Link>
          </div>
          <div className="downloads cert-grid mt-32">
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
      </section>
      <EnquiryBand />
    </>
  );
}
