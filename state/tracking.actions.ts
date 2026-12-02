import { createAction, props } from '@ngrx/store';

// Cada clic en un elemento con "tracking tags" genera esta accion
export const registrarTags = createAction('[Tracking] Registrar tags', props<{ tags: string[] }>());
