"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { countries, enquiryTypes, unitBySlug, yarns } from "@/content/data";
import {
  fieldOrder,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
} from "@/lib/enquiry";
import { ErrorIcon } from "@/components/ui";

type Values = {
  name: string;
  company: string;
  email: string;
  country: string;
  type: string;
  yarn: string;
  volume: string;
  message: string;
  consent: boolean;
  unit: string;
  website: string;
};

export default function EnquiryForm({
  defaultYarn = "",
  layout = "full",
  idPrefix = "enq",
}: {
  defaultYarn?: string;
  layout?: "full" | "side";
  idPrefix?: string;
}) {
  const router = useRouter();
  const [values, setValues] = useState<Values>({
    name: "",
    company: "",
    email: "",
    country: "",
    type: "",
    yarn: defaultYarn,
    volume: "",
    message: "",
    consent: false,
    unit: "",
    website: "",
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<EnquiryField, boolean>>>({});
  const [showSummary, setShowSummary] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
  const summaryRef = useRef<HTMLDivElement>(null);

  // Pre-fill from the URL: /enquire?yarn=…&unit=…&type=…
  useEffect(() => {
    // Read the URL after hydration so server and client markup match.
    const p = new URLSearchParams(window.location.search);
    const yarn = p.get("yarn");
    const unit = p.get("unit");
    const type = p.get("type");
    const fabric = p.get("fabric")?.slice(0, 40);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValues((v) => ({
      ...v,
      message: fabric && !v.message ? `Fabric: ${fabric}` : v.message,
      yarn: yarn && yarns.some((y) => y.slug === yarn) ? yarn : v.yarn,
      unit: unit && unitBySlug(unit) ? unit : v.unit,
      type: type && (enquiryTypes as readonly string[]).includes(type) ? type : v.type,
    }));
  }, []);

  const id = (f: string) => `${idPrefix}-${f}`;

  const runValidation = (v: Values) => {
    const r = validateEnquiry({ ...v });
    return r.ok ? {} : r.errors;
  };

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    const next = { ...values, [k]: val };
    setValues(next);
    if (touched[k as EnquiryField] || showSummary) {
      const e = runValidation(next);
      setErrors((prev) => ({ ...prev, [k]: e[k as EnquiryField] }));
    }
  };

  const blur = (k: EnquiryField) => {
    setTouched((t) => ({ ...t, [k]: true }));
    // leaving an untouched empty field is not an error until the visitor submits
    if (!values[k] && !showSummary) return;
    const e = runValidation(values);
    // only show "required" errors once the visitor has typed something or left a field they visited
    setErrors((prev) => ({ ...prev, [k]: e[k] }));
  };

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = runValidation(values);
    setErrors(e);
    if (Object.keys(e).length) {
      setShowSummary(true);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, source: window.location.pathname }),
      });
      const json = (await res.json()) as { ok: boolean; errors?: EnquiryErrors; redirect?: string };
      if (json.ok) {
        router.push(json.redirect ?? "/enquire/thank-you");
        return;
      }
      const fieldErrors = json.errors ?? {};
      if (!fieldOrder.some((f) => fieldErrors[f])) {
        setStatus("failed");
        return;
      }
      setErrors(fieldErrors);
      setShowSummary(true);
      setStatus("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
    } catch {
      setStatus("failed");
    }
  }

  const errorList = fieldOrder.filter((f) => errors[f]);
  const unit = values.unit ? unitBySlug(values.unit) : undefined;

  const fieldProps = (f: EnquiryField) => ({
    id: id(f),
    name: f,
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? id(`${f}-error`) : undefined,
    onBlur: () => blur(f),
  });

  const err = (f: EnquiryField) =>
    errors[f] ? (
      <p className="field__error" id={id(`${f}-error`)}>
        <ErrorIcon />
        {errors[f]}
      </p>
    ) : null;

  const two = layout === "full" ? "form__row form__row--2" : "form__row";

  return (
    <form
      className="form"
      id="enquiry-form"
      action="/api/enquiry"
      method="post"
      noValidate
      onSubmit={onSubmit}
    >
      {showSummary && errorList.length > 0 ? (
        <div className="form-summary" role="alert" tabIndex={-1} ref={summaryRef}>
          <h2>Check {errorList.length === 1 ? "this field" : `these ${errorList.length} fields`}</h2>
          <ul>
            {errorList.map((f) => (
              <li key={f}>
                <a href={`#${id(f === "type" ? "type-Quote" : f)}`}>{errors[f]}</a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {unit ? (
        <p className="notice">
          Your enquiry will go to the team for the {unit.country} unit ({unit.cityShort}).{" "}
          <button
            type="button"
            className="link-btn"
            onClick={() => set("unit", "")}
          >
            Send to any unit
          </button>
        </p>
      ) : null}
      <input type="hidden" name="unit" value={values.unit} />

      <div className={two}>
        <div className="field" data-invalid={!!errors.name}>
          <label htmlFor={id("name")}>
            Name <span className="req" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <input
            className="input"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            {...fieldProps("name")}
          />
          {err("name")}
        </div>
        <div className="field" data-invalid={!!errors.company}>
          <label htmlFor={id("company")}>
            Company <span className="req" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <input
            className="input"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => set("company", e.target.value)}
            {...fieldProps("company")}
          />
          {err("company")}
        </div>
      </div>

      <div className={two}>
        <div className="field" data-invalid={!!errors.email}>
          <label htmlFor={id("email")}>
            Business email <span className="req" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <input
            className="input"
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            placeholder="name@company.com"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            {...fieldProps("email")}
          />
          {err("email")}
        </div>
        <div className="field" data-invalid={!!errors.country}>
          <label htmlFor={id("country")}>
            Country <span className="req" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <select
            className="select"
            autoComplete="country-name"
            value={values.country}
            onChange={(e) => set("country", e.target.value)}
            {...fieldProps("country")}
          >
            <option value="">Select a country</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {err("country")}
        </div>
      </div>

      <fieldset
        className="field filter-group"
        data-invalid={!!errors.type}
        aria-describedby={errors.type ? id("type-error") : undefined}
      >
        <legend>
          Enquiry type <span className="req" aria-hidden="true">*</span>
          <span className="sr-only"> (required)</span>
        </legend>
        <div className="segmented">
          {enquiryTypes.map((t) => (
            <label key={t}>
              <input
                type="radio"
                name="type"
                id={id(`type-${t}`)}
                value={t}
                checked={values.type === t}
                onChange={() => set("type", t)}
              />
              {t}
            </label>
          ))}
        </div>
        {err("type")}
      </fieldset>

      <div className={two}>
        <div className="field" data-invalid={!!errors.yarn}>
          <label htmlFor={id("yarn")}>Yarn of interest</label>
          <select
            className="select"
            value={values.yarn}
            onChange={(e) => set("yarn", e.target.value)}
            {...fieldProps("yarn")}
          >
            <option value="">Select a yarn</option>
            {yarns.map((y) => (
              <option key={y.slug} value={y.slug}>
                {y.shortName}
              </option>
            ))}
            <option value="not-sure">Not sure yet</option>
          </select>
          {err("yarn")}
        </div>
        <div className="field">
          <label htmlFor={id("volume")}>Monthly volume</label>
          <input
            className="input"
            type="text"
            placeholder="For example, in kg or tonnes"
            value={values.volume}
            onChange={(e) => set("volume", e.target.value)}
            id={id("volume")}
            name="volume"
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor={id("message")}>Message</label>
        <p className="field__hint" id={id("message-hint")}>
          Your fabric, count, end use or anything else we should know.
        </p>
        <textarea
          className="textarea"
          rows={layout === "side" ? 4 : 5}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          id={id("message")}
          name="message"
          aria-describedby={id("message-hint")}
        />
      </div>

      {/* invisible spam protection; no puzzle CAPTCHA */}
      <div className="hp-field" aria-hidden="true">
        <label htmlFor={id("website")}>Leave this field empty</label>
        <input
          id={id("website")}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => set("website", e.target.value)}
        />
      </div>

      <div className="field" data-invalid={!!errors.consent}>
        <label className="consent" htmlFor={id("consent")} style={{ fontWeight: 400 }}>
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => set("consent", e.target.checked)}
            {...fieldProps("consent")}
          />
          <span>
            I agree that Indorama may use these details to reply to my enquiry, as set out in the{" "}
            <Link href="/privacy">privacy notice</Link>. <span className="sr-only">(required)</span>
          </span>
        </label>
        {err("consent")}
      </div>

      <div>
        <button
          type="submit"
          className="btn btn--primary"
          style={layout === "side" ? { width: "100%" } : undefined}
          disabled={status === "sending"}
          aria-disabled={status === "sending"}
        >
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        {status === "failed" ? (
          <p className="field__error" role="alert">
            <ErrorIcon />
            The enquiry could not be sent. Check your connection and try again.
          </p>
        ) : null}
        <p className="t-small t-slate mt-16">Fields marked * are required.</p>
      </div>
    </form>
  );
}
