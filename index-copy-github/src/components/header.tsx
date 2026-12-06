"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#usluge", label: "Usluge" },
  { href: "#cene", label: "Cene" },
  { href: "#posalji", label: "Pošalji fajl" },
  { href: "#studenti", label: "Studenti" },
  { href: "#lokacije", label: "Lokacije" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,border-color] duration-300 ${
        scrolled || open ? "bg-paper/95 backdrop-blur border-b-2 border-ink" : "border-b-2 border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-safe">
        <a href="#top" className="type-wide text-lg font-black tracking-tight" aria-label="Index copy, na vrh strane">
          Index<span className="font-normal">copy</span>
        </a>

        <nav aria-label="Glavna navigacija" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15px] font-medium underline-offset-[6px] decoration-2 decoration-magenta hover:underline"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+38121455837"
            className="hidden rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper sm:inline-block"
          >
            021/455 837
          </a>
          <button
            type="button"
            className="relative h-10 w-10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobilni-meni"
            aria-label={open ? "Zatvori meni" : "Otvori meni"}
            onClick={() => setOpen((o) => !o)}
          >
            <span
              className={`absolute left-2 right-2 h-[3px] bg-ink transition-transform ${open ? "top-[18px] rotate-45" : "top-[13px]"}`}
            />
            <span
              className={`absolute left-2 right-2 h-[3px] bg-ink transition-transform ${open ? "top-[18px] -rotate-45" : "top-[23px]"}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <nav data-lenis-prevent id="mobilni-meni" aria-label="Mobilni meni" className="max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] overflow-y-auto border-t-2 border-ink px-safe pb-6 pt-2 lg:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="type-wide block border-b border-ink/15 py-4 text-[clamp(1.25rem,6vw,1.5rem)] font-extrabold"
            >
              {l.label}
            </a>
          ))}
          <a href="tel:+38121455837" className="mt-5 block rounded-full bg-ink px-5 py-3 text-center font-semibold text-paper">
            Pozovi 021/455 837
          </a>
        </nav>
      )}
    </header>
  );
}
