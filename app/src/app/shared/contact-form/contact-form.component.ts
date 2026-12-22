import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BookingService } from '../../core/booking.service';
import { notBlank } from '../../core/validators';
import { errorMessage } from '../form-errors';

type Status = 'idle' | 'sending' | 'done' | 'error';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './contact-form.component.html',
})
export class ContactFormComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly booking = inject(BookingService);

  protected readonly status = signal<Status>('idle');
  protected readonly submitted = signal(false);

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, notBlank(), Validators.minLength(2), Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(120)]],
    subject: ['', [Validators.required, notBlank(), Validators.maxLength(120)]],
    message: ['', [Validators.required, notBlank(), Validators.minLength(10), Validators.maxLength(1500)]],
    consent: [false, [Validators.requiredTrue]],
  });

  private readonly labels: [string, string][] = [
    ['name', 'Nombre'], ['email', 'Correo electrónico'], ['subject', 'Asunto'], ['message', 'Mensaje'], ['consent', 'Consentimiento'],
  ];

  protected readonly summary = computed(() =>
    this.submitted()
      ? this.labels.map(([id, l]) => ({ id, text: this.err(id, l) })).filter((e): e is { id: string; text: string } => !!e.text)
      : [],
  );

  protected err(key: string, label: string): string | null {
    const c = this.form.get(key);
    if (key === 'consent' && c?.errors && (c.touched || this.submitted())) {
      return 'Consentimiento: debes aceptar la política de privacidad para enviar el mensaje.';
    }
    return errorMessage(c ?? null, label);
  }

  protected submit(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      setTimeout(() => document.getElementById('contacto-errores')?.focus());
      return;
    }
    this.status.set('sending');
    const v = this.form.getRawValue();
    this.booking.sendMessage({ ...v, name: v.name.trim(), subject: v.subject.trim(), message: v.message.trim() }).subscribe({
      next: () => {
        this.status.set('done');
        this.form.reset({ consent: false });
        this.submitted.set(false);
        setTimeout(() => document.getElementById('contacto-resultado')?.focus());
      },
      error: () => {
        this.status.set('error');
        setTimeout(() => document.getElementById('contacto-resultado')?.focus());
      },
    });
  }

  protected focusField(ev: Event, id: string): void {
    ev.preventDefault();
    document.getElementById(id)?.focus();
  }

  protected again(): void {
    this.status.set('idle');
  }
}
