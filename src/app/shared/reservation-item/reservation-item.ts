import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faClock, faEuroSign, faLocationDot, faXmark } from '@fortawesome/free-solid-svg-icons';
import { Reservation } from '../../models/models';
import { statusClass } from '../../data/mock-data';

/**
 * Večkratno uporabna vrstica rezervacije.
 * Uporabljena na domači strani (naslednja rezervacija) in na strani Moje rezervacije.
 */
@Component({
  selector: 'app-reservation-item',
  imports: [RouterLink, MatButtonModule, FaIconComponent],
  templateUrl: './reservation-item.html',
  styleUrl: './reservation-item.css',
})
export class ReservationItem {
  readonly reservation = input.required<Reservation>();
  /** Ali naj se prikažejo gumbi za upravljanje rezervacije */
  readonly showActions = input<boolean>(true);
  /** Sproži se ob kliku na »Prekliči« (vrne id rezervacije). */
  readonly cancelled = output<number>();

  protected readonly statusClass = statusClass;
  protected readonly faClock = faClock;
  protected readonly faLocationDot = faLocationDot;
  protected readonly faEuroSign = faEuroSign;
  protected readonly faXmark = faXmark;
}
