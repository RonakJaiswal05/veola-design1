import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { Tbc } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Veola by Indorama uses the details you send through the enquiry form.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy notice">
      <h2 className="t-h2">What we collect</h2>
      <p>
        When you send an enquiry we receive your name, company, business email, country, enquiry
        type and anything else you choose to tell us: the yarn, monthly volume and your message.
      </p>
      <h2 className="t-h2">Why we use it</h2>
      <p>Only to reply to your enquiry and route it to the right sales team and unit.</p>
      <h2 className="t-h2">Who is responsible</h2>
      <p>
        Data controller: <Tbc label="Indorama entity to be confirmed" />
      </p>
      <h2 className="t-h2">How long we keep it</h2>
      <p>
        <Tbc label="Retention period to be confirmed by Indorama" />
      </p>
      <h2 className="t-h2">Your rights and contact</h2>
      <p>
        <Tbc label="Privacy contact to be confirmed by Indorama" />
      </p>
    </LegalPage>
  );
}
