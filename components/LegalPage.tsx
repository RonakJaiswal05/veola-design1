import type { ReactNode } from "react";
import { Breadcrumb } from "@/components/ui";

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Breadcrumb items={[{ label: title }]} />
      <article className="wrap center-page prose measure" style={{ paddingTop: 32 }}>
        <h1 className="t-h1">{title}</h1>
        <p className="notice">
          Placeholder for the concept. Indorama’s legal team will supply the final text before
          launch.
        </p>
        {children}
      </article>
    </>
  );
}
