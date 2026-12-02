import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

// Guard: decide si se puede entrar a una ruta. Usa el servicio AuthService.
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  // Si hay usuario logueado deja pasar; si no, redirige a /acceso
  return auth.estaLogueado() ? true : router.createUrlTree(['/acceso']);
};
