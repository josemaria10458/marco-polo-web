import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';

/** Marcador de posición: los textos legales los redactan Legal / DPO. */
@Component({
  selector: 'app-legal-page',
  imports: [RouterLink],
  template: `
    <div class="page">
      <h1>{{ title }}</h1>
      <div class="alert alert--info" role="note">
        <p>Texto legal pendiente de redacción y validación por el equipo jurídico y el Delegado de Protección de Datos del establecimiento.</p>
      </div>
      <p><a routerLink="/">Volver al inicio</a></p>
    </div>
  `,
})
export class LegalPageComponent {
  protected readonly title: string = inject(ActivatedRoute).snapshot.data['heading'];
}
