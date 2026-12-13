# Dnevnik dela – IgrajZdaj

**Avtor:** Tai Magdic
**Projekt:** IgrajZdaj – spletna aplikacija za rezervacijo športnih igrišč (čelni del v Angularju)
**Obdobje:** 4. 11. 2026 – 14. 12. 2026 (6 tednov)
**Repozitorij:** https://github.com/eucripty-tech/igrajzdaj
**Plan dela:** GitHub Projects – tabla »IgrajZdaj – plan dela« (povezava v README.md)

---

## Pregled po tednih

| Teden | Obdobje | Tema | Stanje | Porabljen čas |
|---|---|---|---|---|
| 1 | 4. 11. – 10. 11. | Načrtovanje projekta | ✅ zaključeno | 6 h |
| 2 | 11. 11. – 17. 11. | Osnovna struktura s komponentami | ✅ zaključeno | 6 h |
| 3 | 18. 11. – 24. 11. | Razširitev uporabniškega vmesnika | ✅ zaključeno | 8 h |
| 4 | 25. 11. – 1. 12. | Dodelava in ponovna uporaba komponent | ✅ zaključeno | 6 h |
| 5 | 2. 12. – 8. 12. | Angular Material in Font Awesome | ✅ zaključeno | 6 h |
| 6 | 9. 12. – 14. 12. | Testiranje, dokumentacija, oddaja | ✅ zaključeno | 7 h |
| | | | **Skupaj** | **39 h** |

---

## 1. teden (4. 11. – 10. 11.) – Načrtovanje projekta

**Načrtovano**
- izbrati idejo in ime aplikacije,
- opisati namen, ciljno skupino in problem,
- načrtovati funkcionalnosti, uporabniške vloge in podatke,
- narisati osnutke glavnih zaslonov,
- pripraviti seznam Angular komponent in njihovo hierarhijo,
- izbrati orodje za spremljanje nalog in razdeliti delo po tednih,
- ustvariti Angular projekt in README.md.

**Izdelano**
- Izbral sem aplikacijo za rezervacijo športnih igrišč. Delovno ime je bilo *TerminPlus*, v 6. tednu sem ga zamenjal z **IgrajZdaj**.
- Zapisal sem problem (rezervacija po telefonu, razpršene informacije, ročno vodenje rezervacij pri upravljavcih) in ciljne skupine (rekreativci, ekipe, upravljavci objektov).
- Določil sem 9 funkcionalnosti, med njimi tri posebne: iskanje in filtriranje igrišč, prikaz prostih terminov z rezervacijo ter upravljanje rezervacij in ocen.
- Določil sem vloge **gost**, **uporabnik** in **administrator** s tabelo pravic.
- Podatkovni model ima 4 tabele: `users`, `courts`, `reservations`, `reviews` z relacijami 1 : N.
- Narisal sem 6 osnutkov zaslonov (`docs/osnutki/`).
- Pripravil sem seznam komponent, razdeljen na `layout/`, `shared/` in `pages/`.
- Plan dela sem uredil kot Kanban tablo (Načrtovano / V delu / Zaključeno) z roki.
- Projekt sem ustvaril z `ng new` (routing, CSS) in začel pisati README.md.

**Težave in rešitve**
- Ali naj bodo prosti termini posebna tabela v bazi? → Ne: izračunali se bodo iz delovnega časa igrišča in obstoječih rezervacij, s čimer se izognem podvajanju podatkov.
- Aplikacija je hitro postala prevelika → funkcionalnosti sem razdelil na tiste za to fazo (prikazi) in tiste za poznejšo fazo (zaledni del, plačila).

**Naslednji korak:** generiranje komponent in osnovna postavitev.

---

## 2. teden (11. 11. – 17. 11.) – Osnovna struktura s komponentami

**Načrtovano**
- ustvariti komponente z Angular CLI,
- izdelati glavo, navigacijo, nogo in glavne vsebinske dele,
- vključiti komponente v nadrejene s selektorji,
- poskrbeti za pregledno organizacijo datotek.

