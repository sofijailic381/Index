/**
 * Okvirni obračun po cenovniku Index copy (cene u dinarima).
 * Izvor: https://www.indexcopy.rs/cene/cene.pdf
 */

export type Line = { label: string; amount: number };

/* Crno-belo kopiranje A4: [od, jednostrano, obostrano] */
const bwTiers: [number, number, number][] = [
  [1, 10, 10],
  [20, 6, 5],
  [50, 4.5, 4],
  [100, 3.7, 3],
  [200, 3.5, 2.7],
  [1000, 3, 2.5],
  [2000, 2.7, 2.3],
];

export function bwUnit(sheets: number, duplex: boolean) {
  let unit = bwTiers[0];
  for (const t of bwTiers) if (sheets >= t[0]) unit = t;
  return duplex ? unit[2] : unit[1];
}

export function colorUnit(pages: number, thesis: boolean) {
  if (thesis) return 25;
  if (pages > 50) return 30;
  if (pages > 20) return 40;
  return 50;
}

export type PrintInput = {
  color: "bw" | "color";
  format: "A4" | "A3";
  pages: number;
  copies: number;
  duplex: boolean;
  thesis: boolean;
};

export function quotePrint(i: PrintInput): Line[] {
  const total = Math.max(1, i.pages) * Math.max(1, i.copies);
  const mult = i.format === "A3" ? 2 : 1;
  if (i.color === "bw") {
    const unit = bwUnit(total, i.duplex) * mult;
    return [{ label: `${total} str. crno-belo ${i.format} × ${fmt(unit)} din`, amount: unit * total }];
  }
  let unit = colorUnit(total, i.thesis) * mult;
  if (i.thesis && i.format === "A3") unit = 60;
  return [{ label: `${total} str. kolor ${i.format} × ${fmt(unit)} din`, amount: unit * total }];
}

/* Plotovanje */
export const plotFormats = {
  A0: { bw: 350, color: 450, m2: 0.999949 },
  A1: { bw: 250, color: 350, m2: 0.499554 },
  A2: { bw: 140, color: 200, m2: 0.24948 },
  B1: { bw: 240, color: 450, m2: 0.707 },
  B2: { bw: 130, color: 350, m2: 0.35 },
} as const;
export type PlotFormat = keyof typeof plotFormats;

export type PlotInput = { color: "bw" | "color"; format: PlotFormat; copies: number; glossy: boolean };

export function quotePlot(i: PlotInput): Line[] {
  const f = plotFormats[i.format];
  const n = Math.max(1, i.copies);
  const unit = f[i.color];
  const lines: Line[] = [
    { label: `${n} × ${i.format} ${i.color === "bw" ? "crno-belo" : "kolor"} × ${fmt(unit)} din`, amount: unit * n },
  ];
  if (i.glossy) {
    const g = Math.round(700 * f.m2);
    lines.push({ label: `Sjajni papir, ${fmt(f.m2, 2)} m² × 700 din`, amount: g * n });
  }
  return lines;
}

/* Koričenje */
export type BindType = "spiral" | "soft" | "hard" | "digital";

export const bindLabels: Record<BindType, string> = {
  spiral: "Spirala",
  soft: "Meki povez",
  hard: "Tvrdi povez",
  digital: "Digitalni povez",
};

/** Spirala po debljini rada — procena prema broju listova */
export function spiralPrice(sheets: number) {
  if (sheets <= 50) return 90;
  if (sheets <= 100) return 120;
  if (sheets <= 150) return 150;
  if (sheets <= 250) return 190;
  if (sheets <= 350) return 230;
  return 280;
}

export function bindUnit(type: BindType, copies: number, sheets: number) {
  switch (type) {
    case "spiral":
      return spiralPrice(sheets);
    case "soft":
      return 800;
    case "hard":
      return copies >= 2 ? 1000 : 1200;
    case "digital":
      return copies >= 2 ? 1200 : 1400;
  }
}

export type ThesisInput = {
  pages: number;
  colorPages: number;
  copies: number;
  duplex: boolean;
  bind: BindType;
};

export function quoteThesis(i: ThesisInput): Line[] {
  const copies = Math.max(1, i.copies);
  const colorPages = Math.min(Math.max(0, i.colorPages), Math.max(1, i.pages));
  const bwPages = Math.max(0, i.pages - colorPages);
  const lines: Line[] = [];
  if (bwPages > 0) {
    const total = bwPages * copies;
    const unit = bwUnit(total, i.duplex);
    lines.push({ label: `Crno-bela štampa, ${total} str. × ${fmt(unit)} din`, amount: unit * total });
  }
  if (colorPages > 0) {
    const total = colorPages * copies;
    lines.push({ label: `Kolor strane za rad, ${total} × 25 din`, amount: 25 * total });
  }
  const sheets = i.duplex ? Math.ceil(i.pages / 2) : i.pages;
  const b = bindUnit(i.bind, copies, sheets);
  lines.push({ label: `${bindLabels[i.bind]}, ${copies} × ${fmt(b)} din`, amount: b * copies });
  return lines;
}

export const sum = (lines: Line[]) => lines.reduce((s, l) => s + l.amount, 0);

/** 1.240 ili 2,30 — srpski zapis brojeva */
export function fmt(n: number, digits?: number) {
  const d = digits ?? (Number.isInteger(n) ? 0 : 2);
  return new Intl.NumberFormat("sr-Latn-RS", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  }).format(n);
}
