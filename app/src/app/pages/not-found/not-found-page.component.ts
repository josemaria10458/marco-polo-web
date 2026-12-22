import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <div class="page">
      <h1>Página no encontrada</h1>
      <p class="page__lead">La dirección que buscas no existe o ha cambiado de sitio.</p>
      <p>
        <a class="btn" routerLink="/">Volver al inicio</a>
        <a class="btn btn--secondary" routerLink="/carta">Ver la carta</a>
      </p>
    </div>
  `,
  styles: `
    a + a { margin-left: 0.75rem; }
  `,
})
export class NotFoundPageComponent {}
