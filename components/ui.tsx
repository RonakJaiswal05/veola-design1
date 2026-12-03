import Link from "next/link";
import type { ReactNode } from "react";
import type { Maybe } from "@/content/data";

export const TBC_TEXT = "To be confirmed by Indorama";

/** Neutral placeholder for data Indorama has not supplied. Never an invented value. */
export function Tbc({ children, label }: { children?: ReactNode; label?: string }) {
  return <em className="tbc">{children ?? label ?? TBC_TEXT}</em>;
}

/** Grey bar placeholder, for spec tables and fact rows. */
export function TbcBar({ width = 140 }: { width?: number }) {
  return (
    <>
      <span className="tbc-bar" style={{ ["--bar" as string]: `${width}px` }} aria-hidden="true" />
      <span className="sr-only">{TBC_TEXT}</span>
    </>
  );
}

export function Value({ v, bar, width }: { v: Maybe<string>; bar?: boolean; width?: number }) {
  if (v) return <>{v}</>;
  return bar ? <TbcBar width={width} /> : <Tbc />;
}

export type Crumb = { label: string; href?: string };

export function Breadcrumb({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  return (
    <nav className="breadcrumb wrap" aria-label="Breadcrumb">
      <ol>
        {all.map((c, i) => (
          <li key={i}>
            {c.href && i < all.length - 1 ? (
              <Link href={c.href}>{c.label}</Link>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHead({
  title,
  intro,
  children,
}: {
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="page-head wrap">
      <h1 className="t-h1">{title}</h1>
      {intro ? <p className="page-head__intro t-lead">{intro}</p> : null}
      {children}
    </header>
  );
}

export function EnquiryBand({
  title = (
    <>
      Send us your fabric spec.
      <br /> We’ll tell you which Veola fits.
    </>
  ),
  href = "/enquire",
  cta = "Send an enquiry",
}: {
  title?: ReactNode;
  href?: string;
  cta?: string;
}) {
  return (
    <section className="enquiry-band on-dark" aria-labelledby="enquiry-band-title">
      <div className="wrap enquiry-band__inner">
        <div>
          <h2 id="enquiry-band-title">{title}</h2>
          <Link href={href} className="btn btn--inverse">
            {cta}
          </Link>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="enquiry-band__symbol"
          src="/brand/veola_symbol_white.svg"
          alt=""
          width={260}
          height={260}
        />
      </div>
    </section>
  );
}

export function ErrorIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="8.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 5.5v5.5M10 13.5v1" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function DownloadItem({
  type,
  title,
  meta,
  href,
}: {
  type: string;
  title: ReactNode;
  meta: ReactNode;
  href: Maybe<string>;
}) {
  return (
    <div className="download">
      <span className="download__type">PDF</span>
      <div>
        <p className="download__title">
          {href ? <a href={href}>{title}</a> : title}
        </p>
        <p className="download__meta">
          {type} · {meta}
        </p>
        {!href ? <Tbc label="File to be supplied by Indorama" /> : null}
      </div>
    </div>
  );
}
