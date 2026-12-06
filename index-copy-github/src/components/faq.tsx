"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { faqs } from "@/lib/data";

export function Faq() {
  return (
    <section aria-labelledby="pitanja-naslov" className="border-t-2 border-ink bg-white">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-safe py-24  md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="pitanja-naslov" className="type-wide h-section font-black tracking-[-0.03em]">
            Česta pitanja
          </h2>
          <p className="mt-5 text-lg text-graphite">
            Niste našli odgovor? Pozovite <a href="tel:+38121455837" className="font-semibold text-ink underline decoration-2 underline-offset-4">021/455 837</a>.
          </p>
        </div>
        <Accordion.Root type="single" collapsible className="border-t-[3px] border-ink lg:col-span-8">
          {faqs.map((f, i) => (
            <Accordion.Item key={i} value={`q${i}`} className="border-b-2 border-ink">
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 py-6 text-left">
                  <span className="text-[clamp(1.05rem,4.5vw,1.5rem)] font-bold">{f.q}</span>
                  <span aria-hidden className="relative h-8 w-8 shrink-0 rounded-full border-2 border-ink transition-colors group-hover:bg-yellow group-data-[state=open]:bg-ink">
                    <span className="absolute left-1/2 top-1/2 h-[2.5px] w-3.5 -translate-x-1/2 -translate-y-1/2 bg-ink group-data-[state=open]:bg-paper" />
                    <span className="absolute left-1/2 top-1/2 h-3.5 w-[2.5px] -translate-x-1/2 -translate-y-1/2 bg-ink transition-transform group-data-[state=open]:scale-y-0" />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[acc-up_.25s_ease] data-[state=open]:animate-[acc-down_.3s_var(--ease-press)]">
                <p className="max-w-[62ch] pb-7 text-[clamp(1rem,3.8vw,1.125rem)] leading-relaxed text-graphite">{f.a}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
