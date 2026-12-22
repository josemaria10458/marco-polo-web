import { I18nText } from './i18n.service';
import { Category, Dish, DishVariant } from './menu.models';

/**
 * Carta vigente de Marco Polo (edición Nov-26), transcrita desde la carta oficial.
 * Precios en pesos chilenos (CLP), IVA incluido. Los nombres propios (platos chilenos,
 * marcas, cócteles) se mantienen en su idioma original; las descripciones y los
 * nombres genéricos se traducen a portugués e inglés.
 */

const T = (es: string, pt?: string, en?: string): I18nText => ({ es, pt, en });

// ---------------------------------------------------------------- Categorías
export const CATEGORIES: Category[] = [
  // ----- Cocina
  {
    id: 'menu-dia', group: 'cocina',
    label: T('Menú ejecutivo y plato del día', 'Menu executivo e prato do dia', 'Set lunch and dish of the day'),
    note: T(
      'Disfruta el menú Marco Polo — Lunes: platos italianos · Martes: pollo · Miércoles: cocina chilena · Jueves: selección del chef.',
      'Aproveite o menu Marco Polo — Segunda: pratos italianos · Terça: frango · Quarta: cozinha chilena · Quinta: seleção do chef.',
      'Enjoy the Marco Polo set menu — Monday: Italian dishes · Tuesday: chicken · Wednesday: Chilean cuisine · Thursday: chef’s selection.',
    ),
  },
  { id: 'platos-frios', group: 'cocina', label: T('Platos fríos', 'Pratos frios', 'Cold dishes') },
  { id: 'picoteos', group: 'cocina', label: T('Picoteos', 'Petiscos', 'Starters to share') },
  {
    id: 'platos-fondo', group: 'cocina', label: T('Platos de fondo', 'Pratos principais', 'Main courses'),
    note: T(
      '(1) Agregados base incluidos: arroz, ensalada chilena o ensalada surtida. Cambia tu agregado por una guarnición por solo $1.950. Puntos de cocción de la carne: inglesa, a punto, 3/4 y bien cocido.',
      '(1) Acompanhamentos base incluídos: arroz, salada chilena ou salada mista. Troque o seu acompanhamento por uma guarnição por apenas $1.950. Pontos da carne: mal passado, ao ponto, 3/4 e bem passado.',
      '(1) Base sides included: rice, Chilean salad or mixed salad. Swap your side for a garnish for just $1,950. Beef doneness: rare, medium-rare, medium-well and well done.',
    ),
  },
  { id: 'guarniciones', group: 'cocina', label: T('Guarniciones', 'Guarnições', 'Side dishes'),
    note: T('Todas a $3.950.', 'Todas a $3.950.', 'All $3,950.') },
  {
    id: 'sanguches', group: 'cocina', label: T('Sánguches', 'Sanduíches', 'Sandwiches'),
    note: T(
      '1) Elige la proteína: fricandela (hamburguesa casera), churrasco (posta laminada en casa), lomito (cerdo al jugo), pollo (pechuga asada sazonada y desmenuzada) o queso apanado. 2) Elige tu pan: marraqueta, frica, molde o molde integral. 3) Elige una preparación clásica ($8.700) o 4) ármalo a tu pinta.',
      '1) Escolha a proteína: fricandela (hambúrguer caseiro), churrasco (carne laminada na casa), lomito (porco ao molho), frango (peito assado temperado e desfiado) ou queijo empanado. 2) Escolha o seu pão: marraqueta, frica, pão de forma ou integral. 3) Escolha uma preparação clássica ($8.700) ou 4) monte ao seu gosto.',
      '1) Choose your protein: fricandela (homemade burger), churrasco (house-sliced beef), lomito (pork in its juices), chicken (roasted, seasoned and shredded breast) or breaded cheese. 2) Choose your bread: marraqueta, frica, sandwich loaf or whole-grain loaf. 3) Pick a classic preparation ($8,700) or 4) build your own.',
    ),
  },
  { id: 'completos', group: 'cocina', label: T('Completos', 'Completos (hot dogs)', 'Hot dogs (completos)') },
  { id: 'infaltables', group: 'cocina', label: T('Los infaltables', 'Os imperdíveis', 'The classics') },
  { id: 'panini', group: 'cocina', label: T('Panini en focaccia', 'Panini em focaccia', 'Focaccia panini') },
  {
    id: 'pizzas', group: 'cocina', label: T('Pizza napoletana', 'Pizza napolitana', 'Neapolitan pizza'),
    note: T(
      'Masa preparada en casa con fermentación larga. Agregados $1.500 c/u (pimiento, choclo, pepperoni, aceituna, champiñón, cebolla caramelizada, pollo).',
      'Massa preparada na casa com fermentação longa. Adicionais $1.500 cada (pimentão, milho, pepperoni, azeitona, cogumelo, cebola caramelizada, frango).',
      'Dough made in-house with long fermentation. Extra toppings $1,500 each (pepper, corn, pepperoni, olive, mushroom, caramelized onion, chicken).',
    ),
  },
  { id: 'postres', group: 'cocina', label: T('Postres', 'Sobremesas', 'Desserts') },

  // ----- Barra
  {
    id: 'cocktails-autor', group: 'barra', label: T('Cocktails de autor', 'Coquetéis de autor', 'Signature cocktails'),
    note: T('Nuestras especialidades.', 'As nossas especialidades.', 'Our specialties.'),
  },
  {
    id: 'chilean-wines', group: 'barra', label: T('Chilean wines cocktails', 'Coquetéis com vinhos chilenos', 'Chilean wine cocktails'),
    note: T(
      'Happy hour de 16 a 18 h: tu segundo cocktail por solo $2.900.',
      'Happy hour das 16 às 18 h: o seu segundo coquetel por apenas $2.900.',
      'Happy hour from 4 to 6 pm: your second cocktail for just $2,900.',
    ),
  },
  { id: 'mocktails', group: 'barra', label: T('Mocktails de autor', 'Mocktails de autor', 'Signature mocktails') },
  { id: 'mojitos', group: 'barra', label: T('Mojitos', 'Mojitos', 'Mojitos'),
    note: T('Mojitos para el verano.', 'Mojitos para o verão.', 'Mojitos for the summer.') },
  { id: 'cocktails-clasicos', group: 'barra', label: T('Cócktails clásicos', 'Coquetéis clássicos', 'Classic cocktails') },
  {
    id: 'bebidas', group: 'barra', label: T('Bebidas y jugos', 'Bebidas e sucos', 'Drinks and juices'),
    note: T('Refréscate con nuestras sodas italianas.', 'Refresque-se com as nossas sodas italianas.', 'Cool off with our Italian sodas.'),
  },
  { id: 'cervezas', group: 'barra', label: T('Cervezas y schops', 'Cervejas e chopes', 'Beers and drafts') },
  {
    id: 'destilados', group: 'barra', label: T('Destilados', 'Destilados', 'Spirits'),
    note: T(
      'Corto 3 oz (solo con hielo). Combinado (highball) 3 oz: elige el destilado y agrega tu bebida por $1.800.',
      'Dose curta de 3 oz (somente com gelo). Combinado (highball) de 3 oz: escolha o destilado e adicione a sua bebida por $1.800.',
      'Short 3 oz pour (on the rocks only). Highball 3 oz: choose the spirit and add your mixer for $1,800.',
    ),
  },
];

