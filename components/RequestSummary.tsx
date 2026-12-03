"use client";

import { useEffect, useState } from "react";

type Req = {
  type: string;
  yarn: string;
  company: string;
  country: string;
  volume: string;
};

const EMPTY: Req = { type: "", yarn: "", company: "", country: "", volume: "" };

function read(form: HTMLFormElement): Req {
  const d = new FormData(form);
  const get = (k: string) => String(d.get(k) ?? "").trim();
  const yarnSel = form.elements.namedItem("yarn") as HTMLSelectElement | null;
  const yarnText = yarnSel && yarnSel.value ? yarnSel.selectedOptions[0]?.text ?? "" : "";
  const countrySel = form.elements.namedItem("country") as HTMLSelectElement | null;
  const countryText = countrySel && countrySel.value ? countrySel.selectedOptions[0]?.text ?? "" : "";
  return {
    type: get("type"),
    yarn: yarnText,
    company: get("company").slice(0, 60),
    country: countryText,
    volume: get("volume").slice(0, 30),
  };
}

const article: Record<string, string> = {
  Quote: "A quote",
  Sample: "A sample",
  Technical: "A technical question",
  Other: "An enquiry",
};

/**
 * "Your request": the enquiry form, written back as one sentence while it is filled in,
 * so the buyer sees what the yarn team will read.
 */
export default function RequestSummary({ formId = "enquiry-form" }: { formId?: string }) {
  const [r, setR] = useState<Req>(EMPTY);

  useEffect(() => {
    const form = document.getElementById(formId) as HTMLFormElement | null;
    if (!form) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setR(read(form)));
    };
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    // the form fills itself from the link (yarn, type) after hydration
    const t = window.setTimeout(update, 150);
    return () => {
      form.removeEventListener("input", update);
      form.removeEventListener("change", update);
      window.clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, [formId]);

  const lead = r.type ? article[r.type] ?? "An enquiry" : "An enquiry";
  const what = r.type === "Quote" ? "for" : r.type === "Sample" ? "of" : "about";

  return (
    <section className="request" aria-labelledby="request-h">
      <h2 id="request-h">Your request</h2>
      <p className="request__text">
        {lead}{" "}
        {r.yarn ? (
          <>
            {what} <b>{r.yarn}</b>
          </>
        ) : (
          <>
            {what} <i>a Veola yarn</i>
          </>
        )}
        {r.volume ? (
          <>
            , around <b>{r.volume}</b> a month
          </>
        ) : null}
        , from {r.company ? <b>{r.company}</b> : <i>your company</i>}
        {r.country ? (
          <>
            {" "}
            in <b>{r.country}</b>
          </>
        ) : null}
        .
      </p>
    </section>
  );
}
