import type { Shop } from "./data";

const dayNames = ["nedelja", "ponedeljak", "utorak", "sreda", "četvrtak", "petak", "subota"];

/** Trenutno vreme u Novom Sadu, bez obzira gde je posetilac */
export function belgradeNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Belgrade",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day: wd, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
};

export type OpenStatus = { open: boolean; text: string };

export function openStatus(shop: Shop, date = new Date()): OpenStatus {
  const { day, minutes } = belgradeNow(date);
  const today = shop.hours[day];
  if (today && minutes >= toMin(today.open) && minutes < toMin(today.close)) {
    return { open: true, text: `Otvoreno do ${today.close}` };
  }
  if (today && minutes < toMin(today.open)) {
    return { open: false, text: `Zatvoreno, otvara danas u ${today.open}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const h = shop.hours[d];
    if (h) {
      const when = i === 1 ? "sutra" : `u ${dayNames[d]}`;
      return { open: false, text: `Zatvoreno, otvara ${when} u ${h.open}` };
    }
  }
  return { open: false, text: "Zatvoreno" };
}

export function hoursRows(shop: Shop) {
  const fmt = (d: number) => {
    const h = shop.hours[d];
    return h ? `${h.open}–${h.close}` : "ne radi";
  };
  return [
    { label: "Ponedeljak – petak", value: fmt(1) },
    { label: "Subota", value: fmt(6) },
    { label: "Nedelja", value: fmt(0) },
  ];
}