// ---------------------------------------------------------------- Platos
const seen = new Map<string, number>();
function slug(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function dish(
  category: string,
  name: string | I18nText,
  price: number | DishVariant[],
  description?: I18nText,
  extra: Partial<Pick<Dish, 'subgroup' | 'featured'>> = {},
): Dish {
  const nm = typeof name === 'string' ? { es: name } : name;
  const base = `${category}-${slug(nm.es)}`;
  const n = (seen.get(base) ?? 0) + 1;
  seen.set(base, n);
  return {
    id: n === 1 ? base : `${base}-${n}`,
    name: nm,
    description,
    category,
    ...(Array.isArray(price) ? { variants: price } : { price }),
    ...extra,
  };
}

const v = (label: I18nText | string, price: number): DishVariant => ({ label: typeof label === 'string' ? { es: label } : label, price });

const dishes: Dish[] = [];
const add = (...d: Dish[]) => dishes.push(...d);

// --- Menú ejecutivo y plato del día
add(
  dish('menu-dia', 'Menú ejecutivo', 12500,
    T('Plato de fondo + ensalada + soda italiana + postre del día o espresso.',
      'Prato principal + salada + soda italiana + sobremesa do dia ou espresso.',
      'Main course + salad + Italian soda + dessert of the day or espresso.'), { featured: true }),
  dish('menu-dia', 'Plato del día', 8990,
    T('Plato de fondo + ensalada.', 'Prato principal + salada.', 'Main course + salad.')),
);

// --- Platos fríos
add(
  dish('platos-frios', 'Carpaccio salmón', 11500, T('Salmón ahumado, alcaparra, parmesano.', 'Salmão defumado, alcaparras, parmesão.', 'Smoked salmon, capers, parmesan.')),
  dish('platos-frios', 'Tártaro Rodriguez', 11500, T(
    'Carne vacuno finamente picada, aliñada con tomate, pepinillo, cilantro y alcaparras con tostadas.',
    'Carne bovina finamente picada, temperada com tomate, picles, coentro e alcaparras, com torradas.',
    'Finely chopped beef seasoned with tomato, gherkin, coriander and capers, served with toast.')),
  dish('platos-frios', 'Tabulé altiplánico', 8590, T(
    'Timbal de quinoa, con un toque de verduras frescas picadas muy finas, albahaca y aderezado con limoneta de la casa.',
    'Timbale de quinoa com um toque de legumes frescos picados bem finos, manjericão e molho de limão da casa.',
    'Quinoa timbale with finely chopped fresh vegetables, basil and house lemon dressing.')),
  dish('platos-frios', 'Palta reina “Jaraquemada”', 8490, T(
    'Palta tostada rellena con pollo y mayonesa casera, acompañada de hojas verdes.',
    'Abacate tostado recheado com frango e maionese caseira, acompanhado de folhas verdes.',
    'Toasted avocado filled with chicken and homemade mayonnaise, served with salad leaves.')),
  dish('platos-frios', 'Roast beef', 9990, T(
    'Finas láminas de carne de vacuno asada al horno, tierno y jugoso.',
    'Finas fatias de carne bovina assada no forno, macia e suculenta.',
    'Thin slices of oven-roasted beef, tender and juicy.')),
  dish('platos-frios', T('César pollo', 'Caesar de frango', 'Chicken Caesar'), 8490),
  dish('platos-frios', T('César salmón', 'Caesar de salmão', 'Salmon Caesar'), 8990),
  dish('platos-frios', T('César camarón', 'Caesar de camarão', 'Shrimp Caesar'), 9390),
);

// --- Picoteos
add(
  dish('picoteos', 'Tabla piqueo', 5600, T('Salame, queso, aceitunas, frutos secos y tomates cherry.', 'Salame, queijo, azeitonas, frutos secos e tomates-cereja.', 'Salami, cheese, olives, nuts and cherry tomatoes.')),
  dish('picoteos', 'Tabla chilena', 13900, T(
    'Cubos de carne (asiento), tomate cherry, camarones apanados, sopaipillas y empanadas fritas con pebre y tártara.',
    'Cubos de carne (asiento), tomate-cereja, camarões empanados, sopaipillas e empanadas fritas com pebre e molho tártaro.',
    'Beef cubes, cherry tomatoes, breaded shrimp, sopaipillas and fried empanadas with pebre and tartar sauce.'), { featured: true }),
  dish('picoteos', 'Sopaipillas con pebre', 4900),
  dish('picoteos', T('Empanadas de queso (4 unidades)', 'Empanadas de queijo (4 unidades)', 'Cheese empanadas (4 pieces)'), 6200),
  dish('picoteos', T('Empanadas Polo (4 unidades)', 'Empanadas Polo (4 unidades)', 'Polo empanadas (4 pieces)'), 7500),
  dish('picoteos', T('Papas fritas', 'Batatas fritas', 'French fries'), 4900),
);

// --- Platos de fondo
add(
  dish('platos-fondo', 'Pastel de choclo', 9490, T(
    'Tradicional plato con una pasta de choclo dorada al horno, con una base de pino de vacuno cocinado por largas horas, con trozos de pollo, huevo duro y toque de aceitunas.',
    'Prato tradicional com creme de milho dourado no forno, sobre uma base de pino de carne bovina cozida por longas horas, com pedaços de frango, ovo cozido e um toque de azeitonas.',
    'Traditional dish with a golden oven-baked sweet-corn crust over slow-cooked beef pino, with pieces of chicken, hard-boiled egg and a touch of olives.'), { featured: true }),
  dish('platos-fondo', 'Cazuela de vacuno', 9990, T(
    'Tradicional caldo de vacuno de larga cocción con verduras, servido con papa, zapallo, choclo, arroz y porotos verdes.',
    'Caldo tradicional de carne bovina de longo cozimento com legumes, servido com batata, abóbora, milho, arroz e vagem.',
    'Traditional slow-cooked beef broth with vegetables, served with potato, pumpkin, corn on the cob, rice and green beans.'), { featured: true }),
  dish('platos-fondo', T('Costillar huaso c/agregado (1)', 'Costelas huaso c/ acompanhamento (1)', 'Huaso pork ribs with side (1)'), 11790, T(
    'Costillar a la chilena con un toque picante, se sirve dorado con salsa de su misma cocción. Recomendación del chef: acompañar con papines salteados.',
    'Costelas à chilena com um toque picante, servidas douradas com molho do próprio cozimento. Sugestão do chef: acompanhar com batatinhas salteadas.',
    'Chilean-style pork ribs with a spicy touch, served golden with their own cooking sauce. Chef’s tip: pair with sautéed baby potatoes.')),
  dish('platos-fondo', T('Merluza frita c/agregado (1)', 'Merluza frita c/ acompanhamento (1)', 'Fried hake with side (1)'), 8290, T(
    'Merluza cubierta con batido crocante.', 'Merluza coberta com massa crocante.', 'Hake in a crispy batter.')),
  dish('platos-fondo', T('Salmón austral a la plancha c/agregado (1)', 'Salmão austral grelhado c/ acompanhamento (1)', 'Grilled southern salmon with side (1)'), 12490),
  dish('platos-fondo', T('Plateada colonial c/agregado (1)', 'Plateada colonial c/ acompanhamento (1)', 'Colonial braised beef (plateada) with side (1)'), 12490, T(
    'Carne braseada a cocción lenta por más de 10 horas con una reducción de vino tinto. Recomendación del chef: con pastelera de choclo.',
    'Carne braseada em cozimento lento por mais de 10 horas com redução de vinho tinto. Sugestão do chef: com pastelera de choclo.',
    'Beef braised slowly for over 10 hours with a red wine reduction. Chef’s tip: with corn pastelera.'), { featured: true }),
  dish('platos-fondo', 'Chorrillana', [
    v(T('Asiento', 'Asiento (carne)', 'Beef (rump)'), 11990), v(T('Pollo', 'Frango', 'Chicken'), 9490), v(T('Salmón', 'Salmão', 'Salmon'), 11990),
  ], T(
    'Carne picada con chorizo, cebolla y huevo frito sobre una cama de papas fritas.',
    'Carne picada com chouriço, cebola e ovo frito sobre uma cama de batatas fritas.',
    'Chopped meat with chorizo, onion and a fried egg on a bed of french fries.')),
  dish('platos-fondo', T('Pechuga grillada c/agregado (1)', 'Peito de frango grelhado c/ acompanhamento (1)', 'Grilled chicken breast with side (1)'), 8490),
  dish('platos-fondo', T('Lomo c/agregado (1)', 'Lombo c/ acompanhamento (1)', 'Steak with side (1)'), [v('200 gr', 11590), v('350 gr', 14490)]),
  dish('platos-fondo', T('Lomo a lo pobre', 'Lombo a lo pobre (com batatas fritas, ovo e cebola)', 'Steak “a lo pobre” (with fries, fried egg and onions)'), [v('200 gr', 12390), v('350 gr', 14990)]),
  dish('platos-fondo', T('Lasagna bolognesa della nonna', 'Lasanha à bolonhesa della nonna', 'Lasagna bolognese della nonna'), 9500),
  dish('platos-fondo', T('Gnocchi bolognesa', 'Nhoque à bolonhesa', 'Gnocchi bolognese'), 8990),
);

// --- Guarniciones ($3.950 cada una)
for (const g of [
  T('Papas fritas', 'Batatas fritas', 'French fries'), T('Papines salteados', 'Batatinhas salteadas', 'Sautéed baby potatoes'),
  T('Papas mayo', 'Batatas com maionese', 'Potatoes with mayonnaise'), T('Arroz', 'Arroz', 'Rice'), T('Quinoa', 'Quinoa', 'Quinoa'),
  T('Gnocchi', 'Nhoque', 'Gnocchi'), T('Puré tradicional / zapallo / picante', 'Purê tradicional / abóbora / picante', 'Mashed potato: traditional / pumpkin / spicy'),
  T('Pastelera', 'Pastelera (creme de milho)', 'Pastelera (corn bake)'), T('Palta / palmito', 'Abacate / palmito', 'Avocado / hearts of palm'),
  T('Palta / tomate', 'Abacate / tomate', 'Avocado / tomato'), T('Apio / palta / aceitunas', 'Aipo / abacate / azeitonas', 'Celery / avocado / olives'),
  T('Ensalada chilena', 'Salada chilena', 'Chilean salad'),
]) add(dish('guarniciones', g, 3950));

// --- Sánguches
const classic = (n: string, es: string, pt: string, en: string) => dish('sanguches', n, 8700, T(es, pt, en));
add(
  dish('sanguches', 'Preparación clásica: Italiano', 8700, T('Tomate, palta y mayo.', 'Tomate, abacate e maionese.', 'Tomato, avocado and mayo.')),
  classic('Preparación clásica: Polo', 'Queso mantecoso, tocino, cebolla caramelizada y mayo especial.', 'Queijo manteiga, bacon, cebola caramelizada e maionese especial.', 'Buttery cheese, bacon, caramelized onion and special mayo.'),
  classic('Preparación clásica: Mediterráneo', 'Tomate asado, lechuga, aceituna, pesto y ají encurtido.', 'Tomate assado, alface, azeitona, pesto e pimenta em conserva.', 'Roasted tomato, lettuce, olive, pesto and pickled chili.'),
  classic('Preparación clásica: Chacarero', 'Tomate, poroto verde, ají encurtido y mayo.', 'Tomate, vagem, pimenta em conserva e maionese.', 'Tomato, green beans, pickled chili and mayo.'),
  classic('Preparación clásica: Completo', 'Tomate, mayo, americana y chucrut.', 'Tomate, maionese, molho americano e chucrute.', 'Tomato, mayo, americana sauce and sauerkraut.'),
  dish('sanguches', 'Ármalo a tu pinta', 6900, T(
    'Base (pan + proteína) y $650 por cada ingrediente: mayo, tomate, lechuga, palta, queso, cebolla caramelizada, ají, poroto verde, chucrut, americana.',
    'Base (pão + proteína) e $650 por cada ingrediente: maionese, tomate, alface, abacate, queijo, cebola caramelizada, pimenta, vagem, chucrute, molho americano.',
    'Base (bread + protein) plus $650 per ingredient: mayo, tomato, lettuce, avocado, cheese, caramelized onion, chili, green beans, sauerkraut, americana sauce.')),
  dish('sanguches', T('Agranda tu sánguche: papas fritas al plato', 'Aumente o seu sanduíche: batatas fritas no prato', 'Upsize your sandwich: plate of fries'), 2000),
);

// --- Completos
add(
  dish('completos', 'Tomate mayo', 3690),
  dish('completos', 'Italiano', 3990, T('Mayo, palta y tomate.', 'Maionese, abacate e tomate.', 'Mayo, avocado and tomato.')),
  dish('completos', 'Palta mayo', 3990),
  dish('completos', 'Completo', 3990, T('Mayo, tomate, chucrut y americana.', 'Maionese, tomate, chucrute e molho americano.', 'Mayo, tomato, sauerkraut and americana sauce.')),
  dish('completos', 'Dinámico', 4290, T('Mayo, tomate, palta, americana y chucrut.', 'Maionese, tomate, abacate, molho americano e chucrute.', 'Mayo, tomato, avocado, americana sauce and sauerkraut.')),
);

// --- Infaltables
add(
  dish('infaltables', 'Queso caliente', 3990),
  dish('infaltables', 'Barros Jarpa', 4990),
  dish('infaltables', 'Barros Luco', 7500),
  dish('infaltables', 'Ave mayo', 5300),
  dish('infaltables', 'Ave palta', 6300),
);

// --- Panini en focaccia ($9.900)
add(
  dish('panini', 'Panino Goloso', 9900, T(
    'Churrasco, queso apanado, salsa mostaza miel, lechuga y pepinillo.',
    'Churrasco, queijo empanado, molho de mostarda e mel, alface e picles.',
    'Sliced beef, breaded cheese, honey-mustard sauce, lettuce and gherkin.')),
  dish('panini', 'Panino Gourmet', 9900, T(
    'Salmón ahumado del sur o prosciutto (jamón crudo), queso crema, alcaparras, pepinillos, lechuga y cebolla caramelizada.',
    'Salmão defumado do sul ou prosciutto (presunto cru), cream cheese, alcaparras, picles, alface e cebola caramelizada.',
    'Smoked salmon from the south or prosciutto (cured ham), cream cheese, capers, gherkins, lettuce and caramelized onion.')),
);

// --- Pizzas
const CLASICA = T('Clásicas', 'Clássicas', 'Classics');
const ESPECIAL = T('Dale un sabor especial', 'Dê um sabor especial', 'Give it a special flavor');
const COMBOS = T('Combos pizzas clásicas', 'Combos de pizzas clássicas', 'Classic pizza combos');
const sizes = (ind: number, gde: number) => [v(T('Individual', 'Individual', 'Individual'), ind), v(T('Grande', 'Grande', 'Large'), gde)];
add(
  dish('pizzas', 'Margarita', sizes(7890, 10690), T('Salsa de tomate, mozzarella, tomate cherry y albahaca.', 'Molho de tomate, mozzarella, tomate-cereja e manjericão.', 'Tomato sauce, mozzarella, cherry tomato and basil.'), { subgroup: CLASICA, featured: true }),
  dish('pizzas', 'Siciliana', sizes(7890, 10690), T('Salsa de tomate, mozzarella y pepperoni.', 'Molho de tomate, mozzarella e pepperoni.', 'Tomato sauce, mozzarella and pepperoni.'), { subgroup: CLASICA }),
  dish('pizzas', 'Pío Pío', sizes(7890, 10690), T('Salsa de tomate, mozzarella, pollo, choclo y tomate cherry.', 'Molho de tomate, mozzarella, frango, milho e tomate-cereja.', 'Tomato sauce, mozzarella, chicken, corn and cherry tomato.'), { subgroup: CLASICA }),
  dish('pizzas', 'Primavera', sizes(8690, 11690), T('Salsa de tomate, mozzarella, choclo, pimiento asado, aceitunas y cherry confitado.', 'Molho de tomate, mozzarella, milho, pimentão assado, azeitonas e tomate-cereja confitado.', 'Tomato sauce, mozzarella, corn, roasted pepper, olives and confit cherry tomato.'), { subgroup: ESPECIAL }),
  dish('pizzas', 'Marco', sizes(8690, 11690), T('Salsa de tomate, mozzarella, jamón crudo, cebolla caramelizada y palta.', 'Molho de tomate, mozzarella, presunto cru, cebola caramelizada e abacate.', 'Tomato sauce, mozzarella, cured ham, caramelized onion and avocado.'), { subgroup: ESPECIAL }),
  dish('pizzas', 'Norteña', sizes(8690, 11690), T('Salsa de tomate, mozzarella, queso de cabra, aceituna y tocino ahumado.', 'Molho de tomate, mozzarella, queijo de cabra, azeitona e bacon defumado.', 'Tomato sauce, mozzarella, goat cheese, olive and smoked bacon.'), { subgroup: ESPECIAL }),
  dish('pizzas', 'Funghi', sizes(8690, 11690), T('Salsa de tomate, mozzarella, champiñones, callampas secas, cebolla morada y perejil.', 'Molho de tomate, mozzarella, cogumelos, cogumelos secos, cebola roxa e salsinha.', 'Tomato sauce, mozzarella, mushrooms, dried wild mushrooms, red onion and parsley.'), { subgroup: ESPECIAL }),
  dish('pizzas', 'Combo individual', 8990, T('Pizza individual + soda italiana.', 'Pizza individual + soda italiana.', 'Individual pizza + Italian soda.'), { subgroup: COMBOS }),
  dish('pizzas', 'Combo familiar', 12990, T('Pizza familiar + 2 sodas italianas.', 'Pizza família + 2 sodas italianas.', 'Family pizza + 2 Italian sodas.'), { subgroup: COMBOS }),
);

// --- Postres
add(
  dish('postres', 'Café helado', 4900),
  dish('postres', 'Panqueque Celestino', 5400, T('Panqueques rellenos con manjar acompañado de una bola de helado de vainilla.', 'Panquecas recheadas com doce de leite acompanhadas de uma bola de sorvete de baunilha.', 'Pancakes filled with dulce de leche, served with a scoop of vanilla ice cream.')),
  dish('postres', T('Copa helado + crema', 'Taça de sorvete + chantilly', 'Ice cream cup + cream'), 5400),
  dish('postres', 'Copa helado McPolo', 5900, T('3 sabores de helado, con base de galletas Oreo, chocochips de colores y crema chantilly con salsa de chocolate o frambuesa.', '3 sabores de sorvete, com base de biscoitos Oreo, chocochips coloridos e chantilly com calda de chocolate ou framboesa.', '3 ice cream flavors on an Oreo cookie base, colored chocochips and whipped cream with chocolate or raspberry sauce.')),
  dish('postres', T('Trozo torta tres leches de la casa', 'Fatia de torta três leites da casa', 'Slice of house tres leches cake'), 4950),
  dish('postres', T('Trozo torta tres leches chocolate', 'Fatia de torta três leites de chocolate', 'Slice of chocolate tres leches cake'), 4950),
  dish('postres', T('Cheesecake de la casa', 'Cheesecake da casa', 'House cheesecake'), 4900, T('Frambuesa o maracuyá.', 'Framboesa ou maracujá.', 'Raspberry or passion fruit.')),
  dish('postres', 'Leche asada casera', 4600),
  dish('postres', 'Pannacotta de cola de mono', 4600),
);

// ===================================================================== BARRA
// --- Cocktails de autor
add(
  dish('cocktails-autor', 'Marco Polo Sour', 5200, T(
    'Pisco Gobernador 40°, jugo de limón fresco y endulzado con un syrup de poleo. Una reinterpretación herbal y fresca del sour clásico.',
    'Pisco Gobernador 40°, suco de limão fresco adoçado com xarope de poejo. Uma reinterpretação herbal e fresca do sour clássico.',
    'Gobernador pisco 40°, fresh lemon juice sweetened with pennyroyal syrup. A fresh, herbal reinterpretation of the classic sour.'), { featured: true }),
  dish('cocktails-autor', 'Polo Rebelion', 5900, T(
    'Gin Rebelion, Drambuie, coulis de arándanos, solución cítrica de pomelo, endulzado con un syrup de manzana verde. Agitado con menta fresca y servido en un vaso largo con una crusta de arena de arándanos.',
    'Gin Rebelion, Drambuie, coulis de mirtilo, solução cítrica de toranja, adoçado com xarope de maçã verde. Batido com hortelã fresca e servido em copo longo com borda de areia de mirtilo.',
    'Rebelion gin, Drambuie, blueberry coulis, grapefruit citric solution, sweetened with green apple syrup. Shaken with fresh mint and served in a tall glass with a blueberry sand rim.')),
  dish('cocktails-autor', 'Polo Mule', 5600, T(
    'Vodka Zubrowka, solución cítrica de jengibre, óleo de limón, macerado de limón sutil. Servido en vaso metálico con frappé, decorado con un ramo de menta entre un limón deshidratado.',
    'Vodka Zubrowka, solução cítrica de gengibre, óleo de limão, maceração de limão. Servido em copo metálico com gelo frapê, decorado com um ramo de hortelã e limão desidratado.',
    'Zubrowka vodka, ginger citric solution, lemon oil, lemon maceration. Served in a metal mug over crushed ice, garnished with a mint sprig and a dehydrated lemon.')),
  dish('cocktails-autor', 'Navegado Spritz', 5200, T(
    'Licor de navegado chileno con base de Gin Místico, espumante brut y tónica. Decorado con hojuelas dulces de limón sobre una media luna de pomelo deshidratado.',
    'Licor de navegado chileno (vinho quente) à base de Gin Místico, espumante brut e tônica. Decorado com lascas doces de limão sobre meia-lua de toranja desidratada.',
    'Chilean mulled-wine liqueur based on Místico gin, brut sparkling wine and tonic. Garnished with sweet lemon flakes over a dehydrated grapefruit half-moon.')),
);

// --- Chilean wines cocktails
add(
  dish('chilean-wines', 'Sangría de la casa', [v(T('Vaso', 'Copo', 'Glass'), 5500), v(T('Jarra', 'Jarra', 'Pitcher'), 12990)], T(
    'Vino tinto, syrup simple, Gin Místico, un toque de Canada Dry, frutilla, manzana fuji, naranja, con toques suaves de clavo de olor, anís estrellado y canela.',
    'Vinho tinto, xarope simples, Gin Místico, um toque de Canada Dry, morango, maçã fuji, laranja, com toques suaves de cravo, anis-estrelado e canela.',
    'Red wine, simple syrup, Místico gin, a splash of Canada Dry, strawberry, fuji apple, orange, with soft touches of clove, star anise and cinnamon.')),
  dish('chilean-wines', 'Clery Amaia', 5200, T(
    'Vino blanco, syrup de poleo, Gin Místico, un toque de Canada Dry, frutilla, durazno, hojas de menta fresca, con un toque de clavo de olor, anís estrellado y canela.',
    'Vinho branco, xarope de poejo, Gin Místico, um toque de Canada Dry, morango, pêssego, folhas de hortelã fresca, com um toque de cravo, anis-estrelado e canela.',
    'White wine, pennyroyal syrup, Místico gin, a splash of Canada Dry, strawberry, peach, fresh mint leaves, with a touch of clove, star anise and cinnamon.')),
  dish('chilean-wines', 'Borgoña', 4200, T('Clásico chileno: vino tinto y frutilla.', 'Clássico chileno: vinho tinto e morango.', 'Chilean classic: red wine and strawberry.')),
);

// --- Mocktails
add(
  dish('mocktails', 'Polo Mule 0°', 4200, T(
    'Soda de poleo y cedrón acompañado de una solución cítrica de jengibre y óleo de limón, ambos preparados en barra. Servido bien frío, es un mocktail limpio y refrescante.',
    'Soda de poejo e cidreira acompanhada de uma solução cítrica de gengibre e óleo de limão, ambos preparados no bar. Servido bem gelado, é um mocktail limpo e refrescante.',
    'Pennyroyal and lemon verbena soda with a ginger citric solution and lemon oil, both made at the bar. Served ice cold, a clean and refreshing mocktail.')),
  dish('mocktails', 'Astromelia Spritz', 4200, T(
    'Cordial de arándanos y especias, espumante sin alcohol y un toque de infusión de flores de lavanda. Decorado con flor de astromelia.',
    'Cordial de mirtilo e especiarias, espumante sem álcool e um toque de infusão de flores de lavanda. Decorado com flor de alstroemeria.',
    'Blueberry and spice cordial, alcohol-free sparkling wine and a touch of lavender flower infusion. Garnished with an alstroemeria flower.')),
  dish('mocktails', 'Doña Cucumis', 4100, T(
    'Cordial de pepino fresco, apio y un toque de romero, endulzado con un óleo de limón. Servido sobre hielos infusionados en cardamomo. Decorado con un pincelazo de arena cítrica de manzana verde. ¡Increíblemente refrescante!',
    'Cordial de pepino fresco, aipo e um toque de alecrim, adoçado com óleo de limão. Servido sobre gelo infusionado em cardamomo. Decorado com uma pincelada de areia cítrica de maçã verde. Incrivelmente refrescante!',
    'Fresh cucumber cordial, celery and a touch of rosemary, sweetened with lemon oil. Served over cardamom-infused ice. Garnished with a brushstroke of green-apple citrus sand. Incredibly refreshing!')),
);

// --- Mojitos
add(
  dish('mojitos', 'A la italiana 0% alcohol', 4390, T('Albahaca, soda de frutos rojos y óleo de naranja.', 'Manjericão, soda de frutas vermelhas e óleo de laranja.', 'Basil, red berry soda and orange oil.')),
  dish('mojitos', 'Floral', 5490, T('Menta, cedrón, lavanda y poleo macerado en ron.', 'Hortelã, cidreira, lavanda e poejo macerado em rum.', 'Mint, lemon verbena, lavender and pennyroyal macerated in rum.')),
  dish('mojitos', 'Dulce Fruta', 5690, T('Menta, pera, piña especiada, durazno y almíbar de frutillas.', 'Hortelã, pera, abacaxi com especiarias, pêssego e calda de morango.', 'Mint, pear, spiced pineapple, peach and strawberry syrup.')),
  dish('mojitos', T('Clásico', 'Clássico', 'Classic'), 4990),
  dish('mojitos', T('Clásico sabor mango / maracuyá / frambuesa', 'Clássico sabor manga / maracujá / framboesa', 'Classic, mango / passion fruit / raspberry flavor'), 5200),
  dish('mojitos', 'Jagger', 6200, T('Con licor Jägermeister.', 'Com licor Jägermeister.', 'With Jägermeister liqueur.')),
  dish('mojitos', 'Mojito Corona', 6400),
  dish('mojitos', T('Corona sabor mango / frambuesa / maracuyá', 'Corona sabor manga / framboesa / maracujá', 'Corona, mango / raspberry / passion fruit flavor'), 6700),
);

// --- Cócteles clásicos
const classics: [string | I18nText, number | DishVariant[]][] = [
  ['Pisco Sour', 5200], ['Mango / Maracuyá / Frambuesa Sour', 5500], ['DiSaronno Sour', 5900], ['Vaina', 5290],
  ['Terremoto', [v(T('Vaso', 'Copo', 'Glass'), 3990), v(T('Jarra', 'Jarra', 'Pitcher'), 9000)]],
  ['Clavo Oxidado', 5900], ['Carajillo', 5900], ['Old Fashioned', 5400], ['Boulevardier', 5400], ['Manhattan', 5400],
  ['Negroni', 5400], ['Tom Collins', 5200], ['Cover Club', 5400], ['Martini Dry', 5400], ['Cosmopolitan', 5900],
  ['Bloody Mary', 6000], ['Espresso Martini', 5900],
  ['Caipirinha', 4900], ['Caipiroska', 4900], ['Caipirissima', 4900], ['Caipirila', 4900], ['Caipirisco', 4900],
  [T('Caipirinha sabor mango / maracuyá / frambuesa', 'Caipirinha sabor manga / maracujá / framboesa', 'Caipirinha, mango / passion fruit / raspberry flavor'), 5200],
  ['Daiquiri', 4900],
  [T('Daiquiri mango / maracuyá / frambuesa', 'Daiquiri manga / maracujá / framboesa', 'Daiquiri, mango / passion fruit / raspberry'), 5400],
  ['Margarita', 4900],
  [T('Margarita mango / maracuyá / frambuesa', 'Margarita manga / maracujá / framboesa', 'Margarita, mango / passion fruit / raspberry'), 5400],
  ['Aranciata Spritz', 4900], ['Ramazzotti Spritz', 5900], ['Limoncello Spritz', 5400], ['Campari Spritz', 5400], ['Hugo Spritz', 5400],
  ['Moscow Mule', 5200], ['London Mule', 5400], ['Mexican Mule', 5500], ['Kentucky Mule', 5500], ['Cuban Mule', 5500], ['Irish Mule', 5700],
];
for (const [n, p] of classics) add(dish('cocktails-clasicos', n, p));

// --- Bebidas y jugos
add(
  dish('bebidas', 'Soda Italiana Marco Polo', 1990, T(
    'Agua gasificada saborizada en casa con frutas y hierbas 100% naturales.',
    'Água gaseificada saborizada na casa com frutas e ervas 100% naturais.',
    'Sparkling water flavored in-house with 100% natural fruits and herbs.'), { featured: true }),
  dish('bebidas', T('Bebidas', 'Refrigerantes', 'Soft drinks'), 2290),
  dish('bebidas', T('Agua mineral con / sin gas', 'Água mineral com / sem gás', 'Mineral water, still / sparkling'), 1990),
  dish('bebidas', T('Jugos', 'Sucos', 'Juices'), 3800),
  dish('bebidas', 'Limonada', 3990, T('Original, menta, menta jengibre o frutal.', 'Original, hortelã, hortelã e gengibre ou frutal.', 'Original, mint, mint-ginger or fruity.')),
  dish('bebidas', T('Jugo natural de naranja', 'Suco natural de laranja', 'Fresh orange juice'), 3990),
  dish('bebidas', T('Jarra 1 litro de soda italiana', 'Jarra de 1 litro de soda italiana', '1-liter pitcher of Italian soda'), 4500),
);

// --- Cervezas y schops
const BOT = T('Botellas individuales', 'Garrafas individuais', 'Individual bottles');
const SCH = T('Schop 500 cc', 'Chope 500 cc', 'Draft 500 cc');
const ESP = T('Especiales: agrega un toque a tu schop', 'Especiais: dê um toque ao seu chope', 'Specials: add a twist to your draft');
for (const [n, p] of [
  ['Austral Calafate', 4390], ['Cristal', 2990], ['Heineken', 3690], ['Kunstmann Torobayo', 4390], ['Corona', 3690],
  ['Royal', 3390], ['Cristal 500 cc', 3590], ['Corona 0%', 3690],
] as [string, number][]) add(dish('cervezas', n, p, undefined, { subgroup: BOT }));
for (const [n, p] of [
  ['Cristal', 3990], ['Royal', 4390], ['Kunstmann Torobayo', 4990], [`Kunstmann Valdivia (sin filtrar)`, 4990],
  ['Hoppy Lager', 4990], ['Heineken', 4390], ['Austral Calafate', 4690],
] as [string, number][]) add(dish("cervezas", n, p, undefined, { subgroup: SCH }));
add(
  dish('cervezas', 'Chelada', 1400, T('Limón y sal.', 'Limão e sal.', 'Lemon and salt.'), { subgroup: ESP }),
  dish('cervezas', 'Michelada', 1400, T('Limón, sal y merkén.', 'Limão, sal e merkén (pimenta defumada chilena).', 'Lemon, salt and merkén (Chilean smoked chili).'), { subgroup: ESP }),
  dish('cervezas', 'Michelada completa', 1600, T('Limón, sal, tabasco y salsa inglesa.', 'Limão, sal, tabasco e molho inglês.', 'Lemon, salt, tabasco and Worcestershire sauce.'), { subgroup: ESP }),
);

// --- Destilados (corto 3 oz)
const spirits: [I18nText, [string, number][]][] = [
  [T('Ron', 'Rum', 'Rum'), [['Ron Havana', 4290], ['Ron R Aviles Añejo', 3990]]],
  [T('Tequila', 'Tequila', 'Tequila'), [['Tequila El Jimador Blanco', 6200], ['Tequila El Jimador Reposado', 6400], ['Tequila José Cuervo Esp. Silver', 5600], ['Tequila Olmeca Blanco', 4900], ['Tequila Olmeca Reposado', 5100]]],
  [T('Vodka', 'Vodka', 'Vodka'), [['Vodka Zubrowka', 5700], ['Vodka Stolichnaya', 4200], ['Vodka Grey Goose Blue', 7900], ['Vodka Absolut Blue', 5200]]],
  [T('Gin', 'Gin', 'Gin'), [['Gin Beefeater', 4990], ['Gin Rebelion', 4290], ['Gin Hendrick’s', 8900], ['Gin Bombay Sapphire', 5700], ['Gin Tanqueray', 5700], ['Gin Tanqueray Ten', 6300]]],
  [T('Bitter', 'Bitter', 'Bitter'), [['Bitter Campari', 5700]]],
  [T('Pisco', 'Pisco', 'Pisco'), [['Pisco Capel', 2990], ['Pisco Alto del Carmen', 3690], ['Pisco Mistral', 3690], ['Pisco Waqar', 7900], ['Pisco Mal Paso Pedro Jiménez', 3800], ['Pisco El Gobernador', 4800], ['Pisco Alto del Carmen Reservado Transparente', 3900], ['Pisco Alto del Carmen Reservado', 3900], ['Pisco Alto del Carmen Etiqueta Negra', 4200], ['Pisco Mistral Nobel Cristalino', 4990], ['Pisco Mistral Nobel', 4800]]],
  [T('Whisky y whiskey', 'Uísque e whiskey', 'Whisky & whiskey'), [['Whisky Chivas Regal 18 años (Premium)', 14900], ['Whiskey Jack Daniels', 6900], ['Whiskey Jack Daniels Apple', 6900], ['Whiskey Jack Daniels Honey', 6900], ['Whiskey Jack Daniels Fire', 6900], ['Whiskey Tullamore Dew', 6500], ['Whisky Johnnie Walker Red Label', 4900], ['Whisky Johnnie Walker Black Label', 8500], ['Whiskey Bulleit Bourbon', 6800]]],
  [T('Licores y otros', 'Licores e outros', 'Liqueurs and others'), [['Licor Drambuie', 6900], ['Araucano / Fernet M', 4290], ['Fernet Branca', 5200], ['Jägermeister', 6500], ['Amaretto Disaronno Originale', 7500]]],
];
for (const [sub, items] of spirits) for (const [n, p] of items) add(dish('destilados', n, p, undefined, { subgroup: sub }));
add(dish('destilados', 'Bajativos frappé', 4290, T('Menta, cacao o manzanilla.', 'Hortelã, cacau ou camomila.', 'Mint, cocoa or chamomile.'), { subgroup: spirits[7][0] }));

export const DISHES: Dish[] = dishes;
