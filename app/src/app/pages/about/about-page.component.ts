import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n.service';
import { RESTAURANT } from '../../core/restaurant.config';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink],
  templateUrl: './about-page.component.html',
})
export class AboutPageComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly name = RESTAURANT.name;
  /** Claves de traducción de los valores. */
  protected readonly values = ['about.v1', 'about.v2', 'about.v3'];
  // PENDIENTE: sustituir por los nombres reales del equipo (los cargos son orientativos).
  protected readonly team = ['about.team.chef', 'about.team.floor', 'about.team.bar'];
}
