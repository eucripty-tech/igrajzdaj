import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faBolt,
  faCalendarCheck,
  faFutbol,
  faMagnifyingGlass,
  faMapLocationDot,
  faPeopleGroup,
  faStar,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons';
import { CourtCard } from '../../shared/court-card/court-card';
import { StatCard } from '../../shared/stat-card/stat-card';
import { InfoCard } from '../../shared/info-card/info-card';
import { ReservationItem } from '../../shared/reservation-item/reservation-item';
import { CITIES, COURTS, SPORTS } from '../../data/mock-data';
import { ReservationService } from '../../data/reservation.service';

/** Domača stran: uvod, hitro iskanje, statistika, priljubljena igrišča, postopek. */
@Component({
  selector: 'app-home',
  imports: [
    RouterLink, MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule, MatSelectModule,
    FaIconComponent, CourtCard, StatCard, InfoCard, ReservationItem,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly featured = COURTS.slice(0, 3);
  private readonly reservations = inject(ReservationService);
  protected readonly nextReservation = computed(() => this.reservations.upcoming()[0]);
  protected readonly sports = SPORTS;
  protected readonly cities = CITIES;

  protected readonly faBolt = faBolt;
  protected readonly faMagnifyingGlass = faMagnifyingGlass;
  protected readonly faCalendarCheck = faCalendarCheck;
  protected readonly faFutbol = faFutbol;
  protected readonly faMapLocationDot = faMapLocationDot;
  protected readonly faPeopleGroup = faPeopleGroup;
  protected readonly faStar = faStar;
  protected readonly faArrowRight = faArrowRight;
}
