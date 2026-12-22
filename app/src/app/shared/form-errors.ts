import { AbstractControl } from '@angular/forms';

/** Mensajes de error comprensibles, en español, por tipo de error. */
export function errorMessage(c: AbstractControl | null, label: string): string | null {
  if (!c || !c.errors || !(c.touched || c.dirty)) return null;
  const e = c.errors;
  if (e['required']) return `${label}: este campo es obligatorio.`;
  if (e['email']) return `${label}: introduce un correo válido, por ejemplo nombre@dominio.com.`;
  if (e['phone']) return `${label}: introduce un teléfono válido (entre 9 y 15 dígitos).`;
  if (e['minlength']) return `${label}: escribe al menos ${e['minlength'].requiredLength} caracteres.`;
  if (e['maxlength']) return `${label}: máximo ${e['maxlength'].requiredLength} caracteres.`;
  if (e['min']) return `${label}: el mínimo es ${e['min'].min}.`;
  if (e['max']) return `${label}: el máximo es ${e['max'].max}. Para grupos mayores, contacta con nosotros.`;
  if (e['dateInvalid']) return `${label}: la fecha no es válida.`;
  if (e['datePast']) return `${label}: no puedes reservar en una fecha pasada.`;
  if (e['dateTooFar']) return `${label}: solo se admiten reservas con hasta ${e['dateTooFar'].days} días de antelación.`;
  if (e['dateClosed']) return `${label}: ese día el restaurante está cerrado.`;
  return `${label}: valor no válido.`;
}
