import { Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { ReservationFormComponent } from '../../shared/reservation-form/reservation-form.component';

@Component({
  selector: 'app-reservations-page',
  imports: [ReservationFormComponent],
  templateUrl: './reservations-page.component.html',
})
export class ReservationsPageComponent {
  protected readonly i18n = inject(I18nService);
}
