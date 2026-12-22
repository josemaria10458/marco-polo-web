import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { CATEGORIES, DISHES } from './menu.data';
import { Category, Dish } from './menu.models';
import { RESTAURANT } from './restaurant.config';

export interface MenuData {
  categories: Category[];
  dishes: Dish[];
}

@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly http = inject(HttpClient);

  /** Carta desde la API REST si existe; si no, la carta local (precios en CLP). */
  getMenu(): Observable<MenuData> {
    if (RESTAURANT.apiBaseUrl) {
      return this.http.get<MenuData>(`${RESTAURANT.apiBaseUrl}/menu`);
    }
    return of({ categories: CATEGORIES, dishes: DISHES }).pipe(delay(250));
  }
}
