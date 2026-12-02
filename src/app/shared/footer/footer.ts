import { Component } from '@angular/core';
import { TrackingContadores } from '../tracking-contadores/tracking-contadores';
import { TrackearClick } from '../directivas/trackear-click.directive';

@Component({
  selector: 'app-footer',
  imports: [TrackingContadores, TrackearClick],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  autora = 'Sharon Huaca';
  anio = new Date().getFullYear();

  // CAMBIA este correo por el tuyo
  correo = 'tu-correo@ejemplo.com';
}
