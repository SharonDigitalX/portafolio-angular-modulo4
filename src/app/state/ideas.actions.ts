import { createAction, props } from '@ngrx/store';
import { IdeaVotable } from '../models/idea-votable';

// Acciones: describen "lo que pasó" en la aplicacion
export const agregarIdea = createAction('[Ideas] Agregar idea', props<{ idea: IdeaVotable }>());
export const eliminarIdea = createAction('[Ideas] Eliminar idea', props<{ id: number }>());
export const votarFavor = createAction('[Ideas] Votar a favor', props<{ id: number }>());
export const votarContra = createAction('[Ideas] Votar en contra', props<{ id: number }>());

// Modulo 3: reemplaza la lista con la que llega del API (o de Dexie)
export const cargarIdeas = createAction('[Ideas] Cargar ideas', props<{ ideas: IdeaVotable[] }>());
