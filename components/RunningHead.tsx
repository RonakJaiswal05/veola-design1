"use client";

import { useEffect, useState } from "react";

/**
 * The report's running head: the page's title on the left, and the chapter the
 * reader is in on the right, updated as they read. It is the only thing that
 * travels with the scroll.
 */
export default function RunningHead({ title }: { title: string }) {
  const [chapter, setChapter] = useState<string | null>(null);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setChapter((e.target as HTMLElement).dataset.chapter ?? null);
        }
      },
      // a thin reading line a third of the way down the screen
      { rootMargin: "-33% 0px -66% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="running-head">
      <div className="wrap running-head__inner">
        <span className="running-head__title">{title}</span>
        <span className="running-head__chapter">{chapter}</span>
      </div>
    </div>
  );
}
