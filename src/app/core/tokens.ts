import { InjectionToken } from '@angular/core';

// Token propio para inyectar un valor de configuracion (la direccion de la API)
export const API_URL = new InjectionToken<string>('API_URL');
