"use client";

import { useState } from "react";

/**
 * A note marker. A press opens its note in place, just under the passage, and a
 * second press closes it. Without JavaScript it is a plain link to the note.
 */
export default function NoteMark({ n }: { n: number | string }) {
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
        role="button"
        aria-controls={id}
        aria-expanded={open}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === " ") {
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
