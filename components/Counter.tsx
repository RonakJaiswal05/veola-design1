"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { fabrics, units, yarns, type EndUse } from "@/content/data";

const groups: { use: EndUse; label: string; items: readonly string[] }[] = [
  { use: "knitting", label: "Knitting, waxed", items: fabrics.knitting.items },
  { use: "weaving", label: "Weaving, unwaxed", items: fabrics.weaving.items },
];

/**
 * The counter: the question a buyer is asked at the stand, "What are you making?",
 * answered with the Veola yarn that fits that fabric and a sample request already filled in.
 */
export default function Counter({ lift = false }: { lift?: boolean }) {
  const [fabric, setFabric] = useState<string>(fabrics.knitting.items[0]);
  const [printed, setPrinted] = useState(false);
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
    <section
      className={`counter${lift ? " counter--lift" : ""}`}
      aria-labelledby={`${name}-title`}
    >
      <div className="counter__grid">
        <div>
          <h2 id={`${name}-title`}>What are you making?</h2>
          <p className="counter__hint">Pick a fabric and we’ll show you the Veola that fits.</p>
          <fieldset className="counter__groups">
            <legend className="sr-only">Fabric</legend>
            {groups.map((g) => (
              <div key={g.use}>
                <p className="counter__group-label" aria-hidden="true">
                  {g.label}
                </p>
                <div className="counter__opts">
                  {g.items.map((f) => (
                    <label key={f} className="fabric-opt">
                      <input
                        type="radio"
                        name={name}
                        value={f}
                        checked={fabric === f}
                        onChange={() => {
                          setFabric(f);
                          setPrinted(true);
                        }}
                        aria-label={`${f}, ${g.label.toLowerCase()}`}
                      />
                      <span>{f}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </fieldset>
        </div>

        <div className="counter__answer" data-printed={printed} aria-live="polite">
          <div className="counter__print" key={fabric}>
            <p className="counter__yarn">{yarn.name}</p>
            <p className="counter__line">{yarn.line}</p>
            <p className="counter__units">
              For {fabric.toLowerCase()}. Spun at {made.join("; ")}. Other units to be confirmed
              by Indorama.
            </p>
          </div>
          <div className="counter__actions">
            <Link href={sampleHref} className="btn btn--inverse">
              Request a sample
            </Link>
            <Link href={`/yarns/${yarn.slug}`}>See the yarn</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
