import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, delay, map, of } from 'rxjs';
import { RESTAURANT } from './restaurant.config';

export interface ReservationRequest {
  name: string;
  email: string;
  phone: string;
  date: string; // yyyy-mm-dd
  time: string; // HH:mm
  guests: number;
  notes: string;
  consent: boolean;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
}

/**
 * - `confirmed`: SOLO si el servidor registró la reserva y lo indica.
 * - `pending`: solicitud recibida/sin integración; el restaurante debe confirmarla.
 */
export type ReservationStatus = 'confirmed' | 'pending';

export interface ReservationResult {
  status: ReservationStatus;
  reference?: string;
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly http = inject(HttpClient);
  private readonly base = RESTAURANT.apiBaseUrl;

  requestReservation(data: ReservationRequest): Observable<ReservationResult> {
    if (!this.base) {
      // Sin backend no hay registro real: nunca se confirma.
      return of<ReservationResult>({ status: 'pending' }).pipe(delay(600));
    }
    return this.http
      .post<{ status?: string; reference?: string }>(`${this.base}/reservations`, data)
      .pipe(
        map((res) => ({
          // Solo "confirmed" si el servidor lo afirma expresamente.
          status: res?.status === 'confirmed' ? ('confirmed' as const) : ('pending' as const),
          reference: res?.reference,
        })),
      );
  }

  sendMessage(data: ContactMessage): Observable<void> {
    if (!this.base) {
      return of(undefined).pipe(delay(600));
    }
    return this.http.post<void>(`${this.base}/messages`, data);
  }
}