**Izdelano**
- Z ukazom `ng g c` sem ustvaril 17 komponent:
  - `layout/`: header, footer,
  - `shared/`: page-title, court-card, stat-card, info-card, reservation-item, time-slot,
  - `pages/`: home, courts, court-detail, reservations, login, register, admin, about, not-found.
- `app-header` in `app-footer` sem vključil v `app.html`, vsebina strani pa se prikazuje v `<router-outlet>`.
- Nastavil sem poti za vse strani (`/`, `/igrisca`, `/igrisca/:id`, `/moje-rezervacije`, `/prijava`, `/registracija`, `/admin`, `/o-aplikaciji`, `**`).
- Vsebina je bila po navodilih statična, brez `*ngIf`, `*ngFor`, `@if` in `@for`.

**Težave in rešitve**
- Selektor komponente ni deloval (»is not a known element«) → komponento je treba dodati v polje `imports` nadrejene samostojne komponente.
- Navigacija ni označevala aktivne strani → uporabil sem `routerLinkActive`, za domačo stran pa `[routerLinkActiveOptions]="{ exact: true }"`.

**Naslednji korak:** obrazci, seznami in podrobnosti.

---

## 3. teden (18. 11. – 24. 11.) – Razširitev uporabniškega vmesnika

**Načrtovano**
- razširiti vsebino glavnih zaslonov,
- izdelati obrazce za prijavo, registracijo in druge postopke,
- pripraviti statične prikaze seznamov, kartic in podrobnosti,
- urediti postavitev, tipografijo, barve in razmike,
- preveriti prikaz na različnih zaslonih.

**Izdelano**
- obrazca za prijavo in registracijo (samo vizualno),
- seznam igrišč z razdelkom za filtre in mrežo kartic,
- podrobnosti igrišča: velika slika (ikona športa), zavihki, mreža ur in povzetek rezervacije,
- moje rezervacije (prihajajoče / pretekle),
- administracija s tremi tabelami (rezervacije, igrišča, uporabniki),
- stran O aplikaciji s pogostimi vprašanji in kontaktnim obrazcem,
- barvna shema, razmiki in zaobljeni robovi kot CSS spremenljivke (`--brand`, `--radius` …).

**Težave in rešitve**
- Kartice igrišč in statistika so imele veliko ponavljajoče se kode → zapisal sem si, da jih v 4. tednu ločim v skupne komponente.
- Slike igrišč bi potrebovale avtorske pravice → namesto fotografij sem uporabil barvne prelive in ikono športa.

**Naslednji korak:** ločitev ponavljajočih se delov, odzivnost.

---

## 4. teden (25. 11. – 1. 12.) – Dodelava komponent in oblikovanja

**Načrtovano**
- pregledati strukturo komponent,
- odpraviti podvajanje HTML in CSS,
- izdelati dodatne skupne komponente,
- izboljšati odzivnost in uporabniško izkušnjo,
- posodobiti dokumentacijo.

**Izdelano**
- Skupne komponente sprejemajo podatke z `input()`:
  - `CourtCard` (`court`) – domača stran in seznam igrišč,
  - `StatCard` (`icon`, `value`, `label`, `tone`) – domov, moje rezervacije, administracija,
  - `InfoCard` (`icon`, `title`, `text`, `step`) – domov, O aplikaciji,
  - `ReservationItem` (`reservation`, `showActions`) – domov, moje rezervacije,
  - `TimeSlot` (`time`, `status`) – 14× na strani igrišča,
  - `PageTitle` (`title`, `subtitle`, `icon` + `<ng-content>`) – 5 strani.
- Modele sem premaknil v `models/models.ts`, testne podatke pa v `data/mock-data.ts`. Sezname prikazujem z `@for`.
- Skupne sloge (obrazci, mreže, oznake stanj, avtentikacijske strani) sem premaknil v `styles.scss`.
- Dodal sem mobilni meni (hamburger) in prelome pri 960, 900 in 600 px.
- Posodobil sem README.

