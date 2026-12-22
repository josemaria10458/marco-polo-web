import { Component, ElementRef, inject, input, output, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { I18nService } from '../core/i18n.service';
import { RESTAURANT } from '../core/restaurant.config';
import { LangSwitcherComponent } from './lang-switcher.component';

interface NavItem {
  path: string;
  /** Clave de traducción. */
  label: string;
  exact?: boolean;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, LangSwitcherComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
  host: {
    '[class.is-overlay]': 'overlay()',
    '[class.is-open]': 'open()',
  },
})
export class SidebarComponent {
  /** Abierto (solo relevante como panel superpuesto). */
  readonly open = input(false);
  /** true en < 1024 px: funciona como diálogo modal. */
  readonly overlay = input(false);
  readonly closeRequested = output<void>();
  readonly navigated = output<void>();

  protected readonly i18n = inject(I18nService);
  protected readonly name = RESTAURANT.name;
  protected readonly items: NavItem[] = [
    { path: '/', label: 'nav.home', exact: true },
    { path: '/quienes-somos', label: 'nav.about' },
    { path: '/carta', label: 'nav.menu' },
    { path: '/reservas', label: 'nav.reservations' },
    { path: '/contacto', label: 'nav.contact' },
  ];

  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');

  /** Con el drawer cerrado, sus controles no deben ser alcanzables. */
  protected get hidden(): boolean {
    return this.overlay() && !this.open();
  }

  focusFirst(): void {
    // Como panel modal, el foco inicial va al botón de cerrar (no al logotipo).
    const close = this.panel().nativeElement.querySelector<HTMLElement>('.panel__close');
    (close ?? this.focusables()[0])?.focus();
  }

  protected onKeydown(e: KeyboardEvent): void {
    if (!this.overlay() || e.key !== 'Tab') return;
    const els = this.focusables();
    if (!els.length) return;
    const first = els[0];
    const last = els[els.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  }

  private focusables(): HTMLElement[] {
    return Array.from(this.panel().nativeElement.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
  }
}
