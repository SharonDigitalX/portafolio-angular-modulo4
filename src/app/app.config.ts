import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { routes } from './app.routes';
import { ideasReducer } from './state/ideas.reducer';
import { trackingReducer } from './state/tracking.reducer';
import { API_URL } from './core/tokens';
import { Notificador, NotificadorConsola } from './core/notificador';
import { RegistroActividad, RegistroDetallado } from './core/registro';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
    provideHttpClient(),
    provideAnimationsAsync(), // necesario para las animaciones de @angular/animations
    provideStore({ ideas: ideasReducer, tracking: trackingReducer }),

    // ---- Inyeccion de dependencias ----
    { provide: API_URL, useValue: 'http://localhost:3000' },
    { provide: Notificador, useClass: NotificadorConsola },
    RegistroDetallado,
    { provide: RegistroActividad, useExisting: RegistroDetallado },
  ],
};
