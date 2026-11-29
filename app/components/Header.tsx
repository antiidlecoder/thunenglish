"use client";

import { useEffect, useState } from "react";
import { nav } from "../content";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-cream/90 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
        <a href="#top" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-ink/70 transition hover:text-wine">
              {n.label}
            </a>
          ))}
          <a
            href="#kontakt"
            className="rounded-full bg-wine px-5 py-2.5 text-sm font-medium text-white transition hover:bg-wine-dark"
          >
            Gratis Probestunde
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Menü schliessen" : "Menü öffnen"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative -mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
        >
          <span className={`absolute h-px w-6 bg-ink transition ${open ? "rotate-45" : "-translate-y-1.5"}`} />
          <span className={`absolute h-px w-6 bg-ink transition ${open ? "opacity-0" : ""}`} />
          <span className={`absolute h-px w-6 bg-ink transition ${open ? "-rotate-45" : "translate-y-1.5"}`} />
        </button>
      </div>

      {open && (
        <nav className="border-t border-ink/5 px-5 pb-8 pt-2 lg:hidden">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-ink/5 py-4 font-serif text-2xl text-ink"
            >
              {n.label}
            </a>
          ))}
          <a
            href="#kontakt"
            onClick={() => setOpen(false)}
            className="mt-6 block rounded-full bg-wine px-6 py-4 text-center font-medium text-white"
          >
            Gratis Probestunde buchen
          </a>
        </nav>
      )}
    </header>
  );
}
