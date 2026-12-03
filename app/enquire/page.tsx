import type { Metadata } from "next";
import { Suspense } from "react";
import EnquiryForm from "@/components/EnquiryForm";
import RequestSummary from "@/components/RequestSummary";
import RunningHead from "@/components/RunningHead";
import { Breadcrumb, PageHead, Tbc } from "@/components/ui";
import { regionalContacts, units } from "@/content/data";

export const metadata: Metadata = {
  title: "Talk to our yarn team",
  description:
    "Quotes, samples and technical questions on Veola yarn. Tell us what you’re making and we’ll route you to the right Indorama unit.",
  alternates: { canonical: "/enquire" },
};

/** Shown when the form was posted without JavaScript and failed validation. */
async function PostError({ searchParams }: { searchParams: PageProps<"/enquire">["searchParams"] }) {
  const sp = await searchParams;
  if (!sp.error) return null;
  return (
    <p className="notice notice--error" role="alert">
      Some details were missing or not in the right format. Check the fields marked * and send the
      enquiry again.
    </p>
  );
}

export default function EnquirePage({ searchParams }: PageProps<"/enquire">) {
  return (
    <>
      <RunningHead title="Talk to our yarn team" />
      <Breadcrumb items={[{ label: "Enquire" }]} />
      <PageHead
        title="Talk to our yarn team"
        intro="Quotes, samples and technical questions. Tell us what you’re making and we’ll route you to the right unit."
      />
      <div className="wrap enquire-layout" data-chapter="Enquiry">
        <section aria-label="Enquiry form" className="enquire-layout__form">
          <Suspense fallback={null}>
            <PostError searchParams={searchParams} />
          </Suspense>
          <EnquiryForm />
        </section>
        <aside className="enquire-layout__aside">
          <RequestSummary />
          <section id="regional-contacts" aria-labelledby="regions-h">
            <h2 id="regions-h" className="t-h2">
              Sales contacts by region
            </h2>
            <dl className="contact-list mt-16">
              {regionalContacts.map((r) => (
                <div key={r.region}>
                  <dt>{r.region}</dt>
                  <dd>{r.contact ? r.contact : <Tbc />}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section id="unit-addresses" aria-labelledby="addr-h">
            <h2 id="addr-h" className="t-h2">
              Unit addresses
            </h2>
            <ul className="contact-list mt-16">
              {[...units].sort((a, b) => a.longitude - b.longitude).map((u) => (
                <li key={u.slug}>
                  <p style={{ fontWeight: 600 }}>{u.country}</p>
                  {u.address.lines.map((l) => (
                    <p key={l} className="t-slate">
                      {l}
                    </p>
                  ))}
                  {!u.address.full ? <Tbc label="Full address to be confirmed" /> : null}
                  <p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(u.mapQuery)}`}
                      target="_blank"
                      rel="noopener"
                    >
                      Map<span className="sr-only"> of {u.cityShort} (opens in a new tab)</span>
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </>
  );
}
