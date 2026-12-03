"use client";

import { useState, useSyncExternalStore } from "react";

const SMALL = "(max-width: 767px)";
function subscribe(cb: () => void) {
  const mq = window.matchMedia(SMALL);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/**
 * A note marker. On a phone it opens its note in place, just under the passage;
 * on wider screens the note already sits in the margin, and a press pins it lit.
 * Without JavaScript it is a plain link to the note.
 */
export default function NoteMark({ n }: { n: number | string }) {
  const small = useSyncExternalStore(subscribe, () => window.matchMedia(SMALL).matches, () => false);
  const [open, setOpen] = useState(false);
  const id = `note-${n}`;

  const toggle = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const note = document.getElementById(id);
    if (!note) return;
    const next = !open;
    setOpen(next);
    note.toggleAttribute("data-open", next);
  };

  return (
    <sup className="nm-wrap">
      <a
        className="nm"
        href={`#${id}`}
        data-n={n}
        aria-describedby={id}
        aria-controls={id}
        aria-expanded={small ? open : undefined}
        aria-pressed={small ? undefined : open}
        role={small ? undefined : "button"}
        onClick={toggle}
        onKeyDown={(e) => {
          if (!small && e.key === " ") {
            e.preventDefault();
            e.currentTarget.click();
          }
        }}
      >
        <span className="sr-only">note </span>
        {n}
      </a>
    </sup>
  );
}
