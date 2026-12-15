import { Court, Reservation, Review, TimeSlotModel, User } from '../models/models';

/*
 * Statični testni podatki.
 * V naslednji fazi jih bo nadomestil REST API (Node.js + podatkovna baza).
 */

export const COURTS: Court[] = [
  {
    id: 1, name: 'Športni park Tivoli – nogomet', sport: 'nogomet', sportLabel: 'Nogomet',
    city: 'Ljubljana', address: 'Celovška cesta 25, 1000 Ljubljana',
    description: 'Igrišče z umetno travo velikosti 40 × 20 m, primerno za mali nogomet. Na voljo so garderobe s tuši in parkirišče.',
    surface: 'Umetna trava', pricePerHour: 45, rating: 4.8, reviewsCount: 126,
    indoor: false, lighting: true, openFrom: '08:00', openTo: '22:00',
  },
  {
    id: 2, name: 'Dvorana Lukna – košarka', sport: 'kosarka', sportLabel: 'Košarka',
    city: 'Maribor', address: 'Gosposvetska cesta 83, 2000 Maribor',
    description: 'Pokrita dvorana s parketom in dvema košema. Idealna za rekreativne ekipe do 10 igralcev.',
    surface: 'Parket', pricePerHour: 38, rating: 4.6, reviewsCount: 84,
    indoor: true, lighting: true, openFrom: '07:00', openTo: '23:00',
  },
  {
    id: 3, name: 'Teniški center Celje', sport: 'tenis', sportLabel: 'Tenis',
    city: 'Celje', address: 'Partizanska cesta 1, 3000 Celje',
    description: 'Šest peščenih teniških igrišč z možnostjo izposoje loparjev in žogic.',
    surface: 'Pesek', pricePerHour: 16, rating: 4.9, reviewsCount: 203,
    indoor: false, lighting: true, openFrom: '08:00', openTo: '21:00',
  },
  {
    id: 4, name: 'Odbojka na mivki Kranj', sport: 'odbojka', sportLabel: 'Odbojka',
    city: 'Kranj', address: 'Partizanska cesta 37, 4000 Kranj',
    description: 'Dve igrišči z mivko ob reki Savi, z senčnimi prostori in tušem na prostem.',
    surface: 'Mivka', pricePerHour: 20, rating: 4.5, reviewsCount: 57,
    indoor: false, lighting: false, openFrom: '09:00', openTo: '20:00',
  },
  {
    id: 5, name: 'Bonifika – mali nogomet', sport: 'nogomet', sportLabel: 'Nogomet',
    city: 'Koper', address: 'Cesta Zore Perello-Godina 3, 6000 Koper',
    description: 'Pokrito igrišče za futsal s talno oznako in tribuno za gledalce.',
    surface: 'Sintetika', pricePerHour: 50, rating: 4.7, reviewsCount: 98,
    indoor: true, lighting: true, openFrom: '08:00', openTo: '23:00',
  },
  {
    id: 6, name: 'ŠD Novo mesto – košarka zunaj', sport: 'kosarka', sportLabel: 'Košarka',
    city: 'Novo mesto', address: 'Cesta herojev 1, 8000 Novo mesto',
    description: 'Zunanje asfaltno igrišče z novimi koši, primerno za igro 3 na 3.',
    surface: 'Asfalt', pricePerHour: 12, rating: 4.3, reviewsCount: 41,
    indoor: false, lighting: true, openFrom: '07:00', openTo: '22:00',
  },
];

