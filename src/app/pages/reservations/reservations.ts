import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCalendarCheck, faClockRotateLeft, faEuroSign, faListCheck, faPlus } from '@fortawesome/free-solid-svg-icons';
import { PageTitle } from '../../shared/page-title/page-title';
import { StatCard } from '../../shared/stat-card/stat-card';
import { ReservationItem } from '../../shared/reservation-item/reservation-item';
import { ReservationService } from '../../data/reservation.service';

/** Pregled rezervacij prijavljenega uporabnika (prihajajoče in pretekle). */
@Component({
  selector: 'app-reservations',
  imports: [RouterLink, MatButtonModule, MatTabsModule, MatSnackBarModule, FaIconComponent, PageTitle, StatCard, ReservationItem],
  templateUrl: './reservations.html',
  styleUrl: './reservations.css',
})
export class Reservations {
  private readonly service = inject(ReservationService);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly upcoming = this.service.upcoming;
  protected readonly past = this.service.past;
  protected readonly totalSpent = this.service.totalSpent;

  protected cancel(id: number): void {
    this.service.cancel(id);
    this.snackBar.open(`Rezervacija #${id} je preklicana.`, 'V redu', { duration: 4000 });
  }

  protected readonly faCalendarCheck = faCalendarCheck;
  protected readonly faClockRotateLeft = faClockRotateLeft;
  protected readonly faEuroSign = faEuroSign;
  protected readonly faListCheck = faListCheck;
  protected readonly faPlus = faPlus;
}
