import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RESTAURANT } from '../../core/restaurant.config';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink],
  templateUrl: './about-page.component.html',
})
export class AboutPageComponent {
  protected readonly name = RESTAURANT.name;
  // CONTENIDO DE EJEMPLO: sustituir por la historia, el equipo y los valores reales.
  protected readonly values = [
    { t: 'Producto de temporada', d: 'Trabajamos con proveedores cercanos y ajustamos la carta a lo que el mercado ofrece cada semana.' },
    { t: 'Cocina para compartir', d: 'Platos pensados para la mesa: probar mucho, repetir lo mejor y alargar la sobremesa.' },
    { t: 'Hospitalidad', d: 'Recibimos a cada persona como a un viajero que llega de lejos.' },
  ];
  protected readonly team = [
    { n: 'Nombre Apellido', r: 'Chef y fundador/a' },
    { n: 'Nombre Apellido', r: 'Jefe/a de sala' },
    { n: 'Nombre Apellido', r: 'Sumiller' },
  ];
}
