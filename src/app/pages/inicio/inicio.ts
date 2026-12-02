import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Portada } from '../../secciones/portada/portada';
import { SobreMi } from '../../secciones/sobre-mi/sobre-mi';
import { Proyectos } from '../../secciones/proyectos/proyectos';
import { Servicios } from '../../secciones/servicios/servicios';
import { Mapa } from '../../secciones/mapa/mapa';
import { Bitacora } from '../../secciones/bitacora/bitacora';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, Portada, SobreMi, Proyectos, Servicios, Mapa, Bitacora],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {}
