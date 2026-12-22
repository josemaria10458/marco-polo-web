/**
 * Datos del establecimiento. PENDIENTE DE VALIDAR con el cliente: dirección exacta,
 * teléfono, correo y horarios (los actuales son provisionales). Instagram y la ubicación
 * en Plaza de Armas proceden de la carta oficial.
 */
export interface OpeningHours {
  /** Clave de traducción del día o tramo (p. ej. 'days.mon'). */
  days: string;
  /** Horario ('13:30–16:00 / 20:30–23:30') o clave de traducción ('hours.closed'). */
  hours: string;
}

export interface RestaurantConfig {
  name: string;
  tagline: string; // clave de traducción
  address: { street: string; city: string };
  phone: string;
  email: string;
  hours: OpeningHours[];
  /** Días de cierre semanal (0 = domingo … 6 = sábado). */
  closedWeekdays: number[];
  /** Turnos de reserva disponibles. */
  timeSlots: string[];
  maxGuests: number;
  /** Días máximos de antelación para reservar. */
  maxAdvanceDays: number;
  social: { label: string; url: string }[];
  /** URL base de la API REST. null = sin backend (reservas como solicitud pendiente). */
  apiBaseUrl: string | null;
}

export const RESTAURANT: RestaurantConfig = {
  name: 'Marco Polo',
  tagline: 'brand.tagline',
  address: { street: 'Plaza de Armas', city: 'Santiago, Chile' },
  phone: '+56 2 0000 0000',
  email: 'reservas@marcopolo.example',
  hours: [
    { days: 'days.tueFri', hours: '13:30–16:00 / 20:30–23:30' },
    { days: 'days.satSun', hours: '13:00–16:30 / 20:00–00:00' },
    { days: 'days.mon', hours: 'hours.closed' },
  ],
  closedWeekdays: [1],
  timeSlots: ['13:30', '14:00', '14:30', '15:00', '20:30', '21:00', '21:30', '22:00'],
  maxGuests: 12,
  maxAdvanceDays: 90,
  social: [
    { label: 'Instagram', url: 'https://www.instagram.com/marcopolo_chile/' },
  ],
  apiBaseUrl: null,
};

export function mapsUrl(c: RestaurantConfig = RESTAURANT): string {
  const q = encodeURIComponent(`${c.name}, ${c.address.street}, ${c.address.city}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}
