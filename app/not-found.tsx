import Link from "next/link";
import Strand from "@/components/Strand";

export default function NotFound() {
  return (
    <section className="center-page" aria-labelledby="nf-h">
      <div className="loose-strand" aria-hidden="true">
        <Strand variant="loose" coreEnd={0.62} />
      </div>
      <div className="wrap">
        <h1 id="nf-h" className="t-display">
          This page has come loose.
        </h1>
        <p className="t-lead mt-16 measure t-slate">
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
      </div>
    </section>
  );
}
