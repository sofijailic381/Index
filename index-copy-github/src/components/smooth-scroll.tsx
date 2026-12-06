"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenisRef: Lenis | null = null;

/** Glatko skrolovanje do sidra; radi i bez Lenisa (reduced motion) */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisRef) lenisRef.scrollTo(el, { offset: -72, duration: 1.2 });
  else el.scrollIntoView({ behavior: "auto", block: "start" });
}

export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenisRef = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Linkovi ka sidrima idu kroz Lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      scrollToId(id);
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef = null;
    };
  }, []);

  return null;
}

/* Mali kanal između kalkulatora i forme za slanje */
export const PREFILL_EVENT = "index:prefill";
export const PRESET_EVENT = "index:preset";

export function sendPrefill(note: string) {
  window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: note }));
  scrollToId("posalji");
}

export function sendPreset(preset: "thesis") {
  window.dispatchEvent(new CustomEvent(PRESET_EVENT, { detail: preset }));
  scrollToId("cene");
}
