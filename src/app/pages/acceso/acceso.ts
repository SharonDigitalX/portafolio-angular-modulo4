import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-acceso',
  imports: [],
  templateUrl: './acceso.html',
  styleUrl: './acceso.scss',
})
export class Acceso {
  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}

  entrar(nombre: string): void {
    this.auth.ingresar(nombre.trim() || 'Visitante');
    this.router.navigate(['/panel']);
  }
}
