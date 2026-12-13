import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faEnvelope, faLock, faRightToBracket } from '@fortawesome/free-solid-svg-icons';

/** Obrazec za prijavo (vizualni osnutek – brez dejanske avtentikacije). */
@Component({
  selector: 'app-login',
  imports: [RouterLink, MatButtonModule, MatCardModule, MatCheckboxModule, MatFormFieldModule, MatInputModule, FaIconComponent],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  protected readonly faEnvelope = faEnvelope;
  protected readonly faLock = faLock;
  protected readonly faRightToBracket = faRightToBracket;
}
