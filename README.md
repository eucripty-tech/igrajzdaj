# ⚡ IgrajZdaj – rezervacija športnih igrišč

> Projektna naloga: **Načrtovanje spletne aplikacije in izdelava komponentno zasnovanega čelnega dela**
> Avtor: **Tai Magdic** · Razred: *[razred]* · Mentor: *[ime učitelja]*
> Obdobje: 4. 11. 2026 – 14. 12. 2026  
> Repozitorij: https://github.com/eucripty-tech/igrajzdaj  
> Plan dela (GitHub Projects): https://github.com/users/eucripty-tech/projects/1

**IgrajZdaj** je spletna aplikacija, v kateri uporabnik na enem mestu poišče športno igrišče (nogomet, košarka, tenis, odbojka), preveri proste termine in igrišče rezervira. Upravljavec (administrator) v aplikaciji ureja igrišča, rezervacije in uporabnike.

V tej fazi je izdelan **samo čelni del (Angular)**. Zaledni del (Node.js), podatkovna baza ter prava prijava in avtorizacija so načrtovani in opisani spodaj, a še niso implementirani.

---

## Kazalo

1. [Problem, ki ga aplikacija rešuje](#1-problem-ki-ga-aplikacija-rešuje)
2. [Ciljna skupina](#2-ciljna-skupina)
3. [Načrtovane funkcionalnosti](#3-načrtovane-funkcionalnosti)
4. [Uporabniške vloge in pravice](#4-uporabniške-vloge-in-pravice)
5. [Podatkovni model](#5-podatkovni-model)
6. [Zasloni (prikazi) in osnutki](#6-zasloni-prikazi-in-osnutki)
7. [Angular komponente](#7-angular-komponente)
8. [Angular Material in Font Awesome](#8-angular-material-in-font-awesome)
9. [Uporabljene tehnologije](#9-uporabljene-tehnologije)
10. [Namestitev in zagon](#10-namestitev-in-zagon)
11. [Struktura projekta](#11-struktura-projekta)
12. [Organizacija dela](#12-organizacija-dela)
13. [Tedenski dnevnik napredka](#13-tedenski-dnevnik-napredka)
14. [Še neimplementirano in nadaljnji razvoj](#14-še-neimplementirano-in-nadaljnji-razvoj)
15. [Preverjanje tehničnih zahtev](#15-preverjanje-tehničnih-zahtev)

---

## 1. Problem, ki ga aplikacija rešuje

Rezervacija športnega igrišča danes pogosto pomeni klicanje upravljavca, čakanje na odgovor in negotovost, ali je termin res prost. Informacije o igriščih (cena, podlaga, razsvetljava, lokacija) so razpršene po različnih spletnih straneh ali jih sploh ni. Upravljavci objektov rezervacije vodijo v zvezkih ali preglednicah, zato prihaja do dvojnih rezervacij.

**IgrajZdaj** združi vsa igrišča na enem mestu, prikaže proste termine v realnem času in omogoči rezervacijo z nekaj kliki, upravljavcem pa nudi enoten pregled nad rezervacijami.

## 2. Ciljna skupina

- **Rekreativni športniki** (dijaki, študenti, zaposleni), ki želijo hitro najti prosto igrišče za igro s prijatelji.
- **Športne ekipe in klubi**, ki redno najemajo termine za trening.
- **Upravljavci športnih objektov** (šole, športna društva, zasebni centri), ki želijo urejeno upravljanje rezervacij.

## 3. Načrtovane funkcionalnosti

| # | Funkcionalnost | Opis | Stanje čelnega dela |
|---|---|---|---|
| 1 | **Registracija, prijava, odjava** | Ustvarjanje računa, prijava z e-pošto in geslom, odjava. | ✅ vizualni obrazci |
| 2 | **Iskanje in filtriranje igrišč** | Iskanje po imenu, filtri po športu, kraju, ceni in opremi. | ✅ vizualni prikaz |
| 3 | **Podrobnosti igrišča** | Opis, oprema, ocene, delovni čas, cena. | ✅ |
| 4 | **Prikaz prostih terminov in rezervacija** | Izbira dneva in ure, povzetek in potrditev rezervacije. | ✅ deluje (shranjeno v brskalniku) |
| 5 | **Upravljanje lastnih rezervacij** | Pregled prihajajočih in preteklih rezervacij, preklic. | ✅ deluje (shranjeno v brskalniku) |
| 6 | **Ocenjevanje igrišč** | Uporabnik po odigranem terminu igrišče oceni (1–5) in komentira. | ✅ prikaz ocen |
| 7 | **Administracija** | Dodajanje/urejanje/brisanje igrišč, pregled vseh rezervacij in uporabnikov. | ✅ tabele |
| 8 | **Informacijske vsebine** | O aplikaciji, pogosta vprašanja, kontakt, pogoji uporabe. | ✅ |
| 9 | **Odzivni prikaz** | Prilagoditev računalniku, tablici in telefonu. | ✅ |

## 4. Uporabniške vloge in pravice

| Pravica | Gost (neprijavljen) | Uporabnik | Administrator |
|---|:---:|:---:|:---:|
| Ogled domače strani, informacij, kontakta | ✅ | ✅ | ✅ |
| Iskanje in ogled igrišč ter prostih terminov | ✅ | ✅ | ✅ |
| Registracija in prijava | ✅ | – | – |
| Rezervacija termina | ❌ | ✅ | ✅ |
| Pregled in preklic **lastnih** rezervacij | ❌ | ✅ | ✅ |
| Ocenjevanje igrišč | ❌ | ✅ | ✅ |
| Dodajanje, urejanje in brisanje igrišč | ❌ | ❌ | ✅ |
| Pregled in upravljanje **vseh** rezervacij | ❌ | ❌ | ✅ |
| Upravljanje uporabnikov in vlog | ❌ | ❌ | ✅ |

V Angularju bosta dostop do `/moje-rezervacije` in `/admin` pozneje varovala `authGuard` (prijavljen uporabnik) in `adminGuard` (vloga `administrator`), zaledni del pa bo pravice preverjal še na strani strežnika (JWT žeton z vlogo).

## 5. Podatkovni model

Aplikacija bo podatke shranjevala v relacijsko podatkovno bazo (MySQL ali PostgreSQL). TypeScript vmesniki v `src/app/models/models.ts` že ustrezajo tem tabelam.

```
┌──────────────┐ 1      N ┌────────────────┐ N      1 ┌──────────────┐
│    users     │──────────│  reservations  │──────────│    courts    │
├──────────────┤          ├────────────────┤          ├──────────────┤
│ id (PK)      │          │ id (PK)        │          │ id (PK)      │
│ first_name   │          │ user_id (FK)   │          │ name         │
│ last_name    │          │ court_id (FK)  │          │ sport        │
│ email (UQ)   │          │ date           │          │ city         │
│ phone        │          │ time_from      │          │ address      │
│ password_hash│          │ time_to        │          │ description  │
│ role         │          │ price          │          │ surface      │
│ created_at   │          │ status         │          │ price_per_hour│
└──────┬───────┘          │ created_at     │          │ indoor       │
       │ 1                └────────────────┘          │ lighting     │
       │                                              │ open_from    │
       │ N ┌────────────────┐ N                    1  │ open_to      │
       └───│    reviews     │───────────────────────────└──────────────┘
           ├────────────────┤
           │ id (PK)        │
           │ user_id (FK)   │
           │ court_id (FK)  │
           │ rating (1–5)   │
           │ comment        │
           │ created_at     │
           └────────────────┘
```

| Tabela | Namen | Povezave |
|---|---|---|
| `users` | Uporabniški računi; `role` je `uporabnik` ali `administrator`; geslo shranjeno kot zgoščena vrednost (bcrypt). | 1 : N z `reservations` in `reviews` |
| `courts` | Športna igrišča z lastnostmi in ceno na uro. | 1 : N z `reservations` in `reviews` |
| `reservations` | Rezervacija termina; `status`: `v čakanju`, `potrjena`, `preklicana`, `zaključena`. | N : 1 z `users` in `courts` |
| `reviews` | Ocene in komentarji igrišč. | N : 1 z `users` in `courts` |

Prosti termini se ne shranjujejo posebej, ampak se izračunajo iz delovnega časa igrišča (`open_from`–`open_to`) in obstoječih rezervacij za izbrani dan.

## 6. Zasloni (prikazi) in osnutki

Osnutki zaslonov (wireframes) so v mapi [`docs/osnutki/`](docs/osnutki/) – posamezne slike PNG in skupni PDF `osnutki-zaslonov.pdf`. Posnetki končnega vmesnika (računalnik 1440 px in telefon 390 px) so v [`docs/posnetki/`](docs/posnetki/).

| Pot | Prikaz | Opis |
|---|---|---|
| `/` | Domača stran | Uvod, hitro iskanje, statistika, naslednja rezervacija, priljubljena igrišča, postopek |
| `/igrisca` | Seznam igrišč | Filtri (iskanje, šport, kraj, cena, oprema) in mreža kartic |
| `/igrisca/:id` | Podrobnosti igrišča | Zavihki (termini, opis, ocene), izbira termina, povzetek rezervacije |
| `/moje-rezervacije` | Moje rezervacije | Statistika in zavihka prihajajoče / pretekle |
| `/prijava` | Prijava | Obrazec za prijavo |
| `/registracija` | Registracija | Obrazec za registracijo |
| `/admin` | Administracija | Statistika in tabele rezervacij, igrišč in uporabnikov |
| `/o-aplikaciji` | O aplikaciji in kontakt | Predstavitev, pogosta vprašanja, kontaktni podatki in obrazec |
| `**` | 404 | Stran ne obstaja |

![Domača stran](docs/posnetki/01-domov-desktop.png)

## 7. Angular komponente

Projekt ima **17 lastnih komponent** (+ korenska `App`). Hierarhija je prikazana v [`docs/komponente/hierarhija-komponent.png`](docs/komponente/hierarhija-komponent.png).

```
App (app-root)
├── Header (app-header)
├── <router-outlet>
│   ├── Home ──────────── StatCard ×4, ReservationItem, CourtCard ×3, InfoCard ×3
│   ├── Courts ────────── PageTitle, CourtCard ×6
│   ├── CourtDetail ───── PageTitle, TimeSlot ×14
│   ├── Reservations ──── PageTitle, StatCard ×3, ReservationItem ×5
│   ├── Admin ─────────── PageTitle, StatCard ×4
│   ├── About ─────────── PageTitle, InfoCard ×3
│   ├── Login
│   ├── Register
│   └── NotFound
└── Footer (app-footer)
```

### Postavitev (`layout/`)

| Komponenta | Selektor | Opis |
|---|---|---|
| `Header` | `app-header` | Logotip, glavna navigacija (`routerLinkActive`), gumba za prijavo/registracijo, uporabniški meni in mobilni (hamburger) meni. |
| `Footer` | `app-footer` | Opis aplikacije, povezave in kontaktni podatki. |

### Večkratno uporabne komponente (`shared/`)

Vse sprejemajo podatke prek vhodov `input()` / `input.required()`.

| Komponenta | Selektor | Vhodi | Uporabljena v |
|---|---|---|---|
| `PageTitle` | `app-page-title` | `title`, `subtitle`, `icon` + `<ng-content>` | Courts, CourtDetail, Reservations, Admin, About |
| `CourtCard` | `app-court-card` | `court` | Home, Courts |
| `StatCard` | `app-stat-card` | `icon`, `value`, `label`, `tone` | Home, Reservations, Admin |
| `InfoCard` | `app-info-card` | `icon`, `title`, `text`, `step` | Home, About |
| `ReservationItem` | `app-reservation-item` | `reservation`, `showActions` | Home, Reservations |
| `TimeSlot` | `app-time-slot` | `time`, `status` | CourtDetail (14×) |

### Strani (`pages/`)

| Komponenta | Selektor | Pot |
|---|---|---|
| `Home` | `app-home` | `/` |
| `Courts` | `app-courts` | `/igrisca` |
| `CourtDetail` | `app-court-detail` | `/igrisca/:id` (parameter `id` kot `input()` z `withComponentInputBinding`) |
| `Reservations` | `app-reservations` | `/moje-rezervacije` |
| `Login` | `app-login` | `/prijava` |
| `Register` | `app-register` | `/registracija` |
| `Admin` | `app-admin` | `/admin` |
| `About` | `app-about` | `/o-aplikaciji` |
| `NotFound` | `app-not-found` | `**` |

Vse strani so del glavnega paketa, zato se odprejo takoj.

### Storitev `ReservationService` (`data/reservation.service.ts`)

Upravlja rezervacije s signali (`signal`, `computed`) in jih shranjuje v `localStorage` brskalnika: prikaz prostih terminov za izbrani dan, dodajanje rezervacije, preklic, prihajajoče in pretekle rezervacije. Komponenti `TimeSlot` (`picked`) in `ReservationItem` (`cancelled`) sporočata klike nadrejeni komponenti prek `output()`. V naslednji fazi bo storitev namesto `localStorage` klicala REST API.

## 8. Angular Material in Font Awesome

### Angular Material (14 različnih vrst komponent)

| Material komponenta | Modul | Kje |
|---|---|---|
| Toolbar | `MatToolbarModule` | Header |
| Button (flat, stroked, text, icon) | `MatButtonModule` | povsod |
| Menu | `MatMenuModule` | Header, Admin |
| Divider | `MatDividerModule` | Header, CourtDetail |
| Card | `MatCardModule` | CourtCard, Home, CourtDetail, Login, Register |
| Form field + Input | `MatFormFieldModule`, `MatInputModule` | Home, Courts, Login, Register, About |
| Select | `MatSelectModule` | Home, Courts |
| Checkbox | `MatCheckboxModule` | Courts, Login, Register |
| Chips | `MatChipsModule` | Courts, CourtDetail |
| Slider | `MatSliderModule` | Courts |
| Tabs | `MatTabsModule` | CourtDetail, Reservations, Admin |
| Table | `MatTableModule` | Admin |
| Expansion panel | `MatExpansionModule` | About |

Tema je nastavljena v `src/styles.scss` z `mat.theme()` (Material 3) in lastno barvo blagovne znamke.

### Font Awesome (45+ ikon)

Uporabljen je uradni paket **`@fortawesome/angular-fontawesome`**. Ikone so uvožene v TypeScript datotekah komponent in prikazane s komponento `<fa-icon>` – **brez** `<i class="fa ...">` in brez CDN.

```ts
// header.ts
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faBolt, faCircleUser } from '@fortawesome/free-solid-svg-icons';

@Component({ imports: [FaIconComponent], ... })
export class Header {
  protected readonly faBolt = faBolt;
}
```
```html
<!-- header.html -->
<fa-icon [icon]="faBolt" />
```

Primeri ikon in njihov pomen: `faBolt` (logotip), `faFutbol` / `faBasketball` / `faTableTennisPaddleBall` / `faVolleyball` (športi), `faCalendarCheck` (rezervacija), `faLocationDot` (lokacija), `faClock` (termin), `faStar` (ocena), `faMagnifyingGlass` (iskanje), `faUserShield` (administrator), `faRightToBracket` / `faRightFromBracket` (prijava / odjava), `faEnvelope`, `faPhone`, `faLock` (obrazci), `faPen`, `faTrash` (urejanje, brisanje).

## 9. Uporabljene tehnologije

| Tehnologija | Različica | Namen |
|---|---|---|
| Angular | 20 | ogrodje čelnega dela (samostojne komponente, signali, `input()`, `@if`/`@for`) |
| TypeScript | 5.9 | programski jezik |
| Angular Material + CDK | 20 | knjižnica UI komponent |
| Font Awesome (`@fortawesome/angular-fontawesome` 3, `free-solid-svg-icons` 7) | – | ikone |
| `@fontsource/inter`, `@fontsource/poppins` | – | pisavi (lokalno, brez CDN) |
| HTML, CSS, SCSS | – | predloge in oblikovanje |
| Git + GitHub | – | nadzor različic |
| Visual Studio Code | – | razvojno okolje |
| *Načrtovano:* Node.js + Express, MySQL/PostgreSQL, JWT, bcrypt | – | zaledni del, baza, avtentikacija |

## 10. Namestitev in zagon

**Predpogoji:** [Node.js](https://nodejs.org/) 20.19+ ali 22.12+ (priporočeno 22 LTS) in npm.
Na avtorjevem Macu je Node.js 22 nameščen v `~/.node`; VS Code ga najde prek `.vscode/settings.json`.

```bash
# 1. kloniraj repozitorij (ali razširi ZIP)
git clone https://github.com/eucripty-tech/igrajzdaj.git
cd igrajzdaj

# 2. namesti odvisnosti
npm install

# 3. zaženi razvojni strežnik
npm start          # ali: npx ng serve

# 4. odpri v brskalniku
http://localhost:4200
```

Produkcijska prevedba: `npm run build` (rezultat v `dist/igrajzdaj/browser`).

V Visual Studio Code lahko aplikacijo zaženeš tudi z **Terminal → Run Task → npm: start** ali s tipko **F5** (nastavitve so v mapi `.vscode/`).

## 11. Struktura projekta

```
igrajzdaj/
├── docs/
│   ├── osnutki/          osnutki zaslonov (PNG + PDF)
│   ├── posnetki/         posnetki končnega vmesnika (računalnik + telefon)
│   ├── komponente/       diagram hierarhije komponent
│   └── plan-dela/        Kanban plan (PNG, HTML) in CSV za uvoz v Trello/Planner/GitHub Projects
├── public/               favicon
├── src/
│   ├── app/
│   │   ├── data/         mock-data.ts – statični testni podatki
│   │   ├── models/       models.ts – podatkovni modeli (vmesniki)
│   │   ├── layout/       header/, footer/
│   │   ├── shared/       page-title/, court-card/, stat-card/, info-card/, reservation-item/, time-slot/
│   │   ├── pages/        home/, courts/, court-detail/, reservations/, login/, register/, admin/, about/, not-found/
│   │   ├── app.ts|html|css   korenska komponenta
│   │   ├── app.routes.ts     poti
│   │   └── app.config.ts     konfiguracija (router)
│   ├── index.html
│   ├── main.ts
│   └── styles.scss       globalni slogi + Material tema
├── angular.json
├── package.json
├── PREDSTAVITEV.md       kratka predstavitev projekta
└── README.md
```

## 12. Organizacija dela

Za načrtovanje je uporabljen **GitHub Projects** – tabla [IgrajZdaj – plan dela](https://github.com/users/eucripty-tech/projects/1) s stolpci **Todo (načrtovano) – In Progress (v delu) – Done (zaključeno)**. Vsaka naloga ima naslov, opis, rok, stanje in odgovorno osebo.

- Posnetek table: [`docs/plan-dela/plan-dela-kanban.png`](docs/plan-dela/plan-dela-kanban.png)
- Seznam vseh nalog: [`docs/plan-dela/plan-dela.csv`](docs/plan-dela/plan-dela.csv) – datoteko je mogoče uvoziti v Trello, MS Planner ali GitHub Projects.
- Tabla v GitHub Projects: https://github.com/users/eucripty-tech/projects/1

![Plan dela](docs/plan-dela/plan-dela-kanban.png)

## 13. Tedenski dnevnik napredka

Podroben dnevnik (porabljen čas, težave in rešitve, kaj sem se naučil) je v [`docs/DNEVNIK.md`](docs/DNEVNIK.md). Spodaj je povzetek.

### 1. teden (4. 11. – 10. 11.) – Načrtovanje projekta
- **Načrtovano:** izbira ideje, opis problema in ciljne skupine, funkcionalnosti, vloge, podatkovni model, osnutki zaslonov, seznam komponent, plan dela, ustvarjanje projekta.
- **Izdelano:** izbrana aplikacija za rezervacijo športnih igrišč; zapisani problem, ciljna skupina, 9 funkcionalnosti, 2 vlogi (+ gost) in 4 tabele podatkovnega modela; 6 osnutkov zaslonov; Kanban tabla; projekt ustvarjen z `ng new` (routing, CSS).
- **Težave:** odločitev, ali naj bodo prosti termini posebna tabela – odločil sem se, da se izračunajo iz delovnega časa in rezervacij.
- **Naslednji korak:** generiranje komponent in osnovna postavitev.

### 2. teden (11. 11. – 17. 11.) – Osnovna struktura s komponentami
- **Načrtovano:** komponente z Angular CLI, glava, navigacija, noga, osnovne strani.
- **Izdelano:** z `ng g c` ustvarjenih 17 komponent v mapah `layout/`, `shared/` in `pages/`; glava in noga vključeni v `app.html`; nastavljene poti za vse strani; statična vsebina brez `@if`/`@for` (skladno z omejitvijo tedna).
- **Težave:** komponenta mora biti uvožena v polje `imports` nadrejene komponente, sicer selektor ni prepoznan.
- **Naslednji korak:** razširitev vsebine in obrazci.

### 3. teden (18. 11. – 24. 11.) – Razširitev uporabniškega vmesnika
- **Načrtovano:** obrazci, seznami, kartice, podrobnosti, barvna shema, odzivnost.
- **Izdelano:** obrazca za prijavo in registracijo, seznam igrišč s filtri, podrobnosti igrišča z mrežo terminov, moje rezervacije, administracija s tabelami, stran O aplikaciji s kontaktom; določene barve, tipografija in razmiki.
- **Težave:** veliko ponavljajoče se HTML kode pri karticah igrišč in statistiki.
- **Naslednji korak:** ločitev ponavljajočih se delov v skupne komponente.

### 4. teden (25. 11. – 1. 12.) – Dodelava komponent in oblikovanja
- **Načrtovano:** odprava podvajanja, skupne komponente, odzivnost, dokumentacija.
- **Izdelano:** komponente `CourtCard`, `StatCard`, `InfoCard`, `ReservationItem`, `TimeSlot` in `PageTitle` dobijo vhode `input()`; statični podatki premaknjeni v `data/mock-data.ts`, modeli v `models/models.ts`; seznami prikazani z `@for`; skupni slogi (obrazci, mreže, oznake stanj) premaknjeni v `styles.scss`; mobilni hamburger meni.
- **Težave:** slog `.section { padding }` je prepisal stranski odmik `.container` na mobilnih zaslonih – popravljeno s `padding-block`.
- **Naslednji korak:** vključitev Angular Material in Font Awesome.

### 5. teden (2. 12. – 8. 12.) – Angular Material in Font Awesome
- **Načrtovano:** namestitev knjižnic, vsaj 4 Material komponente, vsaj 5 FA ikon prek TypeScripta.
- **Izdelano:** nameščeni `@angular/material` in `@fortawesome/angular-fontawesome`; uporabljenih 14 vrst Material komponent (toolbar, button, menu, card, form-field, input, select, checkbox, chips, slider, tabs, table, expansion, divider); več kot 45 ikon uvoženih v TS in prikazanih z `<fa-icon>`; Material 3 tema v `styles.scss`.
- **Težave:** pisava z Google Fonts CDN je ovirala produkcijsko prevedbo (inlining fontov) – zamenjana z lokalnima paketoma `@fontsource/inter` in `@fontsource/poppins`; začetni paket je presegel proračun 1 MB – rešeno z lenim nalaganjem strani (`loadComponent`).
- **Naslednji korak:** testiranje in zaključek.

### 6. teden (9. 12. – 14. 12.) – Zaključek, preverjanje in oddaja
- **Načrtovano:** preverjanje prevedbe, test na računalniku in telefonu, README, plan, predstavitev, oddaja.
- **Izdelano:** `ng build` brez napak in opozoril; brez napak v konzoli brskalnika; posnetki vseh 8 prikazov v velikosti 1440 px in 390 px; prenova imena v **IgrajZdaj** in nova barvna shema (indigo + oranžna); dopolnjen README in `PREDSTAVITEV.md`; posodobljen plan dela.
- **Težave:** široke tabele v administraciji na telefonu – rešeno z vodoravnim drsenjem tabele.
- **Naslednji korak:** oddaja in začetek zalednega dela.

## 14. Še neimplementirano in nadaljnji razvoj

V tej fazi **ni** implementirano (skladno z navodili):

- Node.js strežnik in REST API,
- podatkovna baza in trajno shranjevanje,
- dejanska registracija, prijava in odjava,
- avtorizacija (zaščita poti po vlogah),
- delovanje filtrov (iskanje, šport, kraj, cena),
- pošiljanje e-pošte (potrdila, kontaktni obrazec).

### Načrt nadaljnjega razvoja

1. **Zaledni del:** Node.js + Express, REST API:
   - `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`
   - `GET /api/courts`, `GET /api/courts/:id`, `GET /api/courts/:id/slots?date=`
   - `POST /api/reservations`, `GET /api/reservations/me`, `PATCH /api/reservations/:id/cancel`
   - `POST /api/courts/:id/reviews`
   - administrator: `POST/PUT/DELETE /api/courts`, `GET /api/admin/reservations`, `GET /api/admin/users`
2. **Podatkovna baza:** tabele po modelu iz poglavja 5, tuji ključi in indeksi.
3. **Avtentikacija:** gesla z bcrypt, JWT žeton; v Angularju `AuthService`, HTTP interceptor ter `authGuard` in `adminGuard`.
4. **Čelni del:** Angular storitve (`CourtService`, `ReservationService`) s `HttpClient` namesto `mock-data.ts`; reaktivni obrazci z validacijo; dinamično filtriranje; izbira termina s signali; obvestila z `MatSnackBar`.
5. **Kasneje:** spletno plačilo, e-poštna potrdila, koledar zasedenosti za administratorja, temni način.

## 15. Preverjanje tehničnih zahtev

| Zahteva | Minimum | Stanje v projektu |
|---|---|---|
| Angular projekt se zažene | ✅ | `npm start` / `ng build` brez napak in opozoril |
| Lastne komponente | 8 | **17** |
| Večkratno uporabljene komponente | 2 | **6** (`PageTitle`, `CourtCard`, `StatCard`, `InfoCard`, `ReservationItem`, `TimeSlot`) |
| Različni vsebinski prikazi | 4 | **8** (+ 404) |
| Angular Material | 4 vrste | **14 vrst** |
| Font Awesome ikone prek TS | 5 | **45+** |
| Enoten slog in mobilni prikaz | ✅ | skupna tema, CSS spremenljivke, prelomi pri 960/900/600 px |
| README.md | ✅ | ta dokument |
| Tedensko načrtovanje | ✅ | Kanban tabla + CSV + dnevnik |
