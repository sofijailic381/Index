"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { shops } from "@/lib/data";
import { openStatus, type OpenStatus } from "@/lib/hours";
import { ColorBar, CropMarks, RegMark } from "./marks";

gsap.registerPlugin(useGSAP);

/* Konačni "pomak registra": tanke ivice boje ostaju vidljive, kao na pravom otisku */
const finalOffset = {
  c: { x: -0.012, y: 0.006 },
  m: { x: 0.01, y: -0.01 },
  y: { x: 0.016, y: 0.012 },
};

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<(OpenStatus | null)[]>([null, null]);

  useEffect(() => {
    const update = () => setStatus(shops.map((s) => openStatus(s)));
    update();
    const t = setInterval(update, 60_000);
    return () => clearInterval(t);
  }, []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const set = (sel: string, o: { x: number; y: number }) =>
        gsap.set(q(sel), { x: `${o.x}em`, y: `${o.y}em` });

      if (reduce) {
        set(".ink-c", finalOffset.c);
        set(".ink-m", finalOffset.m);
        set(".ink-y", finalOffset.y);
        return;
      }

      // Jedan orkestriran trenutak: boje ulaze u registar, pa crna pada preko
      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.15 });
      tl.fromTo(q(".ink-c"), { x: "-0.22em", y: "0.05em", opacity: 0 }, { x: `${finalOffset.c.x}em`, y: `${finalOffset.c.y}em`, opacity: 1, duration: 1.5 })
        .fromTo(q(".ink-m"), { x: "0.16em", y: "-0.12em", opacity: 0 }, { x: `${finalOffset.m.x}em`, y: `${finalOffset.m.y}em`, opacity: 1, duration: 1.5 }, 0.1)
        .fromTo(q(".ink-y"), { x: "0.26em", y: "0.14em", opacity: 0 }, { x: `${finalOffset.y.x}em`, y: `${finalOffset.y.y}em`, opacity: 1, duration: 1.5 }, 0.2)
        .fromTo(q(".ink-k"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power2.in" }, 1.05)
        .from(q(".hero-reveal"), { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, 1.1);

      // Pomeranje miša blago "šeta" registar — odgovor na korisnika
      const movers = (["c", "m", "y"] as const).map((k) => ({
        k,
        x: gsap.quickTo(q(`.ink-${k}`), "x", { duration: 0.6, ease: "power3" }),
        y: gsap.quickTo(q(`.ink-${k}`), "y", { duration: 0.6, ease: "power3" }),
      }));
      const strength = { c: -1, m: 0.7, y: 1.2 };
      const onMove = (e: PointerEvent) => {
        if (tl.isActive()) return;
        const r = root.current!.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        const fs = parseFloat(getComputedStyle(q(".ink-k")[0]).fontSize);
        movers.forEach(({ k, x, y }) => {
          x((finalOffset[k].x + nx * 0.03 * strength[k]) * fs);
          y((finalOffset[k].y + ny * 0.03 * strength[k]) * fs);
        });
      };
      const fine = window.matchMedia("(pointer: fine)").matches;
      if (fine) root.current!.addEventListener("pointermove", onMove);
      return () => root.current?.removeEventListener("pointermove", onMove);
    },
    { scope: root },
  );

  const word = "Index";

  return (
    <section ref={root} id="top" className="relative overflow-hidden pt-[calc(4rem+env(safe-area-inset-top))]">
      <div className="relative mx-auto max-w-[1400px] px-safe pb-14 pt-10  md:pb-20 md:pt-14">
        <div className="relative px-[clamp(0.25rem,2vw,1.5rem)] py-[clamp(1.25rem,4vw,2.5rem)]">
          <CropMarks />

          <div className="hero-reveal flex items-center justify-between gap-4 text-[clamp(13px,3.6vw,15px)] text-graphite">
            <p>Fotokopirnica u centru Novog Sada, od 1997.</p>
            <RegMark className="hidden text-ink sm:block" size={26} />
          </div>

          {/* Logotip kao otisak u četiri boje */}
          <div
            role="img"
            aria-label="Index copy"
            className="type-wide relative mt-2 select-none font-black leading-[0.8] tracking-[-0.04em] text-[clamp(3.25rem,22.5vw,23rem)]"
          >
            <span aria-hidden className="ink-c overprint absolute inset-0 text-cyan">{word}</span>
            <span aria-hidden className="ink-m overprint absolute inset-0 text-magenta">{word}</span>
            <span aria-hidden className="ink-y overprint absolute inset-0 text-yellow">{word}</span>
            <span aria-hidden className="ink-k relative block text-ink">{word}</span>
          </div>

          <div className="mt-[clamp(1.5rem,5vw,3.5rem)] grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h1 className="hero-reveal type-wide max-w-[22ch] text-[clamp(1.375rem,4vw+0.6rem,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.02em]">
                Štampa, plotovanje do A0 i koričenje radova.
              </h1>
              <p className="hero-reveal mt-5 max-w-[46ch] text-[clamp(1rem,3.8vw,1.125rem)] leading-relaxed text-graphite">
                Pošaljite fajl sa telefona ili računara, izaberite radnju i preuzmite gotov posao. Cenu znate unapred.
              </p>
              <div className="hero-reveal btn-row mt-8">
                <a href="#posalji" className="rounded-full bg-ink px-7 py-4 text-base font-semibold text-paper transition-colors hover:bg-magenta">
                  Pošalji fajl
                </a>
                <a href="#cene" className="rounded-full border-2 border-ink px-7 py-[14px] text-base font-semibold transition-colors hover:bg-yellow">
                  Izračunaj cenu
                </a>
              </div>
            </div>

            <ul className="hero-reveal space-y-3 md:col-span-5" aria-label="Radno vreme danas">
              {shops.map((s, i) => (
                <li key={s.id}>
                  <a
                    href="#lokacije"
                    className="group flex items-center justify-between gap-4 border-t-2 border-ink pt-3"
                  >
                    <span>
                      <span className="block font-semibold">{s.address}</span>
                      <span className="block text-sm text-graphite">{status[i]?.text ?? "Radno vreme"}</span>
                    </span>
                    <span
                      aria-hidden
                      className={`h-3.5 w-3.5 shrink-0 rounded-full ${
                        status[i] == null ? "bg-paper-deep" : status[i]!.open ? "bg-cyan shadow-[0_0_0_5px_rgba(0,163,224,.2)]" : "bg-magenta"
                      }`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <ColorBar />
    </section>
  );
}
