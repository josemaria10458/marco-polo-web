import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function toIsoDate(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function parseIso(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? d : null;
}

/** Fecha válida, no pasada, dentro del margen y en día de apertura. */
export function reservationDate(maxAdvanceDays: number, closedWeekdays: number[], today = () => new Date()): ValidatorFn {
  return (c: AbstractControl): ValidationErrors | null => {
    const v = c.value as string;
    if (!v) return null; // lo cubre `required`
    const d = parseIso(v);
    if (!d) return { dateInvalid: true };
    const t = today();
    const start = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    const end = new Date(start);
    end.setDate(end.getDate() + maxAdvanceDays);
    if (d < start) return { datePast: true };
    if (d > end) return { dateTooFar: { days: maxAdvanceDays } };
    if (closedWeekdays.includes(d.getDay())) return { dateClosed: true };
    return null;
  };
}

/** Teléfono: 9–15 dígitos, admite +, espacios, puntos, guiones y paréntesis. */
export function phoneValidator(): ValidatorFn {
  return (c: AbstractControl): ValidationErrors | null => {
    const v = (c.value as string)?.trim();
    if (!v) return null;
    if (!/^\+?[\d\s().-]+$/.test(v)) return { phone: true };
    const digits = v.replace(/\D/g, '').length;
    return digits >= 9 && digits <= 15 ? null : { phone: true };
  };
}

/** Evita que un texto formado solo por espacios cuente como válido. */
export function notBlank(): ValidatorFn {
  return (c: AbstractControl): ValidationErrors | null =>
    typeof c.value === 'string' && c.value.length > 0 && c.value.trim().length === 0 ? { required: true } : null;
}
