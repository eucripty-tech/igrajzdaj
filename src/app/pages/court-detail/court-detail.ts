import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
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
import { COURTS, REVIEWS, TIME_SLOTS } from '../../data/mock-data';

/** Podrobnosti igrišča, prikaz prostih terminov in povzetek rezervacije. */
@Component({
  selector: 'app-court-detail',
  imports: [
    RouterLink, MatButtonModule, MatCardModule, MatChipsModule, MatDividerModule, MatTabsModule,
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
  protected readonly slots = TIME_SLOTS;
  protected readonly reviews = REVIEWS;
  protected readonly days = [
    { value: '18', label: 'pet 18. 12.' },
    { value: '19', label: 'sob 19. 12.' },
    { value: '20', label: 'ned 20. 12.' },
    { value: '21', label: 'pon 21. 12.' },
    { value: '22', label: 'tor 22. 12.' },
  ];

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
