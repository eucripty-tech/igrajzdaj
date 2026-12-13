import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCalendarCheck, faClockRotateLeft, faEuroSign, faListCheck, faPlus } from '@fortawesome/free-solid-svg-icons';
import { PageTitle } from '../../shared/page-title/page-title';
import { StatCard } from '../../shared/stat-card/stat-card';
import { ReservationItem } from '../../shared/reservation-item/reservation-item';
import { RESERVATIONS } from '../../data/mock-data';

/** Pregled rezervacij prijavljenega uporabnika (prihajajoče in pretekle). */
@Component({
  selector: 'app-reservations',
  imports: [RouterLink, MatButtonModule, MatTabsModule, FaIconComponent, PageTitle, StatCard, ReservationItem],
  templateUrl: './reservations.html',
  styleUrl: './reservations.css',
})
export class Reservations {
  protected readonly upcoming = RESERVATIONS.filter((r) => r.status === 'potrjena' || r.status === 'v čakanju');
  protected readonly past = RESERVATIONS.filter((r) => r.status === 'zaključena' || r.status === 'preklicana');

  protected readonly faCalendarCheck = faCalendarCheck;
  protected readonly faClockRotateLeft = faClockRotateLeft;
  protected readonly faEuroSign = faEuroSign;
  protected readonly faListCheck = faListCheck;
  protected readonly faPlus = faPlus;
}
