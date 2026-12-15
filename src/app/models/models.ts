/**
 * Podatkovni modeli aplikacije IgrajZdaj.
 * Modeli ustrezajo načrtovanim tabelam v podatkovni bazi (glej README.md).
 */

export type Role = 'uporabnik' | 'administrator';

export type Sport = 'nogomet' | 'kosarka' | 'tenis' | 'odbojka';

export type ReservationStatus = 'potrjena' | 'v čakanju' | 'preklicana' | 'zaključena';

export type SlotStatus = 'free' | 'taken' | 'selected';

/** Uporabnik (tabela users) */
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: Role;
  createdAt: string;
  reservationsCount: number;
}

/** Športno igrišče (tabela courts) */
export interface Court {
  id: number;
  name: string;
  sport: Sport;
  sportLabel: string;
  city: string;
  address: string;
  description: string;
  surface: string;
  pricePerHour: number;
  rating: number;
  reviewsCount: number;
  indoor: boolean;
  lighting: boolean;
  openFrom: string;
  openTo: string;
}

/** Rezervacija (tabela reservations) – povezuje uporabnika in igrišče */
export interface Reservation {
  id: number;
  courtId: number;
  courtName: string;
  sportLabel: string;
  city: string;
  userName: string;
  /** datum v obliki YYYY-MM-DD */
  dateIso: string;
  day: string;
  month: string;
  weekday: string;
  date: string;
  from: string;
  to: string;
  price: number;
  status: ReservationStatus;
}

/** Ocena igrišča (tabela reviews) */
export interface Review {
  id: number;
  courtId: number;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

/** Časovni termin za prikaz razpoložljivosti */
export interface TimeSlotModel {
  time: string;
  status: SlotStatus;
}
