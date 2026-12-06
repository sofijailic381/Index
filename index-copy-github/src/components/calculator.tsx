"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import {
  bindLabels,
  fmt,
  plotFormats,
  quotePlot,
  quotePrint,
  quoteThesis,
  sum,
  type BindType,
  type PlotFormat,
} from "@/lib/pricing";
import { PRESET_EVENT, sendPrefill } from "./smooth-scroll";

type Tab = "print" | "plot" | "thesis";
const tabs: { id: Tab; label: string }[] = [
  { id: "print", label: "Štampa i kopiranje" },
  { id: "plot", label: "Plotovanje" },
  { id: "thesis", label: "Diplomski rad" },
];

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.value} className="cursor-pointer">
            <input
              type="radio"
              name={`seg-${label}`}
              className="peer sr-only"
              checked={value === o.value}
              onChange={() => onChange(o.value)}
            />
            <span className="flex min-h-11 items-center justify-center rounded-full border-2 border-ink px-4 py-1.5 text-center text-[15px] font-semibold transition-colors peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-magenta hover:bg-yellow peer-checked:hover:bg-ink">
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Stepper({
  label,
  value,
  onChange,
  min = 1,
  max = 5000,
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  const clamp = (n: number) => Math.min(max, Math.max(min, Number.isFinite(n) ? n : min));
  const id = label.replace(/\s+/g, "-").toLowerCase();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label}
      </label>
      <div className="flex min-h-12 w-full max-w-[16rem] items-stretch rounded-full border-2 border-ink bg-white">
        <button type="button" aria-label={`Smanji: ${label}`} className="w-[clamp(2.5rem,12vw,3rem)] shrink-0 rounded-l-full text-xl font-bold hover:bg-yellow" onClick={() => onChange(clamp(value - step))}>
          −
        </button>
        <input
          id={id}
          inputMode="numeric"
          value={value}
          onChange={(e) => onChange(clamp(parseInt(e.target.value.replace(/\D/g, "") || "0", 10)))}
          className="w-full min-w-0 bg-transparent text-center text-lg font-semibold tabular-nums outline-none"
        />
        <button type="button" aria-label={`Povećaj: ${label}`} className="w-[clamp(2.5rem,12vw,3rem)] shrink-0 rounded-r-full text-xl font-bold hover:bg-yellow" onClick={() => onChange(clamp(value + step))}>
          +
        </button>
      </div>
    </div>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-[15px] font-medium">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span aria-hidden className="grid h-6 w-6 place-items-center border-2 border-ink bg-white peer-checked:bg-ink peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-magenta">
        {checked && <svg viewBox="0 0 12 12" className="h-3.5 w-3.5"><path d="M1.5 6.5l3 3 6-7" stroke="#fff" strokeWidth="2.2" fill="none" /></svg>}
      </span>
      {label}
    </label>
  );
}

