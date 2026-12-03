import Image from "next/image";
import Link from "next/link";
import { EmptyPlate, Plate } from "@/components/Report";
import { Tbc } from "@/components/ui";
import { photos, processStages, units } from "@/content/data";

/** One real photograph per stage, captioned with where it was taken. */
const stageFigs = [
  { img: photos.iktBales, cap: "Cotton modules, Uzbekistan" },
  { img: photos.iktBlowroom, cap: "Blowroom, Kokand" },
  { img: photos.carding, cap: "Carding, Purwakarta" },
  { img: photos.combing, cap: "Combing, Purwakarta" },
  { img: photos.draftingArms, cap: "Spinning frame, Purwakarta" },
  { img: photos.winders, cap: "Winding, Purwakarta" },
];
const letters = "abcdef";

/** Bale to cone as a report table: each stage leads with its result, its control beside it. */
export function ProcessTable({ fig }: { fig: number }) {
  return (
    <>
      <div className="process__head" aria-hidden="true">
        <span>Stage</span>
        <span>Result</span>
        <span>How it is controlled</span>
      </div>
      <ol className="process">
        {processStages.map((s, i) => {
          const f = stageFigs[i];
          const id = `${fig}${letters[i]}`;
          return (
            <li key={s.n} className="process__row">
              <span className="process__n" aria-hidden="true">
                {s.n}
              </span>
              <h3 className="process__name">{s.name}</h3>
              <p className="process__result">{s.text}</p>
              <p className="process__control">{s.controls}</p>
              <figure className="process__fig" id={`fig-${id}`}>
                <div className="plate__img">
                  <Image src={f.img.src} alt={f.img.alt} fill sizes="(min-width: 1000px) 224px, 104px" />
                </div>
                <figcaption className="plate__cap">
                  <a href={`#fig-${id}`} className="plate__fig">
                    Fig. {id}
                  </a>{" "}
                  {f.cap}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ol>
    </>
  );
}

export const westToEast = [...units].sort((a, b) => a.longitude - b.longitude);

/** The three units, west to east, each with its plate and the facts already published. */
export function UnitsGrid({ fig }: { fig: number }) {
  return (
    <ol className="units">
      {westToEast.map((u, i) => {
        const id = `${fig}${letters[i]}`;
        const caption = `${u.entity}, ${u.cityShort}.`;
        return (
          <li key={u.slug} className="unit">
            {u.photo ? (
              <Plate fig={id} img={u.photo} caption={caption} sizes="(min-width: 900px) 384px, 100vw" />
            ) : (
              <EmptyPlate
                fig={id}
                caption={caption}
                text="Photographs of this unit to be supplied by Indorama"
              />
            )}
            <h3 className="unit__country">{u.country}</h3>
            <p className="unit__place">{u.city}</p>
            <p className="unit__entity">{u.entity}</p>
            {u.milestones.length ? (
              <ul className="unit__facts">
                {u.milestones.map((m) => (
                  <li key={m.year}>
                    <b>{m.year}</b>
                    <span>{m.text}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="unit__facts">
                <Tbc>Unit facts to be confirmed by Indorama</Tbc>
              </p>
            )}
            <Link href={`/manufacturing/${u.slug}`} className="text-link unit__link">
              {u.country} unit
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** "On this page": the chapters, unnumbered, as a ruled strip. */
export function Contents({ items, className = "" }: { items: { href: string; label: string }[]; className?: string }) {
  return (
    <nav className={`contents ${className}`.trim()} aria-label="On this page">
      <ol>
        {items.map((c) => (
          <li key={c.href}>
            <a href={c.href}>{c.label}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
