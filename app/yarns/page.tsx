import type { Metadata } from "next";
import { Suspense } from "react";
import YarnList, { YarnListView } from "@/components/YarnList";
import { Breadcrumb, EnquiryBand, PageHead } from "@/components/ui";

export const metadata: Metadata = {
  title: "Veola yarns",
  description:
    "Veola combed compact cotton yarns for knitting (waxed) and weaving (unwaxed). Filter by end use or by the Indorama unit that makes them.",
  alternates: { canonical: "/yarns" },
};

export default function YarnsPage() {
  return (
    <>
      <div className="wall wall--joints">
        <Breadcrumb items={[{ label: "Yarns" }]} />
        <PageHead
          title="Veola yarns"
          intro="Combed compact cotton, spun for knitting and weaving. Filter by end use or by the unit that makes it."
        />
      </div>
      <section className="wrap" style={{ paddingBottom: "var(--section-pad)" }} aria-label="Yarn list">
        <Suspense fallback={<YarnListView filters={{ use: "all", unit: "all" }} />}>
          <YarnList />
        </Suspense>
      </section>
      <EnquiryBand />
    </>
  );
}
