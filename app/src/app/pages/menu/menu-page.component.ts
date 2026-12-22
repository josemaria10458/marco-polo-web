import { Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, of, startWith, switchMap } from 'rxjs';
import { MenuService, MenuData } from '../../core/menu.service';
import { DishCardComponent } from '../../shared/dish-card/dish-card.component';

type State = { status: 'loading' | 'error' | 'ok'; data: MenuData | null };

@Component({
  selector: 'app-menu-page',
  imports: [DishCardComponent],
  templateUrl: './menu-page.component.html',
  styleUrl: './menu-page.component.scss',
})
export class MenuPageComponent {
  private readonly menu = inject(MenuService);
  protected readonly allergens = this.menu.allergens;
  protected readonly selected = signal<string>('todas');
  private readonly reload = signal(0);

  protected readonly state = toSignal(
    toObservable(this.reload).pipe(
      switchMap(() =>
        this.menu.getMenu().pipe(
          switchMap((data) => of<State>({ status: 'ok', data })),
          catchError(() => of<State>({ status: 'error', data: null })),
          startWith<State>({ status: 'loading', data: null }),
        ),
      ),
    ),
    { requireSync: false, initialValue: { status: 'loading', data: null } as State },
  );

  protected readonly groups = computed(() => {
    const data = this.state().data;
    if (!data) return [];
    const sel = this.selected();
    return data.categories
      .filter((c) => sel === 'todas' || c.id === sel)
      .map((c) => ({ category: c, dishes: data.dishes.filter((d) => d.category === c.id) }))
      .filter((g) => g.dishes.length);
  });

  protected select(id: string): void {
    this.selected.set(id);
  }

  protected retry(): void {
    this.reload.update((n) => n + 1);
  }
}
