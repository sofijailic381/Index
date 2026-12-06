"use client";

import { useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { paperFormats } from "@/lib/data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Rect = { id: string; x: number; y: number; w: number; h: number };
type Cut = { x1: number; y1: number; x2: number; y2: number; vertical: boolean };

/** ISO 216: tabak A0 se polovi do A6 — svaki rez je stvarna linija sečenja */
function buildSheet() {
  const W = 1189;
  const H = 841;
  const rects: Rect[] = [{ id: "A0", x: 0, y: 0, w: W, h: H }];
  const cuts: Cut[] = [];
  let r = { x: 0, y: 0, w: W, h: H };
  for (let i = 1; i <= 6; i++) {
    if (r.w >= r.h) {
      const half = r.w / 2;
      rects.push({ id: `A${i}`, x: r.x, y: r.y, w: half, h: r.h });
      cuts.push({ x1: r.x + half, y1: r.y, x2: r.x + half, y2: r.y + r.h, vertical: true });
      r = { x: r.x + half, y: r.y, w: half, h: r.h };
    } else {
      const half = r.h / 2;
      rects.push({ id: `A${i}`, x: r.x, y: r.y, w: r.w, h: half });
      cuts.push({ x1: r.x, y1: r.y + half, x2: r.x + r.w, y2: r.y + half, vertical: false });
      r = { x: r.x, y: r.y + half, w: r.w, h: half };
    }
  }
  return { rects, cuts, rest: r, W, H };
}

export function Formats() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState("A0");
  const sheet = useMemo(buildSheet, []);
  const fmt = paperFormats.find((f) => f.id === active)!;
  const rect = sheet.rects.find((r) => r.id === active)!;

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const q = gsap.utils.selector(root);
      // Rezovi se iscrtavaju dok se skroluje: tabak se "seče" pred očima
      const tl = gsap.timeline({
        scrollTrigger: { trigger: q(".sheet")[0], start: "top 85%", end: "center 45%", scrub: 0.6 },
      });
      q(".cut").forEach((el: Element, i: number) => {
        const vertical = el.getAttribute("data-v") === "1";
        tl.fromTo(
          el,
          { [vertical ? "scaleY" : "scaleX"]: 0 },
          { [vertical ? "scaleY" : "scaleX"]: 1, ease: "none", duration: 1, transformOrigin: "0 0" },
          i * 0.7,
        );
        tl.fromTo(q(`.lbl-${i + 1}`), { opacity: 0 }, { opacity: 1, duration: 0.4 }, i * 0.7 + 0.5);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="usluge" className="mx-auto max-w-[1400px] px-safe py-24  md:py-32">
      <div className="max-w-3xl">
        <h2 className="type-wide h-section font-black tracking-[-0.03em]">
          Od vizitkarte do A0.
        </h2>
        <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-graphite">
          Izaberite format i vidite šta na njemu radimo i koliko košta. Veliki formati se rade na Bulevaru cara Lazara.
        </p>
      </div>

      <div className="mt-[clamp(2rem,6vw,3.5rem)] grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="sheet lg:col-span-8">
          <svg
            viewBox={`-6 -6 ${sheet.W + 12} ${sheet.H + 12}`}
            className="h-auto w-full"
            role="group"
            aria-label="Formati papira od A0 do A6, nacrtani u razmeri"
          >
            <rect x={0} y={0} width={sheet.W} height={sheet.H} fill="#fff" />
            {/* istaknuti format */}
            <rect
              x={rect.x}
              y={rect.y}
              width={rect.w}
              height={rect.h}
              className="fill-yellow transition-all duration-500 ease-[var(--ease-press)]"
            />
            <rect
              x={sheet.rest.x}
              y={sheet.rest.y}
              width={sheet.rest.w}
              height={sheet.rest.h}
              className="fill-ink/10"
            />
            {sheet.cuts.map((c, i) => (
              <line
                key={i}
                className="cut"
                data-v={c.vertical ? "1" : "0"}
                x1={c.x1}
                y1={c.y1}
                x2={c.x2}
                y2={c.y2}
                stroke="#000"
                strokeWidth={4}
              />
            ))}
            <rect x={0} y={0} width={sheet.W} height={sheet.H} fill="none" stroke="#000" strokeWidth={6} />

            {sheet.rects.slice(1).map((r, i) => {
              const size = Math.max(22, Math.min(r.w, r.h) * 0.32);
              return (
                <g key={r.id} className={`lbl-${i + 1}`}>
                  <rect
                    x={r.x}
                    y={r.y}
                    width={r.w}
                    height={r.h}
                    fill="transparent"
                    className="cursor-pointer"
                    onClick={() => setActive(r.id)}
                  />
                  <text
                    x={r.x + r.w / 2}
                    y={r.y + r.h / 2}
                    dominantBaseline="central"
                    textAnchor="middle"
                    className="pointer-events-none fill-ink font-black"
                    style={{ fontSize: size, fontStretch: "125%" }}
                  >
                    {r.id}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="mt-3 text-sm text-graphite">
            Tabak A0 je 841 × 1189 mm. Svako polovljenje daje sledeći format.
          </p>
        </div>

        <div className="lg:col-span-4">
          <div role="radiogroup" aria-label="Izaberite format" className="flex flex-wrap gap-2">
            {paperFormats.map((f) => (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={active === f.id}
                onClick={() => setActive(f.id)}
                className={`type-wide min-h-12 flex-[1_1_3.5rem] rounded-full sm:flex-none sm:min-w-14 border-2 border-ink px-4 font-extrabold transition-colors ${
                  active === f.id ? "bg-ink text-paper" : "hover:bg-yellow"
                }`}
              >
                {f.id}
              </button>
            ))}
          </div>

          <div className="mt-8 border-t-[6px] border-ink pt-6" aria-live="polite">
            <p className="type-wide text-[clamp(2.75rem,12vw,3.75rem)] font-black tracking-[-0.03em]">{fmt.id}</p>
            <p className="mt-2 text-lg tabular-nums">
              {fmt.w} × {fmt.h} mm
            </p>
            <p className="text-graphite">Gde: {fmt.where}</p>
            <ul className="mt-6">
              {fmt.jobs.map((j) => (
                <li key={j.label} className="flex items-baseline gap-3 py-2 text-[17px]">
                  <span>{j.label}</span>
                  <span className="leader" aria-hidden />
                  <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums">{j.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
