import { Component, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatTabsModule } from '@angular/material/tabs';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faCalendarDay,
  faCircleInfo,
  faClock,
  faEuroSign,
  faLightbulb,
  faLocationDot,
  faRulerCombined,
  faShower,
  faSquareParking,
  faStar,
  faWarehouse,
} from '@fortawesome/free-solid-svg-icons';
import { PageTitle } from '../../shared/page-title/page-title';
import { TimeSlot } from '../../shared/time-slot/time-slot';
import { SPORT_ICONS } from '../../shared/court-card/court-card';
import { COURTS, REVIEWS } from '../../data/mock-data';
import { ReservationService, describeDate } from '../../data/reservation.service';

/** Podrobnosti igrišča, prikaz prostih terminov in povzetek rezervacije. */
@Component({
  selector: 'app-court-detail',
  imports: [
    MatButtonModule, MatSnackBarModule, MatCardModule, MatChipsModule, MatDividerModule, MatTabsModule,
    FaIconComponent, PageTitle, TimeSlot,
  ],
  templateUrl: './court-detail.html',
  styleUrl: './court-detail.css',
})
export class CourtDetail {
  /** Parameter :id iz URL-ja (withComponentInputBinding) */
  readonly id = input<string>('1');

  protected readonly court = computed(() => COURTS.find((c) => c.id === Number(this.id())) ?? COURTS[0]);
  protected readonly sportIcon = computed(() => SPORT_ICONS[this.court().sport]);
  protected readonly reviews = REVIEWS;

  private readonly reservations = inject(ReservationService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  /** Dnevi, ki jih je mogoče izbrati (danes + 6 dni). */
  protected readonly days = this.reservations.nextDays(7);
  protected readonly selectedDay = signal(this.days[0].iso);
  protected readonly selectedTime = signal<string | null>(null);

  /** Termini za izbrani dan – se samodejno posodobijo ob spremembi dneva ali ure. */
  protected readonly slots = computed(() =>
    this.reservations.slotsFor(this.court(), this.selectedDay(), this.selectedTime()),
  );
  protected readonly freeCount = computed(() => this.slots().filter((s) => s.status !== 'taken').length);
  protected readonly dayInfo = computed(() => describeDate(this.selectedDay()));
  protected readonly timeTo = computed(() => {
    const t = this.selectedTime();
    return t ? `${String(Number(t.slice(0, 2)) + 1).padStart(2, '0')}:00` : '';
  });

  protected selectDay(iso: string | undefined): void {
    if (!iso) return;
    this.selectedDay.set(iso);
    this.selectedTime.set(null);
  }

  protected selectTime(time: string): void {
    this.selectedTime.set(this.selectedTime() === time ? null : time);
  }

  protected confirm(): void {
    const time = this.selectedTime();
    if (!time) return;
    const r = this.reservations.add(this.court(), this.selectedDay(), time);
    this.selectedTime.set(null);
    this.snackBar.open(`Rezervacija potrjena: ${r.courtName}, ${r.date} ob ${r.from}`, 'V redu', { duration: 5000 });
    this.router.navigate(['/moje-rezervacije']);
  }

  protected readonly faCalendarDay = faCalendarDay;
  protected readonly faCircleInfo = faCircleInfo;
  protected readonly faClock = faClock;
  protected readonly faEuroSign = faEuroSign;
  protected readonly faLightbulb = faLightbulb;
  protected readonly faLocationDot = faLocationDot;
  protected readonly faRulerCombined = faRulerCombined;
  protected readonly faShower = faShower;
  protected readonly faSquareParking = faSquareParking;
  protected readonly faStar = faStar;
  protected readonly faWarehouse = faWarehouse;
}
