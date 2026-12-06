# Index copy — sajt fotokopirnice (Novi Sad)

Novi sajt za Index copy i Fotokopirnicu Index. Napravljen je u Next.js-u, a za hosting se pretvara u statične fajlove (HTML, CSS, JS), pa radi na **GitHub Pages** besplatno.

**Tehnologije:** Next.js 16 (statični eksport), React 19, Tailwind CSS 4, GSAP + ScrollTrigger (animacije), Lenis (glatko skrolovanje), Radix UI (harmonika u čestim pitanjima), Archivo font (lokalno, bez Google Fonts).

---

## Sadržaj

1. [Brza objava na GitHub Pages (preporučeno)](#1-brza-objava-na-github-pages-preporučeno)
2. [Sopstveni domen www.indexcopy.rs](#2-sopstveni-domen-wwwindexcopyrs)
3. [Forma „Pošalji fajl“](#3-forma-pošalji-fajl)
4. [Izmena sadržaja: cene, radno vreme, tekstovi](#4-izmena-sadržaja-cene-radno-vreme-tekstovi)
5. [Rad na računaru (lokalno)](#5-rad-na-računaru-lokalno)
6. [Objava bez GitHub Actions (ručno)](#6-objava-bez-github-actions-ručno)
7. [Struktura projekta](#7-struktura-projekta)
8. [Pre puštanja u rad (TODO)](#8-pre-puštanja-u-rad-todo)
9. [Rešavanje problema](#9-rešavanje-problema)

---

## 1. Brza objava na GitHub Pages (preporučeno)

Sajt se objavljuje automatski: svaki put kad pošaljete izmene na granu `main`, GitHub sam napravi i objavi sajt (fajl `.github/workflows/deploy.yml`).

### Korak 1: Napravite repozitorijum

1. Prijavite se na [github.com](https://github.com) i kliknite **New repository**.
2. Ime, na primer: `index-copy`.
3. Izaberite **Public** (GitHub Pages je besplatan za javne repozitorijume).
4. Ne dodajte README ni .gitignore (već postoje u projektu). Kliknite **Create repository**.

### Korak 2: Pošaljite fajlove

**Varijanta A: preko terminala (Git)**

```bash
cd index-copy-github
git init
git add .
git commit -m "Novi sajt Index copy"
git branch -M main
git remote add origin https://github.com/KORISNIK/index-copy.git
git push -u origin main
```

**Varijanta B: preko pregledača (bez Git-a)**

1. U novom repozitorijumu kliknite **uploading an existing file**.
2. Prevucite **sav sadržaj** foldera `index-copy-github` (ne sam folder).
   Važno: folder `.github` je skriven. Na Windowsu uključite *Prikaz → Skrivene stavke*, na Macu pritisnite `Cmd + Shift + .`.
3. Kliknite **Commit changes**.

### Korak 3: Uključite GitHub Pages

1. U repozitorijumu otvorite **Settings → Pages**.
2. Pod **Build and deployment → Source** izaberite **GitHub Actions**.
3. Otvorite karticu **Actions**. Videćete posao „Objava na GitHub Pages“. Ako nije krenuo sam, kliknite ga pa **Run workflow**.
4. Posle 1–3 minuta sajt je na adresi:
   `https://KORISNIK.github.io/index-copy/`

Putanju (`/index-copy`) workflow podešava sam, ne morate ništa da menjate u kodu.

---

## 2. Sopstveni domen www.indexcopy.rs

1. **Settings → Pages → Custom domain**: upišite `www.indexcopy.rs` i kliknite **Save**.
2. Kod registra domena (gde je kupljen indexcopy.rs) podesite DNS:

   | Tip | Ime (host) | Vrednost |
   | --- | --- | --- |
   | CNAME | `www` | `KORISNIK.github.io` |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |

   Ako postoje stari A ili CNAME zapisi za `@` i `www` (sa starog hostinga), obrišite ih.
3. Sačekajte da DNS proradi (od nekoliko minuta do 24 sata), pa u **Settings → Pages** uključite **Enforce HTTPS**.
4. Pokrenite objavu ponovo (**Actions → Objava na GitHub Pages → Run workflow**). Sa sopstvenim domenom sajt se pravi bez `/index-copy` putanje.

Fajl `CNAME.primer` je samo podsetnik. Kod objave preko GitHub Actions domen se podešava u Settings, ne fajlom.

> Stari sajt (WordPress) prestaje da se prikazuje čim DNS pokaže na GitHub. Ako želite da zadržite stari cenovnik PDF, preuzmite ga pre promene DNS-a (vidi TODO).

---

## 3. Forma „Pošalji fajl“

GitHub Pages hostuje samo statične fajlove i nema server, pa sajt ne može sam da šalje mejlove. Forma zato šalje porudžbinu na spoljni servis za forme.

**Bez podešavanja:** kad kupac pošalje formu, sajt mu pokaže mejl i telefon izabrane radnje i dugme **Otvori mejl** sa već upisanim uputstvom. Kupac fajl doda kao prilog. Sajt radi i bez servisa.

**Sa servisom (preporučeno):** fajlovi i podaci stižu vama bez ikakvog koraka za kupca.

1. Napravite nalog na servisu koji prima priloge, npr. [Formspree](https://formspree.io). Slanje fajlova kod Formspree-a nije u besplatnom planu.
2. Napravite formu i kopirajte njenu adresu, npr. `https://formspree.io/f/abcdwxyz`.
3. Na GitHubu: **Settings → Secrets and variables → Actions → Variables → New repository variable**
   - Name: `FORM_ENDPOINT`
   - Value: adresa forme
4. Pokrenite objavu ponovo (**Actions → Run workflow**).

Forma šalje polja: `name`, `phone`, `email`, `shop` (adresa radnje), `note` (uputstvo), `files` (fajlovi) i `_subject`. Ograničenje veličine je 25 MB ukupno, a servis može imati svoje manje ograničenje.

---

## 4. Izmena sadržaja: cene, radno vreme, tekstovi

Skoro sve je u jednom fajlu: **`src/lib/data.ts`**.

| Šta menjate | Gde |
| --- | --- |
| Adrese, telefoni, mejlovi, **radno vreme** | `shops` u `src/lib/data.ts` |
| Indeks usluga (abecedni spisak cena) | `serviceIndex` u `src/lib/data.ts` |
| Formati A0–A6 i cene po formatu | `paperFormats` u `src/lib/data.ts` |
| Česta pitanja | `faqs` u `src/lib/data.ts` |
| Link ka cenovniku PDF | `priceListUrl` u `src/lib/data.ts` |
| Cene u kalkulatoru | `src/lib/pricing.ts` |
| Naslov i opis za Google | `src/app/layout.tsx` (`metadata`) |
| Boje i fontovi | `src/app/globals.css` (`@theme`) |

Izmene možete raditi i direktno na GitHubu: otvorite fajl, kliknite olovku (**Edit**), sačuvajte sa **Commit changes**. Sajt se sam objavi za 1–3 minuta.

Radno vreme: dani idu od `0` (nedelja) do `6` (subota); `null` znači da radnja tog dana ne radi. Status „Otvoreno / Zatvoreno“ računa se po vremenu u Beogradu, bez obzira gde je posetilac.

---

## 5. Rad na računaru (lokalno)

Potreban je [Node.js](https://nodejs.org) verzija 20 ili novija (preporuka 22).

```bash
cd index-copy-github
npm install          # jednom, instalira pakete
cp .env.example .env.local   # opciono: FORM_ENDPOINT za testiranje forme
npm run dev          # http://localhost:3000, osvežava se dok menjate kod
npm run build        # pravi gotov sajt u folderu out/
npm run preview      # prikazuje out/ na http://localhost:3000
```

---

## 6. Objava bez GitHub Actions (ručno)

U zip-u je i folder **`spreman-za-upload/`**: gotov sajt napravljen za **koren domena** (npr. `www.indexcopy.rs` ili repozitorijum `KORISNIK.github.io`).

- **GitHub Pages:** napravite repozitorijum, pošaljite **sadržaj** foldera `spreman-za-upload` (uključujući skriveni `.nojekyll`), pa u **Settings → Pages → Source** izaberite **Deploy from a branch**, granu `main` i folder `/ (root)`.
- **Bilo koji drugi hosting** (cPanel, FTP, Netlify, Cloudflare Pages): prebacite sadržaj foldera u koren sajta (`public_html`).

Ovaj folder **ne radi** na adresi sa podfolderom (`KORISNIK.github.io/index-copy/`), jer su putanje napravljene za koren. Za takvu adresu koristite objavu iz poglavlja 1 ili napravite sami:

```bash
NEXT_PUBLIC_BASE_PATH=/index-copy npm run build
```

U ovom folderu forma radi bez servisa (prikazuje mejl i telefon radnje). Da bi forma slala fajlove, napravite sajt ponovo sa `NEXT_PUBLIC_FORM_ENDPOINT` u `.env.local`.

---

## 7. Struktura projekta

```
index-copy-github/
├── .github/workflows/deploy.yml   automatska objava na GitHub Pages
├── public/                        fajlovi koji idu na sajt neizmenjeni
│   ├── .nojekyll                  GitHub ne obrađuje sajt Jekyll-om
│   └── robots.txt, sitemap.xml    za Google
├── src/
│   ├── app/
│   │   ├── layout.tsx             <head>, meta tagovi, SEO, glatko skrolovanje
│   │   ├── page.tsx               redosled sekcija na stranici
│   │   └── globals.css            boje, font, pravila za responzivnost
│   ├── components/
│   │   ├── header.tsx             meni (desktop i mobilni)
│   │   ├── hero.tsx               logo u četiri boje, GSAP animacija
│   │   ├── formats.tsx            dijagram A0–A6 (ScrollTrigger)
│   │   ├── service-index.tsx      indeks usluga
│   │   ├── calculator.tsx         kalkulator cene
│   │   ├── upload.tsx             forma „Pošalji fajl“
│   │   ├── students.tsx           studentski kutak, povezi
│   │   ├── locations.tsx          dve radnje, radno vreme, mape
│   │   ├── faq.tsx                česta pitanja
│   │   ├── footer.tsx
│   │   ├── marks.tsx              štamparske oznake (krst, oznake za sečenje, traka boja)
│   │   └── smooth-scroll.tsx      Lenis + GSAP
│   └── lib/
│       ├── data.ts                SAV SADRŽAJ: radnje, cene, formati, pitanja
│       ├── pricing.ts             obračun kalkulatora
│       └── hours.ts               „Otvoreno sada“
├── next.config.ts                 statični eksport, putanja za GitHub Pages
├── .env.example                   primer podešavanja
└── package.json
```

---

## 8. Pre puštanja u rad (TODO)

- [ ] **Radno vreme radnje na Bulevaru cara Lazara 42**: sada je privremeno (pon–pet 08–20, sub 09–14). Ispravite u `src/lib/data.ts` i stavite `hoursConfirmed: true`.
- [ ] **Cenovnik PDF**: preuzmite `https://www.indexcopy.rs/cene/cene.pdf` dok stari sajt još radi, stavite ga u `public/cene.pdf` i u `data.ts` promenite `priceListUrl` u `"/cene.pdf"`.
- [ ] Logo i fotografije radnje i mašina.
- [ ] Link ka Facebook stranici (u `src/components/footer.tsx`).
- [ ] Servis za formu i promenljiva `FORM_ENDPOINT` (poglavlje 3).
- [ ] Proveriti cene u `src/lib/pricing.ts` i `data.ts` sa važećim cenovnikom.

---

## 9. Rešavanje problema

| Problem | Rešenje |
| --- | --- |
| Sajt je bez stilova ili prazan na `KORISNIK.github.io/index-copy/` | Objavite preko GitHub Actions (poglavlje 1), ne iz foldera `spreman-za-upload`. |
| Posao u Actions pada na „Podešavanje GitHub Pages“ | U **Settings → Pages** izvor mora biti **GitHub Actions**. |
| Posao pada na „Instalacija paketa“ | Proverite da je `package-lock.json` poslat u repozitorijum. |
| Nema foldera `.github` posle upload-a preko pregledača | Uključite prikaz skrivenih fajlova i pošaljite ga ponovo. |
| Domen ne radi | Proverite DNS zapise (poglavlje 2) i sačekajte do 24 h. |
| Forma prikazuje samo mejl | Nije podešena promenljiva `FORM_ENDPOINT` ili posle nje nije pokrenuta nova objava. |
| Mape ne prikazuju lokaciju | Mape su Google Maps ugradnja i zahtevaju internet; adresa se menja u `mapQuery` u `data.ts`. |
