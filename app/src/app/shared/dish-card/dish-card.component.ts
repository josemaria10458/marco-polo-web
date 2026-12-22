import { Component, inject, input } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { Dish } from '../../core/menu.models';

@Component({
  selector: 'app-dish-card',
  templateUrl: './dish-card.component.html',
  styleUrl: './dish-card.component.scss',
})
export class DishCardComponent {
  readonly dish = input.required<Dish>();
  protected readonly i18n = inject(I18nService);
}
