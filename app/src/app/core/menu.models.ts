import { I18nText } from './i18n.service';

/** Carta de cocina o carta de barra. */
export type MenuGroup = 'cocina' | 'barra';

export interface Category {
  id: string;
  group: MenuGroup;
  label: I18nText;
  /** Aclaración que se muestra bajo el título de la categoría. */
  note?: I18nText;
}

/** Precio alternativo del mismo plato (tamaño, formato, base…). */
export interface DishVariant {
  label: I18nText;
  /** Precio en pesos chilenos (CLP). */
  price: number;
}

export interface Dish {
  id: string;
  name: I18nText;
  description?: I18nText;
  /** Precio en pesos chilenos (CLP). Ausente si el plato usa `variants`. */
  price?: number;
  variants?: DishVariant[];
  category: string;
  /** Subtítulo dentro de la categoría (p. ej. "Pisco" dentro de Destilados). */
  subgroup?: I18nText;
  featured?: boolean;
}
