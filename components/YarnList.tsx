"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Plate } from "@/components/Report";
import { units, yarns, type EndUse, type UnitSlug } from "@/content/data";

type Filters = { use: EndUse | "all"; unit: UnitSlug | "all" };

const uses: { v: Filters["use"]; label: string }[] = [
  { v: "all", label: "All" },
  { v: "knitting", label: "Knitting" },
  { v: "weaving", label: "Weaving" },
];

function readFilters(sp: URLSearchParams | null): Filters {
  const use = sp?.get("use");
  const unit = sp?.get("unit");
  return {
    use: use === "knitting" || use === "weaving" ? use : "all",
    unit: units.some((u) => u.slug === unit) ? (unit as UnitSlug) : "all",
  };
}

export function YarnListView({
  filters,
  onChange,
}: {
  filters: Filters;
  onChange?: (f: Filters) => void;
}) {
  const shown = yarns.filter(
    (y) =>
      (filters.use === "all" || y.endUse === filters.use) &&
      (filters.unit === "all" || y.units.includes(filters.unit)),
  );
  const unitName = units.find((u) => u.slug === filters.unit)?.country;

  return (
    <>
      <div className="filters" role="group" aria-label="Filter yarns">
        <fieldset className="filter-group">
          <legend>End use</legend>
          <div className="filter-group__opts">
            {uses.map((u) => (
              <button
                key={u.v}
                type="button"
                className="chip-btn"
                aria-pressed={filters.use === u.v}
                onClick={() => onChange?.({ ...filters, use: u.v })}
              >
                {u.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="filter-group">
          <legend>Unit</legend>
          <div className="filter-group__opts">
            <button
              type="button"
              className="chip-btn"
              aria-pressed={filters.unit === "all"}
              onClick={() => onChange?.({ ...filters, unit: "all" })}
            >
              All units
            </button>
            {[...units].reverse().map((u) => (
              <button
                key={u.slug}
                type="button"
                className="chip-btn"
                aria-pressed={filters.unit === u.slug}
                onClick={() => onChange?.({ ...filters, unit: u.slug })}
              >
                {u.country}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <p className="result-count mt-24" role="status" aria-live="polite">
        {shown.length === 1 ? "1 yarn" : `${shown.length} yarns`}
        {filters.use !== "all" ? ` for ${filters.use}` : ""}
        {unitName ? ` confirmed at the ${unitName} unit` : ""}
      </p>

      {shown.length ? (
        <ul className="yarn-rows mt-16">
          {shown.map((y, i) => (
            <li key={y.slug} className="yarn-row">
              <Plate
                fig={i + 1}
                img={y.photo}
                caption={y.photoPlate}
                sizes="(min-width: 900px) 240px, 100vw"
                priority={i === 0}
              />
              <div>
                <h2 className="yarn-row__name">
                  <Link href={`/yarns/${y.slug}`}>{y.name}</Link>
                </h2>
                <p className="yarn-row__line">{y.line}</p>
              </div>
              <div className="yarn-row__meta">
                <p className="t-label">For</p>
                <p className="yarn-row__fabrics">
                  {y.fabrics.map((f, i) => (i ? f.toLowerCase() : f)).join(", ")}
                </p>
              </div>
              <div className="yarn-row__meta">
                <div className="tags">
                  <span className="tag">{y.endUse === "knitting" ? "Knitting" : "Weaving"}</span>
                  <span className="tag">{y.finish}</span>
                  {y.units.map((s) => (
                    <span key={s} className="tag">
                      {units.find((u) => u.slug === s)?.country}
                    </span>
                  ))}
                </div>
                <p className="t-small t-slate">Other units: to be confirmed by Indorama</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state mt-16">
          <h2 className="t-h3">No Veola yarns confirmed for the {unitName} unit yet</h2>
          <p className="mt-8 t-slate measure">
            Indorama is confirming which yarns each unit spins. Ask our yarn team and we’ll
            tell you what the {unitName} unit can supply.
          </p>
          <div className="btn-row mt-24">
            <Link
              href={`/enquire?unit=${filters.unit}`}
              className="btn btn--primary"
            >
              Ask the {unitName} unit
            </Link>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => onChange?.({ use: filters.use, unit: "all" })}
            >
              Show all units
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default function YarnList() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const filters = readFilters(sp);
  const onChange = (f: Filters) => {
    const p = new URLSearchParams();
    if (f.use !== "all") p.set("use", f.use);
    if (f.unit !== "all") p.set("unit", f.unit);
    const q = p.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  };
  return <YarnListView filters={filters} onChange={onChange} />;
}
