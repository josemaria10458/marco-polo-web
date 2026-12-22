import { Component, ElementRef, input, output, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { RESTAURANT } from '../core/restaurant.config';

interface NavItem {
  path: string;
  label: string;
  exact?: boolean;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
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

  protected readonly name = RESTAURANT.name;
  protected readonly items: NavItem[] = [
    { path: '/', label: 'Inicio', exact: true },
    { path: '/quienes-somos', label: 'Quiénes somos' },
    { path: '/carta', label: 'Carta' },
    { path: '/reservas', label: 'Reservas' },
    { path: '/contacto', label: 'Contacto' },
  ];

  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');

  /** Con el drawer cerrado, sus controles no deben ser alcanzables. */
  protected get hidden(): boolean {
    return this.overlay() && !this.open();
  }

  focusFirst(): void {
    this.focusables()[0]?.focus();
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
