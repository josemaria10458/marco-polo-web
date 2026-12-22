import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of, startWith } from 'rxjs';
import { I18nService } from '../../core/i18n.service';
import { MenuService } from '../../core/menu.service';
import { RESTAURANT, mapsUrl } from '../../core/restaurant.config';
import { DishCardComponent } from '../../shared/dish-card/dish-card.component';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, DishCardComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly r = RESTAURANT;
  protected readonly maps = mapsUrl();
  protected readonly featured = toSignal(
    inject(MenuService).getMenu().pipe(
      map((m) => ({ state: 'ok' as const, dishes: m.dishes.filter((d) => d.featured) })),
      catchError(() => of({ state: 'error' as const, dishes: [] })),
      startWith({ state: 'loading' as const, dishes: [] }),
    ),
    { requireSync: true },
  );
}
