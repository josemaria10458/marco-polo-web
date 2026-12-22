import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../core/i18n.service';
import { RESTAURANT, mapsUrl } from '../core/restaurant.config';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly r = RESTAURANT;
  protected readonly maps = mapsUrl();
  protected readonly year = new Date().getFullYear();
  protected readonly telHref = 'tel:' + RESTAURANT.phone.replace(/[^\d+]/g, '');
}
