import { priceListUrl, serviceIndex } from "@/lib/data";

export function ServiceIndex() {
  return (
    <section id="indeks" aria-labelledby="indeks-naslov" className="border-y-2 border-ink bg-white">
      <div className="mx-auto max-w-[1400px] px-safe py-20  md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h2 id="indeks-naslov" className="type-wide h-section font-black tracking-[-0.03em]">
              Indeks usluga
            </h2>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-graphite">
              Abecedno, kao na kraju knjige. Cene su u dinarima, po komadu ili strani.
            </p>
          </div>
          <div className="btn-row w-full sm:w-auto">
          <a
            href={priceListUrl}
            target="_blank"
            rel="noopener"
            className="rounded-full border-2 border-ink px-6 py-3 font-semibold transition-colors hover:bg-yellow"
          >
            Ceo cenovnik (PDF)
          </a>
          </div>
        </div>

        <div className="mt-[clamp(2rem,6vw,3.5rem)] gap-x-14 [column-fill:_balance] md:columns-2 xl:columns-3">
          {serviceIndex.map((g) => (
            <div key={g.letter} className="mb-10 break-inside-avoid">
              <p aria-hidden className="type-wide relative mb-2 h-[0.9em] text-[clamp(2.75rem,12vw,3.75rem)] font-black leading-none">
                <span className="overprint absolute left-[-2px] top-[1px] text-cyan">{g.letter}</span>
                <span className="overprint absolute left-[2px] top-[-1px] text-magenta">{g.letter}</span>
                <span className="relative">{g.letter}</span>
              </p>
              <ul>
                {g.entries.map((e) => (
                  <li key={e.name} className="border-b border-ink/10 py-2.5">
                    <div className="flex items-baseline gap-3">
                      <span className="text-[clamp(15px,4vw,17px)] font-medium">{e.name}</span>
                      <span className="leader" aria-hidden />
                      <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums">{e.price}</span>
                    </div>
                    {e.note && <p className="text-sm text-graphite">{e.note}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
