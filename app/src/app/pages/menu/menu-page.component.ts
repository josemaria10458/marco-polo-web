import { Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, of, startWith, switchMap } from 'rxjs';
import { I18nService, I18nText } from '../../core/i18n.service';
import { Dish, MenuGroup } from '../../core/menu.models';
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
  protected readonly i18n = inject(I18nService);
  protected readonly group = signal<MenuGroup | 'all'>('all');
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

  protected readonly visibleCategories = computed(() => {
    const data = this.state().data;
    const g = this.group();
    return data ? data.categories.filter((c) => g === 'all' || c.group === g) : [];
  });

  protected readonly groups = computed(() => {
    const data = this.state().data;
    if (!data) return [];
    const sel = this.selected();
    return this.visibleCategories()
      .filter((c) => sel === 'todas' || c.id === sel)
      .map((c) => ({ category: c, subgroups: subgroups(data.dishes.filter((d) => d.category === c.id)) }))
      .filter((g) => g.subgroups.length);
  });

  protected selectGroup(g: MenuGroup | 'all'): void {
    this.group.set(g);
    this.selected.set('todas');
  }

  protected select(id: string): void {
    this.selected.set(id);
  }

  protected retry(): void {
    this.reload.update((n) => n + 1);
  }
}

/** Agrupa los platos de una categoría por subtítulo, conservando el orden de la carta. */
function subgroups(dishes: Dish[]): { label?: I18nText; dishes: Dish[] }[] {
  const out: { label?: I18nText; dishes: Dish[] }[] = [];
  for (const d of dishes) {
    const last = out[out.length - 1];
    if (last && last.label?.es === d.subgroup?.es) last.dishes.push(d);
    else out.push({ label: d.subgroup, dishes: [d] });
  }
  return out;
}
