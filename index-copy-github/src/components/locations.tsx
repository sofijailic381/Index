"use client";

import { useEffect, useState } from "react";
import { shops } from "@/lib/data";
import { hoursRows, openStatus, type OpenStatus } from "@/lib/hours";

export function Locations() {
  const [status, setStatus] = useState<(OpenStatus | null)[]>([null, null]);

  useEffect(() => {
    const update = () => setStatus(shops.map((s) => openStatus(s)));
    update();
    const t = setInterval(update, 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="lokacije" aria-labelledby="lokacije-naslov" className="mx-auto max-w-[1400px] px-safe py-24  md:py-32">
      <div className="max-w-3xl">
        <h2 id="lokacije-naslov" className="type-wide h-section font-black tracking-[-0.03em]">
          Dve radnje u centru.
        </h2>
        <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-graphite">
          Obe su u Starom gradu. Za plotovanje i skeniranje velikih formata dođite na Bulevar cara Lazara.
        </p>
      </div>

      <div className="grid-cards-wide mt-[clamp(2rem,6vw,3.5rem)]">
        {shops.map((s, i) => {
          const st = status[i];
          return (
            <article key={s.id} className="flex flex-col border-[3px] border-ink bg-white">
              <div className="flex items-center gap-3 border-b-[3px] border-ink px-[clamp(1rem,4vw,1.5rem)] py-3">
                <span
                  aria-hidden
                  className={`h-3.5 w-3.5 rounded-full ${st == null ? "bg-paper-deep" : st.open ? "bg-cyan" : "bg-magenta"}`}
                />
                <p className="font-semibold">{st?.text ?? "Proveravam radno vreme"}</p>
              </div>

              <div className="flex-1 p-[clamp(1rem,4vw,2rem)]">
                <p className="text-graphite">{s.name}</p>
                <h3 className="type-wide mt-1 text-[clamp(1.4rem,6vw,1.875rem)] font-black leading-tight tracking-[-0.02em]">{s.address}</h3>
                <p className="mt-3 max-w-[44ch] text-[17px] leading-relaxed">{s.specialty}</p>

                <dl className="mt-6">
                  {hoursRows(s).map((r) => (
                    <div key={r.label} className="flex items-baseline gap-3 py-1.5">
                      <dt>{r.label}</dt>
                      <span className="leader" aria-hidden />
                      <dd className="shrink-0 whitespace-nowrap font-semibold tabular-nums">{r.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="btn-row mt-6">
                  <a href={s.phoneHref} className="rounded-full bg-ink px-5 py-3 font-semibold text-paper transition-colors hover:bg-magenta">
                    Pozovi {s.phone}
                  </a>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.mapQuery)}`}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full border-2 border-ink px-5 py-[10px] font-semibold transition-colors hover:bg-yellow"
                  >
                    Uputstva za dolazak
                  </a>
                </div>
                <a href={`mailto:${s.email}`} className="mt-4 inline-block break-all text-[15px] underline decoration-2 underline-offset-4 hover:text-magenta">
                  {s.email}
                </a>
              </div>

              <iframe
                title={`Mapa: ${s.address}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(s.mapQuery)}&z=16&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-t-[3px] border-ink grayscale contrast-125"
              />
            </article>
          );
        })}
      </div>
    </section>
  );
}
