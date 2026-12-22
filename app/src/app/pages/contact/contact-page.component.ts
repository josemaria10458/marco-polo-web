import { Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { RESTAURANT, mapsUrl } from '../../core/restaurant.config';
import { ContactFormComponent } from '../../shared/contact-form/contact-form.component';

@Component({
  selector: 'app-contact-page',
  imports: [ContactFormComponent],
  templateUrl: './contact-page.component.html',
})
export class ContactPageComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly r = RESTAURANT;
  protected readonly maps = mapsUrl();
  protected readonly telHref = 'tel:' + RESTAURANT.phone.replace(/[^\d+]/g, '');
}
