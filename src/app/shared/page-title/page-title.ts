import { Component, input } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

/**
 * Večkratno uporabna glava podstrani (naslov, podnaslov, ikona).
 * Uporabljena na straneh: Igrišča, Podrobnosti igrišča, Moje rezervacije, Administracija, O aplikaciji.
 * Dodatno vsebino (npr. gumbe) lahko vstavimo z <ng-content>.
 */
@Component({
  selector: 'app-page-title',
  imports: [FaIconComponent],
  templateUrl: './page-title.html',
  styleUrl: './page-title.css',
})
export class PageTitle {
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly icon = input<IconDefinition | null>(null);
}
