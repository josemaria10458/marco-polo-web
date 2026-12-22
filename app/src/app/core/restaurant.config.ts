/**
 * Datos del establecimiento. CONTENIDO DE EJEMPLO: sustituir por los datos
 * definitivos del cliente (nombre comercial, dirección, horarios, canales…).
 */
export interface OpeningHours {
  days: string;
  hours: string;
}

export interface RestaurantConfig {
  name: string;
  tagline: string;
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
  tagline: 'Cocina de ruta: sabores del Mediterráneo y de la Ruta de la Seda',
  address: { street: 'Calle de Ejemplo, 12', city: '28000 Madrid' },
  phone: '+34 910 000 000',
  email: 'reservas@marcopolo.example',
  hours: [
    { days: 'Martes a viernes', hours: '13:30–16:00 y 20:30–23:30' },
    { days: 'Sábados y domingos', hours: '13:00–16:30 y 20:00–00:00' },
    { days: 'Lunes', hours: 'Cerrado' },
  ],
  closedWeekdays: [1],
  timeSlots: ['13:30', '14:00', '14:30', '15:00', '20:30', '21:00', '21:30', '22:00'],
  maxGuests: 12,
  maxAdvanceDays: 90,
  social: [
    { label: 'Instagram', url: 'https://www.instagram.com/' },
    { label: 'Facebook', url: 'https://www.facebook.com/' },
  ],
  apiBaseUrl: null,
};

export function mapsUrl(c: RestaurantConfig = RESTAURANT): string {
  const q = encodeURIComponent(`${c.name}, ${c.address.street}, ${c.address.city}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}
