import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCompass } from '@fortawesome/free-solid-svg-icons';

/** Prikaz za neobstoječe poti (404). */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink, MatButtonModule, FaIconComponent],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFound {
  protected readonly faCompass = faCompass;
}
