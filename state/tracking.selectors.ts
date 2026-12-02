import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TrackingState } from './tracking.reducer';

export const selectTrackingState = createFeatureSelector<TrackingState>('tracking');

export const selectTotalClics = createSelector(selectTrackingState, (estado) => estado.total);

// Lista ordenada de { tag, cantidad } para mostrar en pantalla
export const selectContadores = createSelector(selectTrackingState, (estado) =>
  Object.entries(estado.contadores)
    .map(([tag, cantidad]) => ({ tag, cantidad }))
    .sort((a, b) => b.cantidad - a.cantidad),
);
