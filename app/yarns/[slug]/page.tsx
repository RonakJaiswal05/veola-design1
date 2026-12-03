import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";
import { Plate } from "@/components/Report";
import RunningHead from "@/components/RunningHead";
import { Breadcrumb, DownloadItem, Value } from "@/components/ui";
import { units, yarnBySlug, yarns } from "@/content/data";

// Every param is prerendered from content/data.ts; navigation may block on the shell.
export const instant = false;

export function generateStaticParams() {
  return yarns.map((y) => ({ slug: y.slug }));
}

export async function generateMetadata({ params }: PageProps<"/yarns/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const y = yarnBySlug(slug);
  if (!y) return {};
  return {
    title: y.name,
    description: y.metaDescription,
    alternates: { canonical: `/yarns/${y.slug}` },
  };
}

export default async function YarnPage({ params }: PageProps<"/yarns/[slug]">) {
  const { slug } = await params;
  const y = yarnBySlug(slug);
  if (!y) notFound();
  const madeAt = y.units.map((s) => units.find((u) => u.slug === s)!);
  const groupLabel = y.endUse === "knitting" ? "Knitting yarns" : "Weaving yarns";

  return (
    <>
      <RunningHead title={y.name} />
      <Breadcrumb
        items={[
          { label: "Yarns", href: "/yarns" },
          { label: groupLabel, href: `/yarns?use=${y.endUse}` },
          { label: y.name },
        ]}
      />
      <div className="wrap yarn-layout yarn-head">
        <div className="yarn-main">
          <div className="tags">
            <span className="tag">{y.endUse === "knitting" ? "Knitting" : "Weaving"}</span>
            <span className="tag">{y.finish}</span>
            {madeAt.map((u) => (
              <span className="tag" key={u.slug}>
                {u.country}
              </span>
            ))}
          </div>
          <h1 className="yarn-h1 mt-16">{y.name}</h1>
          <p className="t-lead mt-16 measure">{y.line}</p>

          <Plate
            fig={1}
            img={y.photo}
            caption={`${y.photoPlate}.`}
            sizes="(min-width: 1200px) 660px, (min-width: 1024px) 55vw, 100vw"
            priority
          />

          <section aria-labelledby="spec-title" data-chapter="Specification">
            <h2 id="spec-title" className="sr-only">
              Specification
            </h2>
            <p className="table-cap" aria-hidden="true">
              <b>Table 1</b> Specification. Grey bars mark values that will come from Indorama’s
              spec sheets.
            </p>
            <table className="spec">
              <tbody>
                <tr>
                  <th scope="row">Fibre and process</th>
                  <td>{y.spec.fibre}</td>
                </tr>
                <tr>
                  <th scope="row">End use</th>
                  <td>{y.spec.endUse}</td>
                </tr>
                <tr>
                  <th scope="row">Count range (Ne)</th>
                  <td><Value v={y.spec.countRange} bar width={120} /></td>
                </tr>
                <tr>
                  <th scope="row">Ply / twist</th>
                  <td><Value v={y.spec.plyTwist} bar width={170} /></td>
                </tr>
                <tr>
                  <th scope="row">Cotton origin</th>
                  <td><Value v={y.spec.cottonOrigin} bar width={150} /></td>
                </tr>
                <tr>
                  <th scope="row">Quality parameters (CSP, U%, IPI, hairiness)</th>
                  <td><Value v={y.spec.quality} bar width={200} /></td>
                </tr>
                <tr>
                  <th scope="row">Packing</th>
                  <td><Value v={y.spec.packing} bar width={160} /></td>
                </tr>
                <tr>
                  <th scope="row">Made at</th>
                  <td>
                    {madeAt.map((u, i) => (
                      <span key={u.slug}>
                        {i > 0 ? ", " : ""}
                        <Link href={`/manufacturing/${u.slug}`}>{u.country} unit</Link>
                      </span>
                    ))}
                    <span className="tbc" style={{ display: "block", fontWeight: 400 }}>
                      Other units to be confirmed by Indorama
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </section>

          <section aria-labelledby="benefit-title" data-chapter={y.benefitHeading}>
            <h2 id="benefit-title" className="t-statement">
              {y.benefitHeading}
            </h2>
            <p className="mt-16 measure">{y.benefit}</p>
            <p className="mt-8">
              <Link href="/why-veola" className="text-link">
                Why compact yarn runs better
              </Link>
            </p>
          </section>

          <section aria-labelledby="fabrics-title" data-chapter="Made for these fabrics">
            <h2 id="fabrics-title" className="t-statement">
              Made for
            </h2>
            <ul className="fabric-list">
              {y.fabrics.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="yarn-layout__aside" aria-label="Enquiry and downloads">
          <div className="side-panel">
            <h2 className="t-h2">Request a quote or sample</h2>
            <div className="mt-24">
              <EnquiryForm defaultYarn={y.slug} layout="side" idPrefix="side" />
            </div>
          </div>
          <section className="mt-40" aria-labelledby="dl-title">
            <h2 id="dl-title" className="dl-title">
              Downloads
            </h2>
            <div className="downloads mt-16">
              {y.downloads.map((d) => (
                <DownloadItem
                  key={d.title}
                  type={d.kind}
                  title={d.title}
                  href={d.href}
                  meta={
                    d.kind === "Certificate"
                      ? d.date ? `Valid until ${d.date}` : "Validity date to come"
                      : d.date ? `Issued ${d.date}` : "Issue date to come"
                  }
                />
              ))}
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
