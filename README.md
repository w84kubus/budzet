<p align="center">
  <img src="public/icon-512.png" width="96" height="96" alt="Budżet logo" style="border-radius: 20px" />
</p>

<h1 align="center">Budżet</h1>

<p align="center">
  Osobisty budżet kopertowy · Personal envelope budgeting
  <br />
  <a href="https://budzet-rust.vercel.app"><strong>🔗 budzet-rust.vercel.app</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white" alt="TypeScript strict" />
  <img src="https://img.shields.io/badge/Firebase-Firestore+Auth-FFCA28?logo=firebase&logoColor=black" alt="Firebase" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind v4" />
  <img src="https://img.shields.io/badge/PWA-installable-5A0FC8?logo=pwa&logoColor=white" alt="PWA" />
  <img src="https://img.shields.io/badge/E2E-AES--256--GCM-22C55E?logo=letsencrypt&logoColor=white" alt="E2E Encryption" />
  <img src="https://img.shields.io/badge/i18n-PL%20%7C%20EN-blue" alt="i18n: PL | EN" />
</p>

---

**🇵🇱 [Polski](#-o-aplikacji)** · **🇬🇧 [English](#-about)**

---

## 🇵🇱 O aplikacji

**Budżet** to aplikacja webowa (PWA) do zarządzania budżetem osobistym, inspirowana [systemem budżetowania kopertowego](https://pl.wikipedia.org/wiki/Metoda_kopertowa). Odpowiada na cztery pytania natychmiast po otwarciu:

1. 💰 **Ile mam wolnych środków** do najbliższej wypłaty?
2. 📊 **Ile mogę dziś wydać**, żeby wyjść na swoje?
3. 💎 **Ile mam odłożone** i na co konkretnie?
4. ⚡ **Ile w tym miesiącu** poszło na impulsy?

Wszystko wpisywane ręcznie, w czasie rzeczywistym — bez integracji z bankiem, bo to jest celowe. Świadome wpisywanie wydatku w sklepie zmienia nawyki skuteczniej niż automatyczny import.

## 🇬🇧 About

**Budżet** is a web app (PWA) for personal budget management, inspired by the [envelope budgeting system](https://en.wikipedia.org/wiki/Envelope_system). It answers four questions the moment you open it:

1. 💰 **How much free money** do I have until next payday?
2. 📊 **How much can I spend today** to stay on track?
3. 💎 **How much have I saved** and for what exactly?
4. ⚡ **How much this month** went to impulse purchases?

Everything is entered manually, in real time — no bank integration, and that's by design. Consciously logging an expense at the store changes habits more effectively than automatic imports.

---

## Funkcje · Features

### Pulpit · Dashboard
- **Główny wskaźnik · Main indicator** — wolne środki + dzienny limit wydatków / free funds + daily spending allowance
- **Zobowiązania stałe · Fixed expenses** — checklist miesięcznych rachunków z oznaczaniem jako opłacone / monthly bill checklist with paid/unpaid marking
- **Wydatki jednorazowe · One-time expenses** — szybkie dodawanie z 15 kategoriami i auto-detekcją / quick add with 15 categories and auto-detection
- **Koperty oszczędnościowe · Savings envelopes** — wizualne kafelki z poziomem napełnienia / visual tiles with fill level

### Zarządzanie finansami · Financial management
- **System okresów · Period system** — od wypłaty do wypłaty (nie miesiąc kalendarzowy) / paycheck-to-paycheck (not calendar month)
- **Rozdysponowanie środków · Fund distribution** — proporcjonalny podział reszty na koperty / proportional split of remainder into envelopes
- **Termin końca spłaty · Repayment deadline** — opcjonalny end date dla kredytów i rat / optional end date for loans and installments
- **Impulsy · Impulses** — oznaczanie wydatków impulsywnych i śledzenie ich sumy / marking impulse purchases and tracking their total

### Statystyki · Statistics
- **Podsumowanie okresu · Period summary** — przychód, wydatki, stopa oszczędności / income, expenses, savings rate
- **Kategorie · Categories** — ranking wydatków z wykresem słupkowym / expense ranking with bar chart
- **Trendy · Trends** — porównanie między okresami (wykresy Recharts) / cross-period comparison (Recharts charts)
- **Plan vs. rzeczywistość · Plan vs. actual** — wydatki stałe: planowane vs. zapłacone / fixed expenses: planned vs. paid

### Bezpieczeństwo · Security
- **Szyfrowanie E2E · E2E encryption** — AES-256-GCM z kluczem PBKDF2 z hasła użytkownika. Kwoty, nazwy, notatki szyfrowane po stronie klienta — nawet administrator bazy nie odczyta danych / AES-256-GCM with PBKDF2-derived key from user password. Amounts, names, and notes encrypted client-side — even the database admin cannot read the data
- **Walidacja wejścia · Input validation** — sanitizacja HTML/XSS, walidacja email (RFC 5322), walidacja hasła (8+ znaków, litera + cyfra), limity długości / HTML/XSS sanitization, email validation (RFC 5322), password validation (8+ chars, letter + digit), length limits
- **Rate limiting** — ograniczenie prób rejestracji (3/min + cooldown) + Firebase server-side / registration attempt throttling (3/min + cooldown) + Firebase server-side
- **PIN lock** — blokada aplikacji (4-cyfrowy PIN, klawiatura fizyczna + ekranowa) / app lock (4-digit PIN, physical + on-screen keyboard)
- **Zmiana hasła · Password change** — z automatyczną re-enkrypcją wszystkich danych / with automatic re-encryption of all data

### Wygoda · Convenience
- **Offline mode** — Firestore persistent cache + Service Worker
- **Instalacja PWA · PWA install** — pełny ekran na telefonie, skróty do dodawania wydatków / full-screen on phone, expense quick-add shortcuts
- **iOS safe areas** — poprawna obsługa notcha i Dynamic Island / proper notch and Dynamic Island handling
- **Eksport danych · Data export** — CSV (transakcje / transactions) i JSON (pełna kopia zapasowa / full backup)
- **Dwujęzyczność · Bilingual** — interfejs w języku polskim i angielskim, przełączanie w ustawieniach / Polish and English interface, switchable in settings

## Stack technologiczny · Tech stack

| Warstwa · Layer | Technologia · Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI | React 19, Tailwind CSS v4 |
| Język · Language | TypeScript (strict, zero `any`) |
| Baza danych · Database | Cloud Firestore (offline persistence) |
| Autoryzacja · Auth | Firebase Auth (email + password) |
| Stan klienta · Client state | Zustand |
| Wykresy · Charts | Recharts |
| Walidacja · Validation | Zod + custom validators |
| Testy · Tests | Vitest (110 tests) |
| PWA | Serwist (Service Worker) |
| Deploy | Vercel (auto-deploy from GitHub) |
| Szyfrowanie · Encryption | Web Crypto API (AES-256-GCM, PBKDF2) |
| i18n | Custom lightweight (React Context + localStorage) |
| Czcionki · Fonts | Fraunces (amounts), Inter Tight (UI), Geist Mono (tables) |

## Architektura · Architecture

```
src/
├── app/                  # Next.js App Router — pages & layout
│   ├── layout.tsx        # root layout, fonts, metadata
│   ├── page.tsx          # landing page (public)
│   ├── (main)/           # authenticated pages
│   │   ├── dashboard/    # dashboard
│   │   ├── expenses/     # expense list with filters
│   │   ├── envelopes/    # envelopes view
│   │   └── stats/        # statistics (tabs)
│   ├── (auth)/           # login, register, password reset
│   ├── settings/         # account settings
│   └── onboarding/       # first-time setup wizard
│
├── domain/               # Pure financial logic (zero React)
│   ├── types.ts          # domain types (Period, Transaction, Envelope…)
│   ├── schemas.ts        # Zod schemas for Firestore data validation
│   ├── money.ts          # formatPLN, parsePLN, terminalInputToGrosze
│   ├── calculations.ts   # balances, free funds, daily allowance
│   ├── operations.ts     # closePeriod, distributeFunds
│   ├── statistics.ts     # summaries, trends, categories
│   ├── constants.ts      # 15 expense categories with auto-detection
│   ├── export.ts         # CSV/JSON export, backup import
│   └── defaults.ts       # default fixed expenses & envelopes
│
├── components/           # React components
│   ├── dashboard/        # dashboard sections
│   ├── stats/            # statistics tabs
│   ├── views/            # page views (DashboardView, StatsView…)
│   └── ui/               # base UI components (Button, Sheet…)
│
└── lib/                  # Infrastructure
    ├── firebase/         # config, auth, db (Firestore CRUD with encryption)
    ├── crypto/           # E2E: AES-256-GCM encrypt/decrypt, PBKDF2
    ├── i18n/             # internationalization (PL/EN)
    │   ├── context.tsx   # React context, useTranslation(), getTranslations()
    │   ├── types.ts      # Translations type definition
    │   └── translations/ # pl.ts, en.ts — translation dictionaries
    ├── validation.ts     # XSS sanitization, email/password/amount validation
    ├── contexts/         # sheet-context (global bottom sheets)
    └── hooks/            # use-auth, use-budget-data
```

### Kluczowe decyzje · Key decisions

- **Kwoty w groszach · Amounts in grosze** — wszystkie kwoty to `number` w groszach (integer). `990 zł` → `99000`. Formatowanie wyłącznie przez `formatPLN()`. Zero operacji na floatach. / All amounts are `number` in grosze (integer cents). `990 PLN` → `99000`. Formatting only via `formatPLN()`. Zero float operations.
- **Salda obliczane, nie zapisywane · Computed balances** — saldo koperty = suma transakcji. Nigdy nie jest polem w bazie. / Envelope balance = sum of transactions. Never a stored field.
- **Logika bez Reacta · Logic without React** — `src/domain/` to czyste funkcje z typami. Testowalne bez renderowania. / `src/domain/` is pure typed functions. Testable without rendering.
- **Optymistyczny UI · Optimistic UI** — zmiana widoczna natychmiast, zapis w tle dzięki Firestore offline persistence. / Changes visible instantly, saved in background via Firestore offline persistence.
- **E2E encryption** — kwoty, nazwy i notatki szyfrowane AES-256-GCM. Klucz wyprowadzany z hasła użytkownika (PBKDF2, 100k iteracji). Zero zewnętrznych zależności — tylko Web Crypto API. / Amounts, names, and notes encrypted with AES-256-GCM. Key derived from user password (PBKDF2, 100k iterations). Zero external dependencies — Web Crypto API only.
- **Dark-only** — paleta "cichy panel kontrolny": ciemna z akcentem purple (#7C5CFC). / "Quiet control panel" palette: dark theme with purple accent (#7C5CFC).

## Uruchomienie lokalne · Local setup

### Wymagania · Requirements

- Node.js 20+
- Projekt Firebase z Firestore i Authentication (email/password) / Firebase project with Firestore and Authentication (email/password)

### Instalacja · Installation

```bash
git clone https://github.com/w84kubus/budzet.git
cd budzet
npm install
```

### Konfiguracja · Configuration

Utwórz plik / Create file `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Komendy · Commands

```bash
npm run dev        # dev server (localhost:3000)
npm run build      # production build
npm run typecheck  # tsc --noEmit
npm run lint       # next lint
npm run test       # vitest run (110 tests)
npm run test:watch # vitest watch mode
```

## Instalacja na telefonie · Install on phone (PWA)

Aplikacja jest w pełni instalowalna jako PWA: / The app is fully installable as a PWA:

| Platforma · Platform | Instrukcja · Instructions |
|---|---|
| **iOS** | Safari → Share (↑) → *Add to Home Screen* |
| **Android** | Chrome → Menu (⋮) → *Install app* |

Po instalacji działa w pełnym ekranie, ma własną ikonę i działa offline. / After installation it runs fullscreen, has its own icon, and works offline.

## Licencja · License

Projekt prywatny. Kod źródłowy dostępny publicznie w celach edukacyjnych. / Private project. Source code available publicly for educational purposes.
