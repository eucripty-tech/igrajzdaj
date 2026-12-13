import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faBolt,
  faBars,
  faCalendarCheck,
  faCircleUser,
  faListCheck,
  faRightFromBracket,
  faRightToBracket,
  faUserPlus,
  faUserShield,
} from '@fortawesome/free-solid-svg-icons';

/** Glava aplikacije z logotipom, glavno navigacijo in uporabniškim menijem. */
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule, MatMenuModule, MatDividerModule, FaIconComponent],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly faBars = faBars;
  protected readonly faBolt = faBolt;
  protected readonly faCalendarCheck = faCalendarCheck;
  protected readonly faCircleUser = faCircleUser;
  protected readonly faListCheck = faListCheck;
  protected readonly faRightFromBracket = faRightFromBracket;
  protected readonly faRightToBracket = faRightToBracket;
  protected readonly faUserPlus = faUserPlus;
  protected readonly faUserShield = faUserShield;
}
