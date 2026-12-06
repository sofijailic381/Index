import { shops, priceListUrl } from "@/lib/data";
import { ColorBar, RegMark } from "./marks";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <ColorBar />
      <div className="mx-auto max-w-[1400px] px-safe pb-safe pt-16 ">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="type-wide text-[clamp(2.25rem,10vw,3rem)] font-black tracking-[-0.03em]">
              Index<span className="font-normal">copy</span>
            </p>
            <p className="mt-4 max-w-[36ch] text-paper/70">
              Fotokopirnica Index radi od 1997. Index copy na Bulevaru otvoren je 2007. kao njena druga radnja.
            </p>
          </div>
          {shops.map((s) => (
            <div key={s.id} className="md:col-span-3">
              <p className="font-semibold">{s.address}</p>
              <p className="mt-2 text-paper/70">{s.area}</p>
              <a href={s.phoneHref} className="mt-2 block hover:text-yellow">{s.phone}</a>
              <a href={`mailto:${s.email}`} className="block break-all text-paper/70 hover:text-yellow">{s.email}</a>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-paper/20 pt-6 text-sm text-paper/60">
          <p>© {2026} Index copy, Novi Sad</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href={priceListUrl} target="_blank" rel="noopener" className="hover:text-paper">Cenovnik (PDF)</a>
            <RegMark size={20} className="text-paper/60" />
          </div>
        </div>
      </div>
    </footer>
  );
}
