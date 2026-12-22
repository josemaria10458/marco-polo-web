import { AbstractControl } from '@angular/forms';

type Translate = (key: string, params?: Record<string, string | number>) => string;

/** Mensajes de error comprensibles, en el idioma activo, por tipo de error. */
export function errorMessage(c: AbstractControl | null, label: string, t: Translate): string | null {
  if (!c || !c.errors || !(c.touched || c.dirty)) return null;
  const e = c.errors;
  if (e['required']) return t('err.required', { label });
  if (e['email']) return t('err.email', { label });
  if (e['phone']) return t('err.phone', { label });
  if (e['minlength']) return t('err.minlength', { label, n: e['minlength'].requiredLength });
  if (e['maxlength']) return t('err.maxlength', { label, n: e['maxlength'].requiredLength });
  if (e['min']) return t('err.min', { label, n: e['min'].min });
  if (e['max']) return t('err.max', { label, n: e['max'].max });
  if (e['dateInvalid']) return t('err.dateInvalid', { label });
  if (e['datePast']) return t('err.datePast', { label });
  if (e['dateTooFar']) return t('err.dateTooFar', { label, n: e['dateTooFar'].days });
  if (e['dateClosed']) return t('err.dateClosed', { label });
  return t('err.invalid', { label });
}
