import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { Tbc } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms of use for the Veola by Indorama website.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use">
      <h2 className="t-h2">Using this site</h2>
      <p>
        The information on this site describes Veola yarns and the Indorama units that make them.
        Specifications and figures are those published by Indorama, with their dates.
      </p>
      <h2 className="t-h2">Legal entity and governing law</h2>
      <p>
        <Tbc />
      </p>
    </LegalPage>
  );
}
