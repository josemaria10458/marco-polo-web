import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { ReservationFormComponent } from './reservation-form.component';
import { toIsoDate } from '../../core/validators';

describe('ReservationFormComponent', () => {
  let fixture: ComponentFixture<ReservationFormComponent>;
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient()] });
    fixture = TestBed.createComponent(ReservationFormComponent);
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  function setValue(id: string, value: string) {
    const i = el.querySelector<HTMLInputElement>('#' + id)!;
    i.value = value;
    i.dispatchEvent(new Event(i.tagName === 'SELECT' ? 'change' : 'input'));
  }

  function nextOpenDate(): string {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    while (d.getDay() === 1) d.setDate(d.getDate() + 1); // lunes cerrado
    return toIsoDate(d);
  }

  it('muestra errores y no envía si faltan datos', () => {
    el.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    fixture.detectChanges();
    expect(el.querySelector('#reserva-errores')).toBeTruthy();
    expect(el.querySelector('#r-name-err')?.textContent).toContain('obligatorio');
    expect(el.querySelector('#r-name')?.getAttribute('aria-invalid')).toBe('true');
  });

  it('con datos válidos y sin backend muestra "solicitud pendiente", no confirmada', fakeAsync(() => {
    setValue('r-name', 'Ana López');
    setValue('r-email', 'ana@example.com');
    setValue('r-phone', '+34 600 000 000');
    setValue('r-date', nextOpenDate());
    setValue('r-time', '21:00');
    setValue('r-guests', '4');
    const c = el.querySelector<HTMLInputElement>('#r-consent')!;
    c.click();
    fixture.detectChanges();
    el.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    fixture.detectChanges();
    tick(1000);
    fixture.detectChanges();
    const res = el.querySelector('#reserva-resultado')!;
    expect(res.textContent).toContain('pendiente');
    expect(res.textContent).not.toContain('Reserva confirmada');
  }));
});
