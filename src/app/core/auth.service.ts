import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// Servicio de sesion en modo DEMOSTRACION (no hay contrasenas ni servidor de usuarios)
@Injectable({ providedIn: 'root' })
export class AuthService {
  private claveSesion = 'portafolio-usuario';
  private usuarioSubject = new BehaviorSubject<string | null>(this.leer());

  usuario$ = this.usuarioSubject.asObservable();

  estaLogueado(): boolean {
    return this.usuarioSubject.value !== null;
  }

  ingresar(nombre: string): void {
    try {
      sessionStorage.setItem(this.claveSesion, nombre);
    } catch {
      // si el navegador bloquea el almacenamiento, la sesion vive solo en memoria
    }
    this.usuarioSubject.next(nombre);
  }

  salir(): void {
    try {
      sessionStorage.removeItem(this.claveSesion);
    } catch {
      // nada que limpiar
    }
    this.usuarioSubject.next(null);
  }

  private leer(): string | null {
    try {
      return sessionStorage.getItem(this.claveSesion);
    } catch {
      return null;
    }
  }
}
