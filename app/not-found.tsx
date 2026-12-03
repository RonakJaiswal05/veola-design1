import Link from "next/link";
import { Plate } from "@/components/Report";
import { photos } from "@/content/data";

export default function NotFound() {
  return (
    <section className="center-page nf" aria-labelledby="nf-h">
      <div className="wrap">
        <h1 id="nf-h" className="t-cover">
          This page has come loose.
        </h1>
        <p className="t-lead mt-24 measure">
          The link may be old: veola.co has been rebuilt. Try the yarns or send us an enquiry.
        </p>
        <div className="btn-row btn-row--stack mt-32">
          <Link href="/yarns" className="btn btn--primary">
            Explore the yarns
          </Link>
          <Link href="/enquire" className="btn btn--secondary">
            Send an enquiry
          </Link>
        </div>
        <Plate
          fig={1}
          img={photos.sliverClose}
          caption="Cotton sliver, coiled in cans, Indonesia unit, Purwakarta."
          sizes="(min-width: 1200px) 1200px, 100vw"
          priority
        />
      </div>
    </section>
  );
}
