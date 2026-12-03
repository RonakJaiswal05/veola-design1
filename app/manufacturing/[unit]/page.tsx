import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { ChapterHead, EmptyPlate, Plate } from "@/components/Report";
import RunningHead from "@/components/RunningHead";
import { Breadcrumb, EnquiryBand, PageHead, Tbc, Value } from "@/components/ui";
import { unitBySlug, units } from "@/content/data";

// Every param is prerendered from content/data.ts; navigation may block on the shell.
export const instant = false;

export function generateStaticParams() {
  return units.map((u) => ({ unit: u.slug }));
}

export async function generateMetadata({ params }: PageProps<"/manufacturing/[unit]">): Promise<Metadata> {
  const { unit } = await params;
  const u = unitBySlug(unit);
  if (!u) return {};
  return {
    title: `${u.country} unit, ${u.cityShort}`,
    description: `${u.entity}, ${u.city}: one of Indorama’s three spun yarn units. Facts, process, certificates and how to enquire with this unit.`,
    alternates: { canonical: `/manufacturing/${u.slug}` },
  };
}

export default async function UnitPage({ params }: PageProps<"/manufacturing/[unit]">) {
  const { unit } = await params;
  const u = unitBySlug(unit);
  if (!u) notFound();
  const others = [...units].sort((a, b) => a.longitude - b.longitude).filter((o) => o.slug !== u.slug);
  // The lead photograph is already Fig. 1; the gallery shows the rest.
  const gallery = u.gallery.filter((g) => g.src !== u.photo?.src);
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(u.mapQuery)}`;

  return (
    <>
      <RunningHead title={`${u.country} unit, ${u.cityShort}`} />
      <Breadcrumb items={[{ label: "Manufacturing", href: "/manufacturing" }, { label: u.country }]} />
      <PageHead title={u.country} intro={`${u.city}. ${u.entity}.`} />

      <div className="wrap lead-plate unit-lead" data-chapter="Facts about this unit">
        {u.photo ? (
          <Plate
            fig={1}
            img={u.photo}
            caption={`${u.entity}, ${u.cityShort}.`}
            sizes="(min-width: 1200px) 800px, (min-width: 900px) 66vw, 100vw"
            priority
          />
        ) : (
          <EmptyPlate
            fig={1}
            caption={`${u.entity}, ${u.cityShort}.`}
            text={`Photographs of the ${u.country} unit to be supplied by Indorama`}
          />
        )}
        <section aria-labelledby="facts-title">
          <p className="table-cap" id="facts-title">
            <b>Table 1</b> Facts about this unit
          </p>
          <dl className="rows">
            <div>
              <dt>Established</dt>
              <dd><Value v={u.facts.established} /></dd>
            </div>
            <div>
              <dt>Spindles</dt>
              <dd><Value v={u.facts.spindles} /></dd>
            </div>
            <div>
              <dt>Capacity (MT/year)</dt>
              <dd><Value v={u.facts.capacity} /></dd>
            </div>
            <div>
              <dt>Products</dt>
              <dd><Value v={u.facts.products} /></dd>
            </div>
            {u.milestones.map((m) => (
              <div key={m.year}>
                <dt>{m.year}</dt>
                <dd>{m.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="chapter chapter--tight" aria-labelledby="roof-title" data-chapter="Under one roof">
        <div className="wrap">
          <ChapterHead id="roof-title" title="From bale to cone under one roof" />
          <div className="spread">
            <div className="spread__text">
              {u.description ? (
                u.description.map((p, i) => <p key={i}>{p}</p>)
              ) : (
                <p className="t-slate measure">
                  Approved unit description to come from Indorama: two or three short paragraphs on
                  the process, machinery and quality control at this unit.
                </p>
              )}
              {u.draftFromOldSite ? (
                <div className="draft">
                  <h3>{u.draftFromOldSite.heading}</h3>
                  <p>Draft content, to be reconfirmed by Indorama before launch.</p>
                  <ul>
                    {u.draftFromOldSite.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
            <div>
              <p className="table-cap" id="process-title">
                <b>Table 2</b> Process at this unit
              </p>
              {u.processes ? (
                <ul className="process-list" aria-labelledby="process-title">
                  {u.processes.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              ) : (
                <p className="rows" style={{ paddingTop: 14 }}>
                  <Tbc />
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="chapter chapter--alt" aria-labelledby="gallery-title" data-chapter="Photographs">
        <div className="wrap">
          <ChapterHead
            id="gallery-title"
            title={`Photographs from the ${u.country} unit`}
            intro={gallery.length ? "Select a photograph to see it larger." : undefined}
          />
          {gallery.length ? (
            <Gallery images={gallery} />
          ) : (
            <EmptyPlate
              fig={2}
              caption={`${u.entity}, ${u.cityShort}.`}
              text="Gallery of this unit to be supplied by Indorama"
              className="lead-plate"
            />
          )}
        </div>
      </section>

      <section className="chapter" aria-label="Certificates, address and contact" data-chapter="Contact">
        <div className="wrap colophon">
          <div>
            <h2>Certificates at this unit</h2>
            {u.certificates ? (
              <ul>
                {u.certificates.map((c) => (
                  <li key={c.name}>
                    <a href={c.href}>{c.name}</a>, valid until {c.validUntil}
                  </li>
                ))}
              </ul>
            ) : (
              <p>
                <Tbc label="Certificate list with validity dates to be confirmed by Indorama" />
              </p>
            )}
            <p className="mt-8">
              <Link href={`/resources?unit=${u.slug}`}>Documents for this unit</Link>
            </p>
          </div>
          <div>
            <h2>Address</h2>
            <address>
              {u.address.lines.map((l) => (
                <span key={l} style={{ display: "block" }}>
                  {l}
                </span>
              ))}
            </address>
            {!u.address.full ? <Tbc label="Full address to be confirmed by Indorama" /> : null}
            <p className="mt-8">
              <a href={mapHref} rel="noopener" target="_blank">
                Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
          <div>
            <h2>Sales contact</h2>
            <p>
              {u.salesContact ? (
                <a href={`mailto:${u.salesContact.email}`}>{u.salesContact.name}</a>
              ) : (
                <Tbc label="Regional sales inbox to be confirmed by Indorama" />
              )}
            </p>
            <Link href={`/enquire?unit=${u.slug}`} className="btn btn--primary mt-16">
              Enquire with this unit
            </Link>
          </div>
        </div>
        <nav className="wrap mt-64" aria-labelledby="others-title">
          <h2 id="others-title" className="table-cap">
            The other units
          </h2>
          <ul className="other-units">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/manufacturing/${o.slug}`}>
                  {o.country}, {o.cityShort}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>
      <EnquiryBand />
    </>
  );
}
