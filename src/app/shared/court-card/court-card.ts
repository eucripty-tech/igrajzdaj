import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faBasketball,
  faFutbol,
  faLightbulb,
  faLocationDot,
  faStar,
  faTableTennisPaddleBall,
  faVolleyball,
  faWarehouse,
  faSun,
} from '@fortawesome/free-solid-svg-icons';
import { Court } from '../../models/models';

/** Ikona za posamezen šport – uporabljajo jo tudi druge komponente. */
export const SPORT_ICONS = {
  nogomet: faFutbol,
  kosarka: faBasketball,
  tenis: faTableTennisPaddleBall,
  odbojka: faVolleyball,
};

/**
 * Večkratno uporabna kartica igrišča.
 * Uporabljena na domači strani (priljubljena igrišča) in na seznamu igrišč.
 */
@Component({
  selector: 'app-court-card',
  imports: [RouterLink, MatCardModule, MatButtonModule, FaIconComponent],
  templateUrl: './court-card.html',
  styleUrl: './court-card.css',
})
export class CourtCard {
  readonly court = input.required<Court>();
  protected readonly sportIcon = computed(() => SPORT_ICONS[this.court().sport]);

  protected readonly faLocationDot = faLocationDot;
  protected readonly faStar = faStar;
  protected readonly faLightbulb = faLightbulb;
  protected readonly faWarehouse = faWarehouse;
  protected readonly faSun = faSun;
}
