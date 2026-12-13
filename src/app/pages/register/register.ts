import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faEnvelope, faLock, faPhone, faUser, faUserPlus } from '@fortawesome/free-solid-svg-icons';

/** Obrazec za registracijo novega uporabnika (vizualni osnutek). */
@Component({
  selector: 'app-register',
  imports: [RouterLink, MatButtonModule, MatCardModule, MatCheckboxModule, MatFormFieldModule, MatInputModule, FaIconComponent],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  protected readonly faEnvelope = faEnvelope;
  protected readonly faLock = faLock;
  protected readonly faPhone = faPhone;
  protected readonly faUser = faUser;
  protected readonly faUserPlus = faUserPlus;
}
