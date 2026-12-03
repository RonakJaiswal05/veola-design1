import type { Metadata } from "next";
import { Suspense } from "react";
import ResourceList, { ResourceListView } from "@/components/ResourceList";
import RunningHead from "@/components/RunningHead";
import { Breadcrumb, EnquiryBand, PageHead } from "@/components/ui";

export const metadata: Metadata = {
  title: "Spec sheets and certificates",
  description:
    "Veola spec sheets, certificates and brochures, filterable by type, yarn and unit. PDFs open without a form.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <RunningHead title="Spec sheets and certificates" />
      <Breadcrumb items={[{ label: "Resources" }]} />
      <PageHead
        title="Spec sheets and certificates"
        intro="One list of every Veola document. PDFs open without a form. Expired certificates are removed automatically."
      />
      <section
        className="wrap"
        style={{ paddingBottom: "var(--section-pad)" }}
        aria-label="Documents"
        data-chapter="Documents"
      >
        <Suspense fallback={<ResourceListView f={{ type: "all", yarn: "all", unit: "all" }} />}>
          <ResourceList />
        </Suspense>
        <p className="notice mt-32 measure">
          Placeholder rows. Titles, dates, file sizes and PDFs will come from Indorama.
        </p>
      </section>
      <EnquiryBand />
    </>
  );
}
