import { Component, ElementRef, inject, input, output, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../core/i18n.service';
import { RESTAURANT } from '../core/restaurant.config';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  template: `
    <header class="header">
      <button
        #toggle
        type="button"
        class="header__toggle"
        aria-controls="menu-lateral"
        [attr.aria-expanded]="menuOpen()"
        (click)="menuToggle.emit()"
      >
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" focusable="false">
          <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none" />
        </svg>
        <span class="visually-hidden">{{ i18n.t(menuOpen() ? 'nav.close' : 'nav.open') }}</span>
      </button>
      <a routerLink="/" class="header__brand" [attr.aria-label]="i18n.t('nav.goHome', { name })">
        <img src="logo.png" alt="" width="713" height="205" />
      </a>
    </header>
  `,
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  readonly menuOpen = input(false);
  readonly menuToggle = output<void>();
  protected readonly i18n = inject(I18nService);
  protected readonly name = RESTAURANT.name;
  private readonly toggleBtn = viewChild.required<ElementRef<HTMLButtonElement>>('toggle');

  focusToggle(): void {
    this.toggleBtn().nativeElement.focus();
  }
}
