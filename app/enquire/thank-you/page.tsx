import type { Metadata } from "next";
import Link from "next/link";
import { Tbc } from "@/components/ui";
import { site } from "@/content/data";

export const metadata: Metadata = {
  title: "Thank you",
  description: "Your Veola enquiry is with our yarn team.",
};

export default function ThankYouPage() {
  return (
    <section className="wrap center-page" aria-labelledby="ty-h">
      <svg className="ty-mark" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="30" fill="none" stroke="#14A8A6" strokeWidth="2" />
        <path d="M20 33l8 8 16-18" fill="none" stroke="#0B6E6C" strokeWidth="2.5" />
      </svg>
      <h1 id="ty-h" className="t-statement mt-24" style={{ maxWidth: "16em" }}>
        Thank you. Your enquiry is with our yarn team.
      </h1>
      <p className="t-lead mt-16 measure">
        We’ll reply within{" "}
        {site.responseTime ?? <Tbc label="[response time to be confirmed by Indorama]" />}.
        {site.emailDelivery ? " A copy of your enquiry has been sent to your email." : null}
      </p>
      <p className="notice mt-24 measure">
        Draft for review: enquiries are validated and logged, but no emails are sent until
        Indorama confirms the sales inboxes.
      </p>
      <div className="btn-row mt-40">
        <Link href="/yarns" className="btn btn--secondary">
          Explore the yarns
        </Link>
        <Link href="/" className="btn btn--secondary">
          Back to home
        </Link>
      </div>
    </section>
  );
}
