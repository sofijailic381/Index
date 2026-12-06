/**
 * Svi podaci o radnji na jednom mestu.
 * Cene: preuzete iz cenovnika https://www.indexcopy.rs/cene/cene.pdf
 * TODO (klijent): potvrditi radno vreme lokacije Bulevar cara Lazara 42 — trenutno je privremeno.
 */

export type DayHours = { open: string; close: string } | null; // null = ne radi

export type Shop = {
  id: "bulevar" | "zmaj";
  name: string;
  address: string;
  area: string;
  phone: string;
  phoneHref: string;
  email: string;
  specialty: string;
  // 0 = nedelja … 6 = subota
  hours: DayHours[];
  hoursConfirmed: boolean;
  mapQuery: string;
};

export const shops: Shop[] = [
  {
    id: "bulevar",
    name: "Index copy",
    address: "Bulevar cara Lazara 42",
    area: "21000 Novi Sad",
    phone: "021/455 837",
    phoneHref: "tel:+38121455837",
    email: "fotokopirnicaindex@gmail.com",
    specialty: "Veliki formati: plotovanje, kopiranje i skeniranje do A0, kolor štampa.",
    hours: [
      null,
      { open: "08:00", close: "20:00" },
      { open: "08:00", close: "20:00" },
      { open: "08:00", close: "20:00" },
      { open: "08:00", close: "20:00" },
      { open: "08:00", close: "20:00" },
      { open: "09:00", close: "14:00" },
    ],
    hoursConfirmed: false,
    mapQuery: "Bulevar cara Lazara 42, Novi Sad",
  },
  {
    id: "zmaj",
    name: "Fotokopirnica Index",
    address: "Zmaj Jovina 22, pasaž",
    area: "21000 Novi Sad",
    phone: "021/521 173",
    phoneHref: "tel:+38121521173",
    email: "szrindexns@gmail.com",
    specialty: "Sve kopiranje i štampa u formatima A4 i A3. Prva radnja, otvorena 1997.",
    hours: [
      null,
      { open: "07:30", close: "15:30" },
      { open: "07:30", close: "15:30" },
      { open: "07:30", close: "15:30" },
      { open: "07:30", close: "15:30" },
      { open: "07:30", close: "15:30" },
      { open: "08:00", close: "14:00" },
    ],
    hoursConfirmed: true,
    mapQuery: "Zmaj Jovina 22, Novi Sad",
  },
];

export const priceListUrl = "https://www.indexcopy.rs/cene/cene.pdf";

/* ---------- Indeks usluga (abecedno, kao indeks knjige) ---------- */

export type IndexEntry = { name: string; note?: string; price: string };
export type IndexGroup = { letter: string; entries: IndexEntry[] };

export const serviceIndex: IndexGroup[] = [
  {
    letter: "D",
    entries: [{ name: "Digitalni povez", note: "2+ primerka 1.200", price: "1.400" }],
  },
  {
    letter: "F",
    entries: [
      { name: "Fotokopiranje A4, crno-belo", note: "zavisi od količine", price: "od 2,30" },
      { name: "Fotokopiranje A4, kolor", price: "od 30" },
      { name: "Fotokopiranje A3", note: "dvostruka cena A4", price: "od 4,60" },
    ],
  },
  {
    letter: "K",
    entries: [
      { name: "Kolor štampa za diplomski ili seminarski", note: "po strani", price: "25" },
      { name: "Koričenje spiralom", note: "od 8 do 51 mm", price: "90–280" },
      { name: "Kucanje teksta", note: "A4 strana", price: "150" },
    ],
  },
  {
    letter: "L",
    entries: [{ name: "Laminacija", note: "od lične karte do A3", price: "40–120" }],
  },
  {
    letter: "M",
    entries: [{ name: "Meki povez", price: "800" }],
  },
  {
    letter: "P",
    entries: [
      { name: "Plakat za studente B1", note: "kolor, 120 g mat", price: "1.750" },
      { name: "Plotovanje A0, crno-belo", price: "350" },
      { name: "Plotovanje A0, kolor", price: "450" },
      { name: "Pakovanje projekta", price: "250" },
    ],
  },
  {
    letter: "S",
    entries: [
      { name: "Skeniranje A4", price: "20" },
      { name: "Skeniranje A0, crno-belo", price: "140" },
    ],
  },
  {
    letter: "Š",
    entries: [
      { name: "Štampa A4, crno-belo", note: "100+ strana", price: "od 2,70" },
      { name: "Štampa na nalepnicama", price: "35" },
    ],
  },
  {
    letter: "T",
    entries: [{ name: "Tvrdi povez", note: "2+ primerka 1.000", price: "1.200" }],
  },
  {
    letter: "V",
    entries: [{ name: "Vizitkarte, tabak A4", note: "A3 tabak 30", price: "15" }],
  },
];

