import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { EmptyLight, Light } from "@/components/Stand";
import { Breadcrumb, EnquiryBand, Tbc, Value } from "@/components/ui";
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
  const others = units.filter((o) => o.slug !== u.slug);
  // The lead photograph is already on the wall above; the gallery shows the rest.
  const gallery = u.gallery.filter((g) => g.src !== u.photo?.src);
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(u.mapQuery)}`;

  return (
    <>
      <div className="wall wall--joints">
        <Breadcrumb
          items={[{ label: "Manufacturing", href: "/manufacturing" }, { label: u.country }]}
        />
        <div className="wrap wall-pad" style={{ paddingTop: 24 }}>
          <div className="unit-top">
            <div className="unit-top__sign">
              <div className="sign__plate">
                <h1 id="unit-title">{u.country}</h1>
                <p className="sign__city">{u.city}</p>
              </div>
              <p className="mt-16">{u.entity}</p>
            </div>
            {u.photo ? (
              <Light
                img={u.photo}
                className="unit-top__photo"
                sizes="(min-width: 1200px) 900px, (min-width: 900px) 75vw, 100vw"
                priority
              />
            ) : (
              <EmptyLight className="unit-top__photo" country={u.country} />
            )}
            <section className="unit-top__facts spec-card" aria-labelledby="facts-title">
              <h2 id="facts-title" className="spec-card__title">
                Facts about this unit
              </h2>
              <dl className="facts">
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
              </dl>
              {u.milestones.length ? (
                <ul className="milestones">
                  {u.milestones.map((m) => (
                    <li key={m.year}>
                      <span className="milestones__year">{m.year}</span> {m.text}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          </div>
        </div>
      </div>

      <section className="wall-pad" aria-labelledby="roof-title">
        <div className="wrap split-light">
          <div>
            <h2 id="roof-title" className="t-stand">
              From bale to cone under one roof
            </h2>
            {u.description ? (
              u.description.map((p, i) => (
                <p key={i} className="mt-16 measure">
                  {p}
                </p>
              ))
            ) : (
              <p className="mt-16 t-slate measure">
                Approved unit description to come from Indorama: two or three short paragraphs on
                the process, machinery and quality control at this unit.
              </p>
            )}
            <h3 className="t-label mt-32">Process at this unit</h3>
            {u.processes ? (
              <ul className="chips mt-8">
                {u.processes.map((p) => (
                  <li key={p} className="tag">
                    {p}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-8">
                <Tbc />
              </p>
            )}
            {u.draftFromOldSite ? (
              <div className="notice mt-32">
                <p style={{ fontWeight: 600 }}>{u.draftFromOldSite.heading}</p>
                <p className="t-slate">Draft content, to be reconfirmed by Indorama before launch.</p>
                <ul className="draft-list">
                  {u.draftFromOldSite.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <div>
            <h2 className="sr-only">Gallery</h2>
            {gallery.length ? (
              <>
                <Gallery images={gallery} />
                <p className="t-small t-slate mt-16">
                  Photographs from the {u.country} unit.
                </p>
              </>
            ) : (
              <p className="t-slate">
                <Tbc label="Gallery of this unit to be supplied by Indorama" />
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="floor wall-pad" aria-label="Certificates, address and contact">
        <div className="wrap unit-contact">
          <div>
            <h2 className="t-label">Certificates at this unit</h2>
            {u.certificates ? (
              <ul className="mt-8">
                {u.certificates.map((c) => (
                  <li key={c.name}>
                    <a href={c.href}>{c.name}</a>, valid until {c.validUntil}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-8">
                <Tbc label="Certificate list with validity dates to be confirmed by Indorama" />
              </p>
            )}
            <p className="mt-8">
              <Link href={`/resources?unit=${u.slug}`}>Documents for this unit</Link>
            </p>
          </div>
          <div>
            <h2 className="t-label">Address</h2>
            <address className="mt-8" style={{ fontStyle: "normal" }}>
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
            <h2 className="t-label">Sales contact</h2>
            <p className="mt-8">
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
      </section>

      <nav className="section wrap" aria-label="Other units" style={{ paddingTop: 48, paddingBottom: 64 }}>
        <p className="t-label">Other units</p>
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
      <EnquiryBand />
    </>
  );
}
