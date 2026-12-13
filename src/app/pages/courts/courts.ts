import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faFilter, faMagnifyingGlass, faMapLocationDot, faRotateLeft } from '@fortawesome/free-solid-svg-icons';
import { PageTitle } from '../../shared/page-title/page-title';
import { CourtCard } from '../../shared/court-card/court-card';
import { CITIES, COURTS, SPORTS } from '../../data/mock-data';

/** Seznam igrišč s filtri (filtri so zaenkrat le vizualni). */
@Component({
  selector: 'app-courts',
  imports: [
    MatButtonModule, MatCheckboxModule, MatChipsModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatSliderModule, FaIconComponent, PageTitle, CourtCard,
  ],
  templateUrl: './courts.html',
  styleUrl: './courts.css',
})
export class Courts {
  protected readonly courts = COURTS;
  protected readonly sports = SPORTS;
  protected readonly cities = CITIES;

  protected readonly faFilter = faFilter;
  protected readonly faMagnifyingGlass = faMagnifyingGlass;
  protected readonly faMapLocationDot = faMapLocationDot;
  protected readonly faRotateLeft = faRotateLeft;
}
