import Link from "next/link";
import { Light } from "@/components/Stand";
import { photos } from "@/content/data";

export default function NotFound() {
  return (
    <section className="wall wall--joints center-page" aria-labelledby="nf-h">
      <div className="wrap">
        <h1 id="nf-h" className="t-hero">
          This page has come loose.
        </h1>
        <p className="t-lead mt-16 measure">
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
        <Light img={photos.sliverClose} className="nf-photo" sizes="(min-width: 1200px) 1200px, 100vw" priority />
      </div>
    </section>
  );
}
