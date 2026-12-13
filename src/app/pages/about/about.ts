import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faBolt,
  faCircleInfo,
  faClock,
  faEnvelope,
  faLocationDot,
  faMobileScreen,
  faPaperPlane,
  faPhone,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';
import { PageTitle } from '../../shared/page-title/page-title';
import { InfoCard } from '../../shared/info-card/info-card';

/** Informacijska stran: o aplikaciji, pogosta vprašanja in kontakt. */
@Component({
  selector: 'app-about',
  imports: [MatButtonModule, MatExpansionModule, MatFormFieldModule, MatInputModule, FaIconComponent, PageTitle, InfoCard],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly faqs = [
    { q: 'Ali je uporaba aplikacije brezplačna?', a: 'Da, registracija in iskanje igrišč sta brezplačna. Plačate le najem igrišča.' },
    { q: 'Kako prekličem rezervacijo?', a: 'V razdelku Moje rezervacije izberite rezervacijo in kliknite Prekliči. Brezplačna odpoved je možna do 24 ur pred terminom.' },
    { q: 'Kako plačam najem igrišča?', a: 'Plačilo trenutno poteka na lokaciji. V prihodnosti načrtujemo tudi spletno plačilo.' },
    { q: 'Kako dodam svoje igrišče?', a: 'Pišite nam prek kontaktnega obrazca. Administrator bo igrišče dodal v sistem.' },
  ];

  protected readonly faBolt = faBolt;
  protected readonly faCircleInfo = faCircleInfo;
  protected readonly faClock = faClock;
  protected readonly faEnvelope = faEnvelope;
  protected readonly faLocationDot = faLocationDot;
  protected readonly faMobileScreen = faMobileScreen;
  protected readonly faPaperPlane = faPaperPlane;
  protected readonly faPhone = faPhone;
  protected readonly faShieldHalved = faShieldHalved;
}
