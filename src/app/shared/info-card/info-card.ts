import { Component, input } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

/**
 * Večkratno uporabna informacijska kartica (ikona, naslov, besedilo).
 * Uporabljena na domači strani (Kako deluje?) in na strani O aplikaciji.
 */
@Component({
  selector: 'app-info-card',
  imports: [FaIconComponent],
  templateUrl: './info-card.html',
  styleUrl: './info-card.css',
})
export class InfoCard {
  readonly icon = input.required<IconDefinition>();
  readonly title = input.required<string>();
  readonly text = input<string>('');
  readonly step = input<string>('');
}