export function Calculator() {
  const [tab, setTab] = useState<Tab>("print");

  const [color, setColor] = useState<"bw" | "color">("bw");
  const [format, setFormat] = useState<"A4" | "A3">("A4");
  const [pages, setPages] = useState(40);
  const [copies, setCopies] = useState(1);
  const [duplex, setDuplex] = useState(false);

  const [plotColor, setPlotColor] = useState<"bw" | "color">("bw");
  const [plotFormat, setPlotFormat] = useState<PlotFormat>("A1");
  const [plotCopies, setPlotCopies] = useState(2);
  const [glossy, setGlossy] = useState(false);

  const [tPages, setTPages] = useState(60);
  const [tColor, setTColor] = useState(6);
  const [tCopies, setTCopies] = useState(3);
  const [tDuplex, setTDuplex] = useState(false);
  const [bind, setBind] = useState<BindType>("hard");

  useEffect(() => {
    const onPreset = () => setTab("thesis");
    window.addEventListener(PRESET_EVENT, onPreset);
    return () => window.removeEventListener(PRESET_EVENT, onPreset);
  }, []);

  const lines = useMemo(() => {
    if (tab === "print") return quotePrint({ color, format, pages, copies, duplex, thesis: false });
    if (tab === "plot") return quotePlot({ color: plotColor, format: plotFormat, copies: plotCopies, glossy });
    return quoteThesis({ pages: tPages, colorPages: tColor, copies: tCopies, duplex: tDuplex, bind });
  }, [tab, color, format, pages, copies, duplex, plotColor, plotFormat, plotCopies, glossy, tPages, tColor, tCopies, tDuplex, bind]);

  const total = Math.round(sum(lines));

  // Iznos "odbrojava" do nove cene — pokret kao odgovor na izmenu
  const totalRef = useRef<HTMLSpanElement>(null);
  const shown = useRef({ v: total });
  useEffect(() => {
    const el = totalRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      shown.current.v = total;
      el.textContent = fmt(total);
      return;
    }
    const tw = gsap.to(shown.current, {
      v: total,
      duration: 0.5,
      ease: "power3.out",
      onUpdate: () => {
        el.textContent = fmt(Math.round(shown.current.v));
      },
    });
    return () => {
      tw.kill();
    };
  }, [total]);

  const note = () =>
    `Iz kalkulatora (${tabs.find((t) => t.id === tab)!.label}):\n` +
    lines.map((l) => `• ${l.label}`).join("\n") +
    `\nOkvirno: ${fmt(total)} din`;

  let controls: ReactNode;
  if (tab === "print") {
    controls = (
      <>
        <Segmented label="Boja" value={color} onChange={setColor} options={[{ value: "bw", label: "Crno-belo" }, { value: "color", label: "U boji" }]} />
        <Segmented label="Format" value={format} onChange={setFormat} options={[{ value: "A4", label: "A4" }, { value: "A3", label: "A3" }]} />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-5">
          <Stepper label="Broj strana" value={pages} onChange={setPages} />
          <Stepper label="Primeraka" value={copies} onChange={setCopies} max={500} />
        </div>
        {color === "bw" && <Check label="Obostrano" checked={duplex} onChange={setDuplex} />}
      </>
    );
  } else if (tab === "plot") {
    controls = (
      <>
        <Segmented label="Boja" value={plotColor} onChange={setPlotColor} options={[{ value: "bw", label: "Crno-belo" }, { value: "color", label: "U boji" }]} />
        <Segmented
          label="Format"
          value={plotFormat}
          onChange={setPlotFormat}
          options={(Object.keys(plotFormats) as PlotFormat[]).map((f) => ({ value: f, label: f }))}
        />
        <Stepper label="Broj listova" value={plotCopies} onChange={setPlotCopies} max={200} />
        <Check label="Sjajni foto papir" checked={glossy} onChange={setGlossy} />
      </>
    );
  } else {
    controls = (
      <>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-5">
          <Stepper label="Strana u radu" value={tPages} onChange={setTPages} max={1000} />
          <Stepper label="Od toga u boji" value={tColor} onChange={setTColor} min={0} max={tPages} />
        </div>
        <Stepper label="Primeraka" value={tCopies} onChange={setTCopies} max={20} />
        <Segmented
          label="Povez"
          value={bind}
          onChange={setBind}
          options={(Object.keys(bindLabels) as BindType[]).map((b) => ({ value: b, label: bindLabels[b] }))}
        />
        <Check label="Obostrana štampa" checked={tDuplex} onChange={setTDuplex} />
      </>
    );
  }

  return (
    <section id="cene" aria-labelledby="cene-naslov" className="mx-auto max-w-[1400px] px-safe py-24  md:py-32">
      <div className="max-w-3xl">
        <h2 id="cene-naslov" className="type-wide h-section font-black tracking-[-0.03em]">
          Koliko košta?
        </h2>
        <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-graphite">
          Unesite posao i odmah vidite okvirnu cenu po našem cenovniku. Popusti za količinu se računaju sami.
        </p>
      </div>

      <div className="mt-[clamp(2rem,5vw,3rem)] grid border-[3px] border-ink lg:grid-cols-12">
        <div className="p-[clamp(1rem,4vw,2.5rem)] lg:col-span-7">
          <div role="tablist" aria-label="Vrsta posla" className="mb-10 flex flex-wrap gap-x-[clamp(1rem,4vw,2rem)] gap-y-2 border-b-2 border-ink/15">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`-mb-[2px] min-h-11 border-b-[5px] pb-3 text-[clamp(1rem,4vw,1.125rem)] font-bold transition-colors ${
                  tab === t.id ? "border-magenta" : "border-transparent text-graphite hover:text-ink"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div role="tabpanel" className="space-y-7">
            {controls}
          </div>
        </div>

        <div className="flex flex-col justify-between border-t-[3px] border-ink bg-yellow p-[clamp(1rem,4vw,2.5rem)] lg:col-span-5 lg:border-l-[3px] lg:border-t-0">
          <div>
            <p className="font-semibold">Okvirna cena</p>
            <p className="type-wide mt-2 flex flex-wrap items-baseline gap-x-3 text-[clamp(2.5rem,12vw,6.5rem)] lg:text-[clamp(3rem,6.5vw,6.5rem)] font-black leading-none tracking-[-0.04em] tabular-nums" aria-live="polite">
              <span ref={totalRef}>{fmt(total)}</span>
              <span className="text-[0.35em] tracking-normal">din</span>
            </p>
            <ul className="mt-8 space-y-2 border-t-2 border-ink pt-4 text-[15px]">
              {lines.map((l) => (
                <li key={l.label} className="flex items-baseline gap-3">
                  <span>{l.label}</span>
                  <span className="leader" aria-hidden />
                  <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums">{fmt(Math.round(l.amount))}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10">
            <button
              type="button"
              onClick={() => sendPrefill(note())}
              className="w-full rounded-full bg-ink px-7 py-4 font-semibold text-paper transition-colors hover:bg-magenta"
            >
              Pošalji fajl za ovaj posao
            </button>
            <p className="mt-3 text-sm">Cena je informativna. Konačnu potvrđujemo kad pregledamo fajl.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
