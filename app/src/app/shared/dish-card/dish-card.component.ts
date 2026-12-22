import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { MenuService } from '../../core/menu.service';
import { Dish } from '../../core/menu.models';

@Component({
  selector: 'app-dish-card',
  imports: [CurrencyPipe],
  templateUrl: './dish-card.component.html',
  styleUrl: './dish-card.component.scss',
})
export class DishCardComponent {
  readonly dish = input.required<Dish>();
  private readonly menu = inject(MenuService);

  protected readonly allergens = computed(() =>
    this.dish().allergens.map((id) => this.menu.allergens.find((a) => a.id === id)!).filter(Boolean),
  );
  protected readonly allergenText = computed(() =>
    this.allergens().length ? this.allergens().map((a) => a.label).join(', ') : 'Sin alérgenos declarados',
  );
}
