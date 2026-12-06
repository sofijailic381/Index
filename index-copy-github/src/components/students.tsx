"use client";

import { sendPreset } from "./smooth-scroll";

const bindings = [
  {
    name: "Tvrdi povez",
    price: "1.200 din",
    detail: "Za diplomski i master rad. Od dva primerka 1.000 din po komadu.",
    spine: "bg-magenta text-ink",
    h: "min-h-24",
    inset: "sm:ml-0 sm:mr-6",
  },
  {
    name: "Digitalni povez",
    price: "1.400 din",
    detail: "Od dva primerka 1.200 din po komadu.",
    spine: "bg-yellow text-ink",
    h: "min-h-20",
    inset: "sm:ml-8 sm:mr-0",
  },
  {
    name: "Meki povez",
    price: "800 din",
    detail: "Lepljen povez za radove koji ne traže tvrde korice.",
    spine: "bg-cyan text-ink",
    h: "min-h-16",
    inset: "sm:ml-3 sm:mr-10",
  },
  {
    name: "Spirala",
    price: "90–280 din",
    detail: "Za seminarske i maturske radove. Cena zavisi od debljine, korice biraš u boji.",
    spine: "bg-paper text-ink",
    h: "min-h-14",
    inset: "sm:ml-12 sm:mr-2",
    spiral: true,
  },
];

export function Students() {
  return (
    <section id="studenti" aria-labelledby="studenti-naslov" className="bg-ink text-paper">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-safe py-24  md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="studenti-naslov" className="type-wide h-section font-black tracking-[-0.03em]">
            Diplomski, master, seminarski.
          </h2>
          <p className="mt-5 max-w-[42ch] text-[clamp(1rem,3.8vw,1.125rem)] leading-relaxed text-paper/75">
            Studenti Novog Sada nam donose radove od 1997. Štampa, kolor strane po studentskoj ceni i povez na istom mestu.
          </p>

          <div className="mt-10 border-t border-paper/25 pt-6">
            <p className="font-semibold">Pre nego što pošaljete rad</p>
            <ul className="mt-4 space-y-3 text-paper/80">
              <li className="flex gap-3"><Tick />Sačuvajte rad kao PDF da se fontovi i strane ne pomere.</li>
              <li className="flex gap-3"><Tick />Proverite na fakultetu koliko primeraka i koji povez traže.</li>
              <li className="flex gap-3"><Tick />Napišite koje strane su u boji. Kolor strana za rad je 25 din.</li>
            </ul>
          </div>

          <div className="btn-row mt-10">
            <button
              type="button"
              onClick={() => sendPreset("thesis")}
              className="rounded-full bg-paper px-7 py-4 font-semibold text-ink transition-colors hover:bg-yellow"
            >
              Izračunaj cenu rada
            </button>
            <a href="#posalji" className="rounded-full border-2 border-paper px-7 py-[14px] font-semibold transition-colors hover:bg-paper hover:text-ink">
              Pošalji rad
            </a>
          </div>
        </div>

        {/* Povezi kao naslagane knjige, gledano sa strane */}
        <div className="lg:col-span-7">
          <ul className="flex flex-col justify-end gap-1.5" aria-label="Vrste poveza i cene">
            {bindings.map((b) => (
              <li key={b.name} className={`${b.inset}`}>
                <div className={`relative flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-[3px] px-[clamp(1rem,4vw,1.75rem)] py-3 ${b.h} ${b.spine}`}>
                  {b.spiral && (
                    <span aria-hidden className="absolute inset-y-0 left-3 flex flex-col justify-around py-1.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className="h-1.5 w-4 rounded-full border-2 border-ink" />
                      ))}
                    </span>
                  )}
                  <span className={`type-wide text-[clamp(1.05rem,4.6vw,1.5rem)] font-black ${b.spiral ? "pl-6" : ""}`}>{b.name}</span>
                  <span className={`shrink-0 whitespace-nowrap text-[clamp(1rem,4vw,1.125rem)] font-bold tabular-nums ${b.spiral ? "pl-6 sm:pl-0" : ""}`}>{b.price}</span>
                </div>
                <p className="mb-3 mt-2 max-w-[52ch] px-1 text-[15px] text-paper/70">{b.detail}</p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4 border-t border-paper/25 pt-6">
            <p className="max-w-[40ch] text-paper/80">
              Poster za odbranu ili izložbu: B1 u punoj boji na mat papiru od 120 g.
            </p>
            <p className="type-wide whitespace-nowrap text-[clamp(1.5rem,7vw,1.875rem)] font-black tabular-nums">1.750 din</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="mt-1 h-4 w-4 shrink-0 text-yellow">
      <path d="M2 8.5l4 4 8-9" stroke="currentColor" strokeWidth="2.5" fill="none" />
    </svg>
  );
}
