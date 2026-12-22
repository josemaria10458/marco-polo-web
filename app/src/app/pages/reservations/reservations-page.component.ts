import { Component } from '@angular/core';
import { ReservationFormComponent } from '../../shared/reservation-form/reservation-form.component';

@Component({
  selector: 'app-reservations-page',
  imports: [ReservationFormComponent],
  templateUrl: './reservations-page.component.html',
})
export class ReservationsPageComponent {}
