import { Injectable } from '@angular/core';

// Clase X
@Injectable()
export class RegistroActividad {
  registrar(evento: string): void {
    console.log('[Registro] ' + evento);
  }
}

// Clase Y: hereda de X, por eso es compatible para useExisting
@Injectable()
export class RegistroDetallado extends RegistroActividad {
  override registrar(evento: string): void {
    const hora = new Date().toLocaleTimeString('es-CO');
    console.log('[Registro detallado ' + hora + '] ' + evento);
  }
}
