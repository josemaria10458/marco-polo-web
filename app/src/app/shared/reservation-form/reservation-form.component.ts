import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BookingService, ReservationResult } from '../../core/booking.service';
import { RESTAURANT } from '../../core/restaurant.config';
import { notBlank, phoneValidator, reservationDate, toIsoDate } from '../../core/validators';
import { errorMessage } from '../form-errors';

type Status = 'idle' | 'sending' | 'done' | 'error';

@Component({
  selector: 'app-reservation-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation-form.component.html',
})
export class ReservationFormComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly booking = inject(BookingService);

  protected readonly cfg = RESTAURANT;
  protected readonly status = signal<Status>('idle');
  protected readonly result = signal<ReservationResult | null>(null);
  protected readonly submitted = signal(false);
  protected readonly telHref = 'tel:' + RESTAURANT.phone.replace(/[^\d+]/g, '');
  protected readonly minDate = toIsoDate(new Date());

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, notBlank(), Validators.minLength(2), Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(120)]],
    phone: ['', [Validators.required, phoneValidator()]],
    date: ['', [Validators.required, reservationDate(RESTAURANT.maxAdvanceDays, RESTAURANT.closedWeekdays)]],
    time: ['', [Validators.required]],
    guests: [2, [Validators.required, Validators.min(1), Validators.max(RESTAURANT.maxGuests)]],
    notes: ['', [Validators.maxLength(500)]],
    consent: [false, [Validators.requiredTrue]],
  });

  /** Errores visibles agrupados para el resumen anunciado a lectores de pantalla. */
  protected readonly summary = computed(() => {
    if (!this.submitted()) return [] as { id: string; text: string }[];
    return this.labels
      .map(([key, label]) => ({ id: key, text: this.err(key, label) }))
      .filter((e): e is { id: string; text: string } => !!e.text);
  });

  private readonly labels: [string, string][] = [
    ['name', 'Nombre'], ['email', 'Correo electrónico'], ['phone', 'Teléfono'],
    ['date', 'Fecha'], ['time', 'Hora'], ['guests', 'Comensales'], ['notes', 'Observaciones'],
    ['consent', 'Consentimiento'],
  ];

  protected err(key: string, label: string): string | null {
    const c = this.form.get(key);
    if (key === 'consent' && c?.errors && (c.touched || this.submitted())) {
      return 'Consentimiento: debes aceptar la política de privacidad para enviar la solicitud.';
    }
    return errorMessage(c ?? null, label);
  }

  protected submit(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      setTimeout(() => document.getElementById('reserva-errores')?.focus());
      return;
    }
    this.status.set('sending');
    const v = this.form.getRawValue();
    this.booking.requestReservation({ ...v, name: v.name.trim(), notes: v.notes.trim() }).subscribe({
      next: (res) => {
        this.result.set(res);
        this.status.set('done');
        this.form.reset({ guests: 2, consent: false });
        this.submitted.set(false);
        setTimeout(() => document.getElementById('reserva-resultado')?.focus());
      },
      error: () => {
        this.status.set('error');
        setTimeout(() => document.getElementById('reserva-resultado')?.focus());
      },
    });
  }

  protected focusField(ev: Event, id: string): void {
    ev.preventDefault();
    document.getElementById(id)?.focus();
  }

  protected newRequest(): void {
    this.status.set('idle');
    this.result.set(null);
  }
}
