"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { TbcBar } from "@/components/ui";
import { resources, units, yarns, type Resource } from "@/content/data";

type F = { type: string; yarn: string; unit: string };
const types = ["Spec sheet", "Certificate", "Brochure"];

function read(sp: URLSearchParams | null): F {
  const type = sp?.get("type") ?? "all";
  const yarn = sp?.get("yarn") ?? "all";
  const unit = sp?.get("unit") ?? "all";
  return {
    type: types.includes(type) ? type : "all",
    yarn: yarns.some((y) => y.slug === yarn) ? yarn : "all",
    unit: units.some((u) => u.slug === unit) ? unit : "all",
  };
}

function Meta({ label, v }: { label: string; v: string | null }) {
  return (
    <div>
      <dt className="res-label">{label}: </dt>
      <dd>{v ?? <TbcBar width={72} />}</dd>
    </div>
  );
}

export function ResourceListView({ f, onChange }: { f: F; onChange?: (f: F) => void }) {
  const shown = resources.filter(
    (r: Resource) =>
      (f.type === "all" || r.type === f.type) &&
      (f.yarn === "all" || r.yarn === f.yarn) &&
      (f.unit === "all" || r.unit === f.unit || r.unit === "all") &&
      !(r.validUntil && new Date(r.validUntil) < new Date()),
  );
  const sel = (key: keyof F, label: string, opts: { v: string; l: string }[]) => (
    <div className="field">
      <label htmlFor={`res-${key}`}>{label}</label>
      <select
        id={`res-${key}`}
        className="select"
        value={f[key]}
        onChange={(e) => onChange?.({ ...f, [key]: e.target.value })}
      >
        <option value="all">All</option>
        {opts.map((o) => (
          <option key={o.v} value={o.v}>
            {o.l}
          </option>
        ))}
      </select>
    </div>
  );
  return (
    <>
      <div className="res-filters" role="group" aria-label="Filter documents">
        {sel("type", "Type", types.map((t) => ({ v: t, l: t })))}
        {sel("yarn", "Yarn", yarns.map((y) => ({ v: y.slug, l: y.shortName })))}
        {sel("unit", "Unit", [...units].reverse().map((u) => ({ v: u.slug, l: u.country })))}
      </div>
      <p className="result-count mt-24" role="status" aria-live="polite">
        {shown.length === 1 ? "1 document" : `${shown.length} documents`}
      </p>
      <div className="res-head mt-16" aria-hidden="true">
        <span>Type</span>
        <span>Title</span>
        <span>Unit</span>
        <span>Issued</span>
        <span>Valid until</span>
        <span>File</span>
      </div>
      <ul className="res-list">
        {shown.map((r) => {
          const unit = r.unit === "all" ? "All units" : units.find((u) => u.slug === r.unit)!.country;
          return (
            <li key={r.id} className="res-item">
              <span className="tag" style={{ justifySelf: "start" }}>{r.type}</span>
              <div>
                <p className="res-item__title">{r.title ?? r.fallbackTitle}</p>
                {!r.title ? <p className="tbc">Title to be confirmed by Indorama</p> : null}
              </div>
              <span className="res-cell">{unit}</span>
              <dl className="res-item__meta res-cells">
                <Meta label="Issued" v={r.issued} />
                <Meta label="Valid until" v={r.type === "Certificate" ? r.validUntil : "n/a"} />
              </dl>
              <span>
                {r.href ? (
                  <a href={r.href}>
                    PDF{r.size ? `, ${r.size}` : ""}
                  </a>
                ) : (
                  <span className="t-small t-slate">PDF to be supplied</span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
      {shown.length === 0 ? (
        <div className="empty-state mt-16">
          <p>No documents match these filters yet.</p>
          <button type="button" className="link-btn mt-8" onClick={() => onChange?.({ type: "all", yarn: "all", unit: "all" })}>
            Clear filters
          </button>
        </div>
      ) : null}
    </>
  );
}

export default function ResourceList() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const f = read(sp);
  const onChange = (n: F) => {
    const p = new URLSearchParams();
    (Object.keys(n) as (keyof F)[]).forEach((k) => n[k] !== "all" && p.set(k, n[k]));
    const q = p.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  };
  return <ResourceListView f={f} onChange={onChange} />;
}