/* ---------- Formati papira (ISO 216) ---------- */

export type PaperFormat = {
  id: string;
  w: number; // mm
  h: number; // mm
  where: string;
  jobs: { label: string; price: string }[];
};

export const paperFormats: PaperFormat[] = [
  {
    id: "A0",
    w: 841,
    h: 1189,
    where: "Bulevar cara Lazara 42",
    jobs: [
      { label: "Plotovanje crno-belo", price: "350 din" },
      { label: "Plotovanje kolor", price: "450 din" },
      { label: "Skeniranje crno-belo", price: "140 din" },
    ],
  },
  {
    id: "A1",
    w: 594,
    h: 841,
    where: "Bulevar cara Lazara 42",
    jobs: [
      { label: "Plotovanje crno-belo", price: "250 din" },
      { label: "Plotovanje kolor", price: "350 din" },
      { label: "Skeniranje crno-belo", price: "120 din" },
    ],
  },
  {
    id: "A2",
    w: 420,
    h: 594,
    where: "Bulevar cara Lazara 42",
    jobs: [
      { label: "Plotovanje crno-belo", price: "140 din" },
      { label: "Plotovanje kolor", price: "200 din" },
      { label: "Skeniranje crno-belo", price: "100 din" },
    ],
  },
  {
    id: "A3",
    w: 297,
    h: 420,
    where: "Obe radnje",
    jobs: [
      { label: "Štampa crno-belo", price: "15 din" },
      { label: "Kolor na 250 g papiru", price: "150 din" },
      { label: "Laminacija", price: "120 din" },
    ],
  },
  {
    id: "A4",
    w: 210,
    h: 297,
    where: "Obe radnje",
    jobs: [
      { label: "Kopija crno-belo", price: "od 2,30 din" },
      { label: "Kolor kopija ili štampa", price: "od 30 din" },
      { label: "Skeniranje", price: "20 din" },
    ],
  },
  {
    id: "A5",
    w: 148,
    h: 210,
    where: "Obe radnje",
    jobs: [{ label: "Laminacija", price: "70 din" }],
  },
  {
    id: "A6",
    w: 105,
    h: 148,
    where: "Obe radnje",
    jobs: [{ label: "Laminacija", price: "50 din" }],
  },
];

export const faqs = [
  {
    q: "U kom formatu da pošaljem fajl?",
    a: "Najsigurniji je PDF, jer se fontovi i prelomi strana ne pomeraju. Word i slike takođe primamo, ali proverite izgled pre štampe ako fajl nije PDF.",
  },
  {
    q: "Gde mogu da plotujem A0 i A1?",
    a: "U radnji na Bulevaru cara Lazara 42. Tu plotujemo do 914 mm širine crno-belo i do 1006 mm u boji, na papiru od 80 do 200 g, kao i na mat ili sjajnom foto papiru.",
  },
  {
    q: "Koliko traje tvrdi povez?",
    a: "Rok zavisi od broja porudžbina tog dana. Pozovite 021/455 837 i reći ćemo vam tačan termin. U sezoni odbrana javite se dan ranije.",
  },
  {
    q: "Na čemu sve možete da štampate?",
    a: "Na običnom papiru do A3+, kartonu, nalepnicama, paus papiru i providnoj foliji, crno-belo i u boji. Radimo i kompletnu izradu vizitkarti.",
  },
  {
    q: "Po čemu se razlikuju dve radnje?",
    a: "Zmaj Jovina 22 radi kopiranje i štampu u A4 i A3. Bulevar cara Lazara 42 radi sve to i još velike formate: plotovanje, kopiranje i skeniranje do A0.",
  },
];
