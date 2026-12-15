import { Injectable, computed, signal } from '@angular/core';
import { Court, Reservation, SlotStatus, TimeSlotModel } from '../models/models';
import { RESERVATIONS } from './mock-data';

const STORAGE_KEY = 'igrajzdaj-rezervacije';
const WEEKDAYS = ['nedelja', 'ponedeljek', 'torek', 'sreda', 'četrtek', 'petek', 'sobota'];
const WEEKDAYS_SHORT = ['ned', 'pon', 'tor', 'sre', 'čet', 'pet', 'sob'];
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAJ', 'JUN', 'JUL', 'AVG', 'SEP', 'OKT', 'NOV', 'DEC'];

/** Dan, ki ga uporabnik lahko izbere pri rezervaciji. */
export interface DayOption {
  iso: string;
  label: string;
}

/** Datum v obliki YYYY-MM-DD (lokalni čas). */
export function toIso(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function fromIso(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Podatki za prikaz datuma v slovenščini. */
export function describeDate(iso: string) {
  const d = fromIso(iso);
  return {
    day: String(d.getDate()).padStart(2, '0'),
    month: MONTHS[d.getMonth()],
    weekday: WEEKDAYS[d.getDay()],
    date: `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`,
    short: `${WEEKDAYS_SHORT[d.getDay()]} ${d.getDate()}. ${d.getMonth() + 1}.`,
  };
}

/**
 * Storitev za rezervacije.
 * V tej fazi so rezervacije shranjene v brskalniku (localStorage).
 * Pozneje bo storitev namesto tega klicala REST API (Node.js + podatkovna baza).
 */
@Injectable({ providedIn: 'root' })
export class ReservationService {
  private readonly list = signal<Reservation[]>(this.load());

  /** Prijavljeni uporabnik (zaenkrat statičen, pozneje iz avtentikacije). */
  readonly currentUser = 'Ana Novak';

  /** Vse rezervacije (za administracijo). */
  readonly all = this.list.asReadonly();

  /** Rezervacije prijavljenega uporabnika. */
  private readonly mine = computed(() => this.list().filter((r) => r.userName === this.currentUser));

  /** Prihajajoče rezervacije, urejene po datumu in uri. */
  readonly upcoming = computed(() =>
    this.mine()
      .filter((r) => r.status === 'potrjena' || r.status === 'v čakanju')
      .sort((a, b) => (a.dateIso + a.from).localeCompare(b.dateIso + b.from)),
  );

  /** Pretekle in preklicane rezervacije, najnovejše najprej. */
  readonly past = computed(() =>
    this.mine()
      .filter((r) => r.status === 'zaključena' || r.status === 'preklicana')
      .sort((a, b) => (b.dateIso + b.from).localeCompare(a.dateIso + a.from)),
  );

  /** Skupaj porabljeno (brez preklicanih). */
  readonly totalSpent = computed(() =>
    this.mine()
      .filter((r) => r.status !== 'preklicana')
      .reduce((sum, r) => sum + r.price, 0),
  );

  /** Naslednjih 7 dni, ki jih je mogoče rezervirati. */
  nextDays(count = 7): DayOption[] {
    const today = new Date();
    return Array.from({ length: count }, (_, i) => {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      const iso = toIso(d);
      return { iso, label: i === 0 ? 'Danes' : i === 1 ? 'Jutri' : describeDate(iso).short };
    });
  }

  /** Termini igrišča za izbrani dan (prosti, zasedeni, izbrani). */
  slotsFor(court: Court, dayIso: string, selected: string | null): TimeSlotModel[] {
    const from = Number(court.openFrom.slice(0, 2));
    const to = Number(court.openTo.slice(0, 2));
    const now = new Date();
    const isToday = dayIso === toIso(now);
    const dayNumber = fromIso(dayIso).getDate();
    const slots: TimeSlotModel[] = [];

    for (let h = from; h < to; h++) {
      const time = `${String(h).padStart(2, '0')}:00`;
      // Zasedenost drugih uporabnikov je zaenkrat simulirana (pozneje iz baze).
      const takenByOthers = (h * 7 + court.id * 3 + dayNumber) % 4 === 0;
      const takenByMe = this.list().some(
        (r) => r.courtId === court.id && r.dateIso === dayIso && r.from === time && r.status !== 'preklicana',
      );
      const inPast = isToday && h <= now.getHours();
      let status: SlotStatus = 'free';
      if (takenByOthers || takenByMe || inPast) status = 'taken';
      else if (time === selected) status = 'selected';
      slots.push({ time, status });
    }
    return slots;
  }

  /** Ustvari novo rezervacijo in jo vrne. */
  add(court: Court, dayIso: string, from: string, userName = this.currentUser): Reservation {
    const hour = Number(from.slice(0, 2));
    const d = describeDate(dayIso);
    const nextId = Math.max(1000, ...this.list().map((r) => r.id)) + 1;
    const reservation: Reservation = {
      id: nextId,
      courtId: court.id,
      courtName: court.name,
      sportLabel: court.sportLabel,
      city: court.city,
      userName,
      dateIso: dayIso,
      day: d.day,
      month: d.month,
      weekday: d.weekday,
      date: d.date,
      from,
      to: `${String(hour + 1).padStart(2, '0')}:00`,
      price: court.pricePerHour,
      status: 'potrjena',
    };
    this.list.update((list) => [...list, reservation]);
    this.save();
    return reservation;
  }

  /** Prekliče rezervacijo. */
  cancel(id: number): void {
    this.list.update((list) => list.map((r) => (r.id === id ? { ...r, status: 'preklicana' } : r)));
    this.save();
  }

  private load(): Reservation[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as Reservation[];
    } catch {
      /* localStorage ni na voljo – uporabimo testne podatke */
    }
    return RESERVATIONS.map((r) => ({ ...r }));
  }

  private save(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.list()));
    } catch {
      /* shranjevanje ni mogoče – podatki ostanejo do osvežitve strani */
    }
  }
}
