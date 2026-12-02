import { Injectable } from '@angular/core';

// Clase abstracta: define QUE se puede hacer, no COMO.
export abstract class Notificador {
  abstract avisar(mensaje: string): void;
}

// Implementacion concreta. Se vincula con { provide: Notificador, useClass: NotificadorConsola }
@Injectable()
export class NotificadorConsola extends Notificador {
  avisar(mensaje: string): void {
    console.info('[Portafolio] ' + mensaje);
  }
}
