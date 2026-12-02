import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { MapComponent, MarkerComponent, PopupComponent } from 'ngx-mapbox-gl';

interface Lugar {
  nombre: string;
  detalle: string;
  coordenadas: [number, number];
}

@Component({
  selector: 'app-mapa',
  imports: [NgFor, NgIf, MapComponent, MarkerComponent, PopupComponent],
  templateUrl: './mapa.html',
  styleUrl: './mapa.scss',
})
export class Mapa {
  // Token PUBLICO de Mapbox (empieza con "pk."). Crea uno gratis en mapbox.com y pegalo aqui.
  token = 'PEGA_AQUI_TU_TOKEN_PUBLICO_DE_MAPBOX';

  estilo = 'mapbox://styles/mapbox/dark-v11';
  zoom: [number] = [9];
  centro: [number, number] = [-76.532, 3.4516];

  lugares: Lugar[] = [
    {
      nombre: 'Valle del Cauca',
      detalle: 'Aquí nace Madurez: visión artificial para identificar el estado de madurez de plantas aromáticas.',
      coordenadas: [-76.532, 3.4516],
    },
  ];

  seleccionado: Lugar | null = null;

  get tieneToken(): boolean {
    return this.token.startsWith('pk.');
  }

  // Al hacer clic en el marker se muestra el popover
  seleccionar(lugar: Lugar): void {
    this.seleccionado = lugar;
  }

  cerrar(): void {
    this.seleccionado = null;
  }
}
