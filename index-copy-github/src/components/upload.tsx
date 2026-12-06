"use client";

import { useEffect, useRef, useState, type DragEvent, type FormEvent } from "react";
import { shops } from "@/lib/data";
import { PREFILL_EVENT } from "./smooth-scroll";

const MAX_MB = 25;
const accept = ".pdf,.doc,.docx,.jpg,.jpeg,.png,.tif,.tiff,.dwg,.ppt,.pptx,.xls,.xlsx";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "nobackend" }
  | { kind: "error"; message: string };

/** Adresa servisa za formu (npr. Formspree). Podešava se u .env.local ili u GitHub Actions promenljivoj FORM_ENDPOINT. */
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

const sizeLabel = (b: number) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.ceil(b / 1024)} KB`);

export function Upload() {
  const [files, setFiles] = useState<File[]>([]);
  const [drag, setDrag] = useState(false);
  const [note, setNote] = useState("");
  const [shop, setShop] = useState<string>(shops[0].id);
  const [state, setState] = useState<State>({ kind: "idle" });
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onPrefill = (e: Event) => setNote((e as CustomEvent<string>).detail);
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  const total = files.reduce((s, f) => s + f.size, 0);
  const tooBig = total > MAX_MB * 1024 * 1024;

  const add = (list: FileList | null) => {
    if (!list) return;
    setFiles((prev) => {
      const names = new Set(prev.map((f) => f.name + f.size));
      return [...prev, ...Array.from(list).filter((f) => !names.has(f.name + f.size))];
    });
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    add(e.dataTransfer.files);
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (files.length === 0) {
      setState({ kind: "error", message: "Dodajte bar jedan fajl za štampu." });
      return;
    }
    if (tooBig) {
      setState({ kind: "error", message: `Fajlovi zajedno imaju ${sizeLabel(total)}. Najviše je ${MAX_MB} MB, pošaljite ostatak u drugoj porudžbini.` });
      return;
    }
    const formEl = e.currentTarget;
    const shopInfo = shops.find((s) => s.id === shop)!;

    // Bez servisa za formu (GitHub Pages nema server): ponudi slanje mejlom
    if (!FORM_ENDPOINT) {
      setState({ kind: "nobackend" });
      return;
    }

    const data = new FormData(formEl);
    data.set("shop", shopInfo.address);
    data.set("_subject", `Nova porudžbina sa sajta: ${data.get("name") || "kupac"}`);
    files.forEach((f) => data.append("files", f));
    setState({ kind: "sending" });
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error("Porudžbina nije poslata. Proverite internet vezu i pokušajte ponovo.");
      setState({ kind: "sent" });
      setFiles([]);
      setNote("");
      formEl.reset();
    } catch (err) {
      setState({ kind: "error", message: (err as Error).message });
    }
  }

  const chosen = shops.find((s) => s.id === shop)!;

  return (
    <section id="posalji" aria-labelledby="posalji-naslov" className="bg-cyan">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-safe py-24  md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="posalji-naslov" className="type-wide h-section font-black tracking-[-0.03em]">
            Pošalji fajl, preuzmi gotovo.
          </h2>
          <p className="mt-5 max-w-[42ch] text-[clamp(1rem,3.8vw,1.125rem)] leading-relaxed">
            Bez čekanja u redu i bez fleš memorije. Pošaljite fajl i uputstvo, a mi vas zovemo kad je posao spreman za preuzimanje.
          </p>
          <ol className="mt-10 space-y-5">
            {[
              "Dodajte fajlove i napišite šta treba: format, boja, broj primeraka, povez.",
              "Izaberite radnju u kojoj preuzimate.",
              "Javljamo vam se telefonom kad je gotovo. Plaćate pri preuzimanju.",
            ].map((t, i) => (
              <li key={i} className="flex gap-4">
                <span className="type-wide grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-lg font-black text-paper">
                  {i + 1}
                </span>
                <span className="pt-1.5 text-[17px] leading-snug">{t}</span>
              </li>
            ))}
          </ol>
        </div>

        <form onSubmit={onSubmit} className="border-[3px] border-ink bg-paper p-[clamp(1rem,4vw,2.25rem)] lg:col-span-7" noValidate>
          {state.kind === "sent" ? (
            <div className="py-16 text-center" role="status">
              <p className="type-wide text-[clamp(1.75rem,7vw,2.25rem)] font-black tracking-[-0.02em]">Porudžbina je poslata.</p>
              <p className="mx-auto mt-4 max-w-[38ch] text-lg text-graphite">
                Pozvaćemo vas kad bude spremno za preuzimanje u radnji {chosen.address}.
              </p>
              <button type="button" onClick={() => setState({ kind: "idle" })} className="mt-8 rounded-full border-2 border-ink px-6 py-3 font-semibold hover:bg-yellow">
                Pošalji još jedan fajl
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDrag(true);
                }}
                onDragLeave={() => setDrag(false)}
                onDrop={onDrop}
                className={`relative grid place-items-center border-[3px] border-dashed px-4 py-[clamp(2rem,7vw,3rem)] text-center transition-colors ${
                  drag ? "border-magenta bg-magenta/10" : "border-ink bg-white"
                }`}
              >
                <p className="type-wide text-[clamp(1.2rem,5vw,1.5rem)] font-extrabold">Prevucite fajlove ovde</p>
                <p className="mt-2 text-graphite">PDF, Word, slike, DWG. Najviše {MAX_MB} MB ukupno.</p>
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="mt-5 max-w-full rounded-full bg-ink px-6 py-3 font-semibold text-paper hover:bg-magenta"
                >
                  Izaberi fajlove
                </button>
                <input ref={inputRef} type="file" multiple accept={accept} className="sr-only" tabIndex={-1} onChange={(e) => add(e.target.files)} />
              </div>

              {files.length > 0 && (
                <ul className="divide-y divide-ink/10 border-y-2 border-ink" aria-label="Dodati fajlovi">
                  {files.map((f, i) => (
                    <li key={f.name + i} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
                      <span className="min-w-0 truncate font-medium">{f.name}</span>
                      <span className="flex shrink-0 items-center gap-4">
                        <span className="text-sm tabular-nums text-graphite">{sizeLabel(f.size)}</span>
                        <button type="button" onClick={() => setFiles((p) => p.filter((_, j) => j !== i))} className="text-sm font-semibold underline decoration-2 underline-offset-4 hover:text-magenta">
                          Ukloni
                        </button>
                      </span>
                    </li>
                  ))}
                  <li className={`py-2 text-sm ${tooBig ? "font-semibold text-magenta" : "text-graphite"}`}>Ukupno {sizeLabel(total)}</li>
                </ul>
              )}

              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-5">
                <Field label="Ime i prezime" name="name" autoComplete="name" required />
                <Field label="Telefon" name="phone" type="tel" autoComplete="tel" required hint="Zovemo kad je gotovo" />
              </div>
              <Field label="Email (nije obavezno)" name="email" type="email" autoComplete="email" />

              <fieldset>
                <legend className="mb-2 text-sm font-semibold">Preuzimam u radnji</legend>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-3">
                  {shops.map((s) => (
                    <label key={s.id} className="cursor-pointer">
                      <input type="radio" name="shop" value={s.id} checked={shop === s.id} onChange={() => setShop(s.id)} className="peer sr-only" />
                      <span className="block h-full border-2 border-ink bg-white p-4 transition-colors peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-magenta">
                        <span className="block font-bold">{s.address}</span>
                        <span className="mt-1 block text-sm opacity-75">{s.id === "bulevar" ? "Svi formati, do A0" : "A4 i A3"}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="note" className="mb-2 block text-sm font-semibold">
                  Šta treba da uradimo
                </label>
                <textarea
                  id="note"
                  name="note"
                  rows={5}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Na primer: 3 primerka, crno-belo, obostrano, tvrdi povez u crnoj boji."
                  className="w-full border-2 border-ink bg-white p-4 text-[16px] outline-none focus:border-magenta"
                />
              </div>

              {state.kind === "nobackend" && (
                <div role="alert" className="border-l-[5px] border-cyan bg-cyan/10 px-4 py-4">
                  <p className="font-semibold">Pošaljite fajlove mejlom na {chosen.email}</p>
                  <p className="mt-1 text-[15px] text-graphite">
                    Otvoriće se mejl sa vašim uputstvom. Fajlove dodajte kao prilog, ili pozovite {chosen.phone}.
                  </p>
                  <div className="btn-row mt-3">
                    <a
                      href={`mailto:${chosen.email}?subject=${encodeURIComponent("Porudžbina za štampu")}&body=${encodeURIComponent(note)}`}
                      className="rounded-full bg-ink px-5 py-3 font-semibold text-paper hover:bg-magenta"
                    >
                      Otvori mejl
                    </a>
                    <a href={chosen.phoneHref} className="rounded-full border-2 border-ink px-5 py-[10px] font-semibold hover:bg-yellow">
                      Pozovi {chosen.phone}
                    </a>
                  </div>
                </div>
              )}

              {state.kind === "error" && (
                <p role="alert" className="border-l-[5px] border-magenta bg-magenta/10 px-4 py-3 font-medium">
                  {state.message}
                </p>
              )}

              <button
                type="submit"
                disabled={state.kind === "sending"}
                className="w-full rounded-full bg-ink px-7 py-4 text-lg font-semibold text-paper transition-colors hover:bg-magenta disabled:opacity-60"
              >
                {state.kind === "sending" ? "Šaljem porudžbinu…" : "Pošalji porudžbinu"}
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  hint,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 flex flex-wrap justify-between gap-x-3 text-sm font-semibold">
        <span>{label}</span>
        {hint && <span className="font-normal text-graphite">{hint}</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="h-12 w-full border-2 border-ink bg-white px-4 text-[16px] outline-none focus:border-magenta"
      />
    </div>
  );
}
