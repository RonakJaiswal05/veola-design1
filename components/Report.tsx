import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { ImageRef } from "@/content/data";

/**
 * The report's working parts: figure plates captioned "Fig. n", and numbered notes
 * that tie a claim to its evidence. A note marker lights its margin note on hover
 * or focus (CSS :has), and links to it (:target) on small screens.
 */

export type Note = {
  n: number | string;
  text: ReactNode;
  /** Where the evidence lives on this site. */
  href?: string;
  source?: string;
  /** Shown when the evidence is still to come from Indorama. */
  tbc?: string;
};

export { default as NoteMark } from "@/components/NoteMark";

export function NoteList({
  notes,
  className = "",
  label = "Notes",
}: {
  notes: Note[];
  className?: string;
  label?: string;
}) {
  return (
    <ol className={`notes ${className}`.trim()} aria-label={label}>
      {notes.map((x) => (
        <li key={x.n} id={`note-${x.n}`} className="note" data-n={x.n}>
          <span className="note__n" aria-hidden="true">
            {x.n}
          </span>
          <p className="note__text">{x.text}</p>
          {x.href ? (
            <Link className="note__src" href={x.href}>
              {x.source}
            </Link>
          ) : (
            <p className="note__tbc">{x.tbc ?? "Evidence to be supplied by Indorama"}</p>
          )}
        </li>
      ))}
    </ol>
  );
}

/** A photographic plate with its figure caption. Every figure has its own link. */
export function Plate({
  fig,
  img,
  caption,
  className = "",
  sizes,
  priority = false,
}: {
  fig: number | string;
  img: ImageRef;
  caption: ReactNode;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <figure className={`plate ${className}`.trim()} id={`fig-${fig}`}>
      <div className="plate__img">
        <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} />
      </div>
      <figcaption className="plate__cap">
        <a href={`#fig-${fig}`} className="plate__fig">
          Fig. {fig}
        </a>{" "}
        {caption}
      </figcaption>
    </figure>
  );
}

/** A plate whose photograph Indorama has still to supply. */
export function EmptyPlate({
  fig,
  caption,
  text,
  className = "",
}: {
  fig: number | string;
  caption: ReactNode;
  text: string;
  className?: string;
}) {
  return (
    <figure className={`plate plate--empty ${className}`.trim()} id={`fig-${fig}`}>
      <div className="plate__img">
        <p>{text}</p>
      </div>
      <figcaption className="plate__cap">
        <a href={`#fig-${fig}`} className="plate__fig">
          Fig. {fig}
        </a>{" "}
        {caption}
      </figcaption>
    </figure>
  );
}

/** A chapter opener: one statement, an optional short line, and an optional link. */
export function ChapterHead({
  id,
  title,
  intro,
  link,
}: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  link?: { href: string; label: string };
}) {
  return (
    <div className="chapter-head">
      <h2 id={id} className="t-statement">
        {title}
      </h2>
      {intro || link ? (
        <div className="chapter-head__side">
          {intro ? <p>{intro}</p> : null}
          {link ? (
            <Link href={link.href} className="text-link">
              {link.label}
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
