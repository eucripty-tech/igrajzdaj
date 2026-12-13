# IgrajZdaj – kratka predstavitev (≈ 5 minut)

## 1. Ideja (30 s)
- **IgrajZdaj** – spletna aplikacija za iskanje in rezervacijo športnih igrišč.
- Problem: rezervacija igrišča zahteva klicanje, informacije so razpršene, upravljavci vodijo rezervacije ročno.
- Rešitev: vsa igrišča, prosti termini in rezervacije na enem mestu.

## 2. Uporabniki in vloge (30 s)
- **Gost** – brska po igriščih in terminih.
- **Uporabnik** – rezervira, prekliče, oceni igrišče.
- **Administrator** – upravlja igrišča, vse rezervacije in uporabnike.

## 3. Podatkovni model (30 s)
- `users` 1:N `reservations` N:1 `courts`; `reviews` povezuje uporabnike in igrišča.
- Prosti termini = delovni čas igrišča − obstoječe rezervacije.

## 4. Demo aplikacije (2 min)
1. **Domov** – hitro iskanje, statistika, naslednja rezervacija, priljubljena igrišča.
2. **Igrišča** – filtri (Material select, slider, checkbox, chips) in kartice `app-court-card`.
3. **Podrobnosti igrišča** – zavihki, mreža terminov `app-time-slot`, povzetek rezervacije.
4. **Moje rezervacije** – `app-stat-card` in `app-reservation-item`.
5. **Prijava / registracija** – obrazci z Material polji in ikonami.
6. **Administracija** – Material tabele v zavihkih.
7. **O aplikaciji** – FAQ (expansion panel) in kontakt.
8. Pomanjšaj okno → mobilni prikaz in hamburger meni.

## 5. Struktura komponent (1 min)
- 17 komponent: `layout/` (2), `shared/` (6 večkratno uporabnih z `input()`), `pages/` (9).
- Primer: `CourtCard` je uporabljena na domači strani in na seznamu igrišč, `StatCard` na treh straneh.
- 14 vrst Angular Material komponent, 45+ Font Awesome ikon, uvoženih v TypeScript in prikazanih z `<fa-icon>`.

## 6. Nadaljnji razvoj (30 s)
- Node.js + Express REST API, MySQL/PostgreSQL, JWT avtentikacija, `authGuard` in `adminGuard`.
- Angular storitve s `HttpClient` namesto statičnih podatkov, reaktivni obrazci z validacijo.
