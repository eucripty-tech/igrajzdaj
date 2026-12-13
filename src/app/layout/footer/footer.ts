import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faBolt, faCalendarCheck, faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons';

/** Noga aplikacije s povezavami in kontaktnimi podatki. */
@Component({
  selector: 'app-footer',
  imports: [RouterLink, FaIconComponent],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly faBolt = faBolt;
  protected readonly faCalendarCheck = faCalendarCheck;
  protected readonly faEnvelope = faEnvelope;
  protected readonly faPhone = faPhone;
  protected readonly faLocationDot = faLocationDot;
  protected readonly year = 2026;
}
