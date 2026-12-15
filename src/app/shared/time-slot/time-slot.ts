import { Component, input, output } from '@angular/core';
import { SlotStatus } from '../../models/models';

/**
 * Večkratno uporabna komponenta za prikaz enega časovnega termina
 * (prosto / zasedeno / izbrano). Uporabljena v mreži terminov na strani igrišča.
 */
@Component({
  selector: 'app-time-slot',
  templateUrl: './time-slot.html',
  styleUrl: './time-slot.css',
})
export class TimeSlot {
  readonly time = input.required<string>();
  readonly status = input<SlotStatus>('free');
  /** Sproži se, ko uporabnik klikne prost termin. */
  readonly picked = output<string>();

  protected label(): string {
    return this.status() === 'taken' ? 'Zasedeno' : this.status() === 'selected' ? 'Izbrano' : 'Prosto';
  }
}
