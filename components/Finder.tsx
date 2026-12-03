"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { fabrics, units, yarns, type EndUse } from "@/content/data";

const groups: { use: EndUse; label: string; items: readonly string[] }[] = [
  { use: "knitting", label: "Knitting, waxed", items: fabrics.knitting.items },
  { use: "weaving", label: "Weaving, unwaxed", items: fabrics.weaving.items },
];

/**
 * "Find the yarn for your fabric": pick what you make, and the report answers with the
 * Veola that fits, where it is spun, and a sample request already filled in.
 */
export default function Finder({ fig }: { fig: number | string }) {
  const [fabric, setFabric] = useState<string>(fabrics.knitting.items[0]);
  const name = useId();

  const use: EndUse = (fabrics.knitting.items as readonly string[]).includes(fabric)
    ? "knitting"
    : "weaving";
  const yarn = yarns.find((y) => y.endUse === use) ?? yarns[0];
  const made = yarn.units
    .map((s) => units.find((u) => u.slug === s))
    .filter(Boolean)
    .map((u) => `${u!.cityShort}, ${u!.country}`);
  const sampleHref = `/enquire?yarn=${yarn.slug}&type=Sample&fabric=${encodeURIComponent(fabric)}`;

  return (
    <div className="finder">
      <fieldset className="finder__groups">
        <legend className="finder__legend">What are you making?</legend>
        {groups.map((g) => (
          <div key={g.use} className="finder__row">
            <p className="finder__label" aria-hidden="true">
              {g.label}
            </p>
            <div className="finder__opts">
              {g.items.map((f) => (
                <label key={f} className="finder__opt">
                  <input
                    type="radio"
                    name={name}
                    value={f}
                    checked={fabric === f}
                    onChange={() => setFabric(f)}
                    aria-label={`${f}, ${g.label.toLowerCase()}`}
                  />
                  <span>{f}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </fieldset>

      <div className="finder__answer" aria-live="polite">
        <figure className="finder__fig" id={`fig-${fig}`}>
          <div className="finder__img" key={yarn.slug}>
            <Image
              src={yarn.photo.src}
              alt={yarn.photo.alt}
              fill
              sizes="(min-width: 1100px) 300px, (min-width: 700px) 40vw, 100vw"
            />
          </div>
          <figcaption className="plate__cap">
            <a href={`#fig-${fig}`} className="plate__fig">
              Fig. {fig}
            </a>{" "}
            {yarn.photoPlate}.
          </figcaption>
        </figure>
        <div className="finder__text" key={fabric}>
          <p className="finder__yarn">{yarn.name}</p>
          <p className="finder__line">{yarn.line}</p>
          <p className="finder__units">
            For {fabric.toLowerCase()}. Spun at {made.join("; ")}. Other units to be confirmed by
            Indorama.
          </p>
          <div className="finder__actions">
            <Link href={sampleHref} className="btn btn--primary">
              Request a sample
            </Link>
            <Link href={`/yarns/${yarn.slug}`} className="text-link">
              Read the specification
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
