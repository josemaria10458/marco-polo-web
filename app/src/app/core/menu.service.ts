import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { ALLERGENS, CATEGORIES, DISHES } from './menu.data';
import { Allergen, Category, Dish } from './menu.models';
import { RESTAURANT } from './restaurant.config';

export interface MenuData {
  categories: Category[];
  dishes: Dish[];
}

@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly http = inject(HttpClient);
  readonly allergens: Allergen[] = ALLERGENS;

  /** Carta desde la API REST si existe; si no, datos configurables locales. */
  getMenu(): Observable<MenuData> {
    if (RESTAURANT.apiBaseUrl) {
      return this.http.get<MenuData>(`${RESTAURANT.apiBaseUrl}/menu`);
    }
    return of({ categories: CATEGORIES, dishes: DISHES }).pipe(delay(250));
  }
}
