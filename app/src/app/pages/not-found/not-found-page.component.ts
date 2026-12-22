import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <div class="page">
      <h1>{{ i18n.t('nf.title') }}</h1>
      <p class="page__lead">{{ i18n.t('nf.lead') }}</p>
      <p>
        <a class="btn" routerLink="/">{{ i18n.t('nf.home') }}</a>
        <a class="btn btn--secondary" routerLink="/carta">{{ i18n.t('nf.menu') }}</a>
      </p>
    </div>
  `,
  styles: `
    a + a { margin-left: 0.75rem; }
  `,
})
export class NotFoundPageComponent {
  protected readonly i18n = inject(I18nService);
}
