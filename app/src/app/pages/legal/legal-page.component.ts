import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n.service';

/** Marcador de posición: los textos legales los redactan Legal / DPO. */
@Component({
  selector: 'app-legal-page',
  imports: [RouterLink],
  template: `
    <div class="page">
      <h1>{{ i18n.t(titleKey) }}</h1>
      <div class="alert alert--info" role="note">
        <p>{{ i18n.t('legal.pending') }}</p>
      </div>
      <p><a routerLink="/">{{ i18n.t('legal.back') }}</a></p>
    </div>
  `,
})
export class LegalPageComponent {
  protected readonly i18n = inject(I18nService);
  /** Clave de traducción del encabezado (definida en la ruta). */
  protected readonly titleKey: string = inject(ActivatedRoute).snapshot.data['heading'];
}
