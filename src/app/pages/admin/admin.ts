import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { MatMenuModule } from '@angular/material/menu';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faCalendarCheck,
  faEllipsisVertical,
  faEuroSign,
  faMapLocationDot,
  faPen,
  faPlus,
  faTrash,
  faUserShield,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';
import { PageTitle } from '../../shared/page-title/page-title';
import { StatCard } from '../../shared/stat-card/stat-card';
import { COURTS, USERS, statusClass } from '../../data/mock-data';
import { ReservationService } from '../../data/reservation.service';

/** Administratorska plošča – upravljanje rezervacij, igrišč in uporabnikov (samo vloga administrator). */
@Component({
  selector: 'app-admin',
  imports: [MatButtonModule, MatTableModule, MatTabsModule, MatMenuModule, FaIconComponent, PageTitle, StatCard],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
  protected readonly reservations = inject(ReservationService).all;
  protected readonly courts = COURTS;
  protected readonly users = USERS;
  protected readonly statusClass = statusClass;

  protected readonly reservationColumns = ['id', 'court', 'user', 'date', 'time', 'price', 'status', 'actions'];
  protected readonly courtColumns = ['name', 'sport', 'city', 'price', 'rating', 'actions'];
  protected readonly userColumns = ['name', 'email', 'phone', 'role', 'reservations', 'actions'];

  protected readonly faCalendarCheck = faCalendarCheck;
  protected readonly faEllipsisVertical = faEllipsisVertical;
  protected readonly faEuroSign = faEuroSign;
  protected readonly faMapLocationDot = faMapLocationDot;
  protected readonly faPen = faPen;
  protected readonly faPlus = faPlus;
  protected readonly faTrash = faTrash;
  protected readonly faUserShield = faUserShield;
  protected readonly faUsers = faUsers;
}
