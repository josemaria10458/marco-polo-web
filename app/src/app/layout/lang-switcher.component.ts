import { Component, inject } from '@angular/core';
import { I18nService } from '../core/i18n.service';

/** Selector de idioma: es-CL (por defecto), português e English. */
@Component({
  selector: 'app-lang-switcher',
  template: `
    <div class="lang" role="group" [attr.aria-label]="i18n.t('lang.aria')">
      <span class="lang__label" aria-hidden="true">{{ i18n.t('lang.label') }}</span>
      <div class="lang__options">
        @for (l of i18n.langs; track l.code) {
          <button
            type="button"
            class="lang__btn"
            [class.is-active]="i18n.lang() === l.code"
            [attr.aria-pressed]="i18n.lang() === l.code"
            [attr.lang]="l.code"
            [attr.aria-label]="l.label"
            [title]="l.label"
            (click)="i18n.set(l.code)"
          >
            {{ l.short }}
          </button>
        }
      </div>
    </div>
  `,
  styles: `
    @use 'variables' as *;

    .lang {
      display: grid;
      gap: $space-2;
    }

    .lang__label {
      font-size: 0.85rem;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--c-accent);
    }

    .lang__options {
      display: flex;
      gap: $space-2;
    }

    .lang__btn {
      flex: 1 1 0;
      min-height: $target;
      border: 2px solid var(--c-dark-ink);
      border-radius: $radius-sm;
      background: transparent;
      color: var(--c-dark-ink);
      font: inherit;
      font-weight: 700;
      cursor: pointer;

      &:hover {
        background: rgb(255 255 255 / 0.12);
      }

      &:focus-visible {
        outline-color: var(--c-accent);
      }

      // Activo: fondo claro + marca ✓ (no depende solo del color).
      &.is-active {
        background: var(--c-accent);
        border-color: var(--c-accent);
        color: var(--c-dark);

        &::before {
          content: '✓ ';
        }
      }
    }
  `,
})
export class LangSwitcherComponent {
  protected readonly i18n = inject(I18nService);
}