**Težave in rešitve**
- Na telefonu so vsebine segale do roba zaslona: `.section { padding: 56px 0 }` je povozil stranski odmik `.container` → zamenjal sem ga s `padding-block`.
- Pri strani igrišča sem moral id iz URL-ja prenesti v komponento → uporabil sem `withComponentInputBinding()` in `id = input()`.

**Naslednji korak:** Angular Material in Font Awesome.

---

## 5. teden (2. 12. – 8. 12.) – Angular Material in Font Awesome

**Načrtovano**
- namestiti Angular Material in vključiti vsaj 4 vrste komponent,
- namestiti Font Awesome za Angular in uporabiti vsaj 5 ikon prek TypeScripta,
- poenotiti slog.

**Izdelano**
- `@angular/material` in `@angular/cdk`: 14 vrst komponent (toolbar, button, menu, divider, card, form-field, input, select, checkbox, chips, slider, tabs, table, expansion panel).
- Tema Material 3 z `mat.theme()` v `styles.scss` in lastno barvo blagovne znamke.
- `@fortawesome/angular-fontawesome`: več kot 45 ikon, uvoženih v `.ts` datoteke komponent, npr.:
  ```ts
  import { faFutbol } from '@fortawesome/free-solid-svg-icons';
  protected readonly faFutbol = faFutbol;
  ```
  in prikazanih z `<fa-icon [icon]="faFutbol" />`. Ni `<i class="fa …">` in ni CDN.
- Pisavi Inter in Poppins sem namestil lokalno (`@fontsource`).

**Težave in rešitve**
- `ng build` se je ustavil z napako »Inlining of fonts failed« zaradi povezave na Google Fonts → pisavi sem namestil kot npm paketa.
- Začetni paket je presegel proračun 1 MB → strani se zdaj nalagajo leno (`loadComponent`), zato se je začetni paket zmanjšal na približno 770 kB.

**Naslednji korak:** testiranje in oddaja.

---

## 6. teden (9. 12. – 14. 12.) – Zaključek, preverjanje in oddaja

**Načrtovano**
- preveriti zagon in prevedbo,
- preveriti vse prikaze na računalniku in telefonu,
- odpraviti napake,
- dopolniti README in plan dela,
- pripraviti predstavitev in oddati projekt.

**Izdelano**
- `ng build` brez napak in opozoril, brez napak v konzoli brskalnika,
- posnetki vseh 8 prikazov na računalniku (1440 px) in telefonu (390 px) v `docs/posnetki/`,
- nova podoba: ime **IgrajZdaj**, barve indigo in oranžna, nov logotip (strela),
- `PREDSTAVITEV.md` – načrt 5-minutne predstavitve,
- projekt sem namestil na svoj Mac (Node.js 22), ga zagnal v Visual Studio Code in ga objavil na GitHubu,
- vse naloge sem prenesel v GitHub Projects in jih posodobil.

**Težave in rešitve**
- Široke tabele v administraciji na telefonu → tabela se lahko vodoravno drsi (`overflow-x: auto`).
- Ob prvem zagonu na Macu Node.js ni bil nameščen → namestil sem Node.js 22 LTS v domačo mapo, VS Code pa ga najde prek `.vscode/settings.json`.
- Angular CLI je ob prvem zagonu spraševal o analitiki → v `angular.json` sem nastavil `"analytics": false`.

**Naslednji korak:** zaledni del (Node.js + Express), podatkovna baza in prava prijava z JWT.

---

## Kaj sem se naučil

- Uporabniški vmesnik se gradi iz majhnih komponent, ki si jih lahko delijo različne strani. Z `input()` ista komponenta prikaže različne podatke.
- Samostojne komponente morajo uvoziti vse, kar uporabljajo (druge komponente, Material module, `FaIconComponent`).
- Skupni slogi spadajo v globalno datoteko, posebni slogi pa v komponento.
- Leno nalaganje strani pospeši začetni prikaz.
- Dober načrt (vloge, podatkovni model) olajša tudi poznejši razvoj zalednega dela.
