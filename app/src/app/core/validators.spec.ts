import { FormControl } from '@angular/forms';
import { notBlank, phoneValidator, reservationDate, toIsoDate } from './validators';

describe('validators', () => {
  // Miércoles 10 de junio de 2026
  const today = () => new Date(2026, 5, 10);
  const date = reservationDate(90, [1], today);
  const check = (v: string) => date(new FormControl(v));

  it('acepta una fecha futura en día abierto', () => {
    expect(check('2026-06-11')).toBeNull(); // jueves
  });
  it('rechaza fechas pasadas, formato inválido, cierre semanal y exceso de antelación', () => {
    expect(check('2026-06-09')).toEqual({ datePast: true });
    expect(check('2026-02-31')).toEqual({ dateInvalid: true });
    expect(check('2026-06-15')).toEqual({ dateClosed: true }); // lunes
    expect(check('2026-12-01')).toEqual({ dateTooFar: { days: 90 } });
  });
  it('permite reservar hoy', () => {
    expect(check('2026-06-10')).toBeNull();
  });
  it('valida teléfonos', () => {
    const v = phoneValidator();
    expect(v(new FormControl('+34 910 000 000'))).toBeNull();
    expect(v(new FormControl('12345'))).toEqual({ phone: true });
    expect(v(new FormControl('abc123456789'))).toEqual({ phone: true });
  });
  it('notBlank rechaza espacios', () => {
    expect(notBlank()(new FormControl('   '))).toEqual({ required: true });
    expect(notBlank()(new FormControl('hola'))).toBeNull();
  });
  it('toIsoDate formatea con ceros', () => {
    expect(toIsoDate(new Date(2026, 0, 5))).toBe('2026-01-05');
  });
});
