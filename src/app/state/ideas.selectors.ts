import { createFeatureSelector, createSelector } from '@ngrx/store';
import { IdeasState } from './ideas.reducer';

export const selectIdeasState = createFeatureSelector<IdeasState>('ideas');
export const selectIdeas = createSelector(selectIdeasState, (estado) => estado.ideas);
