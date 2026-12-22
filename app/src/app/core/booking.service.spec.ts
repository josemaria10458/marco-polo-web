import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { BookingService, ReservationRequest } from './booking.service';
import { RESTAURANT } from './restaurant.config';

const req: ReservationRequest = {
  name: 'Ana', email: 'ana@example.com', phone: '+34 600 000 000',
  date: '2026-07-01', time: '21:00', guests: 2, notes: '', consent: true,
};

describe('BookingService (regla clave: solo confirmada si el servidor la registra)', () => {
  let svc: BookingService;
  let http: HttpTestingController;
  const original = RESTAURANT.apiBaseUrl;

  afterEach(() => (RESTAURANT.apiBaseUrl = original));

  function setup(base: string | null) {
    RESTAURANT.apiBaseUrl = base;
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    svc = TestBed.inject(BookingService);
    http = TestBed.inject(HttpTestingController);
  }

  it('sin backend devuelve siempre "pending"', fakeAsync(() => {
    setup(null);
    let status = '';
    svc.requestReservation(req).subscribe((r) => (status = r.status));
    tick(1000);
    expect(status).toBe('pending');
  }));

  it('con backend, "confirmed" solo si el servidor lo indica', () => {
    setup('/api');
    let status = '';
    svc.requestReservation(req).subscribe((r) => (status = r.status));
    http.expectOne('/api/reservations').flush({ status: 'confirmed', reference: 'R-1' });
    expect(status).toBe('confirmed');
  });

  it('con backend, una respuesta 200 sin estado explícito queda "pending"', () => {
    setup('/api');
    let status = '';
    svc.requestReservation(req).subscribe((r) => (status = r.status));
    http.expectOne('/api/reservations').flush({});
    expect(status).toBe('pending');
  });

  it('con backend, un error del servidor propaga el error (nunca confirma)', () => {
    setup('/api');
    let failed = false;
    svc.requestReservation(req).subscribe({ error: () => (failed = true) });
    http.expectOne('/api/reservations').flush('x', { status: 500, statusText: 'Server Error' });
    expect(failed).toBeTrue();
  });
});
