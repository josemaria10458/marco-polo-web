export type CategoryId = 'entrantes' | 'principales' | 'postres' | 'bebidas';

export type AllergenId =
  | 'gluten' | 'lacteos' | 'huevo' | 'pescado' | 'marisco'
  | 'frutos-secos' | 'soja' | 'sesamo' | 'apio' | 'sulfitos';

export interface Allergen {
  id: AllergenId;
  label: string;
  /** Abreviatura visible: la información no depende solo del color. */
  short: string;
}

export interface Category {
  id: CategoryId;
  label: string;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  /** Precio en euros. */
  price: number;
  category: CategoryId;
  allergens: AllergenId[];
  diet?: 'vegetariano' | 'vegano';
  featured?: boolean;
}
