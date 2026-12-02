import { createReducer, on } from '@ngrx/store';
import { registrarTags } from './tracking.actions';

export interface TrackingState {
  contadores: Record<string, number>;
  total: number;
}

export const estadoInicialTracking: TrackingState = { contadores: {}, total: 0 };

// Funcion pura: devuelve un estado nuevo sin modificar el que recibe
export const trackingReducer = createReducer(
  estadoInicialTracking,
  on(registrarTags, (estado, { tags }) => {
    const contadores = { ...estado.contadores };
    for (const tag of tags) {
      contadores[tag] = (contadores[tag] ?? 0) + 1;
    }
    return { contadores, total: estado.total + 1 };
  }),
);
