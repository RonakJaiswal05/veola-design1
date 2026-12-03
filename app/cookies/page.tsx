import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { Tbc } from "@/components/ui";

export const metadata: Metadata = {
  title: "Cookies",
  description: "Which cookies the Veola by Indorama website uses.",
};

export default function CookiesPage() {
  return (
    <LegalPage title="Cookies">
      <p>
        This concept site sets no analytics or marketing cookies. If analytics are added at
        launch, they will only run after you agree in a cookie banner.
      </p>
      <h2 className="t-h2">Cookies used at launch</h2>
      <p>
        <Tbc />
      </p>
    </LegalPage>
  );
}
