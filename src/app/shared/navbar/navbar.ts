import { Component } from '@angular/core';
import { AsyncPipe, NgIf } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../../core/auth.service';
import { TrackearClick } from '../directivas/trackear-click.directive';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, NgIf, AsyncPipe, TrackearClick],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  marca = 'SH';
  detalle = 'Portafolio';
  usuario$: Observable<string | null>;

  constructor(
    private auth: AuthService,
    private router: Router,
  ) {
    this.usuario$ = this.auth.usuario$;
  }

  salir(): void {
    this.auth.salir();
    this.router.navigate(['/']);
  }
}
