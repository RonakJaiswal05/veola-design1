"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { nav } from "@/content/data";

function Chevron() {
  return (
    <svg className="site-nav__chev" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function isActive(pathname: string, href: string) {
  const base = href.split("?")[0];
  if (base === "/") return pathname === "/";
  return pathname === base || pathname.startsWith(base + "/");
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  // close everything on navigation
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setMenuOpen(false);
    setOpenDrop(null);
  }

  // lock scroll behind the mobile menu and take the page out of the tab order
  useEffect(() => {
    const behind = [document.getElementById("main"), document.querySelector(".site-footer")];
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    behind.forEach((el) => el?.toggleAttribute("inert", menuOpen));
    return () => {
      document.documentElement.style.overflow = "";
      behind.forEach((el) => el?.removeAttribute("inert"));
    };
  }, [menuOpen]);

  // Escape closes; click outside closes dropdowns
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
      // return focus to the dropdown's button before its menu disappears
      navRef.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
      setOpenDrop(null);
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenDrop(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Link href="/" className="site-header__logo" aria-label="Veola home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/veola_standalone_fullcolour.svg"
            alt="Veola"
            width={140}
            height={45}
          />
        </Link>

        <nav className="site-nav" aria-label="Main" ref={navRef}>
          <ul style={{ display: "flex", gap: 4 }}>
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              if ("children" in item && item.children) {
                const open = openDrop === item.label;
                const dropId = `drop-${item.label.replace(/\W+/g, "-").toLowerCase()}`;
                return (
                  <li
                    key={item.label}
                    className="site-nav__item"
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenDrop(null);
                    }}
                  >
                    <button
                      type="button"
                      className={`site-nav__link${active ? " is-active" : ""}`}
                      aria-expanded={open}
                      aria-controls={dropId}
                      onClick={() => setOpenDrop(open ? null : item.label)}
                    >
                      {item.label}
                      <Chevron />
                    </button>
                    <ul className="site-nav__menu" id={dropId} data-open={open}>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            aria-current={pathname === c.href ? "page" : undefined}
                            onClick={() => setOpenDrop(null)}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              }
              return (
                <li key={item.label} className="site-nav__item">
                  <Link
                    href={item.href}
                    className={`site-nav__link${active ? " is-active" : ""}`}
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__actions">
          <Link href="/enquire" className="btn btn--primary btn--small">
            Enquire
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3 6.5h18M3 12h18M3 17.5h18" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div
        className="mobile-menu"
        id={menuId}
        hidden={!menuOpen}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setMenuOpen(false);
        }}
      >
        <nav aria-label="Main, mobile">
          <ul className="mobile-menu__list">
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
                {"children" in item && item.children ? (
                  <div className="mobile-menu__sub">
                    {item.children.slice(1).map((c) => (
                      <Link key={c.href} href={c.href}>
                        {c.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
          <Link href="/enquire" className="btn btn--primary">
            Send an enquiry
          </Link>
          <p className="mobile-menu__foot">
            <Link href="/resources">Spec sheets and certificates</Link>
          </p>
        </nav>
      </div>
    </header>
  );
}
