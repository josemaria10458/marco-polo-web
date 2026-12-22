import { DOCUMENT } from '@angular/common';
import { Component, DestroyRef, ElementRef, HostListener, effect, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, NavigationStart, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { I18nService } from '../core/i18n.service';
import { FooterComponent } from './footer.component';
import { HeaderComponent } from './header.component';
import { SidebarComponent } from './sidebar.component';

const DESKTOP_QUERY = '(min-width: 1024px)';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, SidebarComponent, HeaderComponent, FooterComponent],
  templateUrl: './app-shell.component.html',
  styleUrl: './app-shell.component.scss',
})
export class AppShellComponent {
  protected readonly i18n = inject(I18nService);
  private readonly doc = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly main = viewChild.required<ElementRef<HTMLElement>>('main');
  private readonly header = viewChild.required(HeaderComponent);
  private readonly sidebar = viewChild.required(SidebarComponent);

  /** true cuando el menú es un panel superpuesto y está abierto. */
  readonly menuOpen = signal(false);
  readonly isDesktop = signal(false);

  constructor() {
    const mq = this.doc.defaultView?.matchMedia?.(DESKTOP_QUERY);
    if (mq) {
      this.isDesktop.set(mq.matches);
      const onChange = (e: MediaQueryListEvent) => {
        this.isDesktop.set(e.matches);
        if (e.matches) this.menuOpen.set(false);
      };
      mq.addEventListener('change', onChange);
      this.destroyRef.onDestroy(() => mq.removeEventListener('change', onChange));
    }

    // Bloqueo del scroll de fondo mientras el drawer está abierto.
    effect(() => {
      this.doc.body.classList.toggle('no-scroll', this.menuOpen() && !this.isDesktop());
    });
    this.destroyRef.onDestroy(() => this.doc.body.classList.remove('no-scroll'));

    // "Atrás" del navegador: siempre vuelve a la home, nunca a la página anterior.
    // Se reemplaza la entrada del historial para no generar bucles.
    this.router.events
      .pipe(
        filter((e): e is NavigationStart => e instanceof NavigationStart && e.navigationTrigger === 'popstate'),
        takeUntilDestroyed(),
      )
      .subscribe((e) => {
        if (new URL(e.url, 'http://localhost').pathname !== '/') {
          void this.router.navigateByUrl('/', { replaceUrl: true });
        }
      });

    // Tras cada navegación: cerrar drawer, volver arriba y mover el foco al contenido.
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe(() => {
        this.menuOpen.set(false);
        this.doc.defaultView?.scrollTo?.(0, 0);
        this.main().nativeElement.focus({ preventScroll: true });
      });
  }

  open(): void {
    this.menuOpen.set(true);
    // El panel pasa a ser visible en el siguiente ciclo.
    queueMicrotask(() => setTimeout(() => this.sidebar().focusFirst()));
  }

  close(returnFocus = true): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    if (returnFocus) this.header().focusToggle();
  }

  toggle(): void {
    this.menuOpen() ? this.close() : this.open();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (!this.isDesktop()) this.close();
  }
}