export const RESERVATIONS: Reservation[] = [
  {
    id: 1021, courtId: 1, courtName: 'Športni park Tivoli – nogomet', sportLabel: 'Nogomet', city: 'Ljubljana',
    userName: 'Ana Novak', dateIso: '2026-12-18', day: '18', month: 'DEC', weekday: 'petek', date: '18. 12. 2026',
    from: '18:00', to: '19:00', price: 45, status: 'potrjena',
  },
  {
    id: 1022, courtId: 3, courtName: 'Teniški center Celje', sportLabel: 'Tenis', city: 'Celje',
    userName: 'Ana Novak', dateIso: '2026-12-20', day: '20', month: 'DEC', weekday: 'nedelja', date: '20. 12. 2026',
    from: '10:00', to: '12:00', price: 32, status: 'v čakanju',
  },
  {
    id: 1023, courtId: 2, courtName: 'Dvorana Lukna – košarka', sportLabel: 'Košarka', city: 'Maribor',
    userName: 'Marko Kovač', dateIso: '2026-12-22', day: '22', month: 'DEC', weekday: 'torek', date: '22. 12. 2026',
    from: '20:00', to: '21:00', price: 38, status: 'potrjena',
  },
  {
    id: 1008, courtId: 5, courtName: 'Bonifika – mali nogomet', sportLabel: 'Nogomet', city: 'Koper',
    userName: 'Ana Novak', dateIso: '2026-12-02', day: '02', month: 'DEC', weekday: 'sreda', date: '2. 12. 2026',
    from: '19:00', to: '20:00', price: 50, status: 'zaključena',
  },
  {
    id: 1003, courtId: 4, courtName: 'Odbojka na mivki Kranj', sportLabel: 'Odbojka', city: 'Kranj',
    userName: 'Ana Novak', dateIso: '2026-11-24', day: '24', month: 'NOV', weekday: 'torek', date: '24. 11. 2026',
    from: '17:00', to: '18:00', price: 20, status: 'preklicana',
  },
];

export const USERS: User[] = [
  { id: 1, firstName: 'Ana', lastName: 'Novak', email: 'ana.novak@email.si', phone: '041 123 456', role: 'uporabnik', createdAt: '4. 11. 2026', reservationsCount: 12 },
  { id: 2, firstName: 'Marko', lastName: 'Kovač', email: 'marko.kovac@email.si', phone: '031 555 210', role: 'uporabnik', createdAt: '6. 11. 2026', reservationsCount: 7 },
  { id: 3, firstName: 'Petra', lastName: 'Zupan', email: 'petra.zupan@igrajzdaj.si', phone: '040 987 654', role: 'administrator', createdAt: '1. 11. 2026', reservationsCount: 0 },
  { id: 4, firstName: 'Luka', lastName: 'Horvat', email: 'luka.horvat@email.si', phone: '051 222 333', role: 'uporabnik', createdAt: '20. 11. 2026', reservationsCount: 3 },
  { id: 5, firstName: 'Nina', lastName: 'Krajnc', email: 'nina.krajnc@email.si', phone: '070 444 111', role: 'uporabnik', createdAt: '2. 12. 2026', reservationsCount: 1 },
];

export const REVIEWS: Review[] = [
  { id: 1, courtId: 1, author: 'Marko K.', rating: 5, comment: 'Odlična podlaga in dobra razsvetljava, garderobe čiste.', date: '10. 12. 2026' },
  { id: 2, courtId: 1, author: 'Luka H.', rating: 4, comment: 'Vse super, le parkirišče je ob večerih hitro polno.', date: '3. 12. 2026' },
  { id: 3, courtId: 1, author: 'Nina K.', rating: 5, comment: 'Rezervacija enostavna, igrišče točno pripravljeno.', date: '28. 11. 2026' },
];

export const TIME_SLOTS: TimeSlotModel[] = [
  { time: '08:00', status: 'free' }, { time: '09:00', status: 'free' }, { time: '10:00', status: 'taken' },
  { time: '11:00', status: 'taken' }, { time: '12:00', status: 'free' }, { time: '13:00', status: 'free' },
  { time: '14:00', status: 'taken' }, { time: '15:00', status: 'free' }, { time: '16:00', status: 'free' },
  { time: '17:00', status: 'taken' }, { time: '18:00', status: 'selected' }, { time: '19:00', status: 'taken' },
  { time: '20:00', status: 'free' }, { time: '21:00', status: 'free' },
];

export const CITIES = ['Ljubljana', 'Maribor', 'Celje', 'Kranj', 'Koper', 'Novo mesto'];

export const SPORTS = [
  { value: 'nogomet', label: 'Nogomet' },
  { value: 'kosarka', label: 'Košarka' },
  { value: 'tenis', label: 'Tenis' },
  { value: 'odbojka', label: 'Odbojka' },
];

/** Pretvori status rezervacije v CSS razred */
export function statusClass(status: string): string {
  switch (status) {
    case 'potrjena': return 'status status-potrjena';
    case 'v čakanju': return 'status status-cakanje';
    case 'preklicana': return 'status status-preklicana';
    default: return 'status status-zakljucena';
  }
}
