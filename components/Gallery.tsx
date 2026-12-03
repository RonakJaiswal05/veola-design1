"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ImageRef } from "@/content/data";

/**
 * 2×2 unit gallery (reference/mockups/unit.png): three photographs and a
 * "All photographs" tile that opens every photograph in a native <dialog> lightbox.
 */
export default function Gallery({ images }: { images: ImageRef[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const shown = images.slice(0, 3);
  const current = index === null ? null : images[index];
  const many = images.length > 1;

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const go = (delta: number) =>
    setIndex((i) => (i === null ? 0 : (i + delta + images.length) % images.length));

  return (
    <>
      <ul className="gallery">
        {shown.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              className="gallery__btn"
              onClick={() => open(i)}
              aria-label={`Enlarge: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt=""
                width={img.width}
                height={img.height}
                sizes="(min-width: 1200px) 290px, (min-width: 900px) 24vw, 50vw"
              />
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            className="gallery__more"
            onClick={() => open(0)}
            aria-label={`Open the gallery, ${images.length} photographs`}
          >
            All photographs
          </button>
        </li>
      </ul>
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current?.alt ?? "Gallery"}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        onKeyDown={(e) => {
          if (!many) return;
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onClose={() => setIndex(null)}
      >
        {current ? (
          <figure>
            <Image
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="(min-width: 1100px) 1100px, 100vw"
            />
            <figcaption>
              <span>
                {current.alt}
                {current.placeholder ? " (placeholder photograph)" : ""}
              </span>
              {many ? (
                <span className="lightbox__nav">
                  <button type="button" className="link-btn on-dark-link" onClick={() => go(-1)}>
                    Previous
                  </button>
                  <span aria-live="polite">
                    {(index ?? 0) + 1} of {images.length}
                  </span>
                  <button type="button" className="link-btn on-dark-link" onClick={() => go(1)}>
                    Next
                  </button>
                </span>
              ) : null}
            </figcaption>
          </figure>
        ) : null}
        <button
          type="button"
          className="lightbox__close"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close gallery"
          autoFocus
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
