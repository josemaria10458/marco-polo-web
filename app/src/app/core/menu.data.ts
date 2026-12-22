import { Allergen, Category, Dish } from './menu.models';

/** CONTENIDO DE EJEMPLO: la carta definitiva la facilita el cliente. */
export const CATEGORIES: Category[] = [
  { id: 'entrantes', label: 'Entrantes' },
  { id: 'principales', label: 'Principales' },
  { id: 'postres', label: 'Postres' },
  { id: 'bebidas', label: 'Bebidas' },
];

export const ALLERGENS: Allergen[] = [
  { id: 'gluten', label: 'Gluten', short: 'GL' },
  { id: 'lacteos', label: 'Lácteos', short: 'LA' },
  { id: 'huevo', label: 'Huevo', short: 'HU' },
  { id: 'pescado', label: 'Pescado', short: 'PE' },
  { id: 'marisco', label: 'Mariscos y crustáceos', short: 'MA' },
  { id: 'frutos-secos', label: 'Frutos de cáscara', short: 'FC' },
  { id: 'soja', label: 'Soja', short: 'SO' },
  { id: 'sesamo', label: 'Sésamo', short: 'SE' },
  { id: 'apio', label: 'Apio', short: 'AP' },
  { id: 'sulfitos', label: 'Sulfitos', short: 'SU' },
];

export const DISHES: Dish[] = [
  { id: 'hummus', name: 'Hummus de garbanzo y comino', description: 'Con aceite de oliva virgen, pimentón ahumado y pan pita templado.', price: 8.5, category: 'entrantes', allergens: ['gluten', 'sesamo'], diet: 'vegano' },
  { id: 'dumplings', name: 'Dumplings de cordero', description: 'Cuatro piezas al vapor con salsa de yogur, menta y chile suave.', price: 10.5, category: 'entrantes', allergens: ['gluten', 'lacteos', 'soja'], featured: true },
  { id: 'berenjena', name: 'Berenjena asada con miso', description: 'Glaseada con miso blanco, tahini y granada.', price: 9.5, category: 'entrantes', allergens: ['soja', 'sesamo'], diet: 'vegano' },
  { id: 'gambas', name: 'Gambas al ajillo especiado', description: 'Con guindilla, ajo y un toque de azafrán.', price: 13, category: 'entrantes', allergens: ['marisco', 'sulfitos'] },
  { id: 'cordero', name: 'Cordero especiado de la Ruta', description: 'Paletilla cocinada a baja temperatura con ras el hanout, cuscús de frutos secos y yogur.', price: 23.5, category: 'principales', allergens: ['gluten', 'lacteos', 'frutos-secos'], featured: true },
  { id: 'arroz-mar', name: 'Arroz meloso de mar y jengibre', description: 'Arroz bomba con calamar, gambas y caldo de pescado.', price: 21, category: 'principales', allergens: ['pescado', 'marisco', 'apio', 'sulfitos'], featured: true },
  { id: 'curry', name: 'Curry verde de verduras', description: 'Verduras de temporada, leche de coco y arroz jazmín.', price: 16.5, category: 'principales', allergens: ['soja'], diet: 'vegano' },
  { id: 'lubina', name: 'Lubina a la sal con cítricos', description: 'Pescado del día con salsa de naranja y hierbas frescas.', price: 24, category: 'principales', allergens: ['pescado', 'sulfitos'] },
  { id: 'berenjena-parm', name: 'Parmigiana de verduras', description: 'Capas de berenjena, calabacín y tomate gratinadas con queso.', price: 15, category: 'principales', allergens: ['lacteos', 'gluten'], diet: 'vegetariano' },
  { id: 'baklava', name: 'Baklava de pistacho', description: 'Hojaldre fino, pistacho y almíbar de miel.', price: 6.5, category: 'postres', allergens: ['gluten', 'frutos-secos'], diet: 'vegetariano', featured: true },
  { id: 'arroz-leche', name: 'Arroz con leche de cardamomo', description: 'Cremoso, con canela y naranja confitada.', price: 6, category: 'postres', allergens: ['lacteos'], diet: 'vegetariano' },
  { id: 'sorbete', name: 'Sorbete de limón y jengibre', description: 'Refrescante y sin lácteos.', price: 5.5, category: 'postres', allergens: [], diet: 'vegano' },
  { id: 'te', name: 'Té verde con menta', description: 'Servido en tetera para compartir.', price: 3.5, category: 'bebidas', allergens: [], diet: 'vegano' },
  { id: 'limonada', name: 'Limonada de jengibre', description: 'Casera, con hierbabuena.', price: 3.8, category: 'bebidas', allergens: [], diet: 'vegano' },
  { id: 'vino', name: 'Vino blanco de la casa (copa)', description: 'Verdejo joven.', price: 4.5, category: 'bebidas', allergens: ['sulfitos'], diet: 'vegano' },
  { id: 'agua', name: 'Agua mineral (75 cl)', description: 'Con o sin gas.', price: 2.8, category: 'bebidas', allergens: [], diet: 'vegano' },
];
