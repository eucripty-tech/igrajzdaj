import { Component, input } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

/**
 * Večkratno uporabna kartica s statistiko (ikona, vrednost, opis).
 * Uporabljena na domači strani, na strani Moje rezervacije in v administraciji.
 */
@Component({
  selector: 'app-stat-card',
  imports: [FaIconComponent],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.css',
})
export class StatCard {
  readonly icon = input.required<IconDefinition>();
  readonly value = input.required<string>();
  readonly label = input.required<string>();
  readonly tone = input<'green' | 'orange' | 'blue' | 'purple'>('green');
}
